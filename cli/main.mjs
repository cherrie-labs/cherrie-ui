// cherrie 명령 진입. 명령: init · add · update · migrate · docs (+ remove · list: 옛 install.sh 가 하던 일)
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "./args.mjs";
import { runBundle } from "./bundle.mjs";
import { runDocs } from "./docs.mjs";
import { CliError } from "./errors.mjs";
import { runInit } from "./init.mjs";
import { runMigrate } from "./migrate.mjs";
import { PACKAGE_ROOT, RUN } from "./paths.mjs";

const USAGE = `Cherrie — 쓰는 부품만 제품 폴더에 넣는 디자인 시스템 CLI

  cherrie init [--tailwind|--no-tailwind] [--react|--no-react] [--dir 폴더] [--force]
  cherrie add <부품…> [--icons a,b] [--min] [--dir 폴더] [--tag v0.2.N]
  cherrie update [--tag v0.2.N] [--from-armatura]
  cherrie migrate [경로…] [--dry-run] [--yes] [--prefix-all]
  cherrie docs <부품>
  cherrie remove <부품…> [--icons a,b]
  cherrie list

  init     프로젝트 종류에 맞는 시작 CSS(start.css)와 AGENTS.cherrie.md 를 넣는다
  add      부품을 더한다. 처음이면 폴더를 만든다. 고른 부품만 담은 cherrie.css·cherrie.js 를 만든다
  update   같은 부품을 새 판(또는 --tag 판)으로 다시 받는다
           --from-armatura 는 0.1 판 기록(armatura/armatura.json)의 부품 목록으로 cherrie/ 에 받고 옛 파일에 .bak 을 붙인다.
           제품 AGENTS.md·CLAUDE.md 의 armatura/AGENTS.armatura.md 줄도 cherrie/AGENTS.cherrie.md 로 고친다
  migrate  옛 Armatura 이름(ui-, --text, data-ui, @layer armatura)을 새 이름으로 바꾼다.
           바뀔 목록을 먼저 보이고 확인받은 뒤 고친다(--yes 는 묻지 않고 고친다, --dry-run 은 목록만)
  docs     부품 짝 문서를 터미널에 그대로 출력한다. 템플릿은 Template<이름>
  remove   부품이나 아이콘(--icons)을 빼고 다시 만든다
  list     받을 수 있는 부품 이름

  --icons  부품 미리보기 밖에서 더 쓰는 아이콘(data-icon 값), 쉼표로 가른다
  --min    주석 없는 압축판으로 받는다. 한 번 정하면 기록에 남는다
  --dir    넣을 폴더. 기본 cherrie
  --tag    받을 판. 처음 받을 때 없으면 가장 새 판이다
  --source 내려받는 대신 저장소 폴더에서 읽는다(환경 변수 CHERRIE_SOURCE)

부품 이름은 빈칸이나 쉼표로 가른다(Button Dialog 또는 Button,Dialog).
전역 설치(npm i -g @cherrie-labs/ui)가 없으면 cherrie 대신 ${RUN} 로 부른다(예: ${RUN} add Button).`;

const makeIo = () => ({
  stdin: process.stdin,
  stderr: process.stderr,
  out: (s = "") => process.stdout.write(`${s}\n`),
  err: (s = "") => process.stderr.write(`${s}\n`),
});

export async function main(argv, io = makeIo()) {
  const [cmd = "help", ...rest] = argv;
  try {
    const args = parseArgs(rest);
    if (cmd === "--version" || cmd === "-v" || args.version) {
      io.out(JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, "package.json"), "utf8")).version);
      return 0;
    }
    if (cmd === "help" || cmd === "--help" || cmd === "-h" || args.help) {
      io.out(USAGE);
      return 0;
    }
    switch (cmd) {
      case "init": return await runInit(args, io);
      case "add": case "update": case "remove": case "list": return await runBundle(cmd, args, io);
      case "migrate": return await runMigrate(args, io);
      case "docs": return runDocs(args, io);
      default:
        throw new CliError(`모르는 명령: ${cmd} (${RUN} help)`);
    }
  } catch (e) {
    if (e instanceof CliError) {
      io.err(`cherrie: ${e.message}`);
      return 1;
    }
    throw e;
  }
}
