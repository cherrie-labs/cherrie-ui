// capture.mjs 의 찍기 판정 시험(고정 저장소, 실제 components 는 건드리지 않는다).
//   node tools/capture/test-capture-checks.mjs
// 양성: 찍기 직전에 다시 내려가는 쪽 → 'scroll', 그리기를 끝내지 못한 Mermaid 틀 → 'mermaid', 16,384px 보다 긴 쪽은 조각으로 찍어 이어도 반복이 없다.
// 음성: 앵커로 한 번 내려간 쪽은 맨 위로 되돌려 통과, 다 그린 Mermaid 틀은 통과, 열린 모달이 있는 쪽은 창 높이로 찍는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixture = await fs.mkdtemp(path.join(os.tmpdir(), 'armatura-capture-checks-'));
const page = (body, script = '') => `<!doctype html><html><head><style>body{margin:0;font:16px/24px sans-serif}</style></head><body>${body}<script>${script}</script></body></html>`;
const tall = n => Array.from({ length: n }, (_, i) => `<p style="margin:0;height:100px">줄 ${i + 1}</p>`).join('');
try {
  await fs.mkdir(path.join(fixture, 'tools/capture'), { recursive: true });
  for (const name of ['capture.mjs', 'audit.mjs', 'images.mjs', 'layout-tokens.mjs', 'image-check.mjs', 'png.mjs', 'browser.mjs']) await fs.copyFile(path.join(here, name), path.join(fixture, 'tools/capture', name));
  await fs.symlink(path.join(here, 'node_modules'), path.join(fixture, 'tools/capture/node_modules'));
  await fs.writeFile(path.join(fixture, 'tokens.css'), 'html{--bg:white;--text:black}');
  await fs.mkdir(path.join(fixture, 'components'), { recursive: true });
  await fs.writeFile(path.join(fixture, 'components/bundle.css'), 'body{margin:0}');
  await fs.writeFile(path.join(fixture, 'components/bundle.js'), '');
  await fs.writeFile(path.join(fixture, 'tokens.json'), JSON.stringify({ size: { tokens: [{ name: 'control-md', value: '40px' }] }, spacing: { tokens: [0, 4, 8, 16].map(n => ({ name: 'space-' + n, value: n + 'px' })) } }));
  const fixtures = {
    // 앵커로 한 번 내려간 쪽: 찍기 전에 맨 위로 되돌린다
    Anchored: page(`${tall(30)}<h2 id="end">끝</h2>`, `location.hash = '#end';`),
    // 계속 다시 내려가는 쪽: 되돌려도 찍을 때 scrollY 가 0 이 아니다
    Drifting: page(tall(30), `setInterval(() => scrollTo(0, 400), 5);`),
    // 그리기를 끝내지 못한 Mermaid 틀(뼈대 남음)과 다 그린 틀
    MermaidStuck: page(`<figure class="ui-mermaid" data-state="idle">그리는 중</figure>`),
    MermaidDrawn: page(`<figure class="ui-mermaid" data-state="drawn">그림</figure>`),
    // 16,384px 보다 긴 쪽: 조각으로 찍어 이어 반복이 없어야 한다
    Tall: page(tall(200)),
    // 열린 모달: 창 높이로만 찍는다
    Modal: page(`${tall(30)}<dialog id="d"><p>열린 대화상자</p></dialog>`, `document.getElementById('d').showModal();`),
  };
  for (const [name, html] of Object.entries(fixtures)) {
    await fs.mkdir(path.join(fixture, 'components', name), { recursive: true });
    await fs.writeFile(path.join(fixture, 'components', name, 'preview.html'), html);
  }
  const out = path.join(fixture, 'out');
  const code = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(fixture, 'tools/capture/capture.mjs'), '--widths', '390', '--jobs', '3', '--out', out]);
    child.stdout.on('data', () => {}); child.stderr.on('data', b => process.stderr.write(b));
    child.on('error', reject); child.on('exit', resolve);
  });
  assert.equal(code, 1, '실패가 있으면 종료 코드 1');
  const report = JSON.parse(await fs.readFile(path.join(out, 'report.json'), 'utf8'));
  const by = name => report.captures.filter(c => c.component === name);
  for (const c of by('Anchored')) { assert(!c.failures.includes('scroll'), 'Anchored ' + c.failures); assert.deepEqual(c.imageCheck.scroll[0], { x: 0, y: 0, main: 0 }); }
  for (const c of by('Drifting')) assert(c.failures.includes('scroll'), 'Drifting 은 scroll 실패: ' + c.failures);
  for (const c of by('MermaidStuck')) { assert(c.failures.includes('mermaid'), 'MermaidStuck: ' + c.failures); assert.equal(c.mermaid.pending, 1); }
  for (const c of by('MermaidDrawn')) assert(!c.failures.includes('mermaid'), 'MermaidDrawn: ' + c.failures);
  for (const c of by('Tall')) {
    assert.equal(c.imageSize.height, 20000, 'Tall 전체 높이');
    assert.equal(c.imagePieces, 2, 'Tall 은 두 조각');
    assert(!c.failures.includes('image-repeat') && !c.failures.includes('image-width'), 'Tall: ' + c.failures);
  }
  for (const c of by('Modal')) {
    assert.equal(c.shot.mode, 'viewport', 'Modal 은 창 높이로');
    assert.deepEqual(c.imageSize, { width: 390, height: 844 });
  }
  console.log('찍기 판정 시험 통과(scroll·mermaid 양성, 앵커·다 그린 틀 음성, 긴 쪽 조각 잇기, 모달 창 높이)');
} finally { await fs.rm(fixture, { recursive: true, force: true }); }
