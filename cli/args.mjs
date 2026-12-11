// 명령줄 인자 읽기. 외부 의존 없이 쓴다.
import { CliError } from "./errors.mjs";
import { RUN } from "./paths.mjs";

const VALUE = { "--dir": "dir", "--tag": "tag", "--icons": "icons", "--source": "source", "--rules": "rules" };
const BOOL = {
  "--min": ["min", true], "--no-min": ["min", false],
  "--from-armatura": ["fromArmatura", true],
  "--yes": ["yes", true], "-y": ["yes", true],
  "--dry-run": ["dryRun", true],
  "--prefix-all": ["prefixAll", true],
  "--force": ["force", true],
  "--tailwind": ["tailwind", true], "--no-tailwind": ["tailwind", false],
  "--react": ["react", true], "--no-react": ["react", false],
  "--help": ["help", true], "-h": ["help", true],
  "--version": ["version", true], "-v": ["version", true],
};

export function parseArgs(argv) {
  const args = { positional: [], icons: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const eq = a.startsWith("--") ? a.indexOf("=") : -1;
    const flag = eq > 0 ? a.slice(0, eq) : a;
    if (flag in VALUE) {
      const value = eq > 0 ? a.slice(eq + 1) : argv[++i];
      if (value === undefined || (eq < 0 && value.startsWith("--"))) throw new CliError(`${flag} 뒤에 값이 없다`);
      if (VALUE[flag] === "icons") args.icons.push(value);
      else args[VALUE[flag]] = value;
    } else if (a in BOOL) {
      const [key, val] = BOOL[a];
      args[key] = val;
    } else if (a.startsWith("-") && a !== "-") {
      throw new CliError(`모르는 선택: ${a} (${RUN} help)`);
    } else {
      args.positional.push(a);
    }
  }
  return args;
}
