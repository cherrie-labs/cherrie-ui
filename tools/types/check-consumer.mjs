// 소비자 시험: npm pack 결과를 임시 소비자 프로젝트의 node_modules/@cherrie-labs/ui 에 풀고, consumer/ 의 대표 코드를
// TypeScript 판 × 모듈 해석 × React 타입 판마다 tsc 로 검사한다. Vue 는 vue-tsc 로 생성 Vue 부품 하나를 검사한다.
//
//   node tools/types/check-consumer.mjs             전체(TS 4판 × 해석 3 × React 2 = 24경우 + Vue 1경우)
//   node tools/types/check-consumer.mjs --only 5.0  이름에 이 글자가 든 경우만
//
// 엄격 옵션: strict, exactOptionalPropertyTypes, noUncheckedIndexedAccess, skipLibCheck: false(cherrie 의 d.ts 도 검사),
// 5.6 이상은 noUncheckedSideEffectImports 도 켠다. 알려진 빈틈(consumer-gaps.json)은 실패해야 하고, 통과하면 목록에서 빼라고 실패한다.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { BUILD, HERE, PKG, STRICT_FLAGS, pack, unpackInto } from "./lib.mjs";
import { negativeSource } from "./consumer-neg.mjs";

const TS = [
  { name: "ts5.0", pkg: "typescript-5.0", sideEffectFlag: false },
  { name: "ts5.4", pkg: "typescript-5.4", sideEffectFlag: false },
  { name: "ts5.9", pkg: "typescript", sideEffectFlag: true },
  { name: "ts-latest", pkg: "typescript-latest", sideEffectFlag: true }
];
const RESOLUTION = [
  { name: "bundler", module: "ESNext", moduleResolution: "Bundler" },
  { name: "node16", module: "Node16", moduleResolution: "Node16" },
  { name: "nodenext", module: "NodeNext", moduleResolution: "NodeNext" }
];
const REACT = [
  { name: "react18", types: "@types/react-18" },
  { name: "react19", types: "@types/react" }
];
const SOURCES = ["headless.ts", "react.tsx", "docs.tsx", "precise.tsx", "side.ts"];
/** 꾸러미가 내보내는 부품 전부를 가져오는 소스(시험 자리에서 만든다). 부품 문서마다 있는 import { <부품> } from "@cherrie-labs/ui/react" 를 한 번에 본다 */
const ALL = "all.ts";
/** 부품마다 틀리게 쓴 사례(없는 prop, 오타 사건, 틀린 detail, 틀린 메서드 인자, 없는 부위). 시험 자리에서 만든다(consumer-neg.mjs) */
const NEG = "neg.tsx";
/** 부품별 진입점(@cherrie-labs/ui/react/<부품>)마다 그 부품을 가져와, 진입점 하나(@cherrie-labs/ui/react)에서 가져온 것과 같은 타입인지 보는 소스(시험 자리에서 만든다) */
const PARTS = "parts.ts";

const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : null;
const gaps = JSON.parse(fs.readFileSync(path.join(HERE, "consumer-gaps.json"), "utf8")).gaps;

async function setup() {
  const dir = path.join(BUILD, "consumer");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const tgz = pack();
  unpackInto(tgz, path.join(dir, "node_modules"));
  fs.rmSync(path.dirname(tgz), { recursive: true, force: true });
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: "cherrie-consumer", private: true, type: "module" }, null, 2));
  for (const f of [...SOURCES, "App.vue"]) fs.copyFileSync(path.join(HERE, "consumer", f), path.join(dir, f));
  // 부품 이름은 꾸러미의 부품별 선언 파일에서 읽는다(index.d.ts 가 하나라도 빠뜨리면 여기서 걸린다)
  const names = fs.readdirSync(path.join(dir, "node_modules/@cherrie-labs/ui/dist/react")).filter((f) => /^[A-Z]\w*\.d\.ts$/.test(f)).map((f) => f.replace(/\.d\.ts$/, "")).sort();
  if (names.length < 90) throw new Error(`꾸러미의 React 부품 선언이 ${names.length}개뿐이다`);
  fs.writeFileSync(path.join(dir, ALL), `import { ${names.join(", ")} } from "@cherrie-labs/ui/react";\nimport type { ApiOf } from "@cherrie-labs/ui/react";\n`
    + `export const all = { ${names.join(", ")} };\n`
    + names.map((n) => `export type ${n}Api = ApiOf<typeof ${n}>;`).join("\n") + "\n");
  // 부품별 진입점: 꾸러미의 dist/react/entry 선언마다 한 줄. 선언이 내보내는 이름 전부를 그 경로에서 가져온다
  const entryDir = path.join(dir, "node_modules/@cherrie-labs/ui/dist/react/entry");
  const partFiles = fs.readdirSync(entryDir).filter((f) => f.endsWith(".d.ts")).sort();
  if (partFiles.length !== names.length) throw new Error(`부품별 진입점 선언이 ${partFiles.length}개다(부품 ${names.length}개)`);
  fs.writeFileSync(path.join(dir, PARTS), `import * as all from "@cherrie-labs/ui/react";\n` + partFiles.map((f, i) => {
    const exported = (/export \{ ([^}]+) \}/.exec(fs.readFileSync(path.join(entryDir, f), "utf8")) ?? ["", ""])[1].split(",").map((x) => x.trim()).filter(Boolean);
    if (!exported.length) throw new Error(`${f}: 내보내는 이름이 없다`);
    return `import { ${exported.map((n) => `${n} as P${i}_${n}`).join(", ")} } from "@cherrie-labs/ui/react/${f.replace(/\.d\.ts$/, "")}";\n`
      + exported.map((n) => `export const p${i}_${n}: typeof all.${n} = P${i}_${n};`).join("\n");
  }).join("\n") + "\n");
  const neg = await negativeSource(path.join(dir, "node_modules", PKG.name));
  fs.writeFileSync(path.join(dir, NEG), neg.text);
  console.log(`음성 사례: 부품 ${neg.counts.components}개, 사건 ${neg.counts.events}개, 명령형 API 메서드 ${neg.counts.methods}개, @ts-expect-error ${neg.counts.cases}개, 원천과 정확히 같은지 보는 단언 ${neg.counts.exact}개`);
  return dir;
}

