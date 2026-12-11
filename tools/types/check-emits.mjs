// 코어의 알림 효과(emit)마다 사건 표와 맞춘 표시가 있는지 본다.
//
//   node tools/types/check-emits.mjs [모듈 이름…]   이름을 주면 그 모듈만(dialog tabs)
//
// 코어 모듈(src/headless/core/*.js)에서 { type: "emit", … } 객체를 찾는다. 브라우저 사건(native: true)이 아니면
// 그 객체를 감싼 괄호 앞에 /** @satisfies {import("./contract").Emit<<부품>Events, "<사건>">} */ 가 있어야 한다.
// 표시가 있으면 이름과 detail 이 사건 표와 맞는지는 checkJs(check-js.mjs)가 본다. 표시가 없는 자리는 아무도 보지 않으므로 여기서 막는다.
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";
import { ROOT } from "./lib.mjs";

const CORE = path.join(ROOT, "src/headless/core");

/** 한 모듈의 emit 자리: { line, marked, native } */
export function emitSites(file) {
  const text = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const sites = [];
  const visit = (node) => {
    if (ts.isObjectLiteralExpression(node)) {
      const prop = (name) => node.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText(sf) === name);
      const type = prop("type");
      if (type && ts.isStringLiteral(type.initializer) && type.initializer.text === "emit") {
        const native = !!prop("native");
        // 표시는 객체를 감싼 괄호 바로 앞의 주석에 있다: /** @satisfies {…Emit<…>} */ ({ … })
        const paren = ts.isParenthesizedExpression(node.parent) ? node.parent : null;
        const comment = paren ? text.slice(paren.getFullStart(), paren.getStart(sf)) : "";
        const m = comment.match(/@(?:satisfies|type)\s*\{[^}]*Emit<\s*([\w.()"/ -]+?),\s*("[\w-]+"|[A-Z]\w*)\s*>/);
        sites.push({ line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1, native, marked: !!m, table: m ? m[1].replace(/^import\([^)]*\)\./, "") : null, event: m ? m[2].replace(/"/g, "") : null });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return sites;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const only = process.argv.slice(2);
  const files = fs.readdirSync(CORE).filter((f) => f.endsWith(".js") && (!only.length || only.includes(f.replace(/\.js$/, "")))).sort();
  let total = 0;
  const missing = [];
  for (const f of files) {
    for (const s of emitSites(path.join(CORE, f))) {
      if (s.native) continue;
      total++;
      if (!s.marked) missing.push(`src/headless/core/${f}:${s.line}`);
    }
  }
  console.log(`알림 효과 ${total}자리, 사건 표와 맞춘 표시가 없는 자리 ${missing.length}`);
  if (missing.length) {
    for (const m of missing) console.error(`실패: ${m} 의 emit 에 /** @satisfies {import("./contract").Emit<<부품>Events, "<사건>">} */ ({ … }) 표시가 없다`);
    process.exit(1);
  }
}
