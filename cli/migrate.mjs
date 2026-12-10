// cherrie migrate — 옛 Armatura 이름을 새 이름으로 바꾼다. 바뀔 목록을 먼저 보이고 확인받은 뒤 쓴다.
import fs from "node:fs";
import path from "node:path";
import { compileRules, convert } from "./migrate-core.mjs";
import { confirm } from "./prompt.mjs";
import { PACKAGE_ROOT } from "./paths.mjs";

export const DEFAULT_RULES = path.join(PACKAGE_ROOT, "scripts", "migrate", "rules.json");
const SKIP_DIRS = new Set([".git", "node_modules", "vendor", "out", "__pycache__"]);

const KIND_LABEL = { class: "클래스", attribute: "속성", cssVar: "변수", layer: "층", global: "전역" };
export function* walk(target) {
  const st = fs.statSync(target, { throwIfNoEntry: false });
  if (!st) {
    process.stderr.write(`경고: 없는 경로 ${target}\n`);
    return;
  }
  if (st.isFile()) {
    yield target;
    return;
  }
  const entries = fs.readdirSync(target, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1));
  for (const e of entries) {
    if (e.isDirectory()) {
      if (!SKIP_DIRS.has(e.name)) yield* walk(path.join(target, e.name));
    } else if (e.isFile()) {
      yield path.join(target, e.name);
    }
  }
}

const decoder = new TextDecoder("utf-8", { fatal: true });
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
  for (const p of paths) {
    for (const file of walk(p)) {
      const text = readText(file);
      if (text === null) continue;
      const r = convert(text, rules, opts);
      addAll(unlisted, r.unlisted);
      for (const [kind, items] of r.notes) {
        if (!notes.has(kind)) notes.set(kind, new Map());
        for (const [what, n] of items) {
          const where = notes.get(kind);
          if (!where.has(what)) where.set(what, []);
          where.get(what).push(`${file}×${n}`);
        }
      }
      if (r.text === text) continue;
      addAll(total, r.counts);
      files.push({ file, text: r.text, counts: r.counts });
    }
  }
  return { files, total, unlisted, notes };
}

export async function runMigrate(args, io) {
  const rules = compileRules(JSON.parse(fs.readFileSync(args.rules ?? DEFAULT_RULES, "utf8")));
  const paths = args.positional.length ? args.positional : ["."];
  const { files, total, unlisted, notes } = plan(paths, rules, { prefixAll: args.prefixAll });

  const rel = (f) => path.relative(process.cwd(), f) || f;
  for (const f of files) io.out(`${rel(f.file)}: ${fmt(f.counts, KIND_LABEL)}`);
  io.out(`바뀔 파일 ${files.length}개${files.length ? " · " + fmt(total, KIND_LABEL) : ""}`);

  if (!args.prefixAll && unlisted.size) {
    const names = [...unlisted.keys()].sort().slice(0, 40).join(", ");
    io.out(`목록에 없어 그대로 둔 ui- 이름 ${unlisted.size}개(앱이 따로 지은 이름일 수 있다): ${names}`);
    io.out("  모두 바꾸려면 --prefix-all");
  }
  for (const [kind, items] of [...notes].sort(([a], [b]) => (a < b ? -1 : 1))) {
    const total = [...items.values()].reduce((n, w) => n + w.length, 0);
    io.out(`바꾸지 않고 알림 - ${kind} ${total}곳(직접 본다):`);
    for (const [what, where] of [...items].sort(([a], [b]) => (a < b ? -1 : 1))) {
      io.out(`  ${what}  ${where.slice(0, 3).map((w) => path.relative(process.cwd(), w.replace(/×\d+$/, "")) + w.match(/×\d+$/)[0]).join(", ")}${where.length > 3 ? ` 외 ${where.length - 3}곳` : ""}`);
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
  for (const f of files) fs.writeFileSync(f.file, f.text, "utf8");
  io.out(`바꿨다: 파일 ${files.length}개`);
  return 0;
}
