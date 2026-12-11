// cherrie init — 프로젝트 종류를 받아 층 순서가 맞는 시작 CSS와 AGENTS.cherrie.md 를 넣는다.
import fs from "node:fs";
import path from "node:path";
import { DEFAULT_DIR, readState, stateText } from "./bundle.mjs";
import { CliError } from "./errors.mjs";
import { PACKAGE_ROOT, RUN } from "./paths.mjs";
import { canAsk, confirm } from "./prompt.mjs";

const PLAIN_START = (cssPath) => `/* Cherrie 시작 CSS. 층 순서를 맨 먼저 정한다: cherrie 가 아래, 앱(product)이 위다.
   앱 스타일은 @layer product 안에 쓴다. 층 밖에 쓴 스타일은 층 안의 것을 모두 이긴다. */
@layer cherrie, product;
@import url("${cssPath}");

@layer product {
  /* 앱 스타일 */
}
`;

const TAILWIND_START = `/* Cherrie + Tailwind v4 시작 CSS. 앱의 진입 CSS 맨 위에 둔다.
   층 순서는 import 순서로 정해진다: theme → base → cherrie → utilities. 그래서 유틸리티 클래스가 부품 모양을 이긴다.
   npm 패키지 @cherrie-labs/ui(npm i @cherrie-labs/ui)가 있어야 한다. 복사본(npx @cherrie-labs/ui add)을 쓰면 아래 두 줄 대신
   @import "./cherrie.css"; 를 쓴다. */
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "@cherrie-labs/ui/css";            /* 안에서 @layer cherrie */
@import "@cherrie-labs/ui/tailwind.css";   /* @theme: --cherrie-* 토큰을 bg-surface 등으로, 별칭 변형 cherrie-open: 등 */
@import "tailwindcss/utilities.css" layer(utilities);
`;

function readPackageJson() {
  try {
    const p = JSON.parse(fs.readFileSync("package.json", "utf8"));
    return { ...p.dependencies, ...p.devDependencies };
  } catch {
    return {};
  }
}

/** 플래그 > 물어서 받은 답 > package.json 에서 본 것 > false */
async function decide(flag, detected, question, io) {
  if (flag !== undefined) return { value: flag, how: "플래그" };
  if (canAsk(io)) return { value: (await confirm(question, io, detected)) ?? detected, how: "답" };
  return { value: detected, how: detected ? "package.json 에서 감지" : "기본값" };
}

export async function runInit(args, io) {
  const dir = args.dir ?? DEFAULT_DIR;
  const deps = readPackageJson();
  const tailwind = await decide(args.tailwind, "tailwindcss" in deps, "Tailwind(v4)를 쓰나요?", io);
  const react = await decide(args.react, "react" in deps, "React 를 쓰나요?", io);

  const agentsSrc = ["AGENTS.cherrie.md", "AGENTS.armatura.md"]
    .map((n) => path.join(PACKAGE_ROOT, "dist", n))
    .find((f) => fs.existsSync(f));
  if (!agentsSrc) throw new CliError("패키지에 규칙 요약(dist/AGENTS.cherrie.md)이 없다");

  const old = readState(dir);
  fs.mkdirSync(dir, { recursive: true });
  const put = (name, text) => {
    const file = path.join(dir, name);
    if (fs.existsSync(file) && !args.force) {
      io.out(`  건너뜀(이미 있다, 덮어쓰려면 --force): ${file}`);
      return;
    }
    fs.writeFileSync(file, text, "utf8");
    io.out(`  만듦: ${file}`);
  };

  io.out(`Cherrie 를 ${dir}/ 에 준비한다 (Tailwind ${tailwind.value ? "예" : "아니오"}: ${tailwind.how} · React ${react.value ? "예" : "아니오"}: ${react.how})`);
  put("start.css", tailwind.value ? TAILWIND_START : PLAIN_START("./cherrie.css"));
  put("AGENTS.cherrie.md", fs.readFileSync(agentsSrc, "utf8"));
  const project = { tailwind: tailwind.value, react: react.value };
  if (!old) {
    fs.writeFileSync(path.join(dir, "cherrie.json"), stateText({ tag: "", min: false, components: [], icons: [], project }), "utf8");
    io.out(`  만듦: ${path.join(dir, "cherrie.json")}`);
  }

  io.out("");
  io.out("다음 순서");
  let n = 1;
  const step = (s) => io.out(`  ${n++}. ${s}`);
  if (tailwind.value || react.value) {
    step(`npm i @cherrie-labs/ui${react.value ? " react react-dom" : ""}`);
  }
  if (!tailwind.value) step(`${RUN} add Button Dialog   (쓰는 부품만 cherrie.css·cherrie.js 로 받는다)`);
  step(`${dir}/start.css 를 앱 진입 CSS 로 불러오거나 그 내용을 진입 CSS 맨 위에 옮긴다`);
  step(`제품의 AGENTS.md(없으면 CLAUDE.md)에 「화면 규칙은 ${dir}/AGENTS.cherrie.md 를 따른다」를 더한다`);
  step(`부품 마크업은 ${RUN} docs <부품> 으로 본다`);
  return 0;
}
