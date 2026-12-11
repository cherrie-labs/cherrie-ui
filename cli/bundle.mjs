// add · remove · update · list — 고른 부품만 담은 cherrie.css·cherrie.js 한 쌍을 만든다(옛 install.sh 의 일).
// 받은 판과 부품은 <폴더>/cherrie.json 에 적고, 두 파일은 이 기록으로 처음부터 다시 만든다. 그래서 손으로 고치지 않는다.
import fs from "node:fs";
import path from "node:path";
import { CliError } from "./errors.mjs";
import { parseParts, resolve } from "./parts.mjs";
import { LOCAL_TAG, checkTag, latestTag, layerNameOf, openSource, textOf } from "./source.mjs";

export const DEFAULT_DIR = "cherrie";
const STATE = "cherrie.json";
const LEGACY_STATE = "armatura.json"; // 0.1 판 install.sh 가 남긴 기록
const LEGACY_FILES = ["armatura.css", "armatura.js", "armatura.json", "AGENTS.armatura.md"];
const AGENTS_CANDIDATES = ["dist/AGENTS.cherrie.md", "dist/AGENTS.armatura.md"];

export const words = (...lists) => [...new Set(lists.flat(Infinity).flatMap((x) => String(x ?? "").split(/[\s,]+/)).filter(Boolean))];

// ── 기록 ──
export function findDir(args) {
  if (args.dir) return args.dir;
  if (fs.existsSync(path.join(DEFAULT_DIR, STATE))) return DEFAULT_DIR;
  if (fs.existsSync(path.join("armatura", LEGACY_STATE))) return "armatura";
  return DEFAULT_DIR;
}

export function readState(dir) {
  for (const [name, legacy] of [[STATE, false], [LEGACY_STATE, true]]) {
    const file = path.join(dir, name);
    if (!fs.existsSync(file)) continue;
    let data;
    try {
      data = JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
      throw new CliError(`${file} 을(를) 읽지 못했다. JSON 이 아니다`);
    }
    return {
      legacy,
      tag: data.tag ?? "",
      min: data.min === true,
      components: words(data.components ?? []),
      icons: words(data.icons ?? []),
      project: data.project ?? null,
    };
  }
  return null;
}

const jsonList = (list) => `[${list.map((x) => JSON.stringify(x)).join(", ")}]`;
export function stateText({ tag, min, components, icons, project }) {
  const lines = [];
  if (tag) lines.push(`  "tag": ${JSON.stringify(tag)}`);
  lines.push(`  "min": ${min}`, `  "components": ${jsonList(components)}`, `  "icons": ${jsonList(icons)}`);
  if (project) lines.push(`  "project": ${JSON.stringify(project)}`);
  return `{\n${lines.join(",\n")}\n}\n`;
}

// ── 두 파일 만들기 ──
const stem = (f) => f.replace(/\.[^.]+$/, "");

/** 받을 파일을 모두 읽어 css·js·agents 글을 만든다. 하나라도 못 받으면 아무것도 쓰기 전에 실패한다. */
export async function build({ src, min, components, icons }) {
  const partsTxt = await textOf(src, "dist/parts.txt");
  const data = parseParts(partsTxt);
  const { ops, unknown, unknownIcons } = resolve(data, components, icons);
  if (unknown.length) throw new CliError(`없는 부품: ${unknown.join(" ")}(이름은 cherrie list)`);
  if (unknownIcons.length) throw new CliError(`없는 아이콘: ${unknownIcons.join(" ")}(이름은 문서 사이트 기초 > 아이콘)`);

  let layer = null;
  let css = "";
  let js = "";
  const addCss = async (rel, label) => { css += label ?? ""; css += (await textOf(src, rel)) + "\n"; };
  const addJs = async (rel, label) => { js += label ?? ""; js += (await textOf(src, rel)) + "\n"; };

  if (min) {
    await addCss("dist/parts/tokens.min.css");
  } else {
    await addCss("tokens.css");
    layer = layerNameOf(css);
    css += `\n@layer ${layer} {\n\n`;
  }
  for (const { kind, file } of ops) {
    if (kind === "css") {
      if (min) await addCss(`dist/parts/css/${stem(file)}.min.css`);
      else await addCss(`src/css/${file}`, `/* ── ${file} ── */\n`);
    } else if (kind === "js") {
      // 헤드리스 조각(h-*.js)은 빌드가 코어에서 만든 파일이라 src/js 에 원본이 없다. 원본으로 받아도 압축판을 쓴다
      if (min || file.startsWith("h-")) await addJs(`dist/parts/js/${stem(file)}.min.js`);
      else await addJs(`src/js/${file}`, `/* ── ${file} ── */\n`);
    } else if (kind === "icon") {
      await addJs(`dist/parts/icons/${file}.min.js`);
    } else {
      // 아이콘 실행 파일은 원본(src/js/01-icons.js)이 아이콘 전부를 품고 있어, 원본으로 받아도 자료를 뺀 압축판을 쓴다
      await addJs(`dist/parts/js/${stem(file)}.min.js`);
    }
  }
  if (!min) css += `} /* @layer ${layer} */\n`;
  const agents = await textOf(src, ...AGENTS_CANDIDATES);
  return { css, js, agents, layer };
}

