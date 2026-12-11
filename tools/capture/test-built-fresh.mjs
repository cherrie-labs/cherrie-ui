// 만든 파일이 소스와 맞는지 본다(문서 사이트 쪽 HTML 의 겉 틀 뼈대 포함). 소스(src/css·src/js·components/*·README.md·copy.md …)를 고치고 빌드를 빠뜨리면
// 부품 묶음(components/bundle.*)·배포본(dist/)·문서 사이트 데이터(system/assets/*.js)가 낡은 채로 남는다(2026-12-08, README 조사 규칙과 부품 쓰는 곳 목록이 문서 사이트에 빠진 채 올라갈 뻔했다).
// 빌드 셋을 다시 돌려 만든 파일이 한 글자라도 바뀌면 실패한다. 끝나면 원래 내용으로 되돌려 작업 폴더를 바꾸지 않는다.
//   node tools/capture/test-built-fresh.mjs
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const BUILT = [
  'components/bundle.css', 'components/bundle.js',
  'dist/armatura.css', 'dist/armatura.js', 'dist/armatura.min.css', 'dist/armatura.min.js', 'dist/components.json', 'dist/parts.json', 'dist/AGENTS.armatura.md', 'dist/tailwind.css',
  'examples/sample-site/system/assets/data.js', 'examples/sample-site/system/assets/component-docs.js', 'examples/sample-site/system/assets/playground-data.js', 'examples/sample-site/system/assets/playground-assets.js', 'examples/sample-site/system/assets/parts-data.js'
];
const BUILDS = ['scripts/build_bundle.py', 'scripts/build_dist.py', 'scripts/build_tailwind.py', 'examples/sample-site/system/build.py'];
// 부위 대응표(src/partmap/*.json)에서 만드는 파일: 디자인 묶음의 대응표·아이콘, 스타일 입힌 React·Vue 부품(scripts/gen/build.mjs).
// 생성물을 손으로 고치면 여기서 실패한다(손 수정 0 을 지킨다). 폴더째 쓰므로 새로 생기거나 사라진 파일도 목록으로 견준다
// 그 뒤에 npm 패키지의 값 진입점(dist/headless · dist/react · dist/design)을 다시 만든다(scripts/build_packages.mjs. 생성 부품을 읽으므로 생성기 다음이다)
const NODE_BUILDS = ['scripts/gen/build.mjs', 'scripts/build_packages.mjs'];
const GEN_DIRS = ['src/react', 'src/vue', 'src/design/classes'];
const genFiles = async () => (await Promise.all(GEN_DIRS.map(async d => (await fs.readdir(path.join(root, d)).catch(() => [])).map(f => `${d}/${f}`)))).flat().sort();
const genBefore = await genFiles();
// 코어 명세의 타입(spec-types.d.ts)과 index.d.ts 의 명세 선언 줄도 생성기(scripts/gen/spec-types.mjs)가 쓴다
BUILT.push('src/design/partmap.js', 'src/design/icons.js', 'src/headless/core/spec-types.d.ts', 'src/headless/core/index.d.ts', ...genBefore);
// 문서 사이트 쪽 HTML 의 겉 틀 뼈대(build.py 의 shell.py 가 다시 쓴다). 컴포넌트를 더하고 빌드를 빠뜨리면 정적 탐색이 낡는다
const SYS = 'examples/sample-site/system';
// theme-preview.html 처럼 틀이 없는 쪽도 <head> 의 짝 문서 링크는 빌드가 쓴다
for (const f of (await fs.readdir(path.join(root, SYS))).sort()) if (f.endsWith('.html')) BUILT.push(`${SYS}/${f}`);
// 문서 사이트 밖 HTML 의 <head> 짝 문서 링크(agents.py 의 write_heads): 부품 미리보기, 샘플 사이트의 쪽, 저장소 첫 주소와 샘플 묶음 첫 주소
const marked = async rel => (await fs.readFile(path.join(root, rel), 'utf8').catch(() => '')).includes('<!-- 에이전트용 짝 문서 -->');
for (const n of (await fs.readdir(path.join(root, 'components'))).sort()) if (await marked(`components/${n}/preview.html`)) BUILT.push(`components/${n}/preview.html`);
for (const d of (await fs.readdir(path.join(root, 'examples/sample-site'), { withFileTypes: true })).filter(e => e.isDirectory() && e.name !== 'system').map(e => e.name).sort())
  for (const f of (await fs.readdir(path.join(root, 'examples/sample-site', d))).sort()) if (f.endsWith('.html') && await marked(`examples/sample-site/${d}/${f}`)) BUILT.push(`examples/sample-site/${d}/${f}`);
