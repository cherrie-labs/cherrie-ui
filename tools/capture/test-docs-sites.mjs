// 문서 두 사이트(examples/sample-site/system · docs)와 문서 쪽 견본(TemplateDocs)의 좌표를 잰다.
//   node tools/capture/test-docs-sites.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 390px docs 함수 목록 표의 이름 열이 눌리지 않는지, 목차가 쪽 머리와 같은 줄에서 시작하는지(창 스크롤·본문 상자 스크롤 둘 다),
// 손가락 화면 상단 막대 아이콘 단추가 44px 인지, system 위 막대의 구역 링크가 화면 가운데에 서고 지금 구역만 왼쪽 탐색에 보이는지, 테마 단추가 고른 값을 기억하는지, Example 기본이 본문 칸 안이고 「넓게」가 목차를 접어 그 예시만 쪽 안쪽 끝까지 펴며(다른 예시 폭·누른 예시 높이 그대로) 목차가 이미 접힌 폭과 읽는 쪽 틀 밖에서는 칸이 없는지,
// 사이드 현재 위치 알약 크기가 사이드바 항목과 트리 행에서 같은지, 기초 쪽 표가 목록 항목 밖 본문 시작선에 서는지,
// 샘플 묶음 첫 쪽이 문서 사이트로 넘기는지, 샘플 쪽 왼쪽 탐색·카드가 사이트 폴더 전부를 담는지 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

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

