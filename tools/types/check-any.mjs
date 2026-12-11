// 공개 타입의 any 누출 검사. npm pack 결과를 소비자 자리에 풀고, 값 진입점(@cherrie-labs/ui/headless, @cherrie-labs/ui/react)을 가져오는
// 프로그램을 엄격 옵션으로 만든다. 그 프로그램이 읽은 cherrie 의 d.ts(= 소비자에게 닿는 선언)에서 any 를 센다.
//
//   node tools/types/check-any.mjs            공개 d.ts 에 any 가 하나라도 있으면 실패(기준 any-baseline.json 은 0.2.0 부터 비어 있어야 한다)
//   node tools/types/check-any.mjs --update   사라진 자리를 기준에서 뺀다(더하지는 않는다)
//
// 센다
// - 명시 any: d.ts 에 적힌 any 키워드. 자리는 「파일 › 선언 › 속성 › (인자) › 반환」 꼴이다
// - 해석 실패: d.ts 의 가져오기·타입 이름을 못 찾은 것. 소비자는 그 자리를 any 로 받는다. 프로그램 오류로 잡아 바로 실패한다
// React·Vue 가 스스로 쓴 any(ReactElement<any> 기본값 등)는 cherrie 가 고칠 수 없으니 세지 않는다.
// JS 에서 뽑은 선언의 암시 any 는 이 검사가 아니라 check-js.mjs(TS7006 등)가 센다. 공개 진입점은 JS 가 아니라 d.ts 를 싣는다.
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { BUILD, HERE, STRICT_FLAGS, pack, unpackInto, valueEntries } from "./lib.mjs";

const BASELINE = path.join(HERE, "any-baseline.json");

function where(node, sf) {
  const parts = [];
  for (let n = node; n && n !== sf; n = n.parent) {
    const p = n.parent;
    if (p && (ts.isFunctionTypeNode(p) || ts.isMethodSignature(p) || ts.isFunctionDeclaration(p) || ts.isCallSignatureDeclaration(p) || ts.isConstructorTypeNode(p)) && p.type === n) parts.push("반환");
    if (ts.isParameter(n)) parts.push(`(${n.name.getText(sf)})`);
    else if (ts.isIndexSignatureDeclaration(n)) parts.push(`[${n.parameters[0]?.type?.getText(sf) ?? ""}]`);
    else if ((ts.isPropertySignature(n) || ts.isMethodSignature(n) || ts.isInterfaceDeclaration(n) || ts.isTypeAliasDeclaration(n) || ts.isFunctionDeclaration(n) || ts.isVariableDeclaration(n)) && n.name) parts.push(n.name.getText(sf));
    else if (ts.isTypeReferenceNode(n) && n !== node) parts.push(`${n.typeName.getText(sf)}<>`);
  }
  return parts.reverse().join(" › ");
}

export function collect() {
  const dir = path.join(BUILD, "any");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const tgz = pack();
  const pkgDir = unpackInto(tgz, path.join(dir, "node_modules"));
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: "any-consumer", private: true, type: "module" }));
  const rootNames = valueEntries().map((e, i) => {
    const f = path.join(dir, `entry${i}.ts`);
    fs.writeFileSync(f, `export * as M from ${JSON.stringify(e.specifier)};\n`);
    return f;
  });
  const program = ts.createProgram({
    rootNames,
    options: {
      ...STRICT_FLAGS, noEmit: true, types: [],
      target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
      jsx: ts.JsxEmit.ReactJSX, lib: ["lib.es2022.d.ts", "lib.dom.d.ts"],
      paths: { react: [path.join(HERE, "node_modules/@types/react")], "react/*": [path.join(HERE, "node_modules/@types/react/*")] }
    }
  });
  const diags = ts.getPreEmitDiagnostics(program).map((d) => {
    const file = d.file ? `${path.relative(dir, d.file.fileName)}: ` : "";
    return file + ts.flattenDiagnosticMessageText(d.messageText, "\n");
  });

  /** @type {Map<string, string>} 자리 → 파일 */
  const found = new Map();
  for (const sf of program.getSourceFiles()) {
    if (!path.resolve(sf.fileName).startsWith(pkgDir + path.sep)) continue;
    const file = path.relative(pkgDir, sf.fileName).split(path.sep).join("/");
    const visit = (n) => {
      if (n.kind === ts.SyntaxKind.AnyKeyword) {
        const base = `${file} › ${where(n, sf)}`;
        let key = base;
        for (let i = 2; found.has(key); i++) key = `${base} #${i}`;
        found.set(key, file);
      }
      ts.forEachChild(n, visit);
    };
    visit(sf);
  }
  fs.rmSync(path.dirname(tgz), { recursive: true, force: true });
  return { found, diags };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { found, diags } = collect();
  if (diags.length) {
    for (const d of diags) console.error(`실패(해석 실패 포함): ${d}`);
    process.exit(1);
  }
  const base = JSON.parse(fs.readFileSync(BASELINE, "utf8"));
  // 공개 범위(@cherrie-labs/ui/headless, @cherrie-labs/ui/react 가 싣는 d.ts)의 any 는 0 으로 고정이다. 기준에 자리를 적어 any 를 들일 수 없다
  if (base.paths.length && !process.argv.includes("--update")) {
    console.error(`실패: any-baseline.json 에 자리가 ${base.paths.length}개 있다. 공개 타입의 any 는 0 이어야 한다(기준은 비워 둔다)`);
    process.exit(1);
  }
  const known = new Set(base.paths);
  const added = [...found.keys()].filter((p) => !known.has(p)).sort();
  const gone = base.paths.filter((p) => !found.has(p));
  const byFile = [...found.values()].reduce((m, f) => ((m[f] = (m[f] ?? 0) + 1), m), {});
  console.log(`공개 타입의 명시 any ${found.size}개(기준 ${known.size}개): ${Object.entries(byFile).map(([f, n]) => `${f} ${n}`).join(", ")}`);

  if (process.argv.includes("--update")) {
    if (added.length) {
      for (const p of added) console.error(`실패: 새 any ${p}`);
      console.error("--update 는 기준을 늘리지 않는다. 위 자리의 any 를 먼저 없앤다");
      process.exit(1);
    }
    fs.writeFileSync(BASELINE, JSON.stringify({ ...base, paths: base.paths.filter((p) => found.has(p)) }, null, 2) + "\n");
    console.log(`기준에서 ${gone.length}자리를 뺐다`);
    process.exit(0);
  }
  const errors = [
    ...added.map((p) => `새 any: ${p}. 구체 타입이나 unknown 으로 적는다`),
    ...gone.map((p) => `${p} 의 any 가 사라졌다. node tools/types/check-any.mjs --update 로 기준에서 뺀다`)
  ];
  if (errors.length) {
    for (const e of errors) console.error(`실패: ${e}`);
    process.exit(1);
  }
  console.log("any 게이트 통과");
}
