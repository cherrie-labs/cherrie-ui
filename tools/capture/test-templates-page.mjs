// 문서 사이트 템플릿 쪽(examples/sample-site/system/templates.html)과 템플릿 상세(component.html?name=Template*)를 시험한다.
//   node tools/capture/test-templates-page.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 1440·1200·700·390px × 밝음·어두움에서: 가로 넘침 0, 카드 수 = data.templates, 썸네일이 모두 늦게 불러오지 않는(eager) 그림이고
// 실제로 그려졌는지(빈 회색 칸 없음), 썸네일이 찍은 창(576px)의 0.5배 이상으로 보이는지, 분류 탭이 44px 이고 「전체 + 견본이 있는 분류」인지,
// 한 줄의 카드 수(1440·1200·700 두 장 · 390 한 장), 덜 찬 마지막 줄이 가운데인지, 카드 제목이 h1 아래 h2 인지, 390px 에서 카드 단추와 제목 링크가 44px 인지 본다.
// ?category= 로 열면 고른 탭이 넘치는 탭 목록의 보이는 범위 안에 있는지(390·700px) 본다.
// 분류 탭을 누르면 그 분류 카드만 남고 주소에 ?category= 가 붙는지, 왼쪽 탐색에 아이콘 달린 「템플릿」 항목과 분류 묶음이 있는지,
// 템플릿 상세의 경로가 「템플릿」이고 클래스 표·샘플에서 쓴 곳 절이 없는지, 없는 템플릿이 템플릿 목록으로 안내하는지 본다.
// 화면에 보이는 템플릿 이름(카드 제목·상세 제목·경로·탐색·검색 결과)은 폴더 이름에서 「Template」을 뗀 이름(data.templates 의 label)이다.
// 「크게 열기」는 쪽을 옮기지 않고 거의 화면 전체의 대화상자를 연다: 상하좌우 여백이 같고(1440·700px 24, 390px 0), 키보드로 열고 Esc 로 닫으면
// 포커스가 연 단추로 돌아오며, 열린 동안 주소에 #preview= 가 붙고 뒤로 가기가 대화상자를 닫는다. 그 주소를 바로 열면 열린 채 시작한다.
// 주소에 절 위치(#s-…)가 있어도 닫은 뒤 포커스와 스크롤이 연 때 그대로이고, 앞으로 가기로 다시 연 대화상자를 닫으면 그 기록을 되돌린다.
// 없는 이름의 #preview= 는 주소에서 지운다. 패턴 쪽 「화면 견본」 링크도 「Template」을 뗀 이름이고 같은 대화상자를 연다.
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

const browser = await launchBrowser();
async function open(url, { width = 1440, theme = 'light' } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 10000 });
  await page.waitForTimeout(300);
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); await context.close(); };
  return page;
}

