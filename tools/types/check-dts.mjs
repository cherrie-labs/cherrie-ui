// 손으로 쓴(또는 생성기가 따로 쓴) d.ts 가 구현 JS 와 어긋나지 않는지 기계로 대조한다.
//
//   node tools/types/check-dts.mjs
//
// 방법: decl.mjs 가 tsconfig.decl.json 으로 구현 JSDoc 에서 선언을 뽑고, 그 선언과 손 d.ts 를 한 프로그램에 넣어
// 진입점마다 다음을 본다.
//   1. 내보낸 값 이름이 같다(d.ts 에만 있으면 실행 때 undefined, JS 에만 있으면 TypeScript 사용자가 못 쓴다)
//   2. 함수인지 아닌지가 같다
//   3. 함수의 인자 수가 같다(나머지 인자는 빼고 센다)
//   4. 구현의 타입이 d.ts 의 타입에 대입된다(구현이 d.ts 가 약속한 인자·반환을 지킨다). 구현 쪽이 any 면 대조할 수 없어 「미검증」이다
//   5. 부품 명세의 d.ts 가 적은 명령형 API 와 사건 표가 구현(코어 모듈의 JSDoc)과 서로 대입된다(한쪽에만 있는 메서드·사건, 다른 인자·detail 이 없다).
//      4번은 구현 → d.ts 한 방향이고 사건 표는 타입 전용 표지(메서드)에 실려 느슨하게 견줘지므로 따로 양방향으로 본다
//   6. 부품 명세의 d.ts 가 적은 부위 표(부위 이름 → 기본 태그)가 실행 값(spec.parts)과 같다
//   7. 부품 명세의 d.ts 가 적은 명령형 API 의 메서드 이름이 실행 값(기계의 api)과 같다
// 1~7 가운데 하나라도 어긋나거나 미검증이 하나라도 있으면 종료 코드 1 이다(공개 값의 구현 타입은 any 가 아니어야 한다).
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { pathToFileURL } from "node:url";
import { HERE, ROOT, rel } from "./lib.mjs";
import { declOf, emitDeclarations } from "./decl.mjs";

/** 대조할 짝: 공개 d.ts ↔ 구현. 공개 진입점이 싣는 d.ts 가 모두 들어야 한다(아래에서 확인) */
export const PAIRS = [
  { dts: "src/headless/index.d.ts", js: "src/headless/index.js" },
  { dts: "src/headless/core/index.d.ts", js: "src/headless/core/index.js" },
  { dts: "src/headless/vanilla/index.d.ts", js: "src/headless/vanilla/index.js" },
  { dts: "src/headless/react/index.d.ts", js: "src/headless/react/index.js" },
  { dts: "src/react/index.d.ts", js: "src/react/index.js" }
];
/** 부품 명세를 내보내는 짝. 명령형 API·사건 표를 구현과, 부위 표를 실행 값과 견준다 */
const SPEC_PAIR = "src/headless/core/index.d.ts";
const ALLOW = path.join(HERE, "dts-allow.json");
const PATHS = {
  react: [path.join(HERE, "node_modules/@types/react")],
  "react/*": [path.join(HERE, "node_modules/@types/react/*")],
  "react-dom": [path.join(HERE, "node_modules/@types/react-dom")],
  vue: [path.join(HERE, "node_modules/vue")]
};

const isAny = (t) => (t.flags & ts.TypeFlags.Any) !== 0;

function valueExports(checker, file) {
  const mod = checker.getSymbolAtLocation(file);
  if (!mod) return new Map();
  const out = new Map();
  for (const sym of checker.getExportsOfModule(mod)) {
    const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
    if (!(target.flags & ts.SymbolFlags.Value)) continue;
    out.set(sym.name, checker.getTypeOfSymbolAtLocation(target, file));
  }
  return out;
}

/** 첫 호출 시그니처의 인자 수. 나머지 인자가 있으면 null(세지 않는다) */
function arity(sig) {
  const decl = sig.getDeclaration?.();
  if (decl?.parameters?.some((p) => p.dotDotDotToken)) return null;
  return sig.getParameters().length;
}

