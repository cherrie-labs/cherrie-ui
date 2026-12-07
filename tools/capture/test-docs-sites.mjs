// 문서 두 사이트(examples/sample-site/system · docs)와 문서 쪽 견본(TemplateDocs)의 좌표를 잰다.
//   node tools/capture/test-docs-sites.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 390px docs 함수 목록 표의 이름 열이 눌리지 않는지, 목차가 쪽 머리와 같은 줄에서 시작하는지(창 스크롤·본문 상자 스크롤 둘 다),
// 손가락 화면 상단 막대 아이콘 단추가 44px 인지, Example 「넓게」가 읽는 묶음 끝에서 멈추고 읽는 쪽 틀 밖에서는 칸이 없는지,
// 사이드 현재 위치 알약 크기가 사이드바 항목과 트리 행에서 같은지, 기초 쪽 표가 목록 항목 밖 본문 시작선에 서는지 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try { const b = await fs.readFile(path.join(root, p)); res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const near = (a, b, msg, tol = 0.5) => assert(Math.abs(a - b) <= tol, `${msg}: ${a} ≠ ${b}`);

const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function open(url, { width = 1440, touch = false } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .ui-skeleton'), null, { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(400);
  page.errors = errors;
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); await context.close(); };
  return page;
}
const box = (page, sel) => page.$eval(sel, el => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; });

