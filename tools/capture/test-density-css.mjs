// 밀도 블록 시험. tokens.css 만 넣은 쪽(1200px)에서 역할 토큰의 계산값을 잰다(python3 scripts/build_tokens.py 먼저).
// 뜨는 면은 가장 가까운 data-density 조상이 spacious 일 때만 regular 로 그리고, 자기 data-density 를 존중하는지 본다.
// 섬이 쪽 여백 역할(page-gutter · page-pad-*)을 다시 선언하지 않고 바깥 값을 물려받는지, 읽는 쪽 틀 블록이 글자 역할을 바꿔 끼우는지 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const doc = (density, body) => `<!doctype html><html${density ? ` data-density="${density}"` : ''}><head><style>${tokens}</style></head><body>${body}</body></html>`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const read = (id, names) => page.evaluate(([id, names]) => {
    const cs = getComputedStyle(document.getElementById(id));
    return Object.fromEntries(names.map(n => [n, cs.getPropertyValue(n).trim()]));
  }, [id, names]);
  const ROLES = ['--cherrie-gap-block', '--cherrie-control-h', '--cherrie-band-pad'];

  // 뜨는 면
  await page.setContent(doc('compact', `<section data-density="spacious"><div class="cherrie-popover" id="in-spacious-island"></div></section>
    <div class="cherrie-popover" id="in-compact-site"></div>`));
  assert.deepEqual(await read('in-spacious-island', ROLES), { '--cherrie-gap-block': '16px', '--cherrie-control-h': '40px', '--cherrie-band-pad': '64px' },
    'compact 사이트 안 spacious 섬의 팝오버는 regular 값이다');
  assert.deepEqual(await read('in-compact-site', ROLES), { '--cherrie-gap-block': '12px', '--cherrie-control-h': '32px', '--cherrie-band-pad': '48px' },
    'compact 사이트의 팝오버는 compact 그대로다');

  await page.setContent(doc('spacious', `<div class="cherrie-dialog" id="plain"></div><div class="cherrie-dialog" data-density="compact" id="own-compact"></div>
    <section data-density="compact"><div class="cherrie-popover" id="in-compact-island"></div></section>
    <section data-density="regular"><div class="cherrie-menu" id="in-regular-island"></div></section>
    <div class="cherrie-card" id="not-floating"></div>`));
  assert.deepEqual(await read('plain', ROLES), { '--cherrie-gap-block': '16px', '--cherrie-control-h': '40px', '--cherrie-band-pad': '64px' }, 'spacious 사이트의 대화상자는 regular 값이다');
  assert.deepEqual(await read('own-compact', ROLES), { '--cherrie-gap-block': '12px', '--cherrie-control-h': '32px', '--cherrie-band-pad': '48px' }, '자기 data-density="compact" 를 단 대화상자는 compact 값이다');
  assert.deepEqual(await read('in-compact-island', ROLES), { '--cherrie-gap-block': '12px', '--cherrie-control-h': '32px', '--cherrie-band-pad': '48px' }, 'spacious 안 compact 섬의 팝오버는 compact 값이다');
  assert.equal((await read('in-regular-island', ['--cherrie-gap-block']))['--cherrie-gap-block'], '16px', 'spacious 안 regular 섬의 메뉴는 regular 값이다');
  assert.equal((await read('not-floating', ['--cherrie-gap-block']))['--cherrie-gap-block'], '24px', '뜨는 면이 아닌 상자는 spacious 값이다');
  console.log('PASS: 뜨는 면은 가장 가까운 밀도 조상과 자기 속성을 따른다');

  // 섬과 쪽 여백 역할
  const PAGE = ['--cherrie-page-gutter', '--cherrie-page-pad-top', '--cherrie-page-pad-bottom', '--cherrie-pad-box-inline'];
  await page.setContent(doc('', `<div id="container" style="--cherrie-page-gutter: 24px; --cherrie-page-pad-top: 7px; --cherrie-page-pad-bottom: 9px">
      <section data-density="compact" id="island"></section>
    </div>
    <main class="cherrie-page" data-density="spacious" id="page"></main>`));
  assert.deepEqual(await read('island', PAGE), { '--cherrie-page-gutter': '24px', '--cherrie-page-pad-top': '7px', '--cherrie-page-pad-bottom': '9px', '--cherrie-pad-box-inline': '20px' },
    '섬은 쪽 여백 역할을 바깥에서 물려받고, 상자 여백은 섬 값을 쓴다');
  assert.deepEqual(await read('page', PAGE), { '--cherrie-page-gutter': '32px', '--cherrie-page-pad-top': '48px', '--cherrie-page-pad-bottom': '64px', '--cherrie-pad-box-inline': '24px' },
    '.cherrie-page 에 단 data-density 는 쪽 여백 역할까지 바꾼다');
  await page.setContent(doc('compact', '<div id="probe"></div>'));
  assert.deepEqual(await read('probe', ['--cherrie-page-gutter', '--cherrie-page-pad-top']), { '--cherrie-page-gutter': '24px', '--cherrie-page-pad-top': '24px' }, 'html 의 compact 는 쪽 여백 역할을 바꾼다');
  console.log('PASS: 섬은 쪽 여백 역할을 다시 선언하지 않는다');

  // 읽는 쪽 틀
  const TYPE = ['--cherrie-copy-lead-size', '--cherrie-copy-cell-size', '--cherrie-heading-section-size'];
  await page.setContent(doc('', `<main class="cherrie-page" data-frame="read" id="read"></main><main class="cherrie-page" id="content"></main>`));
  assert.deepEqual(await read('read', TYPE), { '--cherrie-copy-lead-size': '16px', '--cherrie-copy-cell-size': '14px', '--cherrie-heading-section-size': '20px' },
    'regular read 틀: 쪽 머리 설명은 본문(16), 표 칸은 body(14), 절 제목은 읽는 글 h2(20)');
  assert.deepEqual(await read('content', TYPE), { '--cherrie-copy-lead-size': '14px', '--cherrie-copy-cell-size': '13px', '--cherrie-heading-section-size': '17px' }, '틀이 없으면 밀도 값 그대로다');
  await page.setContent(doc('compact', `<main class="cherrie-page" data-frame="read" id="read"></main>`));
  assert.deepEqual(await read('read', TYPE), { '--cherrie-copy-lead-size': '14px', '--cherrie-copy-cell-size': '13px', '--cherrie-heading-section-size': '15px' },
    'compact read 틀의 절 제목은 쪽 제목과 같아지지 않게 자기 값(15)이다');
  await page.setContent(doc('spacious', `<main class="cherrie-page" data-frame="read" id="read"></main>`));
  assert.deepEqual(await read('read', TYPE), { '--cherrie-copy-lead-size': '17px', '--cherrie-copy-cell-size': '14px', '--cherrie-heading-section-size': '26px' }, 'spacious read 틀');
  console.log('PASS: 읽는 쪽 틀 블록');
} finally {
  await browser.close();
}