export function compare() {
  emitDeclarations();
  const roots = PAIRS.flatMap((p) => [path.join(ROOT, p.dts), declOf(p.js)]);
  const program = ts.createProgram({
    rootNames: roots,
    options: {
      strict: true, noEmit: true, skipLibCheck: true, types: [],
      target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
      lib: ["lib.es2022.d.ts", "lib.dom.d.ts"], paths: PATHS
    }
  });
  const checker = program.getTypeChecker();
  /** @type {{ key: string, msg: string }[]} */
  const errors = [];
  const fail = (key, msg) => errors.push({ key, msg });
  const unverified = [];
  let compared = 0;

  for (const pair of PAIRS) {
    const handFile = program.getSourceFile(path.join(ROOT, pair.dts));
    const implFile = program.getSourceFile(declOf(pair.js));
    const hand = valueExports(checker, handFile);
    const impl = valueExports(checker, implFile);
    for (const [name, t] of impl) {
      if (hand.has(name)) continue;
      // 부품 명세(parts·create 가 있는 값)면 더할 한 줄을 알려 준다
      const isSpec = t.getProperty("parts") && t.getProperty("create");
      fail(`${pair.dts} › ${name}`, `구현이 내보내는데 d.ts 에 없다${isSpec ? ". 명세 선언 줄은 node scripts/gen/build.mjs 가 만든다" : ""}`);
    }
    for (const name of hand.keys()) if (!impl.has(name)) fail(`${pair.dts} › ${name}`, `d.ts 에 있는데 구현(${pair.js})이 내보내지 않는다`);
    for (const [name, h] of hand) {
      const i = impl.get(name);
      if (!i) continue;
      compared++;
      const where = `${pair.dts} › ${name}`;
      if (isAny(i)) { unverified.push(`${where}: 구현 타입이 any`); continue; }
      const hs = h.getCallSignatures();
      const is = i.getCallSignatures();
      if (!!hs.length !== !!is.length) {
        fail(where, hs.length ? "d.ts 는 함수인데 구현은 함수가 아니다" : "구현은 함수인데 d.ts 는 함수가 아니다");
        continue;
      }
      if (hs.length && is.length) {
        const ha = arity(hs[0]);
        const ia = arity(is[0]);
        if (ha !== null && ia !== null && ha !== ia) fail(where, `인자 수가 다르다(d.ts ${ha}, 구현 ${ia})`);
        if (is.some((s) => isAny(checker.getReturnTypeOfSignature(s)))) unverified.push(`${where}: 구현 반환이 any`);
      }
      if (!checker.isTypeAssignableTo(i, h)) {
        fail(where, `구현 타입이 d.ts 타입에 맞지 않는다\n    구현: ${checker.typeToString(i).slice(0, 300)}\n    d.ts: ${checker.typeToString(h).slice(0, 300)}`);
      }
    }
  }
  // 5번: 명세의 명령형 API·사건 표를 양방향으로
  const specHand = program.getSourceFile(path.join(ROOT, SPEC_PAIR));
  const specImpl = program.getSourceFile(declOf(SPEC_PAIR.replace(/\.d\.ts$/, ".js")));
  const handSpecs = valueExports(checker, specHand);
  const implSpecs = valueExports(checker, specImpl);
  let specTyped = 0;
  for (const [name, h] of handSpecs) {
    const i = implSpecs.get(name);
    if (!i || !h.getProperty("create") || !h.getProperty("parts")) continue;
    const ht = specTypeArgs(checker, h, specHand);
    const it = specTypeArgs(checker, i, specImpl);
    if (!ht || !it) { fail(`${SPEC_PAIR} › ${name}`, "명세의 타입 인자(명령형 API·사건 표)를 읽지 못했다"); continue; }
    specTyped++;
    for (const [what, a, b] of [["명령형 API", it.api, ht.api], ["사건 표", it.events, ht.events]]) {
      if (isAny(a) || isAny(b)) { unverified.push(`${SPEC_PAIR} › ${name}: ${what} 타입이 any`); continue; }
      if (!checker.isTypeAssignableTo(a, b) || !checker.isTypeAssignableTo(b, a)) {
        fail(`${SPEC_PAIR} › ${name}`, `${what}가 구현과 다르다(node scripts/gen/build.mjs 로 다시 만든다)\n    구현: ${checker.typeToString(a).slice(0, 300)}\n    d.ts: ${checker.typeToString(b).slice(0, 300)}`);
      }
    }
  }
  return { errors, unverified, compared, specTyped, specParts: declaredParts(checker, specHand), specApis: declaredApis(checker, specHand) };
}

/** 명세 타입에서 명령형 API(create 가 돌려주는 기계의 api)와 타입 전용 표지(__types)의 인자 타입들을 읽는다 */
function specTypeArgs(checker, t, file) {
  const create = t.getProperty("create");
  const marker = t.getProperty("__types");
  if (!create || !marker) return null;
  const made = checker.getTypeOfSymbolAtLocation(create, file).getCallSignatures()[0];
  const api = made && checker.getReturnTypeOfSignature(made).getProperty("api");
  const sig = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(marker, file)).getCallSignatures()[0];
  if (!api || !sig) return null;
  const [events, parts] = sig.getParameters().map((p) => checker.getTypeOfSymbolAtLocation(p, file));
  return { api: checker.getTypeOfSymbolAtLocation(api, file), events, parts };
}

/**
 * d.ts 가 명세마다 적은 부위 표: { 내보낸 이름: { 부위: 태그 } | null }. ComponentSpec 의 타입 전용 표지(__types)의 둘째 인자에서 읽는다.
 * 표를 적지 않았으면(Record<string, string>) null 이다
 */