const browser = await launchBrowser();
async function open(url, { width = 1440, touch = false } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 10000 }).catch(() => {});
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
    const head = await box(page, '.cherrie-page > .cherrie-page-header');
    const toc = await box(page, '.cherrie-page__aside .cherrie-toc');
    near(toc.top, head.top, `${url} 목차 y = 쪽 머리 y`);
    // 스크롤하면 목차는 같은 자리에 붙어 있다
    const scroller = await page.evaluate(() => { const m = document.querySelector('.cherrie-app-shell:not(.cherrie-app-shell--window) .cherrie-app-shell__main'); if (m) { m.scrollTop = 600; return 'main'; } scrollTo(0, 600); return 'window'; });
    await page.waitForTimeout(200);
    near((await box(page, '.cherrie-page__aside .cherrie-toc')).top, toc.top, `${url} 스크롤한 뒤 목차 y(${scroller})`);
    await page.done();
  }

  // 3. 손가락 화면 390px: 위 막대의 아이콘 단추(검색·테마)가 메뉴 단추와 같은 44×44 다. 「시작하기」 알약은 숨고, 양 끝 아이콘이 쪽 여백선(16)에 닿는다
  page = await open('examples/sample-site/system/getting-started.html', { width: 390, touch: true });
  const search = await box(page, '.cherrie-top-nav .app-top-search');
  const themeBtn = await box(page, '.cherrie-top-nav .app-top-theme');
  const repoBtn = await box(page, '.cherrie-top-nav .app-top-repo');
  const menu = await box(page, '.cherrie-top-nav .cherrie-top-nav__toggle');
  near(search.height, 44, '390 손가락 화면 검색 아이콘 단추 높이'); near(search.width, 44, '390 손가락 화면 검색 아이콘 단추 폭');
  near(themeBtn.height, 44, '390 손가락 화면 테마 아이콘 단추 높이');
  near(menu.height, 44, '390 손가락 화면 메뉴 단추 높이');
  near(menu.left + 14, 16, '390 메뉴 아이콘 왼쪽 = 쪽 여백선'); near(repoBtn.right - 14, 390 - 16, '390 맨 끝 아이콘(GitHub 저장소) 오른쪽 = 쪽 여백선');
  assert.equal(await page.$eval('.app-top-start', el => el.getClientRects().length), 0, '390 시작하기 알약은 숨는다');
  await page.done();

  // 4. Example: 기본은 본문 칸 안이다(목차 칸에 들어가지 않는다). 템플릿 상세도 기본 폭으로 연다.
  //    「넓게」는 목차를 쪽 머리 아래 한 줄로 접고 누른 예시만 쪽 안쪽 끝까지 편다. 본문 칸은 그대로라 같은 쪽 다른 예시 폭이 바뀌지 않고,
  //    누른 예시는 화면에서 같은 높이에 머문다(2026-12-08 검토: 목차를 접으며 본문 칸을 넓히자 예시 묶음이 1열 → 2열이 되어 848 → 560, 위로 사라졌다).
  //    「기본」으로 돌리면 목차가 다시 옆에 선다. Button 의 넷째 예시는 2560 에서 2열 묶음 안이다
  for (const [width, left, bodyRight, innerRight] of [[1440, 272, 1120, 1408], [2560, 656, 1856, 2144]]) {
    for (const [name, idx] of [['Button', 0], ['TemplateEmpty', 0], ['Button', 3]]) {
      page = await open(`examples/sample-site/system/component.html?name=${name}`, { width });
      await page.$$eval('.cherrie-page__body .cherrie-example', (xs, i) => { xs.forEach(x => x.removeAttribute('data-pick')); xs[i].setAttribute('data-pick', ''); xs[i].scrollIntoView({ block: 'center' }); }, idx);
      await page.waitForTimeout(200);
      const ex = '.cherrie-page__body .cherrie-example[data-pick]';
      const widthsOf = () => page.$$eval('.cherrie-page__body .cherrie-example:not([data-pick])', xs => xs.map(x => Math.round(x.getBoundingClientRect().width)));
      const others = await widthsOf();
      const labels = await page.$eval(ex, el => [...el.querySelectorAll('.cherrie-example__controls .cherrie-segmented')].map(s => s.textContent.trim()));
      assert(labels.some(t => t.includes('기본') && t.includes('넓게') && t.includes('390')), `읽는 쪽 Example 폭 선택: ${labels}`);
      let r = await box(page, ex), aside = await box(page, '.cherrie-page__aside');
      assert(!await page.$eval(ex, el => el.hasAttribute('data-width')), `${name} ${width} 미리보기는 기본 폭으로 연다`);
      const top0 = r.top;
      if (idx === 0) { near(r.left, left, `${name} ${width} 기본 왼쪽`); near(r.right, bodyRight, `${name} ${width} 기본 오른쪽 = 본문 칸 끝`); }
      assert(aside.left >= r.right + 32, `${name} ${width} 목차가 미리보기 옆에 선다`);
      await page.$eval(ex, el => el.querySelector('input[value="full"]').click());
      await page.waitForTimeout(300);
      r = await box(page, `${ex}[data-width="full"]`); aside = await box(page, '.cherrie-page__aside');
      near(r.left, left, `${name}#${idx} ${width} 넓게 왼쪽`); near(r.right, innerRight, `${name}#${idx} ${width} 넓게 오른쪽 = 쪽 안쪽 끝`);
      near(r.top, top0, `${name}#${idx} ${width} 넓게: 누른 예시가 화면에서 같은 높이`);
      assert.deepEqual(await widthsOf(), others, `${name}#${idx} ${width} 넓게: 다른 예시 폭은 그대로`);
      assert(aside.bottom <= r.top, `${name} ${width} 넓게: 접힌 목차는 미리보기 위`);
      assert(await page.$eval('.cherrie-page__aside .cherrie-toc', n => n.hasAttribute('data-folded')), `${name} ${width} 넓게: 목차가 접힌다`);
      await page.$eval(ex, el => el.querySelector('input[value="wide"]').click());
      await page.waitForTimeout(200);
      near((await box(page, '.cherrie-page__aside')).right, innerRight, `${name} ${width} 기본으로 돌리면 목차가 다시 옆에 선다`);
      await page.done();
    }
  }
  // 목차가 이미 접힌 폭(1200: 쪽 안쪽 896 < 968)에서는 「넓게」가 바꿀 것이 없어 칸을 숨긴다. 넓게를 고른 채 좁아지면 기본으로 돌렸다가 넓어지면 되돌린다
  page = await open('examples/sample-site/system/component.html?name=TemplateEmpty', { width: 1440 });
  {
    const ex = '.cherrie-page__body .cherrie-example';
    const st = () => page.$eval(ex, el => ({ shown: el.querySelector('input[value="full"]').closest('label').getClientRects().length > 0, width: el.getAttribute('data-width') }));
    await page.$eval(ex, el => el.querySelector('input[value="full"]').click());
    await page.waitForTimeout(200);
    assert.deepEqual(await st(), { shown: true, width: 'full' }, '1440 넓게');
    for (const w of [1024, 1200, 1271]) {
      await page.setViewportSize({ width: w, height: 900 }); await page.waitForTimeout(300);
      assert.deepEqual(await st(), { shown: false, width: null }, `${w} 목차가 접힌 폭에서는 넓게 칸이 없다`);
    }
    await page.setViewportSize({ width: 1440, height: 900 }); await page.waitForTimeout(300);
    assert.deepEqual(await st(), { shown: true, width: 'full' }, '1440 으로 넓히면 넓게가 돌아온다');
  }
  await page.done();
  // 읽는 쪽 틀 밖(content 쪽)에 놓인 Example 은 「넓게」 칸이 없다
  page = await open('examples/sample-site/system/components.html', { width: 1440 });
  await page.evaluate(() => {
    const f = document.createElement('figure');
    f.className = 'cherrie-example'; f.setAttribute('data-cherrie', 'example'); f.id = 'probe-ex';
    f.innerHTML = '<figcaption class="cherrie-example__bar"><p class="cherrie-example__title">견본</p></figcaption><div class="cherrie-example__stage"><div class="cherrie-example__canvas"><button type="button" class="cherrie-btn cherrie-btn--primary">저장</button></div></div>';
    document.querySelector('.cherrie-page__body').appendChild(f);
  });
  await page.waitForFunction(() => document.querySelector('#probe-ex .cherrie-example__controls'));
  const outside = await page.$eval('#probe-ex', el => [...el.querySelectorAll('.cherrie-example__controls .cherrie-segmented')].map(s => s.textContent.trim()).join(' / '));
  assert(outside.includes('기본') && outside.includes('390') && !outside.includes('넓게'), `content 쪽 Example 폭 선택: ${outside}`);
  await page.done();

  // 5. 사이드 현재 위치 알약: 사이드바 항목(system)과 사이드바 안 트리 행(docs)의 높이·안쪽 여백·면이 같다
  const pill = async (url, sel) => {
    page = await open(url, { width: 1440 });
    const v = await page.$eval(sel, el => { const s = getComputedStyle(el); return { h: Math.round(el.getBoundingClientRect().height), pad: s.padding, bg: s.backgroundColor, shadow: s.boxShadow, fw: s.fontWeight, rad: s.borderRadius }; });
    await page.done();
    return v;
  };
  const sysPill = await pill('examples/sample-site/system/getting-started.html', '.cherrie-page-shell__nav .cherrie-sidebar__item[aria-current="page"]');
  const docsPill = await pill('examples/sample-site/docs/api.html', '.cherrie-page-shell__nav .cherrie-tree [aria-selected="true"] > .cherrie-tree__row');
  assert.deepEqual(docsPill, sysPill, '사이드 현재 위치 알약 계산 스타일');

  // 6. 기초 쪽(글자): 1200px 에서 표가 목록 항목 밖 본문 시작선(272)에 서서 쌓이지 않는다. 본문 칸은 896(목차가 접힌다)이고,
  //    표는 남는 폭을 받을 열이 있든 없든 본문 칸 끝(896)에서 멈춘다 — 한 쪽의 끝선은 하나다
  page = await open('examples/sample-site/system/foundations-type.html', { width: 1200 });
  const tables = await page.$$eval('.cherrie-page__body .cherrie-table-wrap', ws => ws.map(w => ({ inLi: !!w.closest('li'), left: Math.round(w.getBoundingClientRect().left), width: Math.round(w.getBoundingClientRect().width), stacked: getComputedStyle(w.querySelector('tbody')).display === 'block' })));
  assert(tables.length > 0);
  for (const t of tables) { assert(!t.inLi, '표가 목록 항목 안에 있다'); assert.equal(t.left, 272, '표 왼쪽'); assert.equal(t.width, 896, `표 폭 ${t.width}`); assert(!t.stacked, '1200 에서 표가 쌓였다'); }
  await page.done();

  // 7. system 개요는 글 쪽이라 읽는 쪽 틀이다. 컴포넌트 전체 목록만 content 다
  page = await open('examples/sample-site/system/index.html', { width: 1440 });
  assert.equal(await page.$eval('#main.cherrie-page', p => p.getAttribute('data-frame')), 'read');
  const ends = await page.$$eval('.cherrie-page__body > *, .cherrie-page__body > .cherrie-section > *', els => [...new Set(els.filter(e => e.getClientRects().length).map(e => Math.round(e.getBoundingClientRect().right)))]);
  // 채우는 읽는 쪽(fill): 문단·목록·코드가 모두 본문 칸 끝(1120)에서 멈춘다. 끝선은 하나다(글 묶음이 measure 952 에서 끊기지 않는다)
  assert.deepEqual(ends, [1120], `1440 개요 본문 끝선 ${ends}`);
  const desc = await page.$eval('.cherrie-page-header__desc', el => Math.round(el.getBoundingClientRect().right));
  assert.equal(desc, 1120, `1440 개요 쪽 머리 설명 오른쪽 끝 ${desc}`);
  await page.done();
  page = await open('examples/sample-site/system/components.html', { width: 1440 });
  assert.equal(await page.$eval('#main.cherrie-page', p => p.getAttribute('data-frame')), 'content');
  await page.done();

  // 8. system 위 막대(TopNav --center): 구역 링크 여섯이 화면 가운데에 서고(왼쪽 상표·오른쪽 단추 폭이 달라도), 지금 구역만 진하다.
  //    왼쪽 탐색은 지금 구역의 묶음만 보이고, 쪽이 하나뿐인 구역(테마)은 왼쪽 탐색이 없어 좌우 여백이 같다
  for (const [url, width, sec, sideFirst] of [
    ['examples/sample-site/system/foundations-color.html', 1440, '문서', '시작하기'],
    ['examples/sample-site/system/component.html?name=Button', 2560, '컴포넌트', null],
    ['examples/sample-site/system/templates.html', 1200, '템플릿', null],
    ['examples/sample-site/system/themes.html', 1440, '테마', undefined],
  ]) {
    page = await open(url, { width });
    const h = await page.evaluate(() => {
      const r = el => el.getBoundingClientRect();
      const links = document.querySelector('.cherrie-top-nav__links');
      const nav = document.querySelector('.cherrie-page-shell__nav');
      const main = document.querySelector('#main');
      const cs = getComputedStyle(main);
      return {
        mid: (r(links).left + r(links).right) / 2,
        labels: [...links.querySelectorAll('.cherrie-top-nav__link')].map(a => a.textContent),
        cur: [...links.querySelectorAll('[aria-current]')].map(a => [a.textContent, getComputedStyle(a).fontWeight]),
        brand: r(document.querySelector('.cherrie-top-nav__brand')).left, end: r(document.querySelector('.cherrie-top-nav__actions')).right,
        side: nav ? { first: (nav.querySelector('.cherrie-sidebar__group-title') || {}).textContent || null, keys: [...nav.querySelectorAll('a.cherrie-sidebar__item')].map(a => a.getAttribute('href')) } : undefined,
        pad: [parseFloat(cs.paddingLeft), parseFloat(cs.paddingRight)], mainLeft: r(main).left,
      };
    });
    near(h.mid, width / 2, `${url} 구역 링크 가운데 = 화면 가운데`);
    assert.deepEqual(h.labels, ['문서', '컴포넌트', '템플릿', '테마', '놀이터', '샘플']);
    assert.equal(h.cur.length, 1, `${url} 지금 구역 하나`); assert.equal(h.cur[0][0], sec); assert.equal(h.cur[0][1], '600');
    near(h.brand, 32, `${url} 상표 x = 쪽 여백`); near(h.end, width - 32, `${url} 막대 오른쪽 끝 = 화면 − 쪽 여백`);
    if (sideFirst === undefined) {
      assert.equal(h.side, undefined, `${url} 왼쪽 탐색이 없다`);
      near(h.mainLeft, 0, `${url} 쪽 틀이 화면 왼쪽부터`); near(h.pad[0], h.pad[1], `${url} 좌우 여백이 같다`);
    } else {
      assert(h.side, `${url} 왼쪽 탐색`);
      assert.equal(h.side.first, sideFirst, `${url} 왼쪽 탐색 첫 묶음 제목`);
      if (sec === '문서') assert(!h.side.keys.some(k => /^(components|templates|themes|playground)\.html/.test(k)), `${url} 문서 구역 탐색에 다른 구역 쪽이 없다: ${h.side.keys}`);
      else assert(!h.side.keys.some(k => /^(index|tokens|themes|playground)\.html/.test(k)), `${url} ${sec} 구역 탐색에 다른 구역 쪽이 없다: ${h.side.keys}`);
    }
    await page.done();
  }
  // 1023px: 구역 링크가 접히고 메뉴 단추가 서랍(구역 링크 + 지금 구역 나무)을 연다. 왼쪽 탐색 칸도 숨는다
  page = await open('examples/sample-site/system/foundations-color.html', { width: 1023 });
  assert.equal(await page.$eval('.cherrie-top-nav__links', el => getComputedStyle(el).display), 'none', '1023 구역 링크는 접힌다');
  assert.equal(await page.$eval('.cherrie-page-shell__nav', el => getComputedStyle(el).display), 'none', '1023 왼쪽 탐색 칸은 숨는다');
  await page.click('.cherrie-top-nav__toggle');
  await page.waitForFunction(() => document.querySelector('#site-menu').open);
  const drawer = await page.$eval('#site-menu', d => ({ secs: [...d.querySelectorAll('.cherrie-sidebar__group')][0].querySelectorAll('.cherrie-sidebar__item').length, cur: [...d.querySelectorAll('[aria-current="page"]')].map(a => a.textContent.trim()) }));
  assert.equal(drawer.secs, 6, '서랍 첫 묶음은 구역 여섯');
  assert.deepEqual(drawer.cur, ['문서', '색'], '서랍의 지금 구역 · 지금 쪽');
  await page.done();
  // 샘플 묶음 첫 쪽(examples/sample-site/index.html)은 스크립트 없이 문서 사이트 개요로 넘어간다
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, javaScriptEnabled: false });
    await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    const pg = await context.newPage();
    await pg.goto(`${origin}/examples/sample-site/index.html`);
    await pg.waitForURL(/\/system\/index\.html$/, { timeout: 5000 });
    await context.close();
  }
  // 위 막대 「샘플」은 문서 사이트 안 샘플 쪽이다. 왼쪽 탐색: 전체 목록 + 사이트 폴더마다 한 줄(README 「사이트」 표의 차례), 카드 수 = 사이트 수
  {
    const sites = (await fs.readdir(path.join(root, 'examples/sample-site'), { withFileTypes: true }))
      .filter(e => e.isDirectory() && !['system', 'shared'].includes(e.name)).map(e => e.name);
    page = await open('examples/sample-site/system/samples.html', { width: 1440 });
    const s = await page.evaluate(() => ({
      top: [...document.querySelectorAll('.cherrie-top-nav__link')].find(a => a.textContent === '샘플').getAttribute('href'),
      cur: [...document.querySelectorAll('.cherrie-top-nav__link[aria-current]')].map(a => a.textContent),
      side: [...document.querySelectorAll('.cherrie-page-shell__nav a.cherrie-sidebar__item')].map(a => [a.getAttribute('href'), a.getAttribute('aria-current')]),
      cards: [...document.querySelectorAll('.app-sample')].map(c => ({ thumb: !!c.querySelector('img[data-sample-thumb]') && c.querySelector('img').complete && c.querySelector('img').naturalWidth > 0, open: c.querySelector('.cherrie-card__foot .cherrie-btn--secondary').getAttribute('href') })),
      desc: document.querySelector('.cherrie-page-header__desc').textContent,
    }));
    assert.equal(s.top, 'samples.html'); assert.deepEqual(s.cur, ['샘플']);
    assert.deepEqual(s.side.map(x => x[0]).sort(), ['samples.html', ...sites.map(d => `samples.html?site=${d}`)].sort(), '왼쪽 탐색 = 전체 목록 + 사이트 폴더 전부');
    assert.deepEqual(s.side[0], ['samples.html', 'page']);
    assert.equal(s.cards.length, sites.length, '사이트 카드 수 = 사이트 폴더 수');
    assert(s.cards.every(c => c.thumb), '카드마다 썸네일이 불러와졌다');
    assert(s.cards.every(c => /^\.\.\/[a-z]+\/index\.html$/.test(c.open)), '「열기」는 사이트 첫 쪽');
    assert(s.desc.includes(['', '', '', '', '', '', '', '', '', '아홉', '열'][sites.length] || String(sites.length)), `설명의 사이트 수: ${s.desc}`);
    await page.done();
    page = await open('examples/sample-site/system/samples.html?site=commerce', { width: 1440 });
    const d = await page.evaluate(() => ({
      h1: document.querySelector('h1').textContent,
      cur: [...document.querySelectorAll('.cherrie-page-shell__nav [aria-current="page"]')].map(a => a.getAttribute('href')),
      top: [...document.querySelectorAll('.cherrie-top-nav__link[aria-current]')].map(a => a.textContent),
      pages: document.querySelectorAll('#t-pages ~ * a.cherrie-list__row, section[aria-labelledby="t-pages"] a.cherrie-list__row').length,
      states: document.querySelectorAll('section[aria-labelledby="t-states"] a.cherrie-list__row').length,
    }));
    assert.equal(d.h1, '소담 공방 주문 관리');
    assert.deepEqual(d.cur, ['samples.html?site=commerce']); assert.deepEqual(d.top, ['샘플']);
    assert(d.pages >= 4 && d.states >= 10, `commerce 쪽 ${d.pages} · 상태 ${d.states}`);
    await page.done();
  }
  // 테마 단추: 처음은 시스템 설정(어두움)을 따르고, 누르면 반대(밝음)로 바꿔 기억한다. 다시 열어도 밝음이다
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark', locale: 'ko-KR' });
    await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
    const pg = await context.newPage();
    await pg.goto(`${origin}/examples/sample-site/system/index.html`, { waitUntil: 'load' });
    await pg.waitForTimeout(300);
    assert.equal(await pg.$eval('.app-top-theme', b => b.getAttribute('aria-label')), '밝은 테마로 바꾸기', '시스템 어두움이면 단추는 밝음으로 간다');
    assert.equal(await pg.evaluate(() => document.documentElement.getAttribute('data-theme')), null, '처음은 자동(속성 없음)');
    await pg.click('.app-top-theme');
    assert.equal(await pg.evaluate(() => document.documentElement.getAttribute('data-theme')), 'light');
    await pg.goto(`${origin}/examples/sample-site/system/components.html`, { waitUntil: 'load' });
    await pg.waitForTimeout(300);
    assert.equal(await pg.evaluate(() => document.documentElement.getAttribute('data-theme')), 'light', '고른 테마를 다음 쪽에서도 기억한다');
    assert.equal(await pg.$eval('.app-top-theme', b => b.getAttribute('aria-label')), '어두운 테마로 바꾸기');
    await context.close();
  }

  console.log('PASS: 390 함수 목록 이름 열 · 목차 y = 쪽 머리 y(창·본문 상자) · 손가락 화면 막대 아이콘 44 · Example 기본 = 본문 칸·넓게는 목차 접고 그 예시만 펌·다른 예시 폭·누른 높이 그대로(1440·2560)·목차가 접힌 폭(1024~1271)과 읽는 쪽 밖 칸 없음 · 알약 크기 · 기초 쪽 표 시작선 · 개요 읽는 쪽 · 위 막대 구역 링크 가운데 · 구역별 왼쪽 탐색 · 1023 서랍 · 샘플 묶음 첫 쪽 넘김 · 샘플 쪽 탐색·카드·사이트 설명 · 테마 기억');
} finally {
  await browser.close();
  server.close();
}