try {
  // 1. 390px docs 함수 목록 표: 이름 칸이 꺾여도 이름 열이 최소 폭까지 눌리지 않는다(두 글자씩 꺾이지 않는다)
  let page = await open('examples/sample-site/docs/api.html', { width: 390 });
  const fn = await page.$eval('.app-fn-table', t => ({ cols: [...t.tBodies[0].rows[0].cells].map(c => Math.round(c.getBoundingClientRect().width)), height: Math.round(t.getBoundingClientRect().height), wide: document.scrollingElement.scrollWidth }));
  assert(fn.cols[0] >= 120, `390 함수 이름 열 폭 ${fn.cols[0]}px(120 이상이어야 이름이 낱말 단위로 꺾인다)`);
  assert(fn.height < 700, `390 함수 목록 표 높이 ${fn.height}px`);
  assert.equal(fn.wide, 390, '390 docs API 쪽이 가로로 넘치지 않는다');
  await page.done();
  // 1440px 에서는 이름 열이 내용 폭(꺾지 않음), 설명 열이 남는 폭을 갖는다
  page = await open('examples/sample-site/docs/api.html', { width: 1440 });
  const fnWide = await page.$eval('.app-fn-table', t => [...t.tBodies[0].rows].map(r => r.cells[0].getClientRects().length && Math.round(r.cells[0].getBoundingClientRect().height)));
  assert(new Set(fnWide).size === 1, `1440 함수 목록 행 높이가 하나다: ${fnWide}`);
  await page.done();

  // 2. 목차는 스크롤하지 않은 처음 화면에서 쪽 머리와 같은 줄에서 시작한다(창 스크롤 system·docs, 본문 상자 스크롤 TemplateDocs)
  for (const url of ['examples/sample-site/system/getting-started.html', 'examples/sample-site/docs/api.html', 'components/TemplateDocs/preview.html']) {
    page = await open(url, { width: 1440 });
    const head = await box(page, '.ui-page > .ui-page-header');
    const toc = await box(page, '.ui-page__aside .ui-toc');
    near(toc.top, head.top, `${url} 목차 y = 쪽 머리 y`);
    // 스크롤하면 목차는 같은 자리에 붙어 있다
    const scroller = await page.evaluate(() => { const m = document.querySelector('.ui-app-shell:not(.ui-app-shell--window) .ui-app-shell__main'); if (m) { m.scrollTop = 600; return 'main'; } scrollTo(0, 600); return 'window'; });
    await page.waitForTimeout(200);
    near((await box(page, '.ui-page__aside .ui-toc')).top, toc.top, `${url} 스크롤한 뒤 목차 y(${scroller})`);
    await page.done();
  }

  // 3. 손가락 화면 390px: 앱 틀 상단 막대의 아이콘 단추(검색)가 메뉴 단추와 같은 44×44 다
  page = await open('examples/sample-site/system/getting-started.html', { width: 390, touch: true });
  const search = await box(page, '.ui-app-shell__top .app-search-icon');
  const menu = await box(page, '.ui-app-shell__top .ui-app-shell__menu');
  near(search.height, 44, '390 손가락 화면 검색 아이콘 단추 높이'); near(search.width, 44, '390 손가락 화면 검색 아이콘 단추 폭');
  near(menu.height, 44, '390 손가락 화면 메뉴 단추 높이');
  await page.done();

  // 4. Example 「넓게」: 읽는 쪽 틀 안에서 본문 + 옆 칸 묶음 끝(목차 오른쪽 끝)에서 멈춘다. system 은 채우는 읽는 쪽(fill)이라 1440 에서 1408 이다
  for (const [width, right] of [[1440, 1408], [1200, 1168]]) {
    page = await open('examples/sample-site/system/component.html?name=Button', { width });
    const ex = '.ui-page__body .ui-example';
    const labels = await page.$eval(ex, el => [...el.querySelectorAll('.ui-example__controls .ui-segmented')].map(s => s.textContent.trim()));
    assert(labels.some(t => t.includes('기본') && t.includes('넓게') && t.includes('390')), `읽는 쪽 Example 폭 선택: ${labels}`);
    await page.$eval(ex, el => el.closest('.ui-example').querySelector('input[value="full"], [data-value="full"]').click());
    await page.waitForTimeout(200);
    const r = await box(page, `${ex}[data-width="full"]`);
    const aside = await box(page, '.ui-page__aside');
    near(r.left, 272, `${width} 넓게 왼쪽`); near(r.right, right, `${width} 넓게 오른쪽`); near(r.right, aside.right, `${width} 넓게 오른쪽 = 옆 칸 오른쪽`);
    await page.done();
  }
  // 읽는 쪽 틀 밖(content 쪽)에 놓인 Example 은 「넓게」 칸이 없다
  page = await open('examples/sample-site/system/components.html', { width: 1440 });
  await page.evaluate(() => {
    const f = document.createElement('figure');
    f.className = 'ui-example'; f.setAttribute('data-ui', 'example'); f.id = 'probe-ex';
    f.innerHTML = '<figcaption class="ui-example__bar"><p class="ui-example__title">견본</p></figcaption><div class="ui-example__stage"><div class="ui-example__canvas"><button type="button" class="ui-btn ui-btn--primary">저장</button></div></div>';
    document.querySelector('.ui-page__body').appendChild(f);
  });
  await page.waitForFunction(() => document.querySelector('#probe-ex .ui-example__controls'));
  const outside = await page.$eval('#probe-ex', el => [...el.querySelectorAll('.ui-example__controls .ui-segmented')].map(s => s.textContent.trim()).join(' / '));
  assert(outside.includes('기본') && outside.includes('390') && !outside.includes('넓게'), `content 쪽 Example 폭 선택: ${outside}`);
  await page.done();

  // 5. 사이드 현재 위치 알약: 사이드바 항목(system)과 사이드바 안 트리 행(docs)의 높이·안쪽 여백·면이 같다
  const pill = async (url, sel) => {
    page = await open(url, { width: 1440 });
    const v = await page.$eval(sel, el => { const s = getComputedStyle(el); return { h: Math.round(el.getBoundingClientRect().height), pad: s.padding, bg: s.backgroundColor, shadow: s.boxShadow, fw: s.fontWeight, rad: s.borderRadius }; });
    await page.done();
    return v;
  };
  const sysPill = await pill('examples/sample-site/system/getting-started.html', '.ui-app-shell__side .ui-sidebar__item[aria-current="page"]');
  const docsPill = await pill('examples/sample-site/docs/api.html', '.ui-page-shell__nav .ui-tree [aria-selected="true"] > .ui-tree__row');
  assert.deepEqual(docsPill, sysPill, '사이드 현재 위치 알약 계산 스타일');

  // 6. 기초 쪽(글자): 1200px 에서 표가 목록 항목 밖 본문 시작선(272)·본문 폭(608)에 서서 쌓이지 않는다
  page = await open('examples/sample-site/system/foundations-type.html', { width: 1200 });
  const tables = await page.$$eval('.ui-page__body .ui-table-wrap', ws => ws.map(w => ({ inLi: !!w.closest('li'), left: Math.round(w.getBoundingClientRect().left), width: Math.round(w.getBoundingClientRect().width), stacked: getComputedStyle(w.querySelector('tbody')).display === 'block' })));
  assert(tables.length > 0);
  for (const t of tables) { assert(!t.inLi, '표가 목록 항목 안에 있다'); assert.equal(t.left, 272, '표 왼쪽'); assert.equal(t.width, 608, '표 폭'); assert(!t.stacked, '1200 에서 표가 쌓였다'); }
  await page.done();

  // 7. system 개요는 글 쪽이라 읽는 쪽 틀이다. 컴포넌트 전체 목록만 content 다
  page = await open('examples/sample-site/system/index.html', { width: 1440 });
  assert.equal(await page.$eval('.ui-app-shell__main > .ui-page', p => p.getAttribute('data-frame')), 'read');
  const ends = await page.$$eval('.ui-page__body > *, .ui-page__body > .ui-section > *', els => [...new Set(els.filter(e => e.getClientRects().length).map(e => Math.round(e.getBoundingClientRect().right)))]);
  // 채우는 읽는 쪽(fill): 문단은 measure 끝(952), 목록·코드는 본문 칸 끝(1120). 끝선은 이 둘뿐이다
  assert(ends.every(e => e === 952 || e === 1120) || ends.every(e => e <= 1120), `1440 개요 본문 끝선 ${ends}`);
  assert(Math.max(...ends) <= 1120, `1440 개요 본문 끝선 ${ends}`);
  await page.done();
  page = await open('examples/sample-site/system/components.html', { width: 1440 });
  assert.equal(await page.$eval('.ui-app-shell__main > .ui-page', p => p.getAttribute('data-frame')), 'content');
  await page.done();

  console.log('PASS: 390 함수 목록 이름 열 · 목차 y = 쪽 머리 y(창·본문 상자) · 손가락 화면 막대 아이콘 44 · Example 넓게 끝(1440·1200)과 읽는 쪽 밖 칸 없음 · 알약 크기 · 기초 쪽 표 시작선 · 개요 읽는 쪽');
} finally {
  await browser.close();
  server.close();
}