function declaredParts(checker, file) {
  /** @type {Record<string, Record<string, string> | null>} */
  const out = {};
  for (const [name, t] of valueExports(checker, file)) {
    if (!t.getProperty("create") || !t.getProperty("parts")) continue;
    const args = specTypeArgs(checker, t, file);
    const props = args && !args.parts.getStringIndexType() ? args.parts.getProperties() : null;
    out[name] = props && Object.fromEntries(props.map((p) => {
      const pt = checker.getTypeOfSymbolAtLocation(p, file);
      return [p.name, pt.isStringLiteral() ? pt.value : ""];
    }));
  }
  return out;
}

/** d.ts 가 명세마다 적은 명령형 API 의 메서드 이름: { 내보낸 이름: { 이름: 꼭 있어야 하나 } } */
function declaredApis(checker, file) {
  /** @type {Record<string, Record<string, boolean>>} */
  const out = {};
  for (const [name, t] of valueExports(checker, file)) {
    if (!t.getProperty("create") || !t.getProperty("parts")) continue;
    const args = specTypeArgs(checker, t, file);
    if (args) out[name] = Object.fromEntries(args.api.getProperties().map((p) => [p.name, !(p.flags & ts.SymbolFlags.Optional)]));
  }
  return out;
}

/** 7번: d.ts 의 명령형 API 메서드 이름 ↔ 실행 값(기계를 하나 만들어 api 의 열쇠를 읽는다) */
export async function compareSpecApis(specApis) {
  const impl = await import(pathToFileURL(path.join(ROOT, "src/headless/core/index.js")).href);
  const errors = [];
  for (const [name, declared] of Object.entries(specApis)) {
    const spec = impl[name];
    if (!spec || !spec.create) continue;
    const m = spec.create({ name: spec.name, options: {}, ids: {}, items: {}, label: "" });
    const actual = Object.keys(m.api || {});
    m.destroy();
    const extra = actual.filter((k) => !(k in declared));
    const missing = Object.keys(declared).filter((k) => declared[k] && !actual.includes(k));
    if (extra.length || missing.length) errors.push({ key: `${SPEC_PAIR} › ${name}`, msg: `명령형 API 의 메서드 이름이 실행 값과 다르다. 타입에 없는 것: ${extra.join(", ") || "없음"}, 실행 값에 없는 것: ${missing.join(", ") || "없음"}. 코어 모듈의 <부품>Api typedef 를 고친다` });
  }
  return errors;
}

/** 6번: d.ts 의 부위 표 ↔ 실행 값의 부위 이름과 기본 태그 */
export async function compareSpecParts(specParts) {
  const impl = await import(pathToFileURL(path.join(ROOT, "src/headless/core/index.js")).href);
  const errors = [];
  for (const [name, declared] of Object.entries(specParts)) {
    const spec = impl[name];
    if (!spec || !spec.parts) continue;
    const actual = Object.fromEntries(Object.entries(spec.parts).map(([n, ps]) => [n, ps.tag || (ps.generate && ps.generate.tag) || "div"]));
    const same = declared && Object.keys(declared).length === Object.keys(actual).length && Object.entries(actual).every(([n, tag]) => declared[n] === tag);
    if (!same) errors.push({ key: `${SPEC_PAIR} › ${name}`, msg: "d.ts 의 부위 표(부위 이름 → 기본 태그)가 실행 값과 다르다. node scripts/gen/build.mjs 로 다시 만든다" });
  }
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const allow = JSON.parse(fs.readFileSync(ALLOW, "utf8")).mismatches;
  const { errors: typeErrors, unverified, compared, specTyped, specParts, specApis } = compare();
  const errors = [...typeErrors, ...(await compareSpecParts(specParts)), ...(await compareSpecApis(specApis))];
  const failed = unverified.map((u) => `${u}. 공개 값의 구현 타입은 any 가 아니어야 한다(JSDoc 으로 타입을 단다)`);
  const seen = new Set();
  for (const e of errors) {
    if (e.key in allow) {
      if (!seen.has(e.key)) console.log(`알려진 어긋남: ${e.key} — ${allow[e.key]}`);
      seen.add(e.key);
    } else failed.push(`${e.key}: ${e.msg}`);
  }
  // 알려진 어긋남이 풀렸으면 목록에서 빼게 한다(목록은 줄어들기만 한다)
  for (const key of Object.keys(allow)) if (!seen.has(key)) failed.push(`${key}: 더는 어긋나지 않는다. ${rel(ALLOW)} 에서 뺀다`);
  console.log(`d.ts ↔ 구현: 짝 ${PAIRS.length}개, 내보낸 값 ${compared}개 대조, 명령형 API·사건 표를 양방향으로 견준 명세 ${specTyped}개, 부위 표·API 메서드 이름을 실행 값과 견준 명세 ${Object.values(specParts).filter(Boolean).length}개(메서드 ${Object.values(specApis).reduce((n, a) => n + Object.keys(a).length, 0)}개), 미검증 ${unverified.length}개, 알려진 어긋남 ${seen.size}개, 새 어긋남·미검증 ${failed.length}개`);
  if (failed.length) {
    for (const e of failed) console.error(`실패: ${e}`);
    process.exit(1);
  }
}
