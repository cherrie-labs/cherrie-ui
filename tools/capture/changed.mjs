// --changed 의 선택 규칙. 바뀐 파일 목록(기준 브랜치와의 차이 + 커밋 안 된 변경)을 찍을 화면 이름으로 바꾼다.
// 전체로 가는 경우: 토큰(tokens.*, build_tokens), 모든 화면이 읽는 핵심 스크립트(src/js/00-core.js), 화면 검사기(tools/capture 의 audit·capture·layout-tokens·images·image-check·png·settle·browser).
// 그 밖에는 닿는 화면만:
//   components/<이름>/…            → 그 부품 미리보기
//   src/css/<이름>.css · src/js/NN-<이름>.js → 마크업에 cherrie-<이름> 이 나오는 부품 미리보기와 샘플 쪽
//   examples/sample-site/<사이트>/… → 그 사이트의 샘플 쪽 전부(shared/·샘플 폴더 바로 아래 파일은 샘플 전부)
//   examples/layouts/…             → 배치 조립법 쪽 전부(Layout-*)
// 만든 파일(components/bundle.*, dist/, system/assets/data.js·playground-data.js·playground-assets.js·parts-data.js 등)은 원천 변경을 따라오므로 보지 않는다.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const ALL = [
  [/^tokens\.(css|json)$/, '토큰'],
  [/^scripts\/(build_tokens|tokens_lib)\.py$/, '토큰 생성'],
  [/^src\/js\/00-core\.js$/, '핵심 스크립트'],
  [/^tools\/capture\/(audit|capture|layout-tokens|images|image-check|png|settle|browser)\.mjs$/, '화면 검사기'],
];
const GENERATED = [/^components\/bundle\./, /^dist\//, /^examples\/sample-site\/system\/assets\/(data|component-docs|playground-data|playground-assets|parts-data)\.js$/, /^examples\/sample-site\/system\/assets\/sample-thumbs\//, /^components\/[^/]+\/thumb/, /^src\/js\/01-icons\.js$/];

// 줄 앞 공백을 지우지 않는다: status --porcelain 은 「 M 경로」처럼 앞 두 칸이 상태라 지우면 경로 첫 글자가 잘린다
const git = (root, a) => execFileSync('git', ['-C', root, ...a], { encoding: 'utf8' }).split('\n').filter(l => l.trim());

export function changedFiles(root, base) {
  const committed = git(root, ['diff', '--name-only', `${base}...HEAD`]).map(l => l.trim());
  const working = git(root, ['status', '--porcelain', '--untracked-files=all']).map(l => l.slice(3).replace(/^.* -> /, ''));
  return [...new Set([...committed, ...working])].sort();
}

async function text(file) { try { return await fs.readFile(file, 'utf8'); } catch { return ''; } }

export async function selectChanged({ root, base, components, samples, files: given }) {
  const files = given || changedFiles(root, base);
  for (const f of files) for (const [rx, reason] of ALL) if (rx.test(f)) return { all: true, reason: `${reason}: ${f}`, files, names: [] };
  const picked = new Set();
  // 배치 조립법(/examples/layouts/)은 한 사이트로 친다
  const LAYOUTS = '/examples/layouts/';
  const siteOf = url => url.startsWith(LAYOUTS) ? '@layouts' : url.replace('/examples/sample-site/', '').split('/')[0];
  const siteDir = site => site === '@layouts' ? path.join(root, 'examples/layouts') : path.join(root, 'examples/sample-site', site);
  const sampleFile = url => path.join(root, url.split('?')[0]);
  const classes = new Set();
  for (const f of files) {
    if (GENERATED.some(rx => rx.test(f))) continue;
    let m;
    if ((m = /^components\/([^/]+)\//.exec(f)) && components.includes(m[1])) picked.add(m[1]);
    else if ((m = /^src\/css\/([a-z0-9-]+)\.css$/.exec(f)) || (m = /^src\/js\/\d+-([a-z0-9-]+)\.js$/.exec(f))) classes.add(m[1]);
    else if ((m = /^examples\/sample-site\/([^/]+)\//.exec(f))) {
      const site = m[1];
      for (const [name, s] of samples) if (site === 'shared' || siteOf(s.url) === site) picked.add(name);
    } else if (/^examples\/sample-site\/[^/]+$/.test(f)) { for (const [name, s] of samples) if (siteOf(s.url) !== '@layouts') picked.add(name); }
    else if (/^examples\/layouts\//.test(f)) { for (const [name, s] of samples) if (siteOf(s.url) === '@layouts') picked.add(name); }
  }
  if (classes.size) {
    // cherrie-<이름> 뒤에 글자·숫자가 이어지면 다른 부품이다(cherrie-card 와 cherrie-cards). __ · -- · 따옴표 · 공백은 같은 부품의 쓰임이다
    const rxs = [...classes].map(c => new RegExp(`\\bcherrie-${c}(?![a-z0-9]|-[a-z0-9])`));
    const uses = t => rxs.some(rx => rx.test(t));
    for (const c of components) if (uses(await text(path.join(root, 'components', c, 'preview.html')))) picked.add(c);
    const siteText = new Map();
    for (const [name, s] of samples) {
      const site = siteOf(s.url);
      if (!siteText.has(site)) {
        // 샘플 쪽은 스크립트가 마크업을 그리기도 하므로 사이트의 assets 스크립트까지 함께 본다
        let t = '';
        const dir = siteDir(site);
        for (const sub of ['', 'assets']) {
          let list = [];
          try { list = await fs.readdir(path.join(dir, sub)); } catch {}
          // 문서 사이트의 만든 데이터(data.js·component-docs.js·playground-data.js·playground-assets.js·parts-data.js)는 모든 부품 이름을 담고 있어 빼고 본다
          for (const f of list) if (/\.(html|js)$/.test(f) && !/^(data|component-docs|playground-data|playground-assets|parts-data)\.js$/.test(f)) t += await text(path.join(dir, sub, f));
        }
        siteText.set(site, t);
      }
      if (uses(await text(sampleFile(s.url))) || uses(siteText.get(site))) picked.add(name);
    }
  }
  return { all: false, files, names: [...picked].sort() };
}
