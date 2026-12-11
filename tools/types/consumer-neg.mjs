// 소비자 시험의 음성 사례를 만든다: 부품마다 「틀리게 쓰면 타입 오류」를 @ts-expect-error 로 적은 소스 한 파일.
// 오류가 나지 않으면(타입이 느슨하면) 쓰이지 않은 @ts-expect-error 가 되어 소비자 시험이 실패한다.
//
// 부품마다
//   없는 prop(공급자·헤드리스 공급자·뿌리 부위), 오타 사건(onNoSuchEvent), 없는 부위(컴포넌트와 spec.parts), 없는 메서드
// 사건마다
//   줄 안 처리 함수의 detail 이 추론된다(양성. 추론이 안 되면 암묵 any 오류) + detail 에 없는 속성을 읽으면 오류
// 명령형 API 메서드마다
//   인자 수는 맞고 타입만 틀린 호출(인자 자리마다 그 자리에만 Symbol)이 오류. 인자가 없는 메서드는 인자를 넘기면 오류
// 양성 단언(Expect<Equal<…>>): 소비자가 React 진입점에서 보는 타입이 코어 원천의 JSDoc(<부품>Api·<부품>Events)과 정확히 같다
//   메서드마다 서명(인자·돌려주는 값), 사건마다 detail 전체와 그 필드 하나하나. 공급자와 헤드리스 공급자 양쪽.
//   기대 타입은 코어 모듈의 typedef 글을 이 파일이 직접 읽어 Src 이름 공간에 옮겨 적는다(생성된 선언·React 타입을 거치지 않는다).
//   그래서 선언이 넓어지거나(any·unknown) 좁아지거나 필드가 빠지면 여기서 실패한다
// 사건 이름과 메서드 이름은 꾸러미의 선언(dist/headless/core/index.d.ts)에서 타입 검사기로 읽는다. 부품 ↔ 명세 짝은 부위 대응표 모형에서 온다.
import fs from "node:fs";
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
  /** @type {Record<string, { api: { name: string, params: number }[], events: { name: string, fields: string[] }[] }>} */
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
    out[sym.name] = {
      api: api.getProperties().map((p) => {
        const call = checker.getTypeOfSymbolAtLocation(p, sf).getCallSignatures()[0];
        if (!call) throw new Error(`명세 ${sym.name} 의 API ${p.name} 이 함수가 아니다`);
        return { name: p.name, params: call.getParameters().length };
      }),
      events: events.getProperties().map((p) => ({ name: p.name, fields: checker.getTypeOfSymbolAtLocation(p, sf).getProperties().map((f) => f.name) }))
    };
  }
  return out;
}

/**
 * 코어 원천의 typedef: { 이름: 타입 글 } 과 명세 값 이름 → { api, events }(그 모듈의 ComponentSpec<A, E> 주석에서).
 * 글은 scripts/gen/spec-types.mjs 의 typedefs 로 읽는다(중괄호 짝만 맞추는 읽개. 타입을 짓는 쪽 코드는 쓰지 않는다)
 */
async function sourceTypes() {
  const { typedefs } = await import(pathToFileURL(path.join(ROOT, "scripts/gen/spec-types.mjs")).href);
  const dir = path.join(ROOT, "src/headless/core");
  /** @type {Record<string, string>} */
  const defs = {};
  /** @type {Record<string, { api: string, events: string }>} */
  const owner = {};
  for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".js") && n !== "index.js").sort()) {
    const text = fs.readFileSync(path.join(dir, f), "utf8");
    for (const [name, type] of Object.entries(typedefs(text))) if (/(Api|Events)$/.test(name)) defs[name] = type;
    const mark = /ComponentSpec<\s*([^,<>]+?)\s*,\s*([^,<>]+?)\s*>/.exec(text);
    if (!mark) continue;
    for (const m of text.matchAll(/^export const (\w+) = /gm)) owner[m[1]] = { api: mark[1], events: mark[2] };
  }
  // 다른 이름으로 다시 내보낸 명세(index.js 의 export { a as b })도 같은 주인을 가리킨다
  const index = fs.readFileSync(path.join(dir, "index.js"), "utf8");
  for (const m of index.matchAll(/\b(\w+) as (\w+)\b/g)) if (owner[m[1]] && !owner[m[2]]) owner[m[2]] = owner[m[1]];
  return { defs, owner };
}

/** 원천의 타입 글을 소비자 파일에서 읽히게: 계약의 타입은 꾸러미의 헤드리스 진입점에서, 다른 코어 모듈의 타입은 Src 안의 같은 이름으로 */
const srcType = (type) => type
  .replace(/import\("\.\/contract(?:\.js)?"\)/g, `import("${PKG.name}/headless")`)
  .replace(/import\("\.\/[\w-]+\.js"\)\.([A-Za-z_$][\w$]*)/g, "$1");

