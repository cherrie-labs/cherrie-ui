// 손으로 쓴(또는 생성기가 따로 쓴) d.ts 가 구현 JS 와 어긋나지 않는지 기계로 대조한다.
//
//   node tools/types/check-dts.mjs
//
// 방법: 구현 JS 를 .build/impl 에 옮겨(옆의 d.ts 가 가리지 않게) tsc 로 선언을 뽑고, 그 선언과 손 d.ts 를 한 프로그램에 넣어
// 진입점마다 다음을 본다.
//   1. 내보낸 값 이름이 같다(d.ts 에만 있으면 실행 때 undefined, JS 에만 있으면 TypeScript 사용자가 못 쓴다)
//   2. 함수인지 아닌지가 같다
//   3. 함수의 인자 수가 같다(나머지 인자는 빼고 센다)
//   4. 구현의 타입이 d.ts 의 타입에 대입된다(구현이 d.ts 가 약속한 인자·반환을 지킨다). 구현 쪽이 any 면 대조할 수 없어 「미검증」으로 센다
// 미검증 수는 줄어야 할 일이라 출력만 하고 실패로 치지 않는다. 1~4 가운데 하나라도 어긋나면 종료 코드 1 이다.
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { BUILD, HERE, ROOT, rel } from "./lib.mjs";

/** 대조할 짝: 공개 d.ts ↔ 구현. 공개 진입점이 싣는 d.ts 가 모두 들어야 한다(아래에서 확인) */
export const PAIRS = [
  { dts: "src/headless/core/index.d.ts", js: "src/headless/core/index.js" },
  { dts: "src/headless/react/index.d.ts", js: "src/headless/react/index.js" },
  { dts: "src/react/index.d.ts", js: "src/react/index.js" }
];
const ALLOW = path.join(HERE, "dts-allow.json");
const COPY = ["src/headless", "src/react", "src/design", "src/vue"];

const PATHS = {
  react: [path.join(HERE, "node_modules/@types/react")],
  "react/*": [path.join(HERE, "node_modules/@types/react/*")],
  "react-dom": [path.join(HERE, "node_modules/@types/react-dom")],
  vue: [path.join(HERE, "node_modules/vue")]
};

function copyImpl(dest) {
  fs.rmSync(dest, { recursive: true, force: true });
  for (const dir of COPY) {
    const walk = (from) => {
      for (const ent of fs.readdirSync(from, { withFileTypes: true })) {
        const p = path.join(from, ent.name);
        if (ent.isDirectory()) { walk(p); continue; }
        // 구현 옆의 d.ts(index.d.ts ↔ index.js)는 빼야 tsc 가 JS 를 읽는다. 짝 없는 d.ts(contract.d.ts)는 둔다
        if (ent.name.endsWith(".d.ts") && fs.existsSync(p.replace(/\.d\.ts$/, ".js"))) continue;
        const to = path.join(dest, path.relative(ROOT, p));
        fs.mkdirSync(path.dirname(to), { recursive: true });
        fs.copyFileSync(p, to);
      }
    };
    walk(path.join(ROOT, dir));
  }
}

function emitDecl(implRoot, outDir) {
  fs.rmSync(outDir, { recursive: true, force: true });
  const program = ts.createProgram({
    rootNames: PAIRS.map((p) => path.join(implRoot, p.js)),
    options: {
      allowJs: true, declaration: true, emitDeclarationOnly: true, outDir, rootDir: implRoot,
      target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
      lib: ["lib.es2022.d.ts", "lib.dom.d.ts"], skipLibCheck: true, types: [], paths: PATHS
    }
  });
  const res = program.emit();
  if (res.emitSkipped) throw new Error("선언을 뽑지 못했다");
  // 짝 없는 d.ts(계약)는 출력에 없으니 같은 자리로 옮긴다
  for (const f of program.getSourceFiles()) {
    if (f.fileName.startsWith(implRoot) && f.fileName.endsWith(".d.ts")) {
      const to = path.join(outDir, path.relative(implRoot, f.fileName));
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(f.fileName, to);
    }
  }
}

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
  const implRoot = path.join(BUILD, "impl");
  const declRoot = path.join(BUILD, "decl");
  copyImpl(implRoot);
  emitDecl(implRoot, declRoot);

  const roots = PAIRS.flatMap((p) => [path.join(ROOT, p.dts), path.join(declRoot, p.js.replace(/\.js$/, ".d.ts"))]);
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
    const implFile = program.getSourceFile(path.join(declRoot, pair.js.replace(/\.js$/, ".d.ts")));
    const hand = valueExports(checker, handFile);
    const impl = valueExports(checker, implFile);
    for (const [name, t] of impl) {
      if (hand.has(name)) continue;
      // 부품 명세(parts·create 가 있는 값)면 더할 한 줄을 알려 준다
      const isSpec = t.getProperty("parts") && t.getProperty("create");
      fail(`${pair.dts} › ${name}`, `구현이 내보내는데 d.ts 에 없다${isSpec ? `. 더할 줄: export declare const ${name}: ComponentSpec;` : ""}`);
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
  return { errors, unverified, compared };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const allow = JSON.parse(fs.readFileSync(ALLOW, "utf8")).mismatches;
  const { errors, unverified, compared } = compare();
  for (const u of unverified) console.log(`미검증: ${u}`);
  const failed = [];
  const seen = new Set();
  for (const e of errors) {
    if (e.key in allow) {
      if (!seen.has(e.key)) console.log(`알려진 어긋남: ${e.key} — ${allow[e.key]}`);
      seen.add(e.key);
    } else failed.push(`${e.key}: ${e.msg}`);
  }
  // 알려진 어긋남이 풀렸으면 목록에서 빼게 한다(목록은 줄어들기만 한다)
  for (const key of Object.keys(allow)) if (!seen.has(key)) failed.push(`${key}: 더는 어긋나지 않는다. ${rel(ALLOW)} 에서 뺀다`);
  console.log(`d.ts ↔ 구현: 짝 ${PAIRS.length}개, 내보낸 값 ${compared}개 대조, 미검증 ${unverified.length}개, 알려진 어긋남 ${seen.size}개, 새 어긋남 ${failed.length}개`);
  if (failed.length) {
    for (const e of failed) console.error(`실패: ${e}`);
    process.exit(1);
  }
}
