// 쪽 틀(components/Page)의 좌표를 잰다. 빌드된 tokens.css · components/bundle.css · components/bundle.js 를 쓴다.
//   node tools/capture/test-page-frame.mjs
// 1440px AppShell 안 읽는 쪽(fill): 쪽 제목 272, 본문 272~1120, 목차 1168~1408. 2560px: 본문 656~1856(content-max 1200), 목차 1904~2144.
// 1280px: 본문 688. fill 쪽은 쪽 안쪽 968px 미만(1200px)에서, 다른 읽는 쪽은 896px 미만에서 목차가 접혀 본문 위로 온다. 예시 「넓게」도 목차를 접는다.
// TopNav 사이트: 상표 x = 쪽 제목 x. cherrie-page-shell: 상표 x = 탐색 항목 안쪽 x. 띠: 바탕이 같은 띠의 위 여백 접기.
// 390px: 쪽 틀 마지막 ActionBar 가 화면 끝까지 닿고, 끝까지 내리면 바닥글 윗선에 붙는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const js = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const preview = await fs.readFile(path.join(root, 'components/Page/preview.html'), 'utf8');
// 미리보기를 그대로 띄운다. CDN 글꼴은 막고, standalone.js 대신 빌드 파일을 넣는다
const html = preview.replace('<script src="../standalone.js"></script>', '')
  .replace(/<head\b[^>]*>/i, m => `${m}<style>${tokens}\n${css}</style><script>${js.replace(/<\/script/gi, '<\\/script')}</script>`);
const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(req.url.startsWith('/fixture2') ? fixtureHtml2 : req.url.startsWith('/fixture') ? fixtureHtml : html); });
let fixtureHtml = '', fixtureHtml2 = '';
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const doc = body => `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${tokens}\n${css}\nbody{margin:0}</style><script>${js.replace(/<\/script/gi, '<\\/script')}</script></head><body class="cherrie-root">${body}</body></html>`;

const browser = await launchBrowser();
const context = await browser.newContext({ locale: 'ko-KR' });
await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
const near = (a, b, msg) => assert(Math.abs(a - b) <= 0.5, `${msg}: ${a} ≠ ${b}`);
async function open(width, url = origin + '/') {
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setViewportSize({ width, height: 900 });
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForTimeout(300);
  page.errors = errors;
  return page;
}
const box = (page, sel) => page.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width }; }, sel);
const padLeft = (page, sel) => page.evaluate(s => parseFloat(getComputedStyle(document.querySelector(s)).paddingLeft), sel);

