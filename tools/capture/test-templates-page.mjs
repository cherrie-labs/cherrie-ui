// 문서 사이트 템플릿 쪽(examples/sample-site/system/templates.html)과 템플릿 상세(component.html?name=Template*)를 시험한다.
//   node tools/capture/test-templates-page.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 1440·700·390px × 밝음·어두움에서: 가로 넘침 0, 카드 수 = data.templates, 썸네일이 모두 늦게 불러오지 않는(eager) 그림이고
// 실제로 그려졌는지(빈 회색 칸 없음), 분류 탭이 44px 이고 「전체 + 견본이 있는 분류」인지, 390px 에서 한 줄·카드 단추가 44px 인지 본다.
// 분류 탭을 누르면 그 분류 카드만 남고 주소에 ?category= 가 붙는지, 왼쪽 탐색에 아이콘 달린 「템플릿」 항목과 분류 묶음이 있는지,
// 템플릿 상세의 경로가 「템플릿」이고 클래스 표·샘플에서 쓴 곳 절이 없는지, 없는 템플릿이 템플릿 목록으로 안내하는지 본다.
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

const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function open(url, { width = 1440, theme = 'light' } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .ui-skeleton'), null, { timeout: 10000 });
  await page.waitForTimeout(300);
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); await context.close(); };
  return page;
}

