// capture.mjs 의 찍기 판정·기다리기 시험(고정 저장소, 실제 components 는 건드리지 않는다).
//   node tools/capture/test-capture-checks.mjs
// 양성: 찍기 직전에 다시 내려가는 쪽 → 'scroll', 그리기를 끝내지 못한 Mermaid 틀 → 'mermaid', 16,384px 보다 긴 쪽은 조각으로 찍어 이어도 반복이 없다.
// 음성: 앵커로 한 번 내려간 쪽은 맨 위로 되돌려 통과, 다 그린 Mermaid 틀은 통과, 열린 모달이 있는 쪽은 창 높이로 찍는다.
// 브라우저 디코딩 한계(2^26 = 67,108,864화소)보다 큰 그림: 1440 × 47,000px 쪽을 찍어 그림 판정·예시 틀 막대 판정·--compare 비교가 실패 없이 돈다.
// 기다리기(settle.mjs): 300ms 뒤에 그리는 쪽은 그린 뒤에 검사하고(고정 2초 없이), 반복 애니메이션이 도는 쪽은 2초 뒤 프레임을 찍는다.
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
  for (const name of ['capture.mjs', 'audit.mjs', 'images.mjs', 'layout-tokens.mjs', 'image-check.mjs', 'png.mjs', 'browser.mjs', 'settle.mjs', 'zindex.mjs']) await fs.copyFile(path.join(here, name), path.join(fixture, 'tools/capture', name));
  await fs.symlink(path.join(here, 'node_modules'), path.join(fixture, 'tools/capture/node_modules'));
  await fs.writeFile(path.join(fixture, 'tokens.css'), 'html{--cherrie-bg:white;--cherrie-text:black}');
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
    MermaidStuck: page(`<figure class="cherrie-mermaid" data-status="idle">그리는 중</figure>`),
    MermaidDrawn: page(`<figure class="cherrie-mermaid" data-status="drawn">그림</figure>`),
    // 16,384px 보다 긴 쪽: 조각으로 찍어 이어 반복이 없어야 한다
    Tall: page(tall(200)),
    // 브라우저가 한 장으로 디코딩하지 못하는 그림(1440 × 47,000 = 67,680,000화소 > 2^26). 맨 아래에 예시 틀 막대를 둬 그 자리의 잉크도 그림에서 읽게 한다
    VeryTall: page(`${tall(469)}<div class="cherrie-example" style="height:100px"><div class="cherrie-example__controls" style="display:inline-flex;gap:8px;padding:8px"><button>밝음</button><button>390</button></div></div>`),
    // 열린 모달: 창 높이로만 찍는다
    Modal: page(`${tall(30)}<dialog id="d"><p>열린 대화상자</p></dialog>`, `document.getElementById('d').showModal();`),
    // 서버 응답처럼 300ms 뒤에 그리는 쪽: 그린 뒤에 검사한다(넓은 줄이 overflow 로 잡힌다)
    LateData: page('<p>불러오는 중</p>', `setTimeout(() => { document.body.insertAdjacentHTML('beforeend', '<p style="width:3000px">늦게 온 줄</p>'); }, 300);`),
    // 반복 애니메이션: 2초 뒤 프레임을 찍는다
    Spinning: page('<div style="width:40px;height:40px;background:red;animation:s 1s linear infinite"></div><style>@keyframes s{to{transform:rotate(360deg)}}</style>'),
    // 데이터를 기다리는 동안만 도는 회전 표시: 조용해진 뒤에는 없으므로 2초를 기다리지 않는다
    LoadingThenDone: page('<div id="s" style="width:40px;height:40px;background:red;animation:s 1s linear infinite"></div><style>@keyframes s{to{transform:rotate(360deg)}}</style>', `setTimeout(() => { document.getElementById('s').remove(); }, 200);`),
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
  assert.equal(report.shots.serial, report.shots.browser !== 'headless-shell', '설치된 Chrome 일 때만 찍기를 한 줄로 세운다');
  for (const c of by('LateData')) {
    assert(c.failures.includes('overflow'), 'LateData 는 300ms 뒤 그린 넓은 줄로 overflow: ' + c.failures);
    assert(c.settle.ms >= 250 && c.settle.ms < 2000, 'LateData 기다림 ' + c.settle.ms);
  }
  for (const c of by('Spinning')) assert(c.settle.infinite && c.settle.ms >= 2000, 'Spinning 은 2초 뒤 프레임: ' + JSON.stringify(c.settle));
  for (const c of by('LoadingThenDone')) assert(!c.settle.infinite && c.settle.ms < 2000, 'LoadingThenDone 은 회전 표시가 사라지면 찍는다: ' + JSON.stringify(c.settle));
  // 아주 긴 쪽(1440px). 한 번 찍고, 그 결과와 견줘(--compare) 한 번 더 찍는다
  const runCapture = argv => new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [path.join(fixture, 'tools/capture/capture.mjs'), '--only', 'VeryTall', '--widths', '1440', '--jobs', '2', ...argv]);
    child.stdout.on('data', () => {}); child.stderr.on('data', b => process.stderr.write(b));
    child.on('error', reject); child.on('exit', resolve);
  });
  const big1 = path.join(fixture, 'big1'), big2 = path.join(fixture, 'big2');
  const codes = [await runCapture(['--out', big1]), await runCapture(['--out', big2, '--compare', big1])];
  for (const [i, dir] of [big1, big2].entries()) {
    const bigReport = JSON.parse(await fs.readFile(path.join(dir, 'report.json'), 'utf8'));
    assert.equal(bigReport.captures.length, 2);
    for (const c of bigReport.captures) {
      assert.deepEqual(c.failures, [], 'VeryTall ' + c.condition + ': ' + c.failures + ' ' + (c.captureError || ''));
      assert.deepEqual(c.imageSize, { width: 1440, height: 47000 });
      assert(c.imageSize.width * c.imageSize.height > 2 ** 26, '브라우저 디코딩 한계보다 큰 그림');
      assert.equal(c.imagePieces, 3);
      assert.equal(c.imageCheck.repeat, null);
      assert.equal(c.exampleControls.checked, 1, '맨 아래 예시 틀 막대를 그림에서 읽었다');
      assert.equal(c.exampleControls.missing, 0);
      if (i) {
        assert(!c.comparison.error, '비교: ' + c.comparison.error);
        assert.equal(c.comparison.totalPixels, 1440 * 47000);
        assert.equal(c.comparison.changed, false, '같은 쪽은 바뀌지 않음: ' + c.comparison.percent);
      } else assert.equal(c.comparison, null);
    }
  }
  assert.deepEqual(codes, [0, 0], 'VeryTall 1440 은 --compare 까지 실패 없이 끝난다');
  console.log('찍기 판정 시험 통과(scroll·mermaid 양성, 앵커·다 그린 틀 음성, 긴 쪽 조각 잇기, 디코딩 한계보다 큰 그림의 판정·비교, 모달 창 높이, 늦게 그린 쪽 기다리기, 반복 애니메이션 2초)');
} finally { await fs.rm(fixture, { recursive: true, force: true }); }