try {
  // 1440px: 앱 틀 안 읽는 쪽
  let page = await open(1440);
  let title = await box(page, '#pf-read .cherrie-page-header__title');
  let body = await box(page, '#pf-read .cherrie-page__body');
  let aside = await box(page, '#pf-read .cherrie-page__aside');
  near(title.left, 272, '1440 쪽 제목 x');
  near(body.left, 272, '1440 본문 왼쪽'); near(body.right, 1120, '1440 본문 오른쪽(fill)');
  near(aside.left, 1168, '1440 목차 왼쪽'); near(aside.right, 1408, '1440 목차 오른쪽(본문 폭 끝)');
  assert(!(await page.$eval('#pf-read .cherrie-toc', n => n.hasAttribute('data-folded'))), '1440 목차는 접히지 않는다');
  // TopNav 사이트: 상표 x = 쪽 제목 x = 120
  const brand = await box(page, '#pf-content .cherrie-top-nav__brand');
  title = await box(page, '#pf-content .cherrie-page-header__title');
  near(brand.left, 120, '1440 TopNav 상표 x'); near(title.left, brand.left, 'TopNav 쪽 제목 x = 상표 x');
  // cherrie-page-shell: 상표 x = 탐색 항목 안쪽 x(항목 왼쪽 + 안쪽 여백), 쪽 제목 272
  const shellBrand = await box(page, '#pf-shell .cherrie-top-nav__brand');
  const item = await box(page, '#pf-shell .cherrie-page-shell__nav .cherrie-sidebar__item');
  const itemPad = await padLeft(page, '#pf-shell .cherrie-page-shell__nav .cherrie-sidebar__item');
  near(item.left + itemPad, shellBrand.left, 'page-shell 탐색 항목 안쪽 x = 상표 x');
  near((await box(page, '#pf-shell .cherrie-page-header__title')).left, 272, 'page-shell 쪽 제목 x');
  // 띠: 첫 띠 위 64(regular), 바탕이 같은 둘째 띠 위 0, 바탕이 바뀌는 셋째 띠 위 64
  const pads = await page.$$eval('#pf-bands .cherrie-band', bands => bands.map(b => parseFloat(getComputedStyle(b).paddingTop)));
  assert.deepEqual(pads, [64, 0, 64], `띠 위 여백 ${pads}`);
  // 짧은 칸·중간 칸
  near((await box(page, '#pf-ab-name')).width, 240, 'cherrie-field--medium 입력 칸 폭');
  near((await box(page, '#pf-ab-year')).width, 120, 'cherrie-field--short 입력 칸 폭');
  assert.deepEqual(page.errors, []);
  await page.close();

  // 넓게 본 예시(cherrie-example[data-width="full"])가 있으면 목차가 접혀 쪽 머리 아래 한 줄로 온다. 본문 칸(272~1120)은 그대로이고
  // 넓게 본 예시만 비워진 옆 칸 자리까지(1408) 편다. 본문 칸이 넓어지면 자동 열 격자의 열 수가 늘어 다른 예시가 좁아진다.
  // 쪽 폭은 그대로라 목차 스크립트는 옆 칸 폭이 바뀐 것으로 접힘을 다시 읽는다. 넓게를 풀면 목차가 다시 옆에 선다
  page = await open(1440);
  await page.evaluate(() => { const f = document.createElement('figure'); f.className = 'cherrie-example'; f.id = 'pf-wide'; f.setAttribute('data-width', 'full'); f.textContent = '넓은 예시'; document.querySelector('#pf-read .cherrie-page__body').appendChild(f); });
  await page.waitForTimeout(200);
  body = await box(page, '#pf-read .cherrie-page__body'); aside = await box(page, '#pf-read .cherrie-page__aside');
  near(body.left, 272, '넓게: 본문 왼쪽'); near(body.right, 1120, '넓게: 본문 칸 오른쪽은 그대로');
  near((await box(page, '#pf-wide')).left, 272, '넓게: 예시 왼쪽'); near((await box(page, '#pf-wide')).right, 1408, '넓게: 예시 오른쪽 = 쪽 안쪽 끝');
  assert(aside.bottom <= body.top, '넓게: 접힌 목차는 본문 위');
  assert(await page.$eval('#pf-read .cherrie-toc', n => n.hasAttribute('data-folded')), '넓게: 목차가 접힌 한 줄이 된다');
  await page.evaluate(() => document.getElementById('pf-wide').removeAttribute('data-width'));
  await page.waitForTimeout(200);
  near((await box(page, '#pf-read .cherrie-page__aside')).left, 1168, '넓게를 풀면 목차가 다시 옆에 선다');
  assert(!(await page.$eval('#pf-read .cherrie-toc', n => n.hasAttribute('data-folded'))), '넓게를 풀면 목차가 펼쳐진다');
  await page.close();

  // 2560px: fill 쪽 안쪽 폭 상한은 본문 폭 + gap-aside + 옆 칸(1200 + 48 + 240 = 1488). 본문 칸이 content-max(1200)까지 넓어진다
  page = await open(2560);
  body = await box(page, '#pf-read .cherrie-page__body'); aside = await box(page, '#pf-read .cherrie-page__aside');
  near(body.left, 656, '2560 본문 왼쪽'); near(body.right - body.left, 1200, '2560 본문 폭 = content-max');
  near(aside.left, 1904, '2560 목차 왼쪽'); near(aside.right, 2144, '2560 목차 오른쪽');
  near((await box(page, '#pf-read .cherrie-page-header__title')).left, 656, '2560 쪽 제목 x = 본문 왼쪽');
  await page.close();

  // 1280px: 쪽 안쪽 976 ≥ 968 → 목차가 옆에 서고 본문 688(measure 이상)
  page = await open(1280);
  body = await box(page, '#pf-read .cherrie-page__body');
  near(body.left, 272, '1280 본문 왼쪽'); near(body.right - body.left, 688, '1280 본문 폭');
  assert(!(await page.$eval('#pf-read .cherrie-toc', n => n.hasAttribute('data-folded'))), '1280 목차는 접히지 않는다');
  await page.close();

  // 1200px: fill 쪽 안쪽 896 < 968 → 본문 칸이 measure(680)보다 좁아지기 전에 목차를 접는다. 본문 272~1168(896)
  page = await open(1200);
  body = await box(page, '#pf-read .cherrie-page__body');
  near(body.left, 272, '1200 본문 왼쪽'); near(body.right - body.left, 896, '1200 본문 폭(목차 접힘)');
  assert(await page.$eval('#pf-read .cherrie-toc', n => n.hasAttribute('data-folded')), '1200 fill 쪽 목차는 접힌다');
  await page.close();

  // 1000px: 쪽 안쪽 968 미만 → 목차가 접혀 쪽 머리 아래·본문 위에 온다
  page = await open(1000);
  aside = await box(page, '#pf-read .cherrie-page__aside');
  body = await box(page, '#pf-read .cherrie-page__body');
  const head = await box(page, '#pf-read .cherrie-page-header');
  assert(await page.$eval('#pf-read .cherrie-toc', n => n.hasAttribute('data-folded')), '1000 목차가 접힌다');
  assert(aside.top > head.bottom && aside.bottom < body.top, '접힌 목차는 쪽 머리와 본문 사이');
  near(aside.left, body.left, '접힌 목차 왼쪽 = 본문 왼쪽'); near(aside.right, body.right, '접힌 목차 오른쪽 = 본문 오른쪽');
  // 창 폭을 늘리면 다시 펼친다(쪽 틀 폭을 보는 ResizeObserver)
  await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(200);
  assert(!(await page.$eval('#pf-read .cherrie-toc', n => n.hasAttribute('data-folded'))), '1440 으로 넓히면 목차가 펼쳐진다');
  await page.close();

  // 390px: 쪽 머리 동작이 설명 아래로, 쪽 틀 마지막 ActionBar 가 바닥글을 덮지 않는다
  page = await open(390);
  const desc = await box(page, '#pf-content .cherrie-page-header__desc');
  const actions = await box(page, '#pf-content .cherrie-page-header__actions');
  assert(actions.top >= desc.bottom, '520px 미만 쪽 머리: 동작이 설명 아래 줄');
  // 동작 줄 견본은 스크롤 상자다. 맨 위에서는 쪽 머리가 상자 안에 보이고 막대 위에 있다
  const abBox = await box(page, '#pf-actionbar');
  const abTitle = await box(page, '#pf-actionbar .cherrie-page-header__title');
  assert(abTitle.top >= abBox.top && abTitle.bottom <= (await box(page, '#pf-actionbar .cherrie-action-bar')).top, '390 동작 줄 견본: 쪽 머리가 막대 위에 보인다');
  await page.$eval('#pf-actionbar', el => { el.scrollTop = el.scrollHeight; });
  await page.waitForTimeout(200);
  const bar = await box(page, '#pf-actionbar .cherrie-action-bar');
  const foot = await box(page, '#pf-ab-foot');
  near(bar.left, 0, '390 ActionBar 왼쪽'); near(bar.right, 390, '390 ActionBar 오른쪽');
  near(bar.bottom, foot.top, '390 끝까지 내리면 ActionBar 아래 = 바닥글 위');
  // cherrie-page-shell: 768px 미만에서 탐색 칸을 숨기고, 상단 막대 메뉴 단추가 왼쪽 서랍을 연다
  assert.equal(await page.$eval('#pf-shell .cherrie-page-shell__nav', n => getComputedStyle(n).display), 'none', '390 page-shell 탐색 칸은 숨는다');
  near((await box(page, '#pf-shell .cherrie-page-header__title')).left, 16, '390 page-shell 쪽 제목 x');
  await page.click('#pf-shell .cherrie-top-nav__toggle');
  await page.waitForTimeout(400);
  assert(await page.$eval('#pf-shell-menu', d => d.open), '메뉴 단추가 서랍을 연다');
  assert(await page.$eval('#pf-shell-menu .cherrie-sidebar__item[aria-current="page"]', n => n.getBoundingClientRect().width > 0), '서랍 안에 탐색 나무가 보인다');
  await page.close();

  // 고정 HTML: TopNav 사이트의 읽는 쪽(1440px 본문 120~800, 옆 칸 848~1088), 앱 틀 안 data-width="full"(1920px), 앱 틀 안 ActionBar(700px)
  fixtureHtml = doc(`
    <header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" id="fx-brand" href="#">상표</a></div></header>
    <main class="cherrie-page" data-frame="read" id="fx-read">
      <header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="fx-title">제목</h1></div></header>
      <div class="cherrie-page__body" id="fx-body"><p>본문</p></div>
      <aside class="cherrie-page__aside" id="fx-aside">옆 칸</aside>
    </main>
    <div style="height:600px"><div class="cherrie-app-shell" data-cherrie="app-shell"><div class="cherrie-app-shell__grid">
      <div class="cherrie-app-shell__side"></div><header class="cherrie-app-shell__top"><h1 class="cherrie-app-shell__title" id="fx-bar-title">주문</h1></header>
      <main class="cherrie-app-shell__main" id="fx-main"><div class="cherrie-page" data-width="full" id="fx-full"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h2 class="cherrie-page-header__title" id="fx-full-title">주문 목록</h2></div></header><p>표</p><div class="cherrie-action-bar" id="fx-bar"><button class="cherrie-btn cherrie-btn--primary" type="button">저장</button></div></div></main>
    </div></div></div>`);
  page = await open(1440, origin + '/fixture');
  near((await box(page, '#fx-title')).left, (await box(page, '#fx-brand')).left, 'TopNav 읽는 쪽 제목 x = 상표 x');
  body = await box(page, '#fx-body'); aside = await box(page, '#fx-aside');
  near(body.left, 120, 'TopNav 읽는 쪽 본문 왼쪽'); near(body.right, 800, 'TopNav 읽는 쪽 본문 오른쪽');
  near(aside.left, 848, 'TopNav 읽는 쪽 옆 칸 왼쪽'); near(aside.right, 1088, 'TopNav 읽는 쪽 옆 칸 오른쪽');
  await page.setViewportSize({ width: 1920, height: 900 }); await page.waitForTimeout(100);
  const full = await box(page, '#fx-full');
  near(full.left, 240 + 32, '1920 data-width="full" 쪽 왼쪽'); near(full.right, 1920 - 32, '1920 data-width="full" 쪽 오른쪽');
  // 상단 막대 제목도 같은 x 에서 시작한다(1440 에서는 두 식이 같은 값이라 1920 에서 잰다)
  near((await box(page, '#fx-bar-title')).left, (await box(page, '#fx-full-title')).left, '1920 data-width="full" 막대 제목 x = 쪽 제목 x');
  // 2560: full 쪽도 상한(content-max 1200 + 옆 칸 240 × 2 = 1680)에서 멈추고 본문 칸(2320) 가운데에 선다. 막대 제목도 같은 x
  await page.setViewportSize({ width: 2560, height: 900 }); await page.waitForTimeout(100);
  const wide = await box(page, '#fx-full');
  near(wide.left, 240 + 320, '2560 data-width="full" 쪽 왼쪽(상한 1680 가운데)'); near(wide.right, 2560 - 320, '2560 data-width="full" 쪽 오른쪽');
  near((await box(page, '#fx-bar-title')).left, wide.left, '2560 data-width="full" 막대 제목 x = 쪽 왼쪽');
  await page.setViewportSize({ width: 700, height: 900 }); await page.waitForTimeout(100);
  const m = await page.$eval('#fx-bar', el => { const s = getComputedStyle(el); return [s.marginLeft, s.marginRight, s.marginBottom, s.marginTop].map(parseFloat); });
  assert.deepEqual(m, [-16, -16, -32, 0], `앱 틀 안 쪽 틀의 ActionBar 여백 ${m}`);
  await page.close();
  // 고정 HTML 2: TopNav + data-width="full" 쪽, 긴 목차와 짧은 본문, 폼 폭, 띠 쪽 마지막 ActionBar, 가로 flex 안 쪽 틀.
  // 견본마다 감싸개 div 하나에 넣는다. full 쪽의 막대 넓히기는 같은 부모 아래 TopNav 에만 걸린다
  fixtureHtml2 = doc(`
    <div><header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" id="f2-brand" href="#">상표</a></div></header>
      <main class="cherrie-page" data-width="full"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="f2-title">주문</h1></div></header><p>표</p></main></div>
    <div><header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" id="f2-brand-c" href="#">상표</a></div></header></div>
    <div><header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" id="f2-brand-fill" href="#">상표</a></div></header>
      <main class="cherrie-page" data-frame="read" data-width="fill"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="f2-fill-title">문서</h1></div></header>
      <div class="cherrie-page__body"><p>본문</p></div><aside class="cherrie-page__aside"><p>목차</p></aside></main></div>
    <div><main class="cherrie-page" data-frame="read" id="f2-read">
      <header class="cherrie-page-header" id="f2-read-head"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="f2-read-title">제목</h1></div></header>
      <div class="cherrie-page__body" id="f2-read-body"><section><p>짧은 글</p></section><section><p>짧은 글</p></section><section><p>짧은 글</p></section></div>
      <aside class="cherrie-page__aside"><div style="height:840px">목차</div></aside>
    </main></div>
    <div><main class="cherrie-page" data-frame="read" id="f2-read-noaside">
      <header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">옆 칸 없는 쪽</h1></div><p class="cherrie-page-header__desc" id="f2-read-noaside-desc">${'설명이 글 끝선에서 멈추는지 보려고 길게 쓴 문장입니다. '.repeat(4)}</p></header>
      <div class="cherrie-page__body" id="f2-read-noaside-body"><div class="cherrie-card">카드</div></div>
    </main></div>
    <div><main class="cherrie-page" id="f2-forms">
      <form class="cherrie-form-layout" id="f2-form-one"><div class="cherrie-field"><label class="cherrie-field__label" for="f2-a">이름</label><input class="cherrie-input" id="f2-a"></div></form>
      <form class="cherrie-form-layout" id="f2-form-2"><div class="cherrie-form-layout__row"><div class="cherrie-field"><label class="cherrie-field__label" for="f2-e">이름</label><input class="cherrie-input" id="f2-e"></div></div></form>
      <form class="cherrie-form-layout cherrie-form-layout--horizontal" id="f2-form-h"><div class="cherrie-field"><label class="cherrie-field__label" for="f2-b">이름</label><input class="cherrie-input" id="f2-b"></div></form>
      <form class="cherrie-form-layout" id="f2-form-3"><div class="cherrie-form-layout__row cherrie-form-layout__row--3"><div class="cherrie-field"><label class="cherrie-field__label" for="f2-c">시</label><input class="cherrie-input" id="f2-c"></div></div></form>
      <div class="cherrie-card"><form class="cherrie-form-layout" id="f2-form-card"><div class="cherrie-field"><label class="cherrie-field__label" for="f2-d">이름</label><input class="cherrie-input" id="f2-d"></div></form></div>
    </main></div>
    <div><main class="cherrie-page" data-frame="bands"><section class="cherrie-band"><p>띠</p></section><div class="cherrie-action-bar" id="f2-bands-bar"><button class="cherrie-btn cherrie-btn--primary" type="button">저장</button></div></main></div>
    <div style="display:flex" id="f2-flex"><nav style="width:200px;flex:none">탐색</nav><main class="cherrie-page" id="f2-flex-page"><p>본문</p></main></div>`);
  page = await open(1920, origin + '/fixture2');
  // TopNav + full: 1920 은 상한 1680 을 넘어 (1920 - 1680) / 2 = 120 에서 상표와 쪽 제목이 함께 시작한다
  near((await box(page, '#f2-brand')).left, 120, '1920 TopNav + full 상표 x');
  near((await box(page, '#f2-title')).left, 120, '1920 TopNav + full 쪽 제목 x');
  near((await box(page, '#f2-brand-c')).left, 360, '1920 full 쪽과 부모가 다른 TopNav 는 그대로');
  // TopNav + 옆 칸 있는 채우는 읽는 쪽: 상한 1488(본문 폭 + gap-aside + 옆 칸)을 막대도 쓴다. (1920 - 1488) / 2 = 216
  near((await box(page, '#f2-brand-fill')).left, 216, '1920 TopNav + 채우는 읽는 쪽 상표 x');
  near((await box(page, '#f2-fill-title')).left, 216, '1920 TopNav + 채우는 읽는 쪽 제목 x');
  await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(100);
  // 목차(840)가 쪽 머리 + 본문보다 길어도 쪽 머리 줄은 제목 높이, 본문은 쪽 머리 아래 gap-section(32)
  const rHead = await box(page, '#f2-read-head'); const rTitle = await box(page, '#f2-read-title'); const rBody = await box(page, '#f2-read-body');
  near(rHead.bottom - rHead.top, rTitle.bottom - rTitle.top, '긴 목차: 쪽 머리 높이 = 제목 높이');
  near(rBody.top - rHead.bottom, 32, '긴 목차: 쪽 머리 ↔ 본문 gap-section');
  // 폼은 놓인 칸의 폭을 그대로 쓴다(measure 에서 멈추면 넓은 쪽에서 오른쪽만 빈다 — Page README 「한쪽 빈 상자」)
  const pageInner = (await box(page, '#f2-forms')).width - 2 * 120;
  near((await box(page, '#f2-form-one')).width, pageInner, '쪽 틀 안 한 열 폼은 쪽 폭');
  near((await box(page, '#f2-form-2')).width, pageInner, '두 열 줄이 섞인 폼도 쪽 폭');
  // 옆 칸이 없는 읽는 쪽은 본문 칸이 쪽 안쪽 폭을 다 받는다. 쪽 머리 설명도 그 폭을 다 쓴다(글 폭은 본문 칸이 정한다)
  near((await box(page, '#f2-read-noaside-body')).width, pageInner, '옆 칸 없는 읽는 쪽 본문 폭');
  near((await box(page, '#f2-read-noaside-desc')).width, pageInner, '옆 칸 없는 읽는 쪽 설명은 본문 칸 폭');
  near((await box(page, '#f2-form-h')).width, pageInner, '라벨 왼쪽 폼은 쪽 폭');
  near((await box(page, '#f2-form-3')).width, pageInner, '세 열 줄 폼은 쪽 폭');
  assert((await box(page, '#f2-form-card')).width > 680, '카드 안 폼은 measure 에서 멈추지 않는다');
  await page.setViewportSize({ width: 1200, height: 900 }); await page.waitForTimeout(100);
  near((await box(page, '#f2-flex-page')).width, 1000, '1200 가로 flex 안 쪽 틀 폭(1200 − 탐색 200)');
  await page.setViewportSize({ width: 390, height: 900 }); await page.waitForTimeout(100);
  const bandsBar = await box(page, '#f2-bands-bar');
  near(bandsBar.left, 0, '390 띠 쪽 ActionBar 왼쪽'); near(bandsBar.right, 390, '390 띠 쪽 ActionBar 오른쪽');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390, '390 가로로 넘치지 않는다');
  assert.deepEqual(page.errors, []);
  await page.close();

  // 쪽 머리 제목 ↔ 설명: 제목 줄에 동작 단추가 있어도 gap-tight(compact·regular 4). 390 에서는 단추가 설명 아래로 간다
  for (const width of [1440, 700, 390]) {
    page = await open(width);
    const gaps = await page.$$eval('#pf-headers .cherrie-page-header', hs => hs.map(h => h.querySelector('.cherrie-page-header__desc').getBoundingClientRect().top - h.querySelector('.cherrie-page-header__title').getBoundingClientRect().bottom));
    assert.deepEqual(gaps.map(g => Math.round(g)), [4, 4, 8], `${width} 쪽 머리 제목 ↔ 설명 ${gaps}`);
    if (width === 390) {
      const toggle = await page.$eval('#pf-read .cherrie-toc__toggle', n => n.getBoundingClientRect().height);
      assert(toggle >= 44, `390 접힌 목차 단추 높이 ${toggle}`);
    }
    await page.close();
  }
  console.log('PASS: 읽는 쪽 좌표 2560·1440·1280·1200 · fill 968 미만·그 밖 896 미만 접힘 · 넓게 예시가 목차를 접고 본문 칸은 그대로 · TopNav + 채우는 읽는 쪽 막대 정렬 · 상표 = 쪽 제목(TopNav·page-shell) · 띠 위 여백 접기 · 짧은 칸 · 390 ActionBar · page-shell 서랍 · data-width="full"(1920 막대 정렬) · 긴 목차 · 폼 폭 · 옆 칸 없는 읽는 쪽 · 띠 쪽 ActionBar · 가로 flex · 제목 ↔ 설명 · 접힌 목차 44');
} finally {
  await browser.close();
  server.close();
}