function header(tag, min, components, icons) {
  const mode = min ? "압축판" : "원본";
  return `Cherrie @${tag} — cherrie add 로 받은 ${mode}. 손으로 고치지 않는다. 다시 만들기: cherrie update\n   부품: ${components.join(" ") || "없음"}\n   더한 아이콘: ${icons.join(" ") || "없음"}`;
}

const kb = (s) => `${(Buffer.byteLength(s) / 1024).toFixed(1)}KB`;

const LEGACY_HINT = (dir) => `${path.join(dir, LEGACY_STATE)}(0.1 판 기록)이 있다. 0.1 판 파일(armatura.css 등)은 지우지 않는다. `
  + "먼저 cherrie migrate <제품 폴더>로 제품 마크업을 새 이름으로 옮기고, 그다음 cherrie update --from-armatura 를 돈다. 옛 파일은 .bak 으로 남는다";

/** 0.1 판 파일을 .bak 으로 옮긴다(지우지 않는다). 같은 .bak 이 있으면 .bak.1, .bak.2 … */
function backupLegacy(dir) {
  const moved = [];
  for (const f of LEGACY_FILES) {
    const from = path.join(dir, f);
    if (!fs.existsSync(from)) continue;
    let to = `${from}.bak`;
    for (let i = 1; fs.existsSync(to); i++) to = `${from}.bak.${i}`;
    fs.renameSync(from, to);
    moved.push(path.basename(to));
  }
  return moved;
}

async function resolveSource(args, tagWanted) {
  const source = args.source ?? process.env.CHERRIE_SOURCE;
  if (source) return openSource({ source });
  return openSource({ tag: tagWanted ?? (await latestTag()) });
}

