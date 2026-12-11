// 부품 파일을 받는 곳. 기본은 판 태그의 jsDelivr 주소이고, --source(또는 CHERRIE_SOURCE)로 저장소 폴더를 주면 거기서 읽는다.
import fs from "node:fs";
import path from "node:path";
import { CliError } from "./errors.mjs";
import { PACKAGE_ROOT } from "./paths.mjs";

export const REPO = process.env.CHERRIE_REPO || "cherrie-labs/cherrie-ui";
export const TAG_RE = /^v\d+\.\d+\.\d+$/;
export const LOCAL_TAG = "local";

/** 이 CLI 가 받는 판의 주·부(패키지 판에서). 0.2.0 이면 "0.2" */
export const PACKAGE_LINE = JSON.parse(fs.readFileSync(path.join(PACKAGE_ROOT, "package.json"), "utf8")).version.split(".").slice(0, 2).join(".");

const lineOf = (tag) => tag.slice(1).split(".").slice(0, 2).join(".");

/** 태그가 꼴에 맞고 이 CLI 의 판(PACKAGE_LINE)인지 본다. local 은 통과한다. */
export function checkTag(tag, what = "판") {
  if (tag === LOCAL_TAG) return;
  if (!TAG_RE.test(tag)) throw new CliError(`${what}은 v${PACKAGE_LINE}.N 꼴이다: ${tag}`);
  if (lineOf(tag) !== PACKAGE_LINE) {
    throw new CliError(`${tag} 는 이 CLI 가 받는 판(${PACKAGE_LINE})이 아니다. 0.1 판 파일(armatura.css)이 필요하면 옛 install.sh 의 0.1 판(--tag ${tag})을 쓴다`);
  }
}

/** 릴리스 태그 이름들에서 이 CLI 판(PACKAGE_LINE)의 가장 큰 N 을 고른다 */
export function pickLatest(tagNames) {
  const mine = tagNames
    .filter((t) => typeof t === "string" && TAG_RE.test(t) && lineOf(t) === PACKAGE_LINE)
    .sort((a, b) => Number(a.split(".")[2]) - Number(b.split(".")[2]));
  if (!mine.length) {
    throw new CliError(`v${PACKAGE_LINE}.N 릴리스가 아직 없다. 판이 나온 뒤에 쓰거나 --source 로 저장소 폴더를 준다`);
  }
  return mine[mine.length - 1];
}

async function get(url, retries = 2) {
  let last;
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok || res.status === 404) return res;
      last = `HTTP ${res.status}`;
    } catch (e) {
      last = e.message ?? String(e);
    }
  }
  throw new CliError(`네트워크 오류로 받지 못했다(${last}): ${url}`);
}

/** 저장소 안 경로의 글을 돌려주는 곳을 만든다. tryText 는 없으면(404) null, 네트워크가 실패하면 CliError 다. */
export function openSource({ source, tag }) {
  if (source) {
    const root = path.resolve(source);
    return {
      tag: LOCAL_TAG,
      root,
      async tryText(rel) {
        const file = path.resolve(root, rel);
        if (file !== root && !file.startsWith(root + path.sep)) return null; // 폴더 밖은 읽지 않는다
        return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
      },
    };
  }
  return {
    tag,
    root: null,
    async tryText(rel) {
      const res = await get(`https://cdn.jsdelivr.net/gh/${REPO}@${tag}/${rel}`);
      return res.status === 404 ? null : await res.text();
    },
  };
}

/** 첫 번째로 있는 경로의 글. 모두 없으면(404) CliError, 네트워크가 실패하면 그 오류 */
export async function textOf(src, ...rels) {
  for (const rel of rels) {
    const text = await src.tryText(rel);
    if (text !== null) return text;
  }
  const where = src.root ? src.root : `판 ${src.tag}`;
  throw new CliError(`${rels.join(" 또는 ")} 이(가) 그 판에 없다(${where})`);
}

/** 가장 새 판. CHERRIE_DEFAULT_TAG 가 있으면 그것이다(판을 찍어 올린 install.sh 껍데기가 넘긴다). 없으면 GitHub 릴리스에서 이 CLI 판의 가장 큰 N 이다 */
export async function latestTag() {
  const preset = process.env.CHERRIE_DEFAULT_TAG;
  if (preset) {
    checkTag(preset, "CHERRIE_DEFAULT_TAG");
    return preset;
  }
  const res = await get(`https://api.github.com/repos/${REPO}/releases?per_page=100`, 1);
  if (res.status === 404) throw new CliError(`릴리스 목록을 찾지 못했다(${REPO}). --tag v${PACKAGE_LINE}.N 으로 판을 준다`);
  return pickLatest((await res.json()).map((r) => r.tag_name));
}

/** 부품 CSS 를 감쌀 층 이름. 받은 판의 tokens.css 가 `@layer <이름> {` 줄로 정한다(0.1 은 armatura, 0.2 는 cherrie). 옛 판 파일과 섞여도 그 판의 이름을 쓴다. */
export function layerNameOf(tokensCss) {
  const m = /^@layer ([A-Za-z][A-Za-z0-9_-]*) *\{/m.exec(tokensCss);
  if (!m) throw new CliError("받은 tokens.css 에서 @layer 이름을 읽지 못했다");
  return m[1];
}
