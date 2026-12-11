// 패키지 꼴 검사: package.json 의 exports·bin 이 가리키는 파일이 있는지, files 에 든 폴더가 있는지 본다.
//
//   node cli/check-package.mjs            아직 없는 산출물(PENDING)은 알림만 하고 통과한다
//   node cli/check-package.mjs --strict   하나라도 없으면 실패한다(prepublishOnly 가 부른다. npm publish 전에 막는다)
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import path from "node:path";
import { PACKAGE_ROOT } from "./paths.mjs";

// 다른 작업이 빌드로 채우는 산출물. strict 가 아니면 없어도 된다.
// 지금은 없다: @cherrie-labs/ui/headless·@cherrie-labs/ui/react 가 가리키는 dist/headless·dist/react·dist/design 은 scripts/build_packages.mjs 가 만들어 커밋한다(docs/maintaining.md 「npm 패키지와 CLI」)
export const PENDING = [];

const pkg = JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, "package.json"), "utf8"));

function targets(value, out = []) {
  if (typeof value === "string") out.push(value);
  else if (value && typeof value === "object") Object.values(value).forEach((v) => targets(v, out));
  return out;
}

const exists = (rel) => fs.existsSync(path.join(PACKAGE_ROOT, rel));
const isPending = (rel) => PENDING.some((p) => rel.replace(/^\.\//, "").startsWith(p));

export function check({ strict }) {
  const missing = [];
  const pending = [];
  const consider = (rel, what) => {
    // 패턴 진입점("./react/*" → dist/react/entry/*.js): 그 폴더에 맞는 파일이 하나라도 있어야 한다
    if (rel.includes("*")) {
      const [dir, tail] = [path.dirname(rel), path.basename(rel).split("*")[1]];
      const any = exists(dir) && fs.readdirSync(path.join(PACKAGE_ROOT, dir)).some((f) => f.endsWith(tail));
      if (!any) missing.push(`${what}: ${rel}(맞는 파일이 없다)`);
      return;
    }
    if (exists(rel)) return;
    (!strict && isPending(rel) ? pending : missing).push(`${what}: ${rel}`);
  };
  for (const t of targets(pkg.exports)) consider(t.replace(/^\.\//, ""), "exports");
  for (const t of targets(pkg.bin)) consider(t, "bin");
  if (pkg.types) consider(pkg.types.replace(/^\.\//, ""), "types");
  for (const f of pkg.files) {
    if (f.includes("*")) continue;
    consider(f, "files");
  }
  if (pkg.version !== fs.readFileSync(path.join(PACKAGE_ROOT, "VERSION"), "utf8").trim() + ".0") {
    missing.push(`version: package.json ${pkg.version} 이 VERSION 파일과 맞지 않는다(VERSION + ".0")`);
  }
  return { missing, pending };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const strict = process.argv.includes("--strict");
  const { missing, pending } = check({ strict });
  for (const p of pending) console.log(`아직 없음(빌드가 채운다): ${p}`);
  for (const m of missing) console.error(`없음: ${m}`);
  if (missing.length) process.exit(1);
  console.log(`패키지 꼴 정상${pending.length ? `(산출물 ${pending.length}개는 아직 없음)` : ""}`);
}
