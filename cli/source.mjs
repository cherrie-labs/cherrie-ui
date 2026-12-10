// 부품 파일을 받는 곳. 기본은 판 태그의 jsDelivr 주소이고, --source(또는 CHERRIE_SOURCE)로 저장소 폴더를 주면 거기서 읽는다.
import fs from "node:fs";
import path from "node:path";
import { CliError } from "./errors.mjs";

export const REPO = process.env.CHERRIE_REPO || "yjun1806/armatura";
export const TAG_RE = /^v\d+\.\d+\.\d+$/;

export const LOCAL_TAG = "local";

async function getWithRetry(url, retries = 2) {
  let last;
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
      last = new Error(`HTTP ${res.status}`);
      if (res.status === 404) break;
    } catch (e) {
      last = e;
    }
  }
  throw last;
}

/** 저장소 안 경로의 글을 돌려주는 곳을 만든다. 없으면 null 을 돌려주는 try 와 실패하는 text 두 가지를 낸다. */
export function openSource({ source, tag }) {
  if (source) {
    const root = path.resolve(source);
    return {
      tag: LOCAL_TAG,
      root,
      async tryText(rel) {
        const file = path.join(root, rel);
        return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
      },
    };
  }
  return {
    tag,
    root: null,
    async tryText(rel) {
      try {
        const res = await getWithRetry(`https://cdn.jsdelivr.net/gh/${REPO}@${tag}/${rel}`);
        return await res.text();
      } catch {
        return null;
      }
    },
  };
}

/** 첫 번째로 있는 경로의 글. 경로가 모두 없으면 CliError */
export async function textOf(src, ...rels) {
  for (const rel of rels) {
    const text = await src.tryText(rel);
    if (text !== null) return text;
  }
  const where = src.root ? src.root : `판 ${src.tag}`;
  throw new CliError(`${rels[0]} 을(를) 받지 못했다(${where}). 판 이름과 인터넷 연결을 확인한다`);
}

/** 가장 새 판. CHERRIE_DEFAULT_TAG 가 있으면 그것이다(판을 찍어 올린 install.sh 껍데기가 넘긴다). 없으면 GitHub 릴리스를 묻는다 */
export async function latestTag() {
  const preset = process.env.CHERRIE_DEFAULT_TAG;
  if (preset) {
    if (!TAG_RE.test(preset)) throw new CliError(`CHERRIE_DEFAULT_TAG 는 v0.2.N 꼴이다: ${preset}`);
    return preset;
  }
  try {
    const res = await getWithRetry(`https://api.github.com/repos/${REPO}/releases/latest`, 1);
    const tag = (await res.json()).tag_name;
    if (typeof tag === "string" && TAG_RE.test(tag)) return tag;
  } catch {
    // 아래에서 알린다
  }
  throw new CliError("가장 새 판을 알아내지 못했다. --tag v0.2.N 으로 판을 준다");
}

/** 판 (주, 부). local 이면 저장소 VERSION 파일을 읽는다 */
export async function versionOf(src) {
  if (src.tag === LOCAL_TAG) {
    const v = (await textOf(src, "VERSION")).trim();
    const m = /^(\d+)\.(\d+)/.exec(v);
    if (!m) throw new CliError(`VERSION 을 읽지 못했다: ${v}`);
    return [Number(m[1]), Number(m[2])];
  }
  const m = /^v(\d+)\.(\d+)\./.exec(src.tag);
  return [Number(m[1]), Number(m[2])];
}

/** 부품 CSS 를 감쌀 층 이름. 0.1 판은 armatura, 0.2 부터 cherrie 다. 옛 판 파일과 섞여도 그 판의 이름을 쓴다. */
export function layerNameFor([major, minor]) {
  return major === 0 && minor < 2 ? "armatura" : "cherrie";
}
