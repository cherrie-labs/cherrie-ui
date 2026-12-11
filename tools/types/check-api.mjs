// 코어의 명령형 API 구현이 그 부품의 <부품>Api 타입과 서로 맞는지 본다.
//
//   node tools/types/check-api.mjs [모듈 이름…]
//
// 코어 모듈(src/headless/core/*.js)의 기계 정의에서 api: (send, get) => ({ … }) 를 찾아 다음을 본다.
//   1. 돌려주는 객체에 /** @satisfies {<부품>Api} */ 표시가 있다(빈 객체는 뺀다)
//   2. 메서드의 인자마다 타입 주석이 있다. 주석이 없으면 인자 타입이 <부품>Api 에서 흘러들어(문맥 타입) 타입을 넓혀도 구현이 따라 넓어진다
//   3. 인자 타입이 unknown·any 가 아니다
//   4. 구현 객체의 타입과 <부품>Api 가 양방향으로 대입된다(타입이 구현보다 넓거나 좁지 않다)
//   5. 메서드마다 인자 수가 같다(구현이 읽지 않는 인자를 타입이 약속하지 않는다)
// 사건 쪽의 같은 검사는 check-emits.mjs 다.
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { HERE, ROOT } from "./lib.mjs";

const CORE = path.join(ROOT, "src/headless/core");

export function checkApis(only = []) {
  const cfgPath = path.join(HERE, "tsconfig.check.json");
  const cfg = ts.parseJsonConfigFileContent(ts.readConfigFile(cfgPath, ts.sys.readFile).config, ts.sys, HERE);
  const program = ts.createProgram({ rootNames: cfg.fileNames, options: cfg.options });
  const checker = program.getTypeChecker();
  const errors = [];
  let objects = 0;
  let methods = 0;
  for (const sf of program.getSourceFiles()) {
    if (path.dirname(sf.fileName) !== CORE || !sf.fileName.endsWith(".js")) continue;
    const mod = path.basename(sf.fileName, ".js");
    if (only.length && !only.includes(mod)) continue;
    const where = (node) => `src/headless/core/${mod}.js:${sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1}`;
    const visit = (node) => {
      if (ts.isPropertyAssignment(node) && node.name.getText(sf) === "api" && (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer))) {
        const body = node.initializer.body;
        const paren = ts.isParenthesizedExpression(body) ? body : null;
        const obj = paren && ts.isObjectLiteralExpression(paren.expression) ? paren.expression : null;
        if (!obj) { errors.push(`${where(node)}: api 가 객체 리터럴을 바로 돌려주지 않는다(api: (send, get) => /** @satisfies {<부품>Api} */ ({ … }) 꼴로 적는다)`); return; }
        if (!obj.properties.length) return;
        objects++;
        const tag = ts.getJSDocSatisfiesTag(paren);
        if (!tag) { errors.push(`${where(node)}: api 가 돌려주는 객체에 /** @satisfies {<부품>Api} */ 표시가 없다`); return; }
        const declared = checker.getTypeFromTypeNode(tag.typeExpression.type);
        const impl = checker.getTypeAtLocation(obj);
        for (const prop of obj.properties) {
          if (!ts.isPropertyAssignment(prop) || !(ts.isArrowFunction(prop.initializer) || ts.isFunctionExpression(prop.initializer))) continue;
          methods++;
          const name = prop.name.getText(sf);
          for (const p of prop.initializer.parameters) {
            if (!ts.getJSDocType(p)) { errors.push(`${where(p)}: ${name} 의 인자 ${p.name.getText(sf)} 에 타입 주석이 없다(/** @type {…} */ 를 인자 앞에 적는다)`); continue; }
            const t = checker.getTypeAtLocation(p);
            if (t.flags & (ts.TypeFlags.Unknown | ts.TypeFlags.Any)) errors.push(`${where(p)}: ${name} 의 인자 ${p.name.getText(sf)} 의 타입이 ${checker.typeToString(t)} 다. 받는 값의 꼴을 적는다`);
          }
          const d = declared.getProperty(name);
          const dsig = d && checker.getTypeOfSymbolAtLocation(d, obj).getCallSignatures()[0];
          const isig = checker.getSignatureFromDeclaration(prop.initializer);
          if (dsig && isig && dsig.getParameters().length !== isig.getParameters().length) {
            errors.push(`${where(prop)}: ${name} 의 인자 수가 다르다(타입 ${dsig.getParameters().length}, 구현 ${isig.getParameters().length})`);
          }
        }
        if (!checker.isTypeAssignableTo(impl, declared)) errors.push(`${where(node)}: 구현이 ${checker.typeToString(declared)} 에 맞지 않는다`);
        else if (!checker.isTypeAssignableTo(declared, impl)) {
          // 어느 메서드가 다른지 짚는다
          const bad = declared.getProperties().filter((d) => {
            const i = impl.getProperty(d.name);
            return !i || !checker.isTypeAssignableTo(checker.getTypeOfSymbolAtLocation(d, obj), checker.getTypeOfSymbolAtLocation(i, obj));
          }).map((d) => d.name);
          errors.push(`${where(node)}: ${checker.typeToString(declared)} 가 구현보다 좁거나 넓다(구현이 받는 값과 타입이 받는 값이 다른 메서드: ${bad.join(", ") || "객체 꼴"})`);
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
  return { errors, objects, methods };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { errors, objects, methods } = checkApis(process.argv.slice(2));
  console.log(`명령형 API 구현 ${objects}곳(메서드 ${methods}개)을 타입과 견줌, 어긋남 ${errors.length}`);
  if (errors.length) {
    for (const e of errors) console.error(`실패: ${e}`);
    process.exit(1);
  }
}
