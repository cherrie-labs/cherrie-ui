// cherrie docs <부품> — 부품 짝 문서(에이전트용 마크다운)를 그대로 출력한다. 패키지에 든 파일을 읽는다.
import fs from "node:fs";
import path from "node:path";
import { CliError } from "./errors.mjs";
import { PACKAGE_ROOT, RUN } from "./paths.mjs";

export const DOCS_DIR = path.join(PACKAGE_ROOT, "examples", "sample-site", "system", "agents");

function names(sub) {
  const dir = path.join(DOCS_DIR, sub);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)).sort();
}

export function runDocs(args, io, docsDir = DOCS_DIR) {
  const [name] = args.positional;
  const components = names("components");
  if (!name) {
    io.out(`부품 이름을 준다. 예: ${RUN} docs Dialog`);
    io.out(`부품 ${components.length}개: ${components.join(" ")}`);
    return 0;
  }
  // 템플릿은 Template<이름> 으로 부른다(문서 사이트 주소와 같은 규칙)
  const isTemplate = name.startsWith("Template") && name.length > "Template".length;
  const sub = isTemplate ? "templates" : "components";
  const stem = isTemplate ? name.slice("Template".length) : name;
  const known = names(sub);
  const hit = known.includes(stem) ? stem : known.find((n) => n.toLowerCase() === stem.toLowerCase());
  if (!hit) {
    const near = known.filter((n) => n.toLowerCase().includes(stem.toLowerCase())).slice(0, 8);
    throw new CliError(`${name} 짝 문서가 없다.${near.length ? ` 비슷한 이름: ${near.join(" ")}` : ` 이름은 ${RUN} docs 로 본다`}`);
  }
  io.out(fs.readFileSync(path.join(docsDir, sub, `${hit}.md`), "utf8").replace(/\n$/, ""));
  return 0;
}
