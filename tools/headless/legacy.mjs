// 견주기 시험의 「옛 쪽」을 얼린 기준에서 낸다.
// 옛 쪽(옛 행동 스크립트로 도는 미리보기)은 작업 트리가 아니라 legacy.json 이 적은 태그의 파일이다.
// 그래서 작업 트리에서 src/js 의 옛 행동 스크립트와 옛 묶음(components/bundle.js 등)을 지워도 견줄 상대가 남는다.
//   태그의 파일은 `git archive` 로 git 폴더 안(<.git>/armatura-legacy/<커밋>/)에 한 번 풀어 두고 다시 쓴다.
//   작업 트리 밖이라 저장소를 훑는 검사(scripts/check_*.py)에 걸리지 않고, 같은 저장소의 워크트리들이 함께 쓴다.
//   시험 서버(serve.mjs)는 그 폴더를 /legacy/ 아래로 낸다: /legacy/components/Dialog/preview.html
//   기준을 옮기려면 새 태그를 달고 legacy.json 의 tag·commit 을 함께 바꾼다.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');

/** 옛 쪽 주소의 앞머리. 미리보기의 상대 주소(../standalone.js 등)가 모두 이 아래에서 풀린다 */
export const LEGACY_PREFIX = '/legacy';

/** @param {string} url 저장소 뿌리 기준 주소(/components/Dialog/preview.html) @returns {string} 얼린 기준에서 내는 주소 */
export const legacyUrl = url => LEGACY_PREFIX + url;

/** @param {string} pathname @returns {string | null} 옛 쪽 주소면 앞머리를 뗀 경로, 아니면 null */
export const legacyPath = pathname => (pathname.startsWith(`${LEGACY_PREFIX}/`) ? pathname.slice(LEGACY_PREFIX.length) : null);

/** @returns {Promise<{ tag: string, commit: string, paths: string[] }>} */
export async function legacyConfig() {
  return JSON.parse(await fs.readFile(path.join(here, 'legacy.json'), 'utf8'));
}

/** @param {string[]} args @returns {string} */
const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

/** @param {string} tag @returns {string | null} 태그가 가리키는 커밋. 이 저장소에 태그가 없으면 null */
function tagCommit(tag) {
  try { return git(['rev-parse', '--verify', '--quiet', `refs/tags/${tag}^{commit}`]); } catch { return null; }
}

/**
 * 태그가 가리키는 커밋을 구한다. 태그가 없으면(태그 없이 받은 저장소) 원격에서 그 태그만 받는다.
 * 태그가 legacy.json 의 commit 과 다르면 멈춘다(누가 태그를 옮기면 기준이 말없이 바뀐다).
 * @param {{ tag: string, commit: string }} config
 */
function resolveCommit({ tag, commit }) {
  let found = tagCommit(tag);
  if (!found) {
    try { git(['fetch', '--no-tags', 'origin', `refs/tags/${tag}:refs/tags/${tag}`]); } catch { /* 아래에서 알린다 */ }
    found = tagCommit(tag);
  }
  if (!found) throw new Error(`견줄 기준 태그 ${tag} 가 이 저장소에 없다. \`git fetch origin tag ${tag}\` 로 받는다`);
  if (found !== commit) throw new Error(`태그 ${tag} 가 ${found} 를 가리킨다. tools/headless/legacy.json 의 commit(${commit})과 다르다`);
  return found;
}

/**
 * 커밋의 파일을 폴더에 푼다. 여러 시험이 한꺼번에 풀어도 깨지지 않게 임시 폴더에 풀고 이름 바꾸기로 한 번에 둔다.
 * @param {string} commit @param {string[]} paths @param {string} dir 둘 자리
 */
async function extract(commit, paths, dir) {
  await fs.mkdir(path.dirname(dir), { recursive: true });
  const tmp = await fs.mkdtemp(`${dir}.tmp-`);
  try {
    const tar = execFileSync('git', ['archive', '--format=tar', commit, '--', ...paths], { cwd: root, maxBuffer: 1024 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    execFileSync('tar', ['-x', '-f', '-', '-C', tmp], { input: tar, stdio: ['pipe', 'ignore', 'pipe'] });
    try {
      await fs.rename(tmp, dir);
    } catch (e) {
      // 다른 시험이 먼저 두었다. 그쪽 것을 쓴다
      const code = /** @type {NodeJS.ErrnoException} */ (e).code;
      if (code !== 'ENOTEMPTY' && code !== 'EEXIST') throw e;
    }
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
}

/** @type {Promise<string> | null} */
let ready = null;

/**
 * 얼린 기준의 파일이 든 폴더. 없으면 태그에서 풀어 만든다. 한 프로세스에서 한 번만 한다.
 * @returns {Promise<string>} 옛 쪽 서버가 뿌리로 쓰는 폴더
 */
export function legacyRoot() {
  if (!ready) {
    ready = (async () => {
      const config = await legacyConfig();
      const commit = resolveCommit(config);
      const dir = path.join(path.resolve(root, git(['rev-parse', '--git-common-dir'])), 'armatura-legacy', commit);
      const exists = await fs.stat(dir).then(s => s.isDirectory(), () => false);
      if (!exists) await extract(commit, config.paths, dir);
      return dir;
    })();
  }
  return ready;
}
