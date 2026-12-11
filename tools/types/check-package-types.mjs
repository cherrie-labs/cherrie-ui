// 패키지 타입 해석 검사: 공개 진입점마다 types 조건이 있고, 진입점 표 두 벌(exports·typesVersions)이 같은 파일을 가리키고,
// npm pack 결과를 attw(@arethetypeswrong/cli)가 node10·node16(ESM)·bundler 로 풀어 문제 0 이고, publint 가 경고 0 인지 본다.
//
//   node tools/types/check-package-types.mjs
//
// cherrie 는 ESM 전용이다. node16(CJS)에서 require 하면 ESM 이라는 알림(cjs-resolves-to-esm)만 의도한 것이라 뺀다.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { HERE, ROOT, PKG, entries, patternEntries, pack } from "./lib.mjs";

const bin = (name) => path.join(HERE, "node_modules", ".bin", name);
const errors = [];

// 1. exports 와 typesVersions(node10 용 사본)가 같은 진입점·같은 types 파일인가
const tv = PKG.typesVersions?.["*"] ?? {};
for (const e of entries()) {
  if (!e.types) {
    errors.push(`${e.subpath}: exports 에 types 조건이 없다`);
    continue;
  }
  const cond = PKG.exports[e.subpath];
  if (Object.keys(cond)[0] !== "types") errors.push(`${e.subpath}: types 조건이 맨 앞이 아니다(TypeScript 는 먼저 맞는 조건을 쓴다)`);
  if (e.pattern) {
    // 패턴 진입점: 푼 파일마다 JS 와 선언이 짝으로 있어야 한다
    const found = patternEntries().filter((p) => p.subpath.startsWith(e.subpath.split("*")[0]));
    if (!found.length) errors.push(`${e.subpath}: 패턴에 맞는 파일이 없다`);
    for (const p of found) if (!fs.existsSync(path.join(ROOT, p.types))) errors.push(`${p.subpath}: types 파일 ${p.types} 이 없다`);
  } else if (!fs.existsSync(path.join(ROOT, e.types))) errors.push(`${e.subpath}: types 파일 ${e.types} 이 없다`);
  const legacy = tv[e.subpath.slice(2)];
  if (!legacy || legacy.length !== 1 || legacy[0] !== e.types) {
    errors.push(`${e.subpath}: typesVersions["*"]["${e.subpath.slice(2)}"] 가 [${JSON.stringify(e.types)}] 가 아니다(node10 해석이 다른 파일을 읽는다)`);
  }
}
for (const k of Object.keys(tv)) {
  if (!PKG.exports[`./${k}`]) errors.push(`typesVersions 의 ${k} 는 exports 에 없는 진입점이다`);
}

// 2. attw
const tgz = pack();
const attw = spawnSync(bin("attw"), [tgz, "--format", "json", "--ignore-rules", "cjs-resolves-to-esm"], { encoding: "utf8" });
let report;
try {
  report = JSON.parse(attw.stdout);
} catch {
  errors.push(`attw 출력을 읽지 못했다:\n${attw.stdout}\n${attw.stderr}`);
}
if (report) {
  const problems = (report.analysis?.problems ?? []).filter((p) => p.kind !== "CJSResolvesToESM");
  for (const p of problems) errors.push(`attw ${p.kind}: ${p.entrypoint ?? ""} (${p.resolutionKind ?? ""})`);
  const checked = Object.keys(report.analysis?.entrypoints ?? {});
  console.log(`attw: 진입점 ${checked.length}개(${checked.join(" ")}), 문제 ${problems.length}개`);
}

// 3. publint(경고도 실패)
const pub = spawnSync(bin("publint"), ["--strict", ROOT], { encoding: "utf8" });
const pubOut = `${pub.stdout}${pub.stderr}`.trim();
if (pub.status !== 0) errors.push(`publint:\n${pubOut}`);
else console.log(`publint: ${pubOut.split("\n").pop()}`);

fs.rmSync(path.dirname(tgz), { recursive: true, force: true });
if (errors.length) {
  for (const e of errors) console.error(`실패: ${e}`);
  process.exit(1);
}
console.log("패키지 타입 해석 정상");
