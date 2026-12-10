// 틀 검사(audit.mjs auditFrame)와 날 z-index(zindex.mjs)의 양성·음성 시험, 그리고 배치 조립법의 접기 일치 훑기.
// 실제 tokens.css · bundle.css 를 얹은 작은 쪽으로 판정마다 잡아야 할 것(양성)과 잡지 말아야 할 것(음성)을 본다.
// 마지막에 examples/layouts 의 탐색 칸이 있는 조립법을 폭 700~1100 에서 1px 씩 훑어 「접기 일치」가 0 인지 본다.
// 그리고 390 에서 서랍 포커스(열면 서랍 안, Tab 이 서랍 안에서 돎, Esc 로 닫으면 연 단추)와 swap 쪽 건너뛰기 링크를 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditFrame } from './audit.mjs';
import { auditZIndex } from './zindex.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const css = (await fs.readFile(path.join(root, 'tokens.css'), 'utf8')) + (await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'));
const only = (r, category) => r.warnings.filter(w => w.category === category);

// ── 날 z-index(파일) ──
{
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), 'zindex-'));
  const f = (n, t) => { const p = path.join(tmp, n); return fs.writeFile(p, t).then(() => p); };
  const files = [
    await f('high.css', '.a { position: relative; z-index: 10; }'),
    await f('open.css', '.b { position: relative; z-index: 2; }'),
    await f('token.css', '.c { position: sticky; z-index: var(--cherrie-z-head); }'),
    await f('closed.css', '.d { isolation: isolate; } .d__x { position: relative; z-index: 1; }'),
    await f('comment.css', '/* z-index: 50 은 예전 값 */ .e { z-index: auto; }'),
  ];
  const r = await auditZIndex(files);
  const at = name => r.warnings.filter(w => w.file.endsWith(name));
  assert.equal(at('high.css').length, 2, '5 이상 날 숫자 + 맥락을 닫지 않음: ' + JSON.stringify(r.warnings));
  assert.equal(at('open.css').length, 1, '작은 날 숫자라도 isolation 이 없으면 알린다');
  assert.equal(at('token.css').length + at('closed.css').length + at('comment.css').length, 0, '토큰 · 닫은 맥락 · 주석은 알리지 않는다');
  await fs.rm(tmp, { recursive: true, force: true });
}

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const run = async (body, width = 1200) => {
    await page.setViewportSize({ width, height: 800 });
    await page.setContent(`<!doctype html><html lang="ko" data-theme="light" data-density="regular"><style>${css}</style><body class="cherrie-root">${body}</body></html>`);
    return page.evaluate(auditFrame);
  };
  const lines = (inner, attrs = '') => `<div class="cherrie-lines" data-pad="0"${attrs}>${inner}</div>`;
  const head = (extra = '', linesAttrs = '') => `<header data-region="head" data-line="bottom"${extra}>${lines('<div style="display:flex;justify-content:space-between;min-block-size:var(--cherrie-bar);align-items:center"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-frame-open popovertarget="n" aria-label="메뉴">≡</button><p>제목</p><button class="cherrie-btn cherrie-btn--sm">동작</button></div>', linesAttrs)}</header>`;
  const nav = (extra = '') => `<nav data-region="nav" id="n" popover data-surface="side"${extra}><p>탐색</p></nav>`;
  const main = (inner = '<p>본문</p>', linesAttrs = '') => `<main data-region="main">${`<div class="cherrie-lines"${linesAttrs}>${inner}</div>`}</main>`;
  const app = ({ h = head(), n = nav(), m = main(), extra = '' } = {}) => `<div class="cherrie-frame" data-arrange="app" data-scroll="regions"${extra}>${h}${n}${m}</div>`;

  // ── 영역 겹침 ──
  let r = await run(app());
  assert.equal(r.warnings.length, 0, '앱형 틀 기본: ' + JSON.stringify(r.warnings));
  assert.equal(r.checked.frames, 1);
  r = await run(app({ m: `<main data-region="main" style="margin-inline-start:-120px">${lines('<p>본문</p>')}</main>` }));
  assert(only(r, '영역 겹침').some(w => /nav.*main|main.*nav/.test(w.message)), '본문 영역이 탐색 칸 위로 120px 밀려 들어감: ' + JSON.stringify(r.warnings));
  const read = (inner, asideExtra = '') => `<div class="cherrie-frame" data-arrange="read" data-scroll="page"><main data-region="main">${lines(inner)}</main><aside data-region="aside"${asideExtra}><p>목차</p></aside></div>`;
  r = await run(read('<div style="inline-size:1600px;block-size:40px;background:#ccc"></div>'));
  assert(only(r, '영역 겹침').some(w => /넘어 들어간다/.test(w.message)), '본문 영역의 넓은 견본이 옆 칸으로 넘어감: ' + JSON.stringify(r.warnings));
  r = await run(`<div class="cherrie-frame" data-arrange="read"><main data-region="main">${lines('<p>본문 첫 줄</p><p>본문 둘째 줄</p>')}</main><aside data-region="aside" style="grid-row: 1; grid-column: 3; block-size: 0; margin: 0"><nav style="inline-size: 200px; block-size: 80px; background: #eee">목차</nav></aside></div>`);
  assert(only(r, '영역 겹침').some(w => /aside.*main|넘어 들어간다/.test(w.message)), '높이 0 으로 접힌 옆 칸의 목차가 본문 위에 그려짐(WebKit 16.4 의 내려온 목차): ' + JSON.stringify(r.warnings));
  r = await run(read('<p>짧은 본문</p>'));
  assert.equal(only(r, '영역 겹침').length, 0, '읽는 틀 기본');
  r = await run(`<div class="cherrie-frame" data-scroll="regions">${head()}<main data-region="main">${lines('<p>목록</p>')}</main><aside data-region="aside" data-fold="over" data-surface="base"><p>상세</p></aside></div>`, 900);
  assert.equal(only(r, '영역 겹침').length, 0, '1024 미만에서 본문 위에 뜬 옆 칸(over)은 겹침이 아니다: ' + JSON.stringify(r.warnings));
  r = await run(`<div class="cherrie-page-shell"><div class="cherrie-page-shell__nav"><p>탐색</p></div><div class="cherrie-page" style="margin-inline-start:-80px"><p>쪽</p></div></div>`);
  assert(only(r, '영역 겹침').length >= 1, '옛 왼쪽 탐색 틀: 쪽이 탐색 칸 위로 밀림');
  r = await run(`<div class="cherrie-page-shell"><div class="cherrie-page-shell__nav"><p>탐색</p></div><div class="cherrie-page"><p>쪽</p></div></div>`);
  assert.equal(only(r, '영역 겹침').length, 0, '옛 왼쪽 탐색 틀 기본');

  // ── 접기 일치 ──
  r = await run(app(), 700);
  assert.equal(only(r, '접기 일치').length, 0, '700: 탐색 칸 숨음 + 메뉴 단추 보임: ' + JSON.stringify(r.warnings));
  r = await run(app({ h: head().replace('data-frame-open', 'data-frame-open style="display:inline-flex"') }));
  assert(only(r, '접기 일치').some(w => /함께 보인다/.test(w.message)), '1200: 메뉴 단추가 탐색 칸과 함께 보임');
  r = await run(app({ h: head().replace(/<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-frame-open[^>]*>≡<\/button>/, '') }), 700);
  assert(only(r, '접기 일치').some(w => /여는 메뉴 단추가 없다/.test(w.message)), '700: 탐색 칸이 숨었는데 메뉴 단추 없음');
  r = await run(app({ n: nav(' data-fold-at="lg"') }), 900);
  assert.equal(only(r, '접기 일치').length, 0, 'data-fold-at="lg" 900: 접힘이 맞다: ' + JSON.stringify(r.warnings));
  r = await run(`<style>@container cherrie-frame (max-width: 1023.98px) { .cherrie-frame > [data-region=nav][popover]:not(:popover-open) { display: block; } .cherrie-frame [data-frame-open] { display: none; } }</style>` + app({ n: nav(' data-fold-at="lg"') }), 900);
  assert(only(r, '접기 일치').some(w => /접는 폭은 1024px/.test(w.message)), '막대와 칸은 서로 맞지만 접는 폭이 틀렸다: ' + JSON.stringify(r.warnings));
  r = await run(`<header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" href="#">상표</a><nav class="cherrie-top-nav__links"><a class="cherrie-top-nav__link" href="#">하나</a></nav><button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" style="display:inline-flex" aria-label="메뉴">≡</button></div></header>`);
  assert(only(r, '접기 일치').some(w => /TopNav/.test(w.message)), '옛 TopNav: 링크 줄과 메뉴 단추가 함께 보임');

  // ── 뜬 면이 맨 위 ──
  r = await run(`<div class="cherrie-toast-region" style="z-index:1"><div class="cherrie-toast" style="animation:none"><div class="cherrie-toast__body"><p class="cherrie-toast__text">저장했습니다</p></div></div></div><div style="position:fixed;inset:0;z-index:5;background:rgb(0 0 0 / .2)"></div>`);
  assert(only(r, '뜬 면이 맨 위').length === 1, '막(z-index 5) 밑에 깔린 토스트 자리: ' + JSON.stringify(r.warnings));
  r = await run(`<div class="cherrie-stack"><div class="cherrie-toast" style="animation:none"><div class="cherrie-toast__body"><p class="cherrie-toast__text">흐름 안 견본</p></div></div></div><div inert style="position:relative"><span class="cherrie-tooltip" style="opacity:1">inert 안</span></div>`);
  assert.equal(r.checked.floats, 0, '흐름 안 토스트 견본과 inert 안 말풍선은 뜬 면으로 세지 않는다: ' + JSON.stringify(r));
  await page.setContent(`<!doctype html><html data-theme="light"><style>${css}</style><body class="cherrie-root"><div style="position:fixed;inset:0;z-index:9999;background:#eee"></div><div id="m" class="cherrie-menu" popover><button class="cherrie-menu__item">하나</button></div></body></html>`);
  await page.evaluate(() => document.getElementById('m').showPopover());
  r = await page.evaluate(auditFrame);
  assert.equal(only(r, '뜬 면이 맨 위').length, 0, '최상위 층의 popover 는 z-index 9999 막 위에 선다: ' + JSON.stringify(r.warnings));
  assert.equal(r.checked.floats, 1);

  // ── 선 맞춤 ──
  r = await run(app());
  assert.equal(only(r, '선 맞춤').length, 0, '앱형 틀: 머리와 본문 줄이 같다');
  assert.equal(r.checked.lines, 1);
  r = await run(app({ h: head('', ' style="padding-inline-start:24px"') }));
  assert(only(r, '선 맞춤').some(w => /왼쪽 24px/.test(w.message)), '머리 줄만 24px 들어감: ' + JSON.stringify(r.warnings));
  r = await run(app({ m: main('<p>폼</p>', ' style="--cherrie-lines-max: 400px"') }));
  assert.equal(r.checked.lines, 0, '본문 줄을 일부러 좁힌 틀(--cherrie-lines-max)은 견주지 않는다');
  console.log('PASS: 틀 검사 — 날 z-index 양성 2·음성 3, 영역 겹침 양성 4·음성 4, 접기 일치 양성 4·음성 2, 뜬 면이 맨 위 양성 1·음성 2, 선 맞춤 양성 1·음성 2');

  // ── 조립법 접기 훑기: 700~1100, 1px ──
  const recipes = ['app', 'panel', 'mail', 'editor', 'chat', 'docs', 'modal'];
  let checked = 0;
  const misses = [];
  for (const name of recipes) {
    await page.setViewportSize({ width: 700, height: 800 });
    await page.goto(pathToFileURL(path.join(root, 'examples/layouts', name + '.html')).href);
    await page.waitForTimeout(300);
    for (let w = 700; w <= 1100; w++) {
      await page.setViewportSize({ width: w, height: 800 });
      const res = await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve(null)))).then(() => page.evaluate(auditFrame));
      checked++;
      for (const x of only(res, '접기 일치')) misses.push(`${name} ${w}: ${x.message}`);
    }
  }
  assert.deepEqual(misses, [], '조립법 접기 일치');
  console.log(`PASS: 조립법 ${recipes.length}개 × 폭 700~1100(1px) = ${checked}번 재어 접기 일치 0`);

  // ── 서랍 포커스: 390 에서 키보드로 열고, Tab 을 돌리고, Esc 로 닫는다 ──
  const where = () => page.evaluate(() => {
    const a = document.activeElement;
    return { body: a === document.body, inDrawer: !!a.closest('[popover]:popover-open'), label: a.getAttribute('aria-label') || a.textContent.trim().slice(0, 20), opener: a.hasAttribute('popovertarget') };
  });
  const focusFails = [];
  for (const name of recipes) {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto(pathToFileURL(path.join(root, 'examples/layouts', name + '.html')).href);
    await page.waitForTimeout(300);
    /* modal 은 대화상자가 열린 채 시작한다. 대화상자 안 설정 메뉴 단추로 본다 */
    const btn = page.locator(name === 'modal' ? '[popovertarget="settings-nav"]' : '[data-frame-open]').first();
    await btn.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(200);
    const opened = await where();
    if (!opened.inDrawer) focusFails.push(`${name}: 열었는데 포커스가 서랍 밖(${opened.body ? 'body' : opened.label})`);
    for (let i = 0; i < 20; i++) await page.keyboard.press('Tab');
    const tabbed = await where();
    if (!tabbed.inDrawer) focusFails.push(`${name}: Tab 20번 뒤 포커스가 서랍 밖(${tabbed.body ? 'body' : tabbed.label})`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    const closed = await where();
    if (!closed.opener) focusFails.push(`${name}: Esc 로 닫았는데 포커스가 연 단추가 아님(${closed.body ? 'body' : closed.label})`);
    const inertLeft = await page.evaluate(() => [...document.querySelectorAll('[data-region]')].some(r => r.inert));
    if (inertLeft) focusFails.push(`${name}: 닫은 뒤 inert 가 남음`);
  }
  assert.deepEqual(focusFails, [], '서랍 포커스');
  console.log(`PASS: 조립법 ${recipes.length}개 서랍 포커스 — 열면 서랍 안, Tab 이 서랍 안에서 돎, Esc 로 닫으면 연 단추`);

  // ── 건너뛰기 링크: swap 이 본문을 숨긴 390 에서는 보이는 목록 칸으로, 넓은 폭에서는 본문으로 ──
  for (const [width, expect] of [[390, 'sub'], [1200, 'main']]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto(pathToFileURL(path.join(root, 'examples/layouts/mail.html')).href);
    await page.waitForTimeout(300);
    await page.locator('.cherrie-skip').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
    const got = await page.evaluate(() => {
      const a = document.activeElement;
      return { region: a.closest('[data-region]')?.getAttribute('data-region'), visible: a.checkVisibility() };
    });
    assert.deepEqual(got, { region: expect, visible: true }, `mail ${width} 건너뛰기`);
  }
  console.log('PASS: mail 건너뛰기 링크 — 390 은 목록 칸, 1200 은 본문');
} finally { await browser.close(); }
