// cherrie migrate — 옛 Armatura 이름을 새 이름으로 바꾼다. 바뀔 목록을 먼저 보이고 확인받은 뒤 쓴다.
import fs from "node:fs";
import path from "node:path";
import { CliError } from "./errors.mjs";
import { compileRules, convert } from "./migrate-core.mjs";
import { confirm } from "./prompt.mjs";
import { PACKAGE_ROOT, RUN } from "./paths.mjs";

export const DEFAULT_RULES = path.join(PACKAGE_ROOT, "scripts", "migrate", "rules.json");
// 결과물·의존 폴더는 건너뛴다(Python 판과 같다)
export const SKIP_DIRS = new Set([".git", "node_modules", "vendor", "out", "dist", "build", ".next", "coverage", "__pycache__"]);
// 설치 명령이 받은 파일을 둔 폴더(0.1 armatura/, 0.2 cherrie/). 손으로 고치지 않는 파일이라 건너뛰고 알린다(Python 판과 같다)
export const INSTALL_DIRS = new Set(["armatura", "cherrie"]);
export const MAX_BYTES = 2 * 1024 * 1024; // 넘는 파일은 건너뛰고 알린다

const KIND_LABEL = { class: "클래스", attribute: "속성", cssVar: "변수", layer: "층", global: "전역", state: "상태 속성", part: "부위 이름표", call: "스크립트 호출" };

/**
 * 경로 아래 파일을 차례로 낸다. 크기가 MAX_BYTES 를 넘는 파일은 건너뛰고 skipped 에 적는다.
 * 폴더를 훑을 때 SKIP_DIRS 는 말없이, INSTALL_DIRS 는 skippedDirs 에 적고 건너뛴다. 경로로 직접 준 폴더는 이름을 보지 않는다.
 */
export function* walk(target, skipped = [], skippedDirs = []) {
  const st = fs.statSync(target, { throwIfNoEntry: false });
  if (!st) {
    process.stderr.write(`경고: 없는 경로 ${target}\n`);
    return;
  }
  if (st.isFile()) {
    if (st.size > MAX_BYTES) skipped.push(target);
    else yield target;
    return;
  }
  const entries = fs.readdirSync(target, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1));
  for (const e of entries) {
    const file = path.join(target, e.name);
    if (e.isDirectory()) {
      if (SKIP_DIRS.has(e.name)) continue;
      if (INSTALL_DIRS.has(e.name)) skippedDirs.push(file);
      else yield* walk(file, skipped, skippedDirs);
    } else if (e.isFile()) {
      if (fs.statSync(file).size > MAX_BYTES) skipped.push(file);
      else yield file;
    }
  }
}

// BOM 은 글자로 남겨(ignoreBOM) 다시 쓸 때 그대로 나가게 한다. 줄바꿈(CRLF)도 손대지 않는다
const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
function readText(file) {
  try {
    const buf = fs.readFileSync(file);
    if (buf.includes(0)) return null; // 바이너리
    return decoder.decode(buf);
  } catch {
    return null;
  }
}

const addAll = (into, from) => { for (const [k, v] of from) into.set(k, (into.get(k) ?? 0) + v); };
const fmt = (map, labels) => [...map].sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, v]) => `${labels[k] ?? k} ${v}`).join(" · ");

/** 경로들을 훑어 바뀔 파일 목록을 만든다(쓰지 않는다). */
export function plan(paths, rules, opts) {
  const files = [];
  const total = new Map();
  const unlisted = new Map();
  const notes = new Map();
  const skipped = [];
  const skippedDirs = [];
  for (const p of paths) {
    for (const file of walk(p, skipped, skippedDirs)) {
      const text = readText(file);
      if (text === null) continue;
      const r = convert(text, rules, opts);
      addAll(unlisted, r.unlisted);
      for (const [kind, items] of r.notes) {
        if (!notes.has(kind)) notes.set(kind, new Map());
        const where = notes.get(kind);
        for (const [what, n] of items) {
          if (!where.has(what)) where.set(what, []);
          where.get(what).push([file, n]);
        }
      }
      if (r.text === text) continue;
      addAll(total, r.counts);
      files.push({ file, text: r.text, counts: r.counts });
    }
  }
  return { files, total, unlisted, notes, skipped, skippedDirs };
}