let checks = 0;
try {
  for (const width of [1440, 700, 390]) {
    for (const theme of ['light', 'dark']) {
      const page = await open('examples/sample-site/system/templates.html', { width, theme });
      const where = `${width}px ${theme}`;
      // 그림이 다 들어올 때까지(최대 10초) 기다린다. eager 라 스크롤하지 않아도 불러온다
      await page.waitForFunction(() => [...document.querySelectorAll('.app-tpl img')].every(i => i.complete), null, { timeout: 10000 });
      const r = await page.evaluate(() => {
        const D = window.SystemData;
        const imgs = [...document.querySelectorAll('.app-tpl img')];
        const cards = [...document.querySelectorAll('.app-tpl')];
        const tabs = [...document.querySelectorAll('.ui-tabs__tab')];
        const foot = [...document.querySelectorAll('.app-tpl .ui-card__foot .ui-btn')].map(b => b.getBoundingClientRect().height);
        return {
          over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          expected: D.templates.length, cards: cards.length, thumbs: D.templates.filter(t => t.thumb).length,
          imgs: imgs.length, lazy: imgs.filter(i => i.loading !== 'eager').length,
          broken: imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src')),
          theme: imgs.every(i => i.getAttribute('src').endsWith(`-${document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')}.jpg`)),
          placeholders: document.querySelectorAll('.app-tpl .ui-aspect__placeholder').length,
          tabs: tabs.map(t => t.getAttribute('data-category')), cats: ['all', ...D.templateCategories.map(c => c.id)],
          tabH: Math.min(...tabs.map(t => t.getBoundingClientRect().height)),
          cols: new Set(cards.map(c => Math.round(c.getBoundingClientRect().left))).size,
          foot: Math.min(...foot),
        };
      });
      assert.equal(r.over, 0, `${where} 가로 넘침`);
      assert(r.expected > 0, '템플릿이 하나도 없다(build.py 를 먼저 돌린다)');
      assert.equal(r.cards, r.expected, `${where} 카드 수`);
      assert.equal(r.thumbs, r.expected, `${where} 썸네일 없는 템플릿(thumbs.mjs --only Template… 로 찍는다)`);
      assert.equal(r.placeholders, 0, `${where} 그림 대신 자리표시 칸`);
      assert.equal(r.imgs, r.expected, `${where} 썸네일 그림 수`);
      assert.equal(r.lazy, 0, `${where} 늦게 불러오는 썸네일`);
      assert.deepEqual(r.broken, [], `${where} 그려지지 않은 썸네일`);
      assert(r.theme, `${where} 썸네일이 쪽 테마의 판이 아니다`);
      assert.deepEqual(r.tabs, r.cats, `${where} 분류 탭은 전체 + 견본이 있는 분류`);
      assert(r.tabH >= 44, `${where} 분류 탭 높이 ${r.tabH}`);
      if (width === 390) {
        assert.equal(r.cols, 1, '390px 카드 한 줄');
        assert(r.foot >= 44, `390px 카드 단추 높이 ${r.foot}`);
      }
      if (width === 1440) assert(r.cols >= 2, `1440px 카드 줄 수 ${r.cols}`);
      checks++;
      await page.done();
    }
  }

  // 분류 탭: 누르면 그 분류만 남고 주소에 ?category= 가 붙는다. 「전체」로 돌아오면 다 보인다
  let page = await open('examples/sample-site/system/templates.html');
  const cat = await page.evaluate(() => window.SystemData.templateCategories.slice(-1)[0]);
  await page.click(`.ui-tabs__tab[data-category="${cat.id}"]`);
  await page.waitForTimeout(150);
  let shown = await page.evaluate(() => [...document.querySelectorAll('.app-tpl')].filter(c => !c.hidden).map(c => c.getAttribute('data-category')));
  assert.equal(shown.length, cat.count, `「${cat.label}」 탭 카드 수`);
  assert(shown.every(c => c === cat.id), '다른 분류 카드가 남았다');
  assert.equal(new URL(page.url()).searchParams.get('category'), cat.id, '주소의 category');
  await page.click('.ui-tabs__tab[data-category="all"]');
  await page.waitForTimeout(150);
  shown = await page.evaluate(() => [...document.querySelectorAll('.app-tpl')].filter(c => !c.hidden).length);
  assert.equal(shown, await page.evaluate(() => window.SystemData.templates.length), '전체 탭');
  // 왼쪽 탐색: 아이콘 달린 「템플릿 · 전체 목록」이 지금 쪽이고, 분류 묶음이 견본이 있는 분류 수만큼 있다
  const nav = await page.evaluate(() => {
    const side = document.querySelector('.ui-app-shell__side');
    const cur = side.querySelector('a[aria-current="page"]');
    return { href: cur && cur.getAttribute('href'), icon: !!(cur && cur.querySelector('.ui-icon[data-icon]')),
      groups: side.querySelectorAll('[aria-controls^="s-tc-"]').length, cats: window.SystemData.templateCategories.length,
      title: [...side.querySelectorAll('.ui-sidebar__group-title')].map(t => t.textContent) };
  });
  assert.equal(nav.href, 'templates.html', '왼쪽 탐색의 지금 쪽');
  assert(nav.icon, '「템플릿」 탐색 항목 아이콘');
  assert(nav.title.includes('템플릿'), '탐색 묶음 제목 「템플릿」');
  assert.equal(nav.groups, nav.cats, '탐색의 분류 묶음 수');
  checks++;
  await page.done();

  // ?category= 로 열면 그 탭이 골라져 있다
  page = await open(`examples/sample-site/system/templates.html?category=${cat.id}`);
  assert.equal(await page.$eval('.ui-tabs__tab[aria-selected="true"]', t => t.getAttribute('data-category')), cat.id, '주소로 고른 탭');
  checks++;
  await page.done();

  // 템플릿 상세: 경로 「템플릿」, 분류 태그가 템플릿 쪽으로, 클래스 표·샘플에서 쓴 곳 없음, 탐색의 분류 묶음이 펼쳐짐
  const first = await (async () => { const p = await open('examples/sample-site/system/templates.html'); const n = await p.evaluate(() => window.SystemData.templates[0]); await p.done(); return n; })();
  page = await open(`examples/sample-site/system/component.html?name=${first.name}`);
  const d = await page.evaluate(() => ({
    crumb: document.querySelector('.ui-breadcrumb__link').textContent, crumbHref: document.querySelector('.ui-breadcrumb__link').getAttribute('href'),
    tag: document.querySelector('.ui-page-header__row .ui-tag').getAttribute('href'),
    api: !!document.getElementById('s-api'), usage: !!document.getElementById('s-usage'), overview: !!document.getElementById('s-overview'),
    open: !!document.querySelector('.ui-app-shell__side [aria-controls^="s-tc-"][aria-expanded="true"]'),
    cur: (document.querySelector('.ui-app-shell__side a[aria-current="page"]') || {}).textContent,
  }));
  assert.equal(d.crumb, '템플릿', '상세 경로');
  assert.equal(d.crumbHref, 'templates.html', '상세 경로 주소');
  assert.equal(d.tag, `templates.html?category=${first.category}`, '분류 태그 주소');
  assert(d.overview && !d.api && !d.usage, '템플릿 상세 절(개요 있음, 클래스 표·샘플에서 쓴 곳 없음)');
  assert(d.open, '탐색의 분류 묶음이 펼쳐져 있다');
  assert.equal(d.cur, first.name, '탐색의 지금 쪽');
  checks++;
  await page.done();

  // 없는 템플릿: 템플릿 목록으로 안내한다
  page = await open('examples/sample-site/system/component.html?name=TemplateNone');
  assert.equal(await page.$eval('.ui-empty__actions a', a => a.getAttribute('href')), 'templates.html', '없는 템플릿의 안내');
  checks++;
  await page.done();
  console.log(`템플릿 쪽 시험 ${checks}건 통과`);
} finally {
  await browser.close();
  server.close();
}