/** @returns {Promise<{ text: string, counts: { components: number, events: number, methods: number, cases: number, exact: number } }>} */
export async function negativeSource(pkgDir) {
  const { buildModels } = await import(pathToFileURL(path.join(ROOT, "scripts/gen/model.mjs")).href);
  const models = (await buildModels()).filter((m) => !m.static && !m.unpublished);
  const facts = specFacts(pkgDir);
  const src = await sourceTypes();
  const names = models.map((m) => m.component);
  const head = [
    "// 생성물(tools/types/consumer-neg.mjs). 부품마다 틀리게 쓴 사례. 모든 @ts-expect-error 가 실제 오류를 만나야 한다",
    // 꾸러미 이름은 package.json 에서 읽는다(이름이 바뀌어도 여기는 고치지 않는다)
    `import { ${names.join(", ")} } from "${PKG.name}/react";`,
    `import type { ApiOf } from "${PKG.name}/react";`,
    "const sym = Symbol();",
    "/** 맞는 인자 자리에 넣는 값(무엇에든 대입된다). 틀린 자리 하나만 오류가 나게 한다 */",
    "declare const ok: never;",
    "type Equal<X, Y> = (<T>() => T extends X ? 1 : 2) extends (<T>() => T extends Y ? 1 : 2) ? true : false;",
    "type Expect<T extends true> = T;",
    "/** 소비자가 사건 prop 의 처리 함수에서 받는 detail */",
    "type Detail<C, K extends string> = C extends (props: infer P, ...rest: never[]) => unknown ? K extends keyof P ? NonNullable<P[K]> extends (detail: infer D, ...rest: never[]) => unknown ? D : never : never : never;",
    "// 코어 원천(src/headless/core/*.js 의 JSDoc)에서 옮겨 적은 기대 타입",
    "declare namespace Src {",
    ...Object.entries(src.defs).sort(([a], [b]) => (a < b ? -1 : 1)).map(([name, type]) => `  type ${name} = ${srcType(type).replace(/\n/g, "\n  ")};`),
    "}",
    "export type Exact = [",
  ];
  let events = 0;
  let methods = 0;
  let cases = 0;
  let exact = 0;
  /** 양성 단언은 타입 목록 Exact 에 모은다(값 코드와 섞지 않는다) */
  const asserts = [];
  const same = (why, got, want) => { exact++; asserts.push(`  Expect<Equal<${got}, ${want}>>, // ${why}`); };
  const lines = ["export const cases: unknown[] = [];"];
  const neg = (why, code) => { cases++; lines.push(`// @ts-expect-error ${why}`, code); };
  for (const m of models) {
    const f = facts[m.specExport];
    if (!f) throw new Error(`${m.component}: 명세 ${m.specExport} 를 꾸러미의 코어 선언에서 찾지 못했다`);
    const own = src.owner[m.specExport];
    if (!own) throw new Error(`${m.component}: 명세 ${m.specExport} 의 원천 주석 ComponentSpec<<부품>Api, <부품>Events> 를 코어 모듈에서 찾지 못했다`);
    const srcApi = srcType(own.api).replace(/^(?=[A-Z]\w*$)/, "Src.");
    const srcEvents = srcType(own.events).replace(/^(?=[A-Z]\w*$)/, "Src.");
    same(`${m.component} 의 명령형 API 전체`, `ApiOf<typeof ${m.component}>`, srcApi);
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
    for (const { name: e, fields } of f.events) {
      events++;
      const prop = `on${pascal(e)}`;
      for (const C of [N, `${N}.Headless`]) {
        same(`${C} ${prop} 의 detail`, `Detail<typeof ${C}, ${JSON.stringify(prop)}>`, `${srcEvents}[${JSON.stringify(e)}]`);
        for (const fd of fields) same(`${C} ${prop} 의 detail.${fd}`, `Detail<typeof ${C}, ${JSON.stringify(prop)}>[${JSON.stringify(fd)}]`, `${srcEvents}[${JSON.stringify(e)}][${JSON.stringify(fd)}]`);
      }
      // 양성: 줄 안 함수의 인자가 추론된다(안 되면 noImplicitAny 오류). 사건의 detail 은 첫 인자와 같은 꼴이다
      lines.push(`cases.push(<${N} ${prop}={(detail, event) => { cases.push(detail, event.detail satisfies typeof detail); }} />);`);
      lines.push(`cases.push(<${N}.Headless ${prop}={(detail) => { cases.push(detail); }} />);`);
      neg("detail 에 없는 속성", `cases.push(<${N} ${prop}={(detail) => detail.noSuchField} />);`);
      neg("틀린 꼴의 처리 함수", `cases.push(<${N} ${prop}={(detail: symbol) => detail} />);`);
    }
    for (const { name: k, params } of f.api) {
      methods++;
      same(`${N} 의 ${k} 서명`, `ApiOf<typeof ${N}>[${JSON.stringify(k)}]`, `${srcApi}[${JSON.stringify(k)}]`);
      same(`${N} 의 ${k} 가 돌려주는 값`, `ReturnType<ApiOf<typeof ${N}>[${JSON.stringify(k)}]>`, `ReturnType<${srcApi}[${JSON.stringify(k)}]>`);
      if (!params) neg("인자를 받지 않는 메서드", `api${N}[${JSON.stringify(k)}](sym);`);
      // 인자 수는 맞고 그 자리의 타입만 틀리다(앞자리는 무엇에든 대입되는 ok)
      for (let i = 0; i < params; i++) neg(`틀린 타입의 인자(${i + 1}번째)`, `api${N}[${JSON.stringify(k)}](${[...Array(i).fill("ok"), "sym"].join(", ")});`);
    }
  }
  const text = [...head, ...asserts, "];", ...lines].join("\n");
  return { text: `${text}\n`, counts: { components: models.length, events, methods, cases, exact } };
}