/**
 * 모든 대상의 쓰기 권한을 먼저 보고, 각 파일을 같은 폴더의 임시 파일에 쓴 뒤 바꿔 넣는다.
 * 실패하면 어디까지 썼는지 알리는 CliError 를 던진다.
 */
export function writeAll(files) {
  const blocked = files.filter(({ file }) => {
    try {
      fs.accessSync(file, fs.constants.W_OK);
      fs.accessSync(path.dirname(file), fs.constants.W_OK);
      return false;
    } catch {
      return true;
    }
  });
  if (blocked.length) {
    throw new CliError(`쓸 수 없는 파일이 있어 아무것도 쓰지 않았다: ${blocked.slice(0, 5).map((b) => b.file).join(", ")}`);
  }
  const done = [];
  for (const { file, text } of files) {
    const tmp = path.join(path.dirname(file), `.${path.basename(file)}.cherrie-tmp`);
    try {
      fs.writeFileSync(tmp, text, "utf8");
      fs.chmodSync(tmp, fs.statSync(file).mode & 0o7777);
      fs.renameSync(tmp, file);
    } catch (e) {
      try { fs.unlinkSync(tmp); } catch { /* 임시 파일이 없거나 지울 수 없다 */ }
      throw new CliError(`${file} 을(를) 쓰지 못했다(${e.code ?? e.message}). 여기까지 썼다(${done.length}개): ${done.join(", ")}`);
    }
    done.push(file);
  }
}

export async function runMigrate(args, io) {
  if (!args.positional.length) {
    throw new CliError(`바꿀 경로를 준다. 예: ${RUN} migrate src(현재 폴더 전체로 돌지 않는다)`);
  }
  const rules = compileRules(JSON.parse(fs.readFileSync(args.rules ?? DEFAULT_RULES, "utf8")));
  const { files, total, unlisted, notes, skipped, skippedDirs } = plan(args.positional, rules, { prefixAll: args.prefixAll });

  const rel = (f) => path.relative(process.cwd(), f) || f;
  for (const f of files) io.out(`${rel(f.file)}: ${fmt(f.counts, KIND_LABEL)}`);
  io.out(`바뀔 파일 ${files.length}개${files.length ? " · " + fmt(total, KIND_LABEL) : ""}`);

  if (!args.prefixAll && unlisted.size) {
    const names = [...unlisted.keys()].sort().slice(0, 40).join(", ");
    io.out(`목록에 없어 그대로 둔 ui- 이름 ${unlisted.size}개(앱이 따로 지은 이름일 수 있다): ${names}`);
    io.out("  모두 바꾸려면 --prefix-all");
  }
  if (skipped.length) io.out(`2MB 넘어 건너뛴 파일 ${skipped.length}개: ${skipped.slice(0, 5).map(rel).join(", ")}`);
  if (skippedDirs.length) {
    io.out(`설치 폴더라 건너뛴 폴더 ${skippedDirs.length}개(받은 파일은 update 로 새 판을 받는다): ${skippedDirs.slice(0, 5).map(rel).join(", ")}`);
  }
  for (const [kind, items] of [...notes].sort(([a], [b]) => (a < b ? -1 : 1))) {
    const count = [...items.values()].reduce((n, w) => n + w.length, 0);
    io.out(`바꾸지 않고 알림 - ${kind} ${count}곳(직접 본다):`);
    for (const [what, where] of [...items].sort(([a], [b]) => (a < b ? -1 : 1))) {
      const shown = where.slice(0, 3).map(([f, n]) => `${rel(f)}×${n}`).join(", ");
      io.out(`  ${what}  ${shown}${where.length > 3 ? ` 외 ${where.length - 3}곳` : ""}`);
    }
  }

  if (files.length === 0) return 0;
  if (args.dryRun) {
    io.out("--dry-run: 파일을 쓰지 않았다");
    return 0;
  }
  if (!args.yes) {
    const ok = await confirm("이 목록대로 고칠까요?", io);
    if (ok === null) {
      io.out("확인을 받을 수 없어 멈췄다. 목록이 맞으면 --yes 를 붙여 다시 돌린다");
      return 2;
    }
    if (!ok) {
      io.out("고치지 않았다");
      return 1;
    }
  }
  writeAll(files);
  io.out(`바꿨다: 파일 ${files.length}개`);
  return 0;
}
