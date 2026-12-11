// JSDoc 에서 뽑은 선언(tsconfig.decl.json)을 지금 공개 d.ts 와 견준다. 공개 d.ts 를 생성 선언으로 바꿀 준비가 됐는지 보는 점검이다.
//
//   node tools/types/check-decl.mjs            견줌 표 + 생성 선언의 any 수 게이트
//   node tools/types/check-decl.mjs --update   생성 선언의 any 기준선을 지금 수로 낮춘다(늘리지는 않는다)
//
// 1. 내보낸 값마다 판정한다(실패로 치지 않는다)
//    같음: 생성 타입에 any 가 없고, 생성 ↔ d.ts 가 서로 대입된다. 이 이름은 d.ts 를 생성 선언으로 바꿔도 소비자가 받는 타입이 같다
//    생성 any: 생성 타입에 any 가 있다(JSDoc 이 모자람)
//    다름: any 는 없는데 서로 대입되지 않는다(JSDoc 과 d.ts 중 하나가 틀림)
// 2. 생성 선언 파일마다 any 키워드 수를 decl-any-baseline.json 과 견준다. 늘면 실패, 줄면 통과하고 --update 하라고 알린다.
//    이 수가 0 이 되면 공개 타입 any 0 을 생성 선언으로 지킬 수 있다.
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { HERE, ROOT, rel } from "./lib.mjs";
import { DECL, declOf, emitDeclarations } from "./decl.mjs";
import { PAIRS } from "./check-dts.mjs";

const BASELINE = path.join(HERE, "decl-any-baseline.json");

function anyCounts() {
  const out = new Map();
  const walk = (dir) => {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, ent.name);
      if (ent.isDirectory()) { walk(p); continue; }
      if (!ent.name.endsWith(".d.ts")) continue;
      const sf = ts.createSourceFile(p, fs.readFileSync(p, "utf8"), ts.ScriptTarget.Latest, true);
      let n = 0;
      const visit = (node) => { if (node.kind === ts.SyntaxKind.AnyKeyword) n++; ts.forEachChild(node, visit); };
      visit(sf);
      if (n) out.set(path.relative(DECL, p).split(path.sep).join("/"), n);
    }
  };
  walk(DECL);
  return out;
}

function exportsOf(checker, file) {
  const mod = checker.getSymbolAtLocation(file);
  const out = new Map();
  if (!mod) return out;
  for (const sym of checker.getExportsOfModule(mod)) {
    const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
    if (target.flags & ts.SymbolFlags.Value) out.set(sym.name, checker.getTypeOfSymbolAtLocation(target, file));
  }
  return out;
}

export function compareDecl() {
  emitDeclarations();
  const program = ts.createProgram({
    rootNames: PAIRS.flatMap((p) => [path.join(ROOT, p.dts), declOf(p.js)]),
    options: {
      strict: true, noEmit: true, skipLibCheck: true, types: [],
      target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
      lib: ["lib.es2022.d.ts", "lib.dom.d.ts"],
      paths: {
        react: [path.join(HERE, "node_modules/@types/react")], "react/*": [path.join(HERE, "node_modules/@types/react/*")],
        "react-dom": [path.join(HERE, "node_modules/@types/react-dom")], vue: [path.join(HERE, "node_modules/vue")]
      }
    }
  });
  const checker = program.getTypeChecker();
  const rows = [];
  for (const pair of PAIRS) {
    const hand = exportsOf(checker, program.getSourceFile(path.join(ROOT, pair.dts)));
    const gen = exportsOf(checker, program.getSourceFile(declOf(pair.js)));
    for (const [name, h] of hand) {
      const g = gen.get(name);
      if (!g) { rows.push({ file: pair.dts, name, verdict: "생성 없음" }); continue; }
      const text = checker.typeToString(g, undefined, ts.TypeFormatFlags.NoTruncation);
      // d.ts 쪽에도 똑같이 있는 any(React 타입의 기본 인자, 예: ReactElement<any>)는 JSDoc 이 모자란 것이 아니라서 뺀다
      const handN = (checker.typeToString(h, undefined, ts.TypeFormatFlags.NoTruncation).match(/\bany\b/g) ?? []).length;
      const anyN = (g.flags & ts.TypeFlags.Any) ? 1 : Math.max(0, (text.match(/\bany\b/g) ?? []).length - handN);
      const same = checker.isTypeAssignableTo(g, h) && checker.isTypeAssignableTo(h, g);
      rows.push({ file: pair.dts, name, verdict: anyN ? "생성 any" : same ? "같음" : "다름", anyN });
    }
  }
  return { rows, counts: anyCounts() };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { rows, counts } = compareDecl();
  for (const pair of PAIRS) {
    const mine = rows.filter((r) => r.file === pair.dts);
    const tally = mine.reduce((m, r) => ((m[r.verdict] = (m[r.verdict] ?? 0) + 1), m), {});
    console.log(`${pair.dts}: ${mine.length}개 — ${Object.entries(tally).map(([k, n]) => `${k} ${n}`).join(", ")}`);
    for (const r of mine.filter((r) => r.verdict !== "같음")) console.log(`  ${r.verdict}${r.anyN ? `(${r.anyN})` : ""}  ${r.name}`);
  }

  const base = JSON.parse(fs.readFileSync(BASELINE, "utf8"));
  const total = [...counts.values()].reduce((a, b) => a + b, 0);
  const errors = [];
  const lower = [];
  for (const [file, n] of counts) {
    const was = base.files[file];
    if (was === undefined) errors.push(`${file}: 생성 선언에 any ${n}개. 기준선에 없는 파일은 0 이어야 한다(JSDoc 으로 타입을 단다)`);
    else if (n > was) errors.push(`${file}: 생성 선언의 any 가 ${was} → ${n} 으로 늘었다`);
    else if (n < was) lower.push([file, n]);
  }
  for (const file of Object.keys(base.files)) if (!counts.has(file)) lower.push([file, 0]);

  if (process.argv.includes("--update")) {
    if (errors.length) {
      for (const e of errors) console.error(`실패: ${e}`);
      process.exit(1);
    }
    const next = { ...base.files };
    for (const [f, n] of lower) { if (n) next[f] = n; else delete next[f]; }
    fs.writeFileSync(BASELINE, JSON.stringify({ ...base, files: Object.fromEntries(Object.entries(next).sort()) }, null, 2) + "\n");
    console.log(`기준선을 ${lower.length}개 파일 낮췄다`);
    process.exit(0);
  }
  const notice = process.env.GITHUB_ACTIONS ? "::notice::" : "알림: ";
  for (const [f, n] of lower) console.log(`${notice}${f}: 생성 선언의 any 가 ${base.files[f]} → ${n}. node tools/types/check-decl.mjs --update 로 기준선을 낮춘다`);
  const was = Object.values(base.files).reduce((a, b) => a + b, 0);
  console.log(`생성 선언의 any: ${total}개, ${counts.size}개 파일(기준선 ${was}개). 늘면 실패, 줄면 통과`);
  if (errors.length) {
    for (const e of errors) console.error(`실패: ${e}`);
    process.exit(1);
  }
  void rel;
}