function tsconfig(dir, name, compilerOptions, files) {
  const file = path.join(dir, `tsconfig.${name}.json`);
  fs.writeFileSync(file, JSON.stringify({ compilerOptions, files }, null, 2));
  return file;
}

function run(bin, args, cwd) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [bin, ...args], { cwd });
    let out = "";
    child.stdout.on("data", (d) => (out += d));
    child.stderr.on("data", (d) => (out += d));
    child.on("close", (code) => resolve({ code, out }));
  });
}

async function pool(tasks, size) {
  const results = [];
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < tasks.length) {
      const i = next++;
      results[i] = await tasks[i]();
    }
  }));
  return results;
}

const dir = await setup();
const cases = [];
for (const t of TS) {
  for (const r of RESOLUTION) {
    for (const re of REACT) {
      const name = `${t.name}-${r.name}-${re.name}`;
      const reactDir = path.join(HERE, "node_modules", re.types);
      const options = {
        target: "ES2022", lib: ["ES2022", "DOM", "DOM.Iterable"], module: r.module, moduleResolution: r.moduleResolution,
        jsx: "react-jsx", noEmit: true, types: [], ...STRICT_FLAGS,
        ...(t.sideEffectFlag ? { noUncheckedSideEffectImports: true } : {}),
        paths: { react: [reactDir], "react/*": [`${reactDir}/*`] }
      };
      const cfg = tsconfig(dir, name, options, [...SOURCES, ALL, PARTS, NEG]);
      cases.push({ name, run: () => run(path.join(HERE, "node_modules", t.pkg, "bin", "tsc"), ["-p", cfg, "--pretty", "false"], dir) });
    }
  }
}
{
  const options = {
    target: "ES2022", lib: ["ES2022", "DOM"], module: "ESNext", moduleResolution: "Bundler", noEmit: true, types: [],
    ...STRICT_FLAGS, paths: { vue: [path.join(HERE, "node_modules/vue")] }
  };
  const cfg = tsconfig(dir, "vue", options, ["App.vue"]);
  cases.push({ name: "vue-tsc-bundler", run: () => run(path.join(HERE, "node_modules/vue-tsc/bin/vue-tsc.js"), ["-p", cfg, "--pretty", "false"], dir) });
}

const picked = cases.filter((c) => !only || c.name.includes(only));
const results = await pool(picked.map((c) => async () => ({ name: c.name, ...(await c.run()) })), Math.max(2, Math.min(8, os.availableParallelism?.() ?? 4)));

const failed = [];
for (const r of results) {
  const gapKey = Object.keys(gaps).find((k) => r.name.includes(k));
  const ok = r.code === 0;
  if (gapKey) {
    if (ok) failed.push(`${r.name}: 알려진 빈틈(${gapKey})인데 통과한다. consumer-gaps.json 에서 뺀다`);
    console.log(`${ok ? "통과" : "빈틈"}  ${r.name}  (${gaps[gapKey]})`);
    continue;
  }
  console.log(`${ok ? "통과" : "실패"}  ${r.name}`);
  if (!ok) failed.push(`${r.name}:\n${r.out.trim().split("\n").slice(0, 30).join("\n")}`);
}
console.log(`소비자 시험: ${results.length}경우, 실패 ${failed.length}`);
if (failed.length) {
  for (const f of failed) console.error(`실패: ${f}`);
  process.exit(1);
}
