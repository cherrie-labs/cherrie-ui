// 예외 목록 넷(checkjs-allow.json, any-baseline.json, dts-allow.json, decl-any-baseline.json)을 지금 코드에서 다시 뽑는다.
//
//   node tools/types/seed-lists.mjs
//
// 목록을 처음 들일 때와, 게이트를 들이기 전에 열린 PR 들이 먼저 병합된 뒤 이 게이트 PR 을 그 위에 다시 얹을 때만 쓴다.
// 평소에는 쓰지 않는다. 늘어난 목록은 check-lists.mjs --base 가 PR 에서 막는다.
// dts-allow.json 에는 생성 d.ts(src/react/index.d.ts)의 「구현 타입이 맞지 않는다」만 넣는다. 이름·인자 수가 어긋나면
// 목록에 넣지 않고 실패한다(d.ts 를 고친다).
import fs from "node:fs";
import path from "node:path";
import { measure } from "./check-js.mjs";
import { collect } from "./check-any.mjs";
import { compare } from "./check-dts.mjs";
import { compareDecl } from "./check-decl.mjs";
import { HERE } from "./lib.mjs";

const write = (name, doc) => fs.writeFileSync(path.join(HERE, name), JSON.stringify(doc, null, 2) + "\n");
const read = (name) => JSON.parse(fs.readFileSync(path.join(HERE, name), "utf8"));

const js = measure();
const checkjs = read("checkjs-allow.json");
write("checkjs-allow.json", { ...checkjs, files: Object.fromEntries([...js.counts].sort(([a], [b]) => a.localeCompare(b))) });
console.log(`checkjs-allow.json: ${js.counts.size}개 파일 ${js.total}개`);

const anyNow = collect();
if (anyNow.diags.length) {
  for (const d of anyNow.diags) console.error(`실패: ${d}`);
  process.exit(1);
}
const anyDoc = read("any-baseline.json");
write("any-baseline.json", { ...anyDoc, paths: [...anyNow.found.keys()].sort() });
console.log(`any-baseline.json: ${anyNow.found.size}자리`);

const decl = compareDecl();
write("decl-any-baseline.json", {
  "//": "JSDoc 에서 뽑은 선언(.build/decl)의 파일별 any 키워드 수. 늘면 실패, 줄면 check-decl.mjs --update 로 낮춘다. 0 이 되면 공개 d.ts 를 생성 선언으로 바꿀 수 있다",
  files: Object.fromEntries([...decl.counts].sort(([a], [b]) => a.localeCompare(b)))
});
console.log(`decl-any-baseline.json: ${decl.counts.size}개 파일 ${[...decl.counts.values()].reduce((a, b) => a + b, 0)}개`);

const dts = compare();
const dtsDoc = read("dts-allow.json");
const GENERATED = "src/react/index.d.ts › ";
const keep = {};
const refuse = [];
for (const e of dts.errors) {
  if (e.key.startsWith(GENERATED) && e.msg.startsWith("구현 타입이 d.ts 타입에 맞지 않는다")) {
    keep[e.key] = dtsDoc.mismatches[e.key] ?? "Combobox 와 같다(생성 JS 의 Object.assign 과 JSDoc 없는 prop)";
  } else refuse.push(`${e.key}: ${e.msg}`);
}
write("dts-allow.json", { ...dtsDoc, mismatches: keep });
console.log(`dts-allow.json: ${Object.keys(keep).length}개`);
if (refuse.length) {
  for (const r of refuse) console.error(`목록에 넣지 않음(d.ts 를 고친다): ${r}`);
  process.exit(1);
}
