// JSDoc 에서 선언을 뽑는다(tsconfig.decl.json). check-dts.mjs 와 check-decl.mjs 가 함께 쓴다.
// 구현 옆에 손 d.ts(index.d.ts ↔ index.js)가 있으면 tsc 가 JS 대신 d.ts 를 읽으므로, src 를 .build/impl 로 옮기며 그 d.ts 를 뺀다.
// 짝 없는 d.ts(contract.d.ts)는 옮기고, 선언 출력(.build/decl)에도 같은 자리로 둔다.
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { BUILD, HERE, ROOT } from "./lib.mjs";

export const IMPL = path.join(BUILD, "impl");
export const DECL = path.join(BUILD, "decl");
const COPY = ["src/headless", "src/react", "src/design", "src/vue"];

function copyImpl() {
  fs.rmSync(IMPL, { recursive: true, force: true });
  const walk = (from) => {
    for (const ent of fs.readdirSync(from, { withFileTypes: true })) {
      const p = path.join(from, ent.name);
      if (ent.isDirectory()) { walk(p); continue; }
      if (ent.name.endsWith(".d.ts") && fs.existsSync(p.replace(/\.d\.ts$/, ".js"))) continue;
      const to = path.join(IMPL, path.relative(ROOT, p));
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(p, to);
    }
  };
  for (const dir of COPY) walk(path.join(ROOT, dir));
}

/** 선언을 뽑고 { program, files: 낸 d.ts 경로들 } 을 돌려준다 */
export function emitDeclarations() {
  copyImpl();
  fs.rmSync(DECL, { recursive: true, force: true });
  const configPath = path.join(HERE, "tsconfig.decl.json");
  const raw = ts.readConfigFile(configPath, ts.sys.readFile);
  if (raw.error) throw new Error(ts.flattenDiagnosticMessageText(raw.error.messageText, "\n"));
  const cfg = ts.parseJsonConfigFileContent(raw.config, ts.sys, HERE);
  if (cfg.errors.length) throw new Error(cfg.errors.map((e) => ts.flattenDiagnosticMessageText(e.messageText, "\n")).join("\n"));
  const program = ts.createProgram({ rootNames: cfg.fileNames, options: cfg.options });
  const res = program.emit();
  if (res.emitSkipped) throw new Error("선언을 뽑지 못했다");
  for (const f of program.getSourceFiles()) {
    if (path.resolve(f.fileName).startsWith(IMPL) && f.fileName.endsWith(".d.ts")) {
      const to = path.join(DECL, path.relative(IMPL, f.fileName));
      fs.mkdirSync(path.dirname(to), { recursive: true });
      fs.copyFileSync(f.fileName, to);
    }
  }
  return { program };
}

/** 저장소 경로(src/…/x.js) → 낸 선언 경로 */
export const declOf = (jsRel) => path.join(DECL, jsRel.replace(/\.js$/, ".d.ts"));
