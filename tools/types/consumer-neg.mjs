// 소비자 시험의 음성 사례를 만든다: 부품마다 「틀리게 쓰면 타입 오류」를 @ts-expect-error 로 적은 소스 한 파일.
// 오류가 나지 않으면(타입이 느슨하면) 쓰이지 않은 @ts-expect-error 가 되어 소비자 시험이 실패한다.
//
// 부품마다
//   없는 prop(공급자·헤드리스 공급자·뿌리 부위), 오타 사건(onNoSuchEvent), 없는 부위(컴포넌트와 spec.parts), 없는 메서드
// 사건마다
//   줄 안 처리 함수의 detail 이 추론된다(양성. 추론이 안 되면 암묵 any 오류) + detail 에 없는 속성을 읽으면 오류
// 명령형 API 메서드마다
//   틀린 인자(Symbol 일곱 개)를 넘기면 오류
// 사건 이름과 메서드 이름은 꾸러미의 선언(dist/headless/core/index.d.ts)에서 타입 검사기로 읽는다. 부품 ↔ 명세 짝은 부위 대응표 모형에서 온다.
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { PKG, ROOT } from "./lib.mjs";

const pascal = (s) => s.replace(/(^|[-_:])([a-z])/g, (_, __, c) => c.toUpperCase());

/** 꾸러미의 코어 선언에서 명세마다 { api: 메서드 이름들, events: 사건 이름들, root: 뿌리 부위가 있나 } */
function specFacts(pkgDir) {
  const file = path.join(pkgDir, "dist/headless/core/index.d.ts");
  const program = ts.createProgram({ rootNames: [file], options: { strict: true, noEmit: true, skipLibCheck: true, types: [], target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, lib: ["lib.es2022.d.ts", "lib.dom.d.ts"] } });
  const checker = program.getTypeChecker();
  const sf = program.getSourceFile(file);
  const mod = sf && checker.getSymbolAtLocation(sf);
  if (!mod) throw new Error(`코어 선언을 읽지 못했다: ${file}`);
  /** @type {Record<string, { api: string[], events: string[] }>} */
  const out = {};
  for (const sym of checker.getExportsOfModule(mod)) {
    const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
    if (!(target.flags & ts.SymbolFlags.Value)) continue;
    const t = checker.getTypeOfSymbolAtLocation(target, sf);
    const create = t.getProperty("create");
    const marker = t.getProperty("__types");
    if (!create || !marker || !t.getProperty("parts")) continue;
    const made = checker.getTypeOfSymbolAtLocation(create, sf).getCallSignatures()[0];
    const api = checker.getTypeOfSymbolAtLocation(checker.getReturnTypeOfSignature(made).getProperty("api"), sf);
    const sig = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(marker, sf)).getCallSignatures()[0];
    const events = checker.getTypeOfSymbolAtLocation(sig.getParameters()[0], sf);
    if (api.getStringIndexType() || events.getStringIndexType()) throw new Error(`명세 ${sym.name} 의 명령형 API 나 사건 표가 닫혀 있지 않다(색인 서명)`);
    out[sym.name] = { api: api.getProperties().map((p) => p.name), events: events.getProperties().map((p) => p.name) };
  }
  return out;
}

/** @returns {Promise<{ text: string, counts: { components: number, events: number, methods: number, cases: number } }>} */
export async function negativeSource(pkgDir) {
  const { buildModels } = await import(pathToFileURL(path.join(ROOT, "scripts/gen/model.mjs")).href);
  const models = (await buildModels()).filter((m) => !m.static && !m.unpublished);
  const facts = specFacts(pkgDir);
  const names = models.map((m) => m.component);
  const lines = [
    "// 생성물(tools/types/consumer-neg.mjs). 부품마다 틀리게 쓴 사례. 모든 @ts-expect-error 가 실제 오류를 만나야 한다",
    // 꾸러미 이름은 package.json 에서 읽는다(이름이 바뀌어도 여기는 고치지 않는다)
    `import { ${names.join(", ")} } from "${PKG.name}/react";`,
    `import type { ApiOf } from "${PKG.name}/react";`,
    "const sym = Symbol();",
    "export const cases: unknown[] = [];"
  ];
  let events = 0;
  let methods = 0;
  let cases = 0;
  const neg = (why, code) => { cases++; lines.push(`// @ts-expect-error ${why}`, code); };
  for (const m of models) {
    const f = facts[m.specExport];
    if (!f) throw new Error(`${m.component}: 명세 ${m.specExport} 를 꾸러미의 코어 선언에서 찾지 못했다`);
    const N = m.component;
    lines.push(`// ── ${N}`);
    neg("없는 prop", `cases.push(<${N} noSuchProp={1} />);`);
    neg("없는 prop(헤드리스)", `cases.push(<${N}.Headless noSuchProp={1} />);`);
    neg("오타 사건", `cases.push(<${N} onNoSuchEvent={() => {}} />);`);
    neg("오타 사건(헤드리스)", `cases.push(<${N}.Headless onNoSuchEvent={() => {}} />);`);
    neg("없는 부위", `cases.push(${N}.Headless.NoSuchPart);`);
    neg("없는 부위(명세)", `cases.push(${N}.Headless.spec.parts.noSuchPart);`);
    neg("없는 prop(헤드리스 뿌리 부위)", `cases.push(<${N}.Headless.Root noSuchProp={1} />);`);
    lines.push(`declare const api${N}: ApiOf<typeof ${N}>;`);
    neg("없는 메서드", `api${N}.noSuchMethod();`);
    for (const e of f.events) {
      events++;
      const prop = `on${pascal(e)}`;
      // 양성: 줄 안 함수의 인자가 추론된다(안 되면 noImplicitAny 오류). 사건의 detail 은 첫 인자와 같은 꼴이다
      lines.push(`cases.push(<${N} ${prop}={(detail, event) => { cases.push(detail, event.detail satisfies typeof detail); }} />);`);
      lines.push(`cases.push(<${N}.Headless ${prop}={(detail) => { cases.push(detail); }} />);`);
      neg("detail 에 없는 속성", `cases.push(<${N} ${prop}={(detail) => detail.noSuchField} />);`);
      neg("틀린 꼴의 처리 함수", `cases.push(<${N} ${prop}={(detail: symbol) => detail} />);`);
    }
    for (const k of f.api) {
      methods++;
      neg("틀린 인자", `api${N}[${JSON.stringify(k)}](sym, sym, sym, sym, sym, sym, sym);`);
    }
  }
  return { text: `${lines.join("\n")}\n`, counts: { components: models.length, events, methods, cases } };
}
