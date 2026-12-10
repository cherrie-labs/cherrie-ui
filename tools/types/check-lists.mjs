// 타입 게이트의 예외 목록 다섯이 줄어들기만 하는지 본다. 목록을 손으로 늘려 게이트를 넘는 것을 막는다.
//
//   node tools/types/check-lists.mjs --base origin/cherrie/0.2
//
// 견주는 것(지금 브랜치 ↔ base 의 같은 파일)
// - checkjs-allow.json, decl-any-baseline.json: 새 파일 항목이 없고, 파일마다 수가 base 이하
// - any-baseline.json: 새 자리가 없다
// - dts-allow.json, consumer-gaps.json: 새 항목이 없다
// base 에 목록 파일이 없으면(목록을 처음 들이는 변경) 그 목록은 건너뛴다.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { HERE, ROOT, rel } from "./lib.mjs";

const args = process.argv.slice(2);
const base = args.includes("--base") ? args[args.indexOf("--base") + 1] : null;
if (!base) {
  console.error("쓰는 법: node tools/types/check-lists.mjs --base <git ref>");
  process.exit(2);
}

function atBase(file) {
  try {
    return JSON.parse(execFileSync("git", ["show", `${base}:${rel(file)}`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }));
  } catch {
    return null;
  }
}

/** [파일, 지금 값 → {열쇠: 수} 로 바꾸는 함수]. 수가 없는 목록은 1 로 센다 */
const LISTS = [
  ["checkjs-allow.json", (d) => d.files],
  ["any-baseline.json", (d) => Object.fromEntries(d.paths.map((p) => [p, 1]))],
  ["dts-allow.json", (d) => Object.fromEntries(Object.keys(d.mismatches).map((k) => [k, 1]))],
  ["consumer-gaps.json", (d) => Object.fromEntries(Object.keys(d.gaps).map((k) => [k, 1]))],
  ["decl-any-baseline.json", (d) => d.files]
];

const errors = [];
for (const [name, view] of LISTS) {
  const file = path.join(HERE, name);
  const before = atBase(file);
  if (!before) {
    console.log(`${name}: ${base} 에 없다(처음 들이는 목록). 건너뛴다`);
    continue;
  }
  const now = view(JSON.parse(fs.readFileSync(file, "utf8")));
  const was = view(before);
  let grew = 0;
  for (const [k, n] of Object.entries(now)) {
    if (!(k in was)) { errors.push(`${name}: 새 항목 ${k}`); grew++; }
    else if (n > was[k]) { errors.push(`${name}: ${k} 가 ${was[k]} → ${n} 으로 늘었다`); grew++; }
  }
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  console.log(`${name}: ${base} ${sum(was)} → 지금 ${sum(now)}${grew ? `, 늘어난 항목 ${grew}개` : ""}`);
}
if (errors.length) {
  for (const e of errors) console.error(`실패: ${e}. 예외 목록은 줄어들기만 한다. 새 코드는 게이트를 통과하게 고친다`);
  process.exit(1);
}
console.log("예외 목록이 늘지 않았다");
