// 타입-코드 대조 게이트: 공개 진입점이 싣는 JS 를 tsc --allowJs --checkJs --strict 로 검사한다(tsconfig.check.json).
//
//   node tools/types/check-js.mjs                 검사. 허용 목록(checkjs-allow.json) 밖의 파일은 오류 0 이어야 한다
//   node tools/types/check-js.mjs --update        허용 목록을 지금 오류 수로 낮춘다(늘리지는 않는다)
//   node tools/types/check-js.mjs --report        파일별·오류 코드별 수만 출력하고 판정하지 않는다
//
// 규칙
// - 허용 목록에 없는 파일(새 파일, 옮긴 파일 포함)은 오류 0 이어야 한다.
// - 목록(기준선)에 있는 파일의 오류 수는 늘면 실패한다. 줄면 통과하고 --update 로 기준선을 낮추라고 알린다.
// - 목록에 있는데 없어진 파일, 오류가 0 이 된 파일도 통과하고 목록에서 빼라고 알린다.
// - --update 는 수를 낮추거나 항목을 지우기만 한다. 늘어야 하는 파일이 있으면 고치지 않고 실패한다.
// - 목록 파일을 손으로 늘리는 것은 check-lists.mjs --base 가 막는다.
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { HERE, ROOT, rel } from "./lib.mjs";

const ALLOW = path.join(HERE, "checkjs-allow.json");
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);

/** 검사 대상 폴더. tsconfig.check.json 의 include 와 같아야 한다(아래에서 대조한다) */
export const SCOPE = ["src/headless", "src/react", "src/design", "src/vue"];

function walk(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, out);
    else if (/\.(js|d\.ts)$/.test(ent.name)) out.push(p);
  }
  return out;
}

/** @returns {{ counts: Map<string, number>, codes: Map<string, Map<number, number>>, total: number }} */
export function measure() {
  const configPath = path.join(HERE, "tsconfig.check.json");
  const raw = ts.readConfigFile(configPath, ts.sys.readFile);
  if (raw.error) throw new Error(ts.flattenDiagnosticMessageText(raw.error.messageText, "\n"));
  const cfg = ts.parseJsonConfigFileContent(raw.config, ts.sys, HERE);
  const program = ts.createProgram({ rootNames: cfg.fileNames, options: cfg.options });

  // 범위 안의 모든 파일이 실제로 검사되는가(include 가 빠뜨리면 그 파일은 조용히 통과한다)
  const inProgram = new Set(program.getSourceFiles().map((f) => path.resolve(f.fileName)));
  const missing = SCOPE.flatMap((d) => walk(path.join(ROOT, d))).filter((f) => !inProgram.has(path.resolve(f)));
  if (missing.length) throw new Error(`tsconfig.check.json 이 검사하지 않는 파일: ${missing.map(rel).join(", ")}`);

  const counts = new Map();
  const codes = new Map();
  let total = 0;
  for (const d of ts.getPreEmitDiagnostics(program)) {
    const file = d.file ? rel(path.resolve(d.file.fileName)) : "(설정)";
    counts.set(file, (counts.get(file) ?? 0) + 1);
    const byCode = codes.get(file) ?? new Map();
    byCode.set(d.code, (byCode.get(d.code) ?? 0) + 1);
    codes.set(file, byCode);
    total++;
  }
  return { counts, codes, total };
}

const readAllow = () => JSON.parse(fs.readFileSync(ALLOW, "utf8")).files;

function writeAllow(files) {
  const sorted = Object.fromEntries(Object.entries(files).sort(([a], [b]) => a.localeCompare(b)));
  const doc = {
    "//": "checkJs 오류가 아직 남은 파일과 그 수. 줄어들기만 한다. 고치는 법은 docs/maintaining.md 「타입 게이트」",
    files: sorted
  };
  fs.writeFileSync(ALLOW, JSON.stringify(doc, null, 2) + "\n");
}

function report({ counts, codes, total }) {
  const rows = [...counts].sort((a, b) => b[1] - a[1]);
  for (const [file, n] of rows) {
    const top = [...codes.get(file)].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([c, k]) => `TS${c}×${k}`).join(" ");
    console.log(`${String(n).padStart(4)}  ${file}  (${top})`);
  }
  console.log(`합계 ${total}개, 파일 ${counts.size}개`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const m = measure();
  if (flag("--report")) {
    report(m);
    process.exit(0);
  }
  const allow = readAllow();
  const errors = [];
  const notes = [];

  for (const [file, n] of m.counts) {
    if (!(file in allow)) errors.push(`${file}: checkJs 오류 ${n}개. 허용 목록에 없는 파일(새 파일·옮긴 파일)은 0 이어야 한다`);
    else if (n > allow[file]) errors.push(`${file}: checkJs 오류가 ${allow[file]} → ${n} 으로 늘었다`);
    else if (n < allow[file]) notes.push([file, n]);
  }
  for (const file of Object.keys(allow)) {
    if (!m.counts.has(file)) notes.push([file, 0]);
  }
  // 헤드리스 층은 기준선과 상관없이 늘 오류 0 이다(#120). 허용 목록에 올려 덮을 수 없다
  for (const file of Object.keys(allow)) {
    if (file.startsWith("src/headless/")) errors.push(`${file}: 헤드리스 층(src/headless)은 허용 목록에 둘 수 없다. 오류 0 이어야 한다`);
  }

  if (flag("--update")) {
    if (errors.length) {
      for (const e of errors) console.error(`실패: ${e}`);
      console.error("--update 는 목록을 늘리지 않는다. 위 파일의 오류를 먼저 고친다");
      process.exit(1);
    }
    const next = { ...allow };
    for (const [file, n] of notes) {
      if (n === 0) delete next[file];
      else next[file] = n;
    }
    writeAllow(next);
    console.log(`허용 목록을 고쳤다: ${notes.length}개 항목`);
    process.exit(0);
  }

  // 줄어든 것은 실패로 치지 않는다. 기준선을 낮추라고 알리기만 한다(옮기기 PR 이 그 PR 안에서 --update 로 낮춘다)
  const notice = process.env.GITHUB_ACTIONS ? "::notice::" : "알림: ";
  for (const [file, n] of notes) {
    console.log(n === 0
      ? `${notice}${file}: 오류가 0 이 됐거나 파일이 없다. node tools/types/check-js.mjs --update 로 기준선에서 뺀다`
      : `${notice}${file}: 오류가 ${allow[file]} → ${n} 으로 줄었다. node tools/types/check-js.mjs --update 로 기준선을 낮춘다`);
  }

  // 부분별 합계(코어·DOM·연결 층·생성 부품·디자인)
  const part = (f) => (f.startsWith("src/headless/") ? f.split("/").slice(0, 3).join("/") : f.split("/").slice(0, 2).join("/"));
  const byPart = new Map();
  for (const [file, n] of m.counts) byPart.set(part(file), (byPart.get(part(file)) ?? 0) + n);
  console.log(`부분별: ${[...byPart].sort((a, b) => b[1] - a[1]).map(([p, n]) => `${p} ${n}`).join(", ")}`);

  const allowed = Object.values(allow).reduce((a, b) => a + b, 0);
  console.log(`checkJs: 오류 ${m.total}개(기준선 ${Object.keys(allow).length}개 파일 ${allowed}개). 늘면 실패, 줄면 통과, 기준선 밖 파일은 0 이어야 함`);
  if (errors.length) {
    for (const e of errors) console.error(`실패: ${e}`);
    process.exit(1);
  }
  console.log("checkJs 게이트 통과");
}