BUILT.push('index.html', 'examples/sample-site/index.html');
// 에이전트용 짝 문서(agents/**/*.md)·llms.txt 둘·루트 AGENTS.md 와 skills/armatura/SKILL.md 의 주소 규칙 표(build.py 의 agents.py 가 쓴다).
// 컴포넌트를 더하거나 README 를 고치고 빌드를 빠뜨리면 에이전트가 낡은 마크업을 옮긴다. 짝 문서는 빌드가 새로 만들거나 지운 파일도 잡도록 목록을 견준다
// 부품별 압축 파일(dist/parts/**). build_dist.py 가 폴더째 새로 쓰므로 지운 원천의 파일도 목록 비교로 잡는다
const partFiles = async () => (await fs.readdir(path.join(root, 'dist/parts'), { recursive: true })).filter(f => /\.(css|js)$/.test(f)).map(f => `dist/parts/${f.split(path.sep).join('/')}`).sort();
const partsBefore = await partFiles();
BUILT.push(...partsBefore);
// 패키지 진입점의 파일(dist/headless · dist/react · dist/design). build_packages.mjs 가 폴더째 새로 쓴다
const pkgFiles = async () => (await Promise.all(['headless', 'react', 'design'].map(async d => (await fs.readdir(path.join(root, 'dist', d), { recursive: true, withFileTypes: true }).catch(() => []))
  .filter(e => e.isFile()).map(e => path.relative(root, path.join(e.parentPath, e.name)).split(path.sep).join('/'))))).flat().sort();
const pkgBefore = await pkgFiles();
BUILT.push(...pkgBefore);
const agentFiles = async () => (await fs.readdir(path.join(root, SYS, 'agents'), { recursive: true })).filter(f => f.endsWith('.md')).map(f => `${SYS}/agents/${f.split(path.sep).join('/')}`).sort();
const agentsBefore = await agentFiles();
BUILT.push(...agentsBefore, 'llms.txt', `${SYS}/llms.txt`, 'AGENTS.md', 'skills/armatura/SKILL.md');

const read = async () => Object.fromEntries(await Promise.all(BUILT.map(async f => [f, await fs.readFile(path.join(root, f), 'utf8').catch(() => null)])));
// 두 스냅숏에서 내용이 다른 파일 이름
const stale = (before, after) => BUILT.filter(f => before[f] !== after[f]);

const before = await read();
// 양성·음성: 비교 함수가 한 글자 차이를 잡고, 같은 내용은 넘긴다
assert.deepEqual(stale(before, { ...before }), [], '같은 내용인데 다르다고 했다');
assert.deepEqual(stale(before, { ...before, 'examples/sample-site/system/assets/data.js': before['examples/sample-site/system/assets/data.js'] + ' ' }), ['examples/sample-site/system/assets/data.js'], '한 글자 차이를 못 잡았다');

let after, agentsAfter, partsAfter, genAfter, pkgAfter;
try {
  for (const b of BUILDS) execFileSync('python3', [path.join(root, b)], { cwd: root, stdio: 'pipe' });
  for (const b of NODE_BUILDS) execFileSync(process.execPath, [path.join(root, b)], { cwd: root, stdio: 'pipe' });
  after = await read();
  agentsAfter = await agentFiles();
  partsAfter = await partFiles();
  genAfter = await genFiles();
  pkgAfter = await pkgFiles();
} finally {
  for (const f of BUILT) if (before[f] !== null) await fs.writeFile(path.join(root, f), before[f]);
  // 빌드가 새로 만든 짝 문서는 지워 작업 폴더를 그대로 둔다
  for (const f of [...(agentsAfter || []), ...(partsAfter || []), ...(genAfter || []), ...(pkgAfter || [])]) if (!agentsBefore.includes(f) && !partsBefore.includes(f) && !genBefore.includes(f) && !pkgBefore.includes(f)) await fs.rm(path.join(root, f));
}
const changed = [...stale(before, after), ...(agentsAfter || []).filter(f => !agentsBefore.includes(f)), ...(partsAfter || []).filter(f => !partsBefore.includes(f)), ...(genAfter || []).filter(f => !genBefore.includes(f)), ...(pkgAfter || []).filter(f => !pkgBefore.includes(f))];
assert.deepEqual(changed, [], `만든 파일이 소스보다 낡았다. python3 ${BUILDS.join(' && python3 ')} && node ${NODE_BUILDS.join(' && node ')} 를 돌리고 함께 커밋한다`);
console.log(`test-built-fresh: 만든 파일 ${BUILT.length}개가 소스와 맞음, 비교 시험 둘 통과`);