let checks = 0;
try {
  // 썸네일을 찍은 창의 폭(thumbs.mjs TPL.crop). 카드에서 이 폭의 0.5배 이상이어야 글자가 읽힌다
  const CROP_W = 576;
  // 1440 은 한 줄에 두 장이다. 2026-12-09 부터 목록 쪽도 목차 쪽과 같은 본문 칸(848)을 써서, 카드 최소 폭 320 셋(992)이 들어가지 않는다.
  // 최소 폭을 줄이면 썸네일이 찍은 창의 0.5배 아래로 줄어 글자가 읽히지 않는다. 1920 이상(본문 칸 1200)은 한 줄에 세 장이다
  const COLS = { 1440: 2, 1200: 2, 700: 2, 390: 1 };
  // 보이는 카드를 줄마다 묶어 줄의 왼쪽·오른쪽 빈 폭을 잰다(덜 찬 줄도 좌우가 같아야 한다)
  const rowGaps = () => {
    const grid = document.querySelector('.app-tpl-grid').getBoundingClientRect();
    const rows = {};
    [...document.querySelectorAll('.app-tpl:not([hidden])')].forEach(c => { const r = c.getBoundingClientRect(); (rows[Math.round(r.top)] ||= []).push(r); });
    return Object.values(rows).map(rs => [Math.round(Math.min(...rs.map(r => r.left)) - grid.left), Math.round(grid.right - Math.max(...rs.map(r => r.right)))]);
  };
  for (const width of [1440, 1200, 700, 390]) {
    for (const theme of ['light', 'dark']) {
      const page = await open('examples/sample-site/system/templates.html', { width, theme });
      const where = `${width}px ${theme}`;
      // 그림이 다 들어올 때까지(최대 10초) 기다린다. eager 라 스크롤하지 않아도 불러온다
      await page.waitForFunction(() => [...document.querySelectorAll('.app-tpl img')].every(i => i.complete), null, { timeout: 10000 });
      const r = await page.evaluate(() => {
        const D = window.SystemData;
        const imgs = [...document.querySelectorAll('.app-tpl img')];
        const cards = [...document.querySelectorAll('.app-tpl')];
        const tabs = [...document.querySelectorAll('.cherrie-tabs__tab')];
        const foot = [...document.querySelectorAll('.app-tpl .cherrie-card__foot .cherrie-btn')].map(b => b.getBoundingClientRect().height);
        return {
          over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          expected: D.templates.length, cards: cards.length, thumbs: D.templates.filter(t => t.thumb).length,
          imgs: imgs.length, lazy: imgs.filter(i => i.loading !== 'eager').length,
          broken: imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src')),
          theme: imgs.every(i => i.getAttribute('src').endsWith(`-${document.documentElement.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')}.jpg`)),
          placeholders: document.querySelectorAll('.app-tpl .cherrie-aspect__placeholder').length,
          tabs: tabs.map(t => t.getAttribute('data-category')), cats: ['all', ...D.templateCategories.map(c => c.id)],
          tabH: Math.min(...tabs.map(t => t.getBoundingClientRect().height)),
          // 한 줄의 카드 수는 첫 줄 카드 수다(덜 찬 마지막 줄은 가운데로 밀려 왼쪽 자리가 다르다)
          cols: cards.filter(c => Math.round(c.getBoundingClientRect().top) === Math.round(cards[0].getBoundingClientRect().top)).length,
          foot: Math.min(...foot),
          link: Math.min(...[...document.querySelectorAll('.app-tpl__link')].map(a => a.getBoundingClientRect().height)),
          thumbW: Math.min(...[...document.querySelectorAll('.app-tpl__thumb')].map(a => a.getBoundingClientRect().width)),
          heads: [...document.querySelectorAll('#main :is(h1, h2, h3, h4)')].map(h => +h.tagName[1]),
          titleTag: [...new Set(cards.map(c => c.querySelector('.cherrie-card__title').tagName))],
          titles: cards.map(c => c.querySelector('.cherrie-card__title').textContent), labels: D.templates.map(t => t.label),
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
      assert.equal(r.cols, COLS[width], `${where} 한 줄 카드 수`);
      assert(r.thumbW / CROP_W >= 0.5, `${where} 썸네일 폭 ${r.thumbW}px 은 찍은 창 ${CROP_W}px 의 0.5배 미만`);
      assert.deepEqual(r.titleTag, ['H2'], `${where} 카드 제목은 h2`);
      assert.deepEqual(r.titles, r.labels, `${where} 카드 제목은 「Template」을 뗀 이름`);
      assert(r.titles.every(t => !/^Template/.test(t)), `${where} 카드 제목에 Template 접두어`);
      r.heads.forEach((h, i) => assert(i === 0 ? h === 1 : h <= r.heads[i - 1] + 1, `${where} 제목 차례가 h${r.heads[i - 1]} 다음 h${h} 로 건너뛴다`));
      for (const [l, rt] of await page.evaluate(rowGaps)) assert(Math.abs(l - rt) <= 2, `${where} 카드 줄 좌우 빈 폭 ${l}·${rt}`);
      if (width === 390) {
        assert(r.foot >= 44, `390px 카드 단추 높이 ${r.foot}`);
        assert(r.link >= 44, `390px 카드 제목 링크 높이 ${r.link}`);
      }
      checks++;
      await page.done();
    }
  }

  // 분류 탭: 누르면 그 분류만 남고 주소에 ?category= 가 붙는다. 「전체」로 돌아오면 다 보인다
  let page = await open('examples/sample-site/system/templates.html');
  const cat = await page.evaluate(() => window.SystemData.templateCategories.slice(-1)[0]);
  await page.click(`.cherrie-tabs__tab[data-category="${cat.id}"]`);
  await page.waitForTimeout(150);
  let shown = await page.evaluate(() => [...document.querySelectorAll('.app-tpl')].filter(c => !c.hidden).map(c => c.getAttribute('data-category')));
  assert.equal(shown.length, cat.count, `「${cat.label}」 탭 카드 수`);
  assert(shown.every(c => c === cat.id), '다른 분류 카드가 남았다');
  assert.equal(new URL(page.url()).searchParams.get('category'), cat.id, '주소의 category');
  await page.click('.cherrie-tabs__tab[data-category="all"]');
  await page.waitForTimeout(150);
  shown = await page.evaluate(() => [...document.querySelectorAll('.app-tpl')].filter(c => !c.hidden).length);
  assert.equal(shown, await page.evaluate(() => window.SystemData.templates.length), '전체 탭');
  // 왼쪽 탐색: 템플릿 구역의 묶음만 있다. 아이콘 달린 「전체 목록」이 지금 쪽이고, 분류 묶음이 견본이 있는 분류 수만큼 있다.
  // 구역 이름은 위 막대가 말하므로 탐색 묶음 제목을 두지 않는다
  const nav = await page.evaluate(() => {
    const side = document.querySelector('.cherrie-page-shell__nav');
    const cur = side.querySelector('a[aria-current="page"]');
    return { href: cur && cur.getAttribute('href'), icon: !!(cur && cur.querySelector('.cherrie-icon[data-icon]')),
      groups: side.querySelectorAll('[aria-controls^="s-tc-"]').length, cats: window.SystemData.templateCategories.length,
      title: [...side.querySelectorAll('.cherrie-sidebar__group-title')].map(t => t.textContent),
      section: (document.querySelector('.cherrie-top-nav__links [aria-current]') || {}).textContent,
      others: side.querySelectorAll('a[href^="components.html"], a[href^="index.html"], a[href^="themes.html"]').length };
  });
  assert.equal(nav.href, 'templates.html', '왼쪽 탐색의 지금 쪽');
  assert(nav.icon, '「템플릿」 탐색 항목 아이콘');
  assert.deepEqual(nav.title, [], '탐색 묶음 제목이 위 막대 구역 이름을 되풀이하지 않는다');
  assert.equal(nav.section, '템플릿', '위 막대 지금 구역');
  assert.equal(nav.others, 0, '왼쪽 탐색에 다른 구역 쪽이 없다');
  assert.equal(nav.groups, nav.cats, '탐색의 분류 묶음 수');
  checks++;
  await page.done();

  // ?category= 로 열면 그 탭이 골라져 있고, 탭 목록이 넘치는 좁은 화면에서도 고른 탭이 목록의 보이는 범위 안에 있다.
  // 덜 찬 줄(분류 카드가 열 수보다 적다)도 좌우 빈 폭이 같다
  for (const width of [1440, 700, 390]) {
    page = await open(`examples/sample-site/system/templates.html?category=${cat.id}`, { width });
    const t = await page.evaluate(() => {
      const list = document.querySelector('.cherrie-tabs__list').getBoundingClientRect();
      const tab = document.querySelector('.cherrie-tabs__tab[aria-selected="true"]');
      const r = tab.getBoundingClientRect();
      return { id: tab.getAttribute('data-category'), inside: r.left >= list.left - 0.5 && r.right <= list.right + 0.5, scrollY: window.scrollY };
    });
    assert.equal(t.id, cat.id, `${width}px 주소로 고른 탭`);
    assert(t.inside, `${width}px 고른 탭이 탭 목록 밖에 있다`);
    assert.equal(t.scrollY, 0, `${width}px 탭을 보이게 하려고 쪽이 움직였다`);
    for (const [l, rt] of await page.evaluate(rowGaps)) assert(Math.abs(l - rt) <= 2, `${width}px 분류 카드 줄 좌우 빈 폭 ${l}·${rt}`);
    checks++;
    await page.done();
  }

  // 템플릿 상세: 경로 「템플릿」, 분류 태그가 템플릿 쪽으로, 클래스 표·샘플에서 쓴 곳 없음, 탐색의 분류 묶음이 펼쳐짐
  const first = await (async () => { const p = await open('examples/sample-site/system/templates.html'); const n = await p.evaluate(() => window.SystemData.templates[0]); await p.done(); return n; })();
  page = await open(`examples/sample-site/system/component.html?name=${first.name}`);
  const d = await page.evaluate(() => ({
    crumb: document.querySelector('.cherrie-breadcrumb__link').textContent, crumbHref: document.querySelector('.cherrie-breadcrumb__link').getAttribute('href'),
    tag: document.querySelector('.cherrie-page-header__row .cherrie-tag').getAttribute('href'),
    api: !!document.getElementById('s-api'), usage: !!document.getElementById('s-usage'), overview: !!document.getElementById('s-overview'),
    open: !!document.querySelector('.cherrie-page-shell__nav [aria-controls^="s-tc-"][aria-expanded="true"]'),
    cur: (document.querySelector('.cherrie-page-shell__nav a[aria-current="page"]') || {}).textContent,
    section: (document.querySelector('.cherrie-top-nav__links [aria-current]') || {}).textContent,
    h1: document.querySelector('#main h1').textContent, current: document.querySelector('.cherrie-breadcrumb__current').textContent, title: document.title,
  }));
  assert.equal(d.h1, first.label, '상세 제목은 「Template」을 뗀 이름');
  assert.equal(d.current, first.label, '상세 경로의 지금 쪽 이름');
  assert(d.title.startsWith(`${first.label} 템플릿 — `), `문서 제목(같은 이름의 부품 쪽과 갈리게 「템플릿」을 붙인다) ${d.title}`);
  assert.equal(d.crumb, '템플릿', '상세 경로');
  assert.equal(d.crumbHref, 'templates.html', '상세 경로 주소');
  assert.equal(d.tag, `templates.html?category=${first.category}`, '분류 태그 주소');
  assert(d.overview && !d.api && !d.usage, '템플릿 상세 절(개요 있음, 클래스 표·샘플에서 쓴 곳 없음)');
  assert(d.open, '탐색의 분류 묶음이 펼쳐져 있다');
  assert.equal(d.cur, first.label, '탐색의 지금 쪽');
  // ⌘K 검색 결과의 템플릿 이름도 「Template」을 뗀 이름이다
  await page.keyboard.press('Control+k');
  await page.waitForFunction(() => document.getElementById('docs-search')?.open);
  await page.keyboard.type(first.label.toLowerCase());
  await page.waitForTimeout(200);
  const found = await page.evaluate(() => [...document.querySelectorAll('#docs-search [role="option"]')].map(o => o.textContent));
  assert(found.some(t => t.startsWith(first.label)), `검색 결과에 ${first.label}: ${found.slice(0, 5)}`);
  assert(!found.some(t => /^Template/.test(t)), `검색 결과에 Template 접두어: ${found.slice(0, 5)}`);
  assert.equal(d.section, '템플릿', '템플릿 상세의 위 막대 지금 구역');
  checks++;
  await page.done();

  // 템플릿 상세 절: 모든 견본에서 「바꿔 쓸 때 지킬 것」이 「하지 말 것」과 붙어 있고(하지 말 것이 있으면), README 이름 그대로 서는 절(s-readme-N)로 밀리지 않는다.
  // 「쓰는 부품」은 미리보기에서 찾은 부품 표이고 늦게 불러오는 그림이 없다. 제목 차례가 건너뛰지 않는다
  for (const t of await (async () => { const p = await open('examples/sample-site/system/templates.html'); const l = await p.evaluate(() => window.SystemData.templates.map(x => x.name)); await p.done(); return l; })()) {
    page = await open(`examples/sample-site/system/component.html?name=${t}`);
    const s = await page.evaluate(() => ({
      ids: [...document.querySelectorAll('#view > section')].map(x => x.getAttribute('aria-labelledby')),
      // 표준 절에 잇지 못하고 README 이름 그대로 선 절(s-readme-N)의 제목
      more: [...document.querySelectorAll('section[aria-labelledby^="s-readme-"] h2')].map(h => h.textContent.trim()),
      doTitle: (document.getElementById('s-do') || {}).textContent,
      uses: document.querySelectorAll('section[aria-labelledby="s-related"] tbody tr').length,
      lazy: document.querySelectorAll('#view img[loading="lazy"]').length,
      heads: [...document.querySelectorAll('#main :is(h1, h2, h3, h4)')].map(h => +h.tagName[1]),
      docUses: (window.SystemComponentDocs[new URLSearchParams(location.search).get('name')] || {}).related.length,
      // 쪽 머리·예시 틀 제목·사이드 지금 쪽에 보이는 이름(README 본문 글은 원문 그대로라 보지 않는다)
      shownNames: [...document.querySelectorAll('.cherrie-page-header, .cherrie-example__title, .cherrie-page-shell__nav [aria-current="page"]')].map(e => e.textContent).join(' | '),
    }));
    assert(!/Template[A-Z]/.test(s.shownNames), `${t} 화면에 보이는 이름에 Template 접두어: ${s.shownNames}`);
    assert(s.ids.includes('s-do'), `${t} 「바꿔 쓸 때 지킬 것」 절`);
    assert.equal(s.doTitle, '바꿔 쓸 때 지킬 것', `${t} 지킬 것 절 이름`);
    if (s.ids.includes('s-dont')) assert.equal(s.ids.indexOf('s-dont'), s.ids.indexOf('s-do') + 1, `${t} 지킬 것과 하지 말 것이 떨어져 있다`);
    assert(!s.more.includes('바꿔 쓸 때 지킬 것') && !s.more.some(h => h.startsWith('화면 순서')), `${t} 표준 절에 잇지 못한 README 절로 밀린 규칙 절: ${s.more}`);
    assert(s.uses > 0 && s.uses === s.docUses, `${t} 쓰는 부품 표 ${s.uses}행`);
    assert.equal(s.lazy, 0, `${t} 늦게 불러오는 그림`);
    s.heads.forEach((h, i) => assert(i === 0 ? h === 1 : h <= s.heads[i - 1] + 1, `${t} 제목 차례 h${s.heads[i - 1]} → h${h}`));
    checks++;
    await page.done();
  }

  // 크게 보기 대화상자: 키보드로 열고 닫는다. 여백·이름·주소·폭·테마·포커스 복귀
  const viewer = () => document.getElementById('tpl-viewer');
  const viewerState = () => {
    const dlg = document.getElementById('tpl-viewer');
    const box = dlg.querySelector('.cherrie-dialog').getBoundingClientRect();
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const frame = dlg.querySelector('iframe');
    let theme = null;
    try { theme = frame.contentDocument.documentElement.getAttribute('data-theme'); } catch (e) { theme = 'x'; }
    return { open: dlg.open, margins: [box.top, vw - box.right, vh - box.bottom, box.left].map(Math.round),
      title: dlg.querySelector('#tpl-viewer-title').textContent, labelled: dlg.getAttribute('aria-labelledby'),
      frameTitle: frame.title, src: frame.getAttribute('src'), hash: location.hash, path: location.pathname,
      newTab: [dlg.querySelector('[data-tv-newtab]').getAttribute('target'), dlg.querySelector('[data-tv-newtab]').getAttribute('href')],
      play: dlg.querySelector('[data-tv-play]').getAttribute('href'),
      head: dlg.querySelector('.cherrie-dialog__head').textContent,
      width: dlg.querySelector('[data-tv="width"] input:checked').value,
      screenW: dlg.querySelector('.app-tpl-view__screen').getBoundingClientRect().width,
      stageW: dlg.querySelector('.app-tpl-view__stage').getBoundingClientRect().width,
      theme, focusIn: dlg.contains(document.activeElement), over: document.documentElement.scrollWidth - vw,
      minHit: Math.min(...[...dlg.querySelectorAll('.cherrie-dialog__tools .cherrie-btn, .cherrie-dialog__tools .cherrie-segmented')].map(e => e.getBoundingClientRect().height)) };
  };
  for (const width of [1440, 700, 390]) {
    page = await open('examples/sample-site/system/templates.html', { width, theme: width === 700 ? 'dark' : 'light' });
    const t = await page.evaluate(() => window.SystemData.templates[0]);
    const opener = `[data-tpl-view="${t.name}"]`;
    assert.equal(await page.$eval(opener, b => [b.tagName, b.getAttribute('aria-haspopup')].join(' ')), 'BUTTON dialog', `${width}px 여는 단추`);
    await page.focus(opener);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.getElementById('tpl-viewer')?.open);
    await page.waitForTimeout(400);
    let v = await page.evaluate(viewerState);
    const pad = width < 600 ? 0 : 24;
    assert.deepEqual(v.margins, [pad, pad, pad, pad], `${width}px 대화상자 상하좌우 여백`);
    assert.equal(v.path.endsWith('/templates.html'), true, `${width}px 쪽이 옮겨 가지 않는다`);
    assert.equal(v.hash, `#preview=${t.name}`, `${width}px 주소`);
    assert.equal(v.title, t.label, `${width}px 머리 이름`);
    assert.equal(v.labelled, 'tpl-viewer-title', `${width}px 대화상자 이름표`);
    assert.equal(v.frameTitle, `${t.label} 템플릿 미리보기`, `${width}px iframe 이름`);
    assert(!/Template/.test(v.head), `${width}px 머리 줄에 Template 접두어: ${v.head}`);
    assert(v.src.includes(`${t.name}/preview.html?theme=${width === 700 ? 'dark' : 'light'}`), `${width}px 미리보기 주소 ${v.src}`);
    assert.equal(v.newTab[0], '_blank', `${width}px 새 탭에서 열기`);
    assert.equal(v.play, `playground.html?template=${t.name}`, `${width}px 놀이터에서 열기`);
    assert(v.focusIn, `${width}px 포커스가 대화상자 안`);
    assert.equal(v.over, 0, `${width}px 가로 넘침`);
    assert.equal(v.width, width >= 1200 ? 'wide' : '390', `${width}px 처음 폭`);
    if (width === 390) {
      // 닫기 단추는 Dialog 가 ::after 로 누를 자리를 44px 로 넓힌다. 분할 선택은 상자 높이가 누를 자리다(Segmented)
      assert(v.minHit >= 44, `390px 머리 도구 누를 자리 ${v.minHit}`);
      assert.equal(Math.round(v.screenW), 390, '390px 화면은 줄이지 않는다');
    }
    // 폭·테마 고르기: 고른 화면은 무대 안에서 그 폭(무대가 좁으면 무대 폭으로 줄인다)이고, 테마는 미리보기 문서에 걸린다. 주소에 남는다
    // 처음 폭과 다른 폭을 고른다(같은 값을 다시 누르면 change 가 없다)
    const pick = width >= 1200 ? '390' : 'tablet', pickPx = { 390: 390, tablet: 768 }[pick];
    await page.click(`[data-tv="width"] label:has(input[value="${pick}"])`);
    await page.click(`[data-tv="theme"] label:has(input[value="${width === 700 ? 'light' : 'dark'}"])`);
    await page.waitForTimeout(300);
    v = await page.evaluate(viewerState);
    const want = width === 700 ? 'light' : 'dark';
    assert.equal(v.hash, `#preview=${t.name}&width=${pick}&theme=${want}`, `${width}px 고른 폭·테마의 주소`);
    assert(Math.abs(v.screenW - Math.min(pickPx, v.stageW)) <= 1, `${width}px ${pick} 화면 폭 ${v.screenW}(무대 ${v.stageW})`);
    assert.equal(v.theme, want, `${width}px 미리보기 테마`);
    assert(v.newTab[1].endsWith(`theme=${want}`), `${width}px 새 탭 주소의 테마`);
    // Esc 로 닫으면 포커스가 연 단추로 돌아오고 주소의 #preview= 가 빠진다(기록 하나를 되돌린다)
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('tpl-viewer').open);
    await page.waitForTimeout(200);
    const after = await page.evaluate(() => ({ hash: location.hash, focus: document.activeElement.getAttribute('data-tpl-view'), path: location.pathname }));
    assert.equal(after.hash, '', `${width}px 닫은 뒤 주소`);
    assert.equal(after.focus, t.name, `${width}px 포커스가 연 단추로`);
    assert(after.path.endsWith('/templates.html'), `${width}px 닫은 뒤 쪽`);
    checks++;
    await page.done();
  }
  // 뒤로 가기가 대화상자를 닫고, 앞으로 가기가 다시 연다. 막(대화상자 바깥)을 눌러도 닫힌다
  page = await open('examples/sample-site/system/templates.html');
  let tv = await page.evaluate(() => window.SystemData.templates[1]);
  await page.click(`[data-tpl-view="${tv.name}"]`);
  await page.waitForFunction(() => document.getElementById('tpl-viewer')?.open);
  await page.goBack();
  await page.waitForFunction(() => !document.getElementById('tpl-viewer').open);
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(() => location.hash), '', '뒤로 가기 뒤 주소');
  assert(page.url().endsWith('/templates.html'), `뒤로 가기가 쪽을 떠났다: ${page.url()}`);
  await page.goForward();
  await page.waitForFunction(() => document.getElementById('tpl-viewer')?.open);
  assert.equal(await page.evaluate(() => document.getElementById('tpl-viewer-title').textContent), tv.label, '앞으로 가기로 다시 연 이름');
  await page.mouse.click(5, 450);
  await page.waitForFunction(() => !document.getElementById('tpl-viewer').open);
  await page.waitForTimeout(200);
  assert.equal(await page.evaluate(() => location.hash), '', '막을 눌러 닫은 뒤 주소');
  // 앞으로 가기로 다시 연 기록도 닫을 때 되돌린다. 남기면 같은 주소가 둘 쌓여 뒤로 가기를 한 번 눌러도 아무 일이 없다
  assert.equal(await page.evaluate(() => !!(history.state && history.state.tplView)), false, '앞으로 가기로 연 대화상자를 닫은 뒤 기록');
  checks++;
  await page.done();
  // 주소로 바로 열기: 고른 폭·테마가 그대로이고, 닫기 단추로 닫으면 주소에서 빠지고 같은 견본의 여는 단추로 포커스가 간다
  page = await open(`examples/sample-site/system/templates.html#preview=${tv.name}&width=tablet&theme=dark`);
  await page.waitForFunction(() => document.getElementById('tpl-viewer')?.open);
  await page.waitForTimeout(400);
  let v = await page.evaluate(viewerState);
  assert.equal(v.width, 'tablet', '주소로 연 폭');
  assert(v.src.endsWith('theme=dark'), '주소로 연 테마');
  await page.click('#tpl-viewer .cherrie-dialog__close');
  await page.waitForFunction(() => !document.getElementById('tpl-viewer').open);
  await page.waitForTimeout(200);
  assert.deepEqual(await page.evaluate(() => [location.hash, document.activeElement.getAttribute('data-tpl-view')]), ['', tv.name], '주소로 연 대화상자를 닫은 뒤');
  checks++;
  await page.done();
  // 템플릿 상세의 「크게 열기」도 같은 대화상자다. 미리보기 안에 포커스가 있어도 Esc 로 닫힌다
  page = await open(`examples/sample-site/system/component.html?name=${tv.name}`);
  await page.click(`.cherrie-page-header [data-tpl-view="${tv.name}"]`);
  await page.waitForFunction(() => document.getElementById('tpl-viewer')?.open);
  await page.waitForFunction(() => { try { return document.querySelector('#tpl-viewer iframe').contentDocument.readyState === 'complete'; } catch (e) { return false; } });
  await page.waitForTimeout(300);
  await page.evaluate(() => { const d = document.querySelector('#tpl-viewer iframe').contentDocument; d.body.setAttribute('tabindex', '-1'); d.body.focus(); });
  await page.frameLocator('#tpl-viewer iframe').locator('body').press('Escape');
  await page.waitForFunction(() => !document.getElementById('tpl-viewer').open);
  await page.waitForFunction(() => !location.hash, null, { timeout: 3000 });
  assert(page.url().includes(`component.html?name=${tv.name}`) && !page.url().includes('#preview'), `상세 쪽 닫은 뒤 주소 ${page.url()}`);
  checks++;
  await page.done();

  // 주소에 절 위치가 있어도 닫은 뒤 포커스는 연 단추, 스크롤은 연 때 그대로다(뒤로 가기가 #s-… 절로 스크롤하지 않는다)
  {
    page = await open(`examples/sample-site/system/component.html?name=${tv.name}`);
    const sec = await page.evaluate(() => [...document.querySelectorAll('a[href^="#s-"]')].map(a => a.getAttribute('href')).pop());
    assert(sec, '상세 쪽 절 링크');
    await page.click(`a[href="${sec}"]`);
    await page.waitForTimeout(300);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(200);
    await page.focus(`.cherrie-page-header [data-tpl-view="${tv.name}"]`);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => document.getElementById('tpl-viewer')?.open);
    await page.waitForTimeout(300);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('tpl-viewer').open);
    await page.waitForTimeout(400);
    const r = await page.evaluate(() => ({ hash: location.hash, y: Math.round(scrollY), focus: document.activeElement.getAttribute('data-tpl-view') }));
    assert.deepEqual(r, { hash: sec, y: 0, focus: tv.name }, `절 위치가 있는 주소에서 닫은 뒤 ${JSON.stringify(r)}`);
    checks++;
    await page.done();
  }
  // 없는 이름의 #preview= 는 열지 않고 주소에서 지운다
  page = await open('examples/sample-site/system/templates.html#preview=Nope');
  assert.deepEqual(await page.evaluate(() => [location.hash, document.getElementById('tpl-viewer').open]), ['', false], '없는 이름의 #preview=');
  checks++;
  await page.done();
  // 패턴 쪽 「화면 견본」 링크: 「Template」을 뗀 이름이고, 누르면 쪽을 옮기지 않고 같은 대화상자를 연다
  {
    page = await open('examples/sample-site/system/patterns.html');
    const links = await page.$$eval('.app-pattern-meta [data-tpl-view]', as => as.map(a => [a.getAttribute('data-tpl-view'), a.textContent]));
    assert(links.length > 0, '패턴 쪽 화면 견본 링크');
    const labels = await page.evaluate(() => Object.fromEntries(window.SystemData.templates.map(t => [t.name, t.label])));
    for (const [name, text] of links) assert.equal(text, labels[name], `패턴 쪽 화면 견본 이름 ${name}`);
    await page.click(`.app-pattern-meta [data-tpl-view="${links[0][0]}"]`);
    await page.waitForFunction(() => document.getElementById('tpl-viewer')?.open);
    assert(page.url().includes('/patterns.html#preview='), `패턴 쪽에서 연 주소 ${page.url()}`);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.getElementById('tpl-viewer').open);
    await page.waitForTimeout(300);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('data-tpl-view')), links[0][0], '패턴 쪽 닫은 뒤 포커스');
    checks++;
    await page.done();
  }

  // 없는 템플릿: 템플릿 목록으로 안내한다
  page = await open('examples/sample-site/system/component.html?name=TemplateNone');
  assert.equal(await page.$eval('.cherrie-empty__actions a', a => a.getAttribute('href')), 'templates.html', '없는 템플릿의 안내');
  checks++;
  await page.done();
  console.log(`템플릿 쪽 시험 ${checks}건 통과`);
} finally {
  await browser.close();
  server.close();
}