export async function runBundle(cmd, args, io) {
  if (args.tag) checkTag(args.tag);
  const legacyDir = findDir(args);
  const old = readState(legacyDir);
  const fromLegacy = Boolean(old?.legacy);
  if (fromLegacy && !(cmd === "update" && args.fromArmatura)) throw new CliError(LEGACY_HINT(legacyDir));
  if (args.fromArmatura && !fromLegacy) throw new CliError("--from-armatura 는 0.1 판 기록(armatura.json)이 있을 때만 쓴다");
  if (old?.tag && !fromLegacy) checkTag(old.tag, "기록된 판");
  // 0.1 기록에서 옮길 때는 새 폴더(기본 cherrie)에 만든다. 기록이 새 판이면 그 폴더에서 이어 간다
  const dir = fromLegacy ? (args.dir ?? DEFAULT_DIR) : legacyDir;
  if (fromLegacy && readState(dir) && !readState(dir).legacy) throw new CliError(`${dir} 에 이미 cherrie.json 이 있다. 그 폴더에서 cherrie update 를 돈다`);
  const names = words(args.positional);
  const iconsArg = words(args.icons);

  let tag;
  let components;
  let icons;
  let min;
  if (cmd === "add") {
    if (!names.length && !iconsArg.length) throw new CliError("더할 부품이 없다. 예: cherrie add Button Dialog");
    if (old?.tag && args.tag && args.tag !== old.tag) {
      throw new CliError(`이미 ${old.tag} 로 받았다. 판을 바꾸려면 update --tag ${args.tag}`);
    }
    tag = old?.tag || args.tag || null;
    components = words(old?.components ?? [], names);
    icons = words(old?.icons ?? [], iconsArg);
    min = args.min ?? old?.min ?? false;
  } else if (cmd === "remove") {
    if (!old?.tag) throw new CliError(`${path.join(dir, STATE)} 가 없다. 먼저 add 로 받는다`);
    if (!names.length && !iconsArg.length) throw new CliError("뺄 부품이 없다");
    tag = old.tag;
    for (const n of names) if (!old.components.includes(n)) io.err(`cherrie: ${n} 은(는) 받은 적이 없다`);
    components = old.components.filter((n) => !names.includes(n));
    icons = old.icons.filter((n) => !iconsArg.includes(n));
    if (!components.length && !icons.length) throw new CliError(`다 빼면 남는 부품이 없다. 폴더 ${dir} 를 지운다`);
    min = args.min ?? old.min;
  } else if (cmd === "update") {
    if (!old?.tag) throw new CliError(`${path.join(dir, STATE)} 가 없다. 먼저 add 로 받는다`);
    tag = args.tag || null; // 없으면 이 CLI 판의 가장 새 릴리스
    components = old.components;
    icons = old.icons;
    min = args.min ?? old.min;
  } else {
    tag = args.tag || old?.tag || null; // list
  }

  const source = args.source ?? process.env.CHERRIE_SOURCE;
  if (tag === LOCAL_TAG && !source) throw new CliError("저장소 폴더(--source)에서 받은 기록이다. 같은 --source 를 주거나 update --tag v0.2.N 으로 판을 정한다");
  const src = await resolveSource(args, tag);
  const recordedTag = source ? LOCAL_TAG : src.tag;

  if (cmd === "list") {
    const data = parseParts(await textOf(src, "dist/parts.txt"));
    io.out(`판 ${recordedTag} 에서 받을 수 있는 부품:`);
    for (const n of data.comps.keys()) io.out(`  ${n}`);
    return 0;
  }

  const built = await build({ src, min, components, icons });
  const head = `/* ${header(recordedTag, min, components, icons)} */\n`;

  fs.mkdirSync(dir, { recursive: true });
  const write = (name, text) => fs.writeFileSync(path.join(dir, name), text, "utf8");
  write("cherrie.css", head + built.css);
  write("cherrie.js", head + built.js);
  write("AGENTS.cherrie.md", built.agents);
  write(STATE, stateText({ tag: recordedTag, min, components, icons, project: old?.project ?? null }));
  const moved = fromLegacy ? backupLegacy(legacyDir) : [];

  const mode = min ? "압축판" : "원본";
  io.out(`Cherrie(${recordedTag})를 ${dir}/ 에 넣었다 (${mode} · CSS ${kb(head + built.css)} · JS ${kb(head + built.js)}${built.layer ? ` · 층 ${built.layer}` : ""})`);
  io.out(`  부품: ${components.join(" ") || "없음"}`);
  if (icons.length) io.out(`  더한 아이콘: ${icons.join(" ")}`);
  if (fromLegacy) {
    io.out(`  0.1 판 파일은 지우지 않고 ${legacyDir}/ 안에서 이름만 바꿨다: ${moved.join(" ")}`);
    io.out(`  화면의 링크를 ${dir}/cherrie.css · ${dir}/cherrie.js 로 바꾼다. 필요 없어지면 .bak 파일은 직접 지운다`);
  }
  if (!old?.tag) {
    io.out("");
    io.out("화면 <head> 에 넣을 줄(글꼴 두 줄 + 받은 두 파일):");
    io.out('  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">');
    io.out('  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap">');
    io.out(`  <link rel="stylesheet" href="${dir}/cherrie.css">`);
    io.out(`  <script src="${dir}/cherrie.js" defer></script>`);
    io.out("");
    io.out(`에이전트에게 맡기면 제품의 AGENTS.md(없으면 CLAUDE.md)에 「화면 규칙은 ${dir}/AGENTS.cherrie.md 를 따른다」를 더한다.`);
    io.out("부품 마크업은 cherrie docs <부품> 으로 본다.");
  }
  return 0;
}
