// 문서 사이트 놀이터 쪽(examples/sample-site/system/playground.html)과 컴포넌트 상세의 「놀이터에서 열기」를 시험한다.
//   node tools/capture/test-playground.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js · playground-data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 본다:
// - 편집 칸에 글을 치면 미리보기(iframe srcdoc)가 바뀐다. 칠한 pre 와 textarea 의 글꼴·여백이 같고, highlight.js 가 있으면 문법 색 칸(hljs-*)이 생긴다.
// - 테마(밝음·어두움)는 미리보기 <html data-theme> 만 바꾸고 코드는 그대로다. 밀도는 코드의 data-density 를 고친다. 폭 390은 iframe 폭이 390px 이고 무대 가운데다.
// - 견본 테마를 고르면 코드에 themes/<id>.css <link> 가 bundle.css 앞에 들어가고, 기본 스타일로 돌리면 빠진다(테마 목록은 playground-data.js 를 가로채 하나 더한다).
// - 고치면 주소에 #c= 가 붙고, 그 주소를 새로 열면 같은 코드·테마·폭이 열린다. 「주소 복사」는 그 주소를 클립보드에 넣고 성공 토스트를 띄운다.
// - 「HTML 내려받기」는 편집 칸 글을 내려받고, 상대 주소는 이 쪽 기준 절대 주소로 바뀐다.
// - 불러오기 목록에 템플릿이 data.templates 와 같은 수만큼, 예시가 상세 쪽 예시 묶음 수만큼 있다. 템플릿을 불러오면 미리보기에 그 화면이 그려진다.
// - ?template= · ?component=&example= 로 열면 그 코드를, 없는 이름이면 기본 예시와 경고 토스트를 연다.
// - 컴포넌트 상세의 예시 틀마다 「놀이터에서 열기」가 있고, 누르면 그 예시 묶음 코드가 열린다. 템플릿 상세 쪽 머리에도 같은 링크가 있다.
// - 1440·1200·700·390 × 밝음·어두움: 가로 넘침 0, 1440 은 편집 칸 왼쪽 · 미리보기 오른쪽 두 칸이고 높이가 같다. 1200 이하는 위아래. 390 에서 단추·분할 선택·고르기가 44px.
// - 왼쪽 탐색에 아이콘 달린 「놀이터」 항목이 있다.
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
const SITE = 'examples/sample-site/system/';

// 바깥 주소는 막는다. highlight.js 만 작은 대역으로 바꿔 문법 색 칸이 생기는지 본다(태그 이름을 hljs-name 칸으로 감싼다)
const HLJS_STUB = `window.hljs = { highlight(text) { const e = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  return { value: e(text).replace(/&lt;(\\/?)([a-z][a-z0-9-]*)/g, '&lt;$1<span class="hljs-name">$2</span>') }; } };`;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function open(url, { width = 1440, theme = 'light', themes = false, context } = {}) {
  const ctx = context || await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, locale: 'ko-KR', acceptDownloads: true });
  await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => (/highlight\.min\.js$/.test(r.request().url()) ? r.fulfill({ contentType: 'text/javascript', body: HLJS_STUB }) : r.abort()));
  if (themes) {
    // 견본 테마가 아직 없는 저장소에서도 고르기를 시험하도록 테마 하나를 더한다(주소는 있는 CSS 파일)
    await ctx.route(/playground-data\.js$/, async r => {
      const res = await r.fetch();
      const body = `${await res.text()}\nwindow.PlaygroundData.themes = window.PlaygroundData.themes.concat([{ id: "zz-test", name: "시험", summary: "", href: "../../../themes/zz-test.css" }]);\n`;
      r.fulfill({ response: res, body });
    });
    await ctx.route(/themes\/zz-test\.css$/, r => r.fulfill({ contentType: 'text/css', body: ':root { --radius-md: 0px; }' }));
  }
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .ui-skeleton'), null, { timeout: 10000 });
  await page.waitForTimeout(400);
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); if (!context) await ctx.close(); };
  return page;
}
const frameDoc = page => page.frameLocator('#pg-frame');
async function frameReady(page) {
  await page.waitForFunction(() => { const d = document.querySelector('#pg-frame').contentDocument; return d && d.readyState === 'complete' && d.body && window.Armatura; }, null, { timeout: 10000 });
}
async function waitHash(page) { await page.waitForFunction(() => /^#c=/.test(location.hash), null, { timeout: 5000 }); }

let checks = 0;
try {
  // ── 편집 → 미리보기, 문법 색, 칸 겹침 ──
  {
    const page = await open(`${SITE}playground.html`);
    await frameReady(page);
    const r0 = await page.evaluate(() => {
      const ta = document.querySelector('#pg-code'), pre = document.querySelector('.app-pg__editor > pre');
      const a = getComputedStyle(ta), b = getComputedStyle(pre);
      const keys = ['fontFamily', 'fontSize', 'lineHeight', 'paddingTop', 'paddingLeft', 'tabSize', 'whiteSpace', 'letterSpacing'];
      return { diff: keys.filter(k => a[k] !== b[k]).map(k => `${k}: ${a[k]} ≠ ${b[k]}`), hl: document.querySelectorAll('.app-pg__paint .hljs-name').length,
        sameBox: JSON.stringify(['top', 'left', 'width', 'height'].map(k => Math.round(ta.getBoundingClientRect()[k]))) === JSON.stringify(['top', 'left', 'width', 'height'].map(k => Math.round(pre.getBoundingClientRect()[k]))),
        code: ta.value, source: document.querySelector('#pg-source').value };
    });
    assert.deepEqual(r0.diff, [], '편집 칸: textarea 와 칠한 pre 의 글꼴·여백이 같다');
    assert.ok(r0.sameBox, '편집 칸: textarea 와 pre 가 같은 상자다');
    assert.ok(r0.hl > 5, `편집 칸: 문법 색 칸이 있다(${r0.hl})`);
    assert.equal(r0.source, 'example:Card:기본', '처음 코드는 Card 의 첫 예시다');
    assert.match(r0.code, /^<!doctype html>/, '편집 칸은 HTML 문서 한 벌이다');
    checks += 4;
    // 글을 친다: 카드 제목을 바꾸면 미리보기 제목이 바뀐다
    const ta = page.locator('#pg-code');
    await ta.focus();
    const code = await ta.inputValue();
    await ta.fill(code.replace('3분기 보고서', '놀이터 시험 제목'));
    await page.waitForFunction(() => document.querySelector('#pg-frame').contentDocument.body?.textContent.includes('놀이터 시험 제목'), null, { timeout: 5000 });
    await frameReady(page);
    assert.ok(await frameDoc(page).locator('.ui-card__title', { hasText: '놀이터 시험 제목' }).count() === 1, '고친 제목이 미리보기에 그려진다');
    checks++;
    // 타자 입력(키 하나씩)도 반영된다
    await ta.press('End');
    await page.keyboard.type('<!-- 끝 -->');
    await page.waitForFunction(() => document.querySelector('#pg-frame').srcdoc.includes('<!-- 끝 -->'), null, { timeout: 5000 });
    checks++;
    await page.done();
  }

  // ── 테마 · 밀도 · 폭 · 견본 테마 ──
  {
    const page = await open(`${SITE}playground.html`, { themes: true });
    await frameReady(page);
    const before = await page.locator('#pg-code').inputValue();
    await page.locator('[data-pg="mode"] .ui-segmented__item', { hasText: '어두움' }).click();
    await page.waitForFunction(() => document.querySelector('#pg-frame').contentDocument?.documentElement?.getAttribute('data-theme') === 'dark', null, { timeout: 5000 });
    await frameReady(page);
    const dark = await page.evaluate(() => getComputedStyle(document.querySelector('#pg-frame').contentDocument.body).backgroundColor);
    assert.equal(await page.locator('#pg-code').inputValue(), before, '테마는 코드를 고치지 않는다');
    await page.locator('[data-pg="mode"] .ui-segmented__item', { hasText: '밝음' }).click();
    await page.waitForFunction(() => document.querySelector('#pg-frame').contentDocument?.documentElement?.getAttribute('data-theme') === 'light', null, { timeout: 5000 });
    await frameReady(page);
    const light = await page.evaluate(() => getComputedStyle(document.querySelector('#pg-frame').contentDocument.body).backgroundColor);
    assert.notEqual(dark, light, `테마를 바꾸면 미리보기 바탕이 바뀐다(${dark} · ${light})`);
    checks += 2;

    await page.locator('[data-pg="density"] .ui-segmented__item', { hasText: '촘촘' }).click();
    await page.waitForFunction(() => document.querySelector('#pg-frame').contentDocument?.documentElement?.getAttribute('data-density') === 'compact', null, { timeout: 5000 });
    assert.match(await page.locator('#pg-code').inputValue(), /<html[^>]*data-density="compact"/, '밀도는 코드의 data-density 를 고친다');
    // 코드에서 밀도를 고치면 고르기가 따라온다
    const t2 = (await page.locator('#pg-code').inputValue()).replace('data-density="compact"', 'data-density="spacious"');
    await page.locator('#pg-code').fill(t2);
    await page.waitForFunction(() => document.querySelector('[data-pg="density"] input[value="spacious"]').checked, null, { timeout: 5000 });
    checks += 2;

    await page.locator('[data-pg="width"] .ui-segmented__item', { hasText: '390' }).click();
    await page.waitForTimeout(400);
    const w = await page.evaluate(() => {
      const f = document.querySelector('#pg-frame').getBoundingClientRect(), s = document.querySelector('.app-pg__stage').getBoundingClientRect();
      return { width: Math.round(f.width), left: Math.round(f.left - s.left), right: Math.round(s.right - f.right), inner: document.querySelector('#pg-frame').contentWindow.innerWidth };
    });
    assert.equal(w.width, 390, '폭 390: iframe 폭 390px');
    assert.equal(w.inner, 390, '폭 390: 미리보기 문서의 창 폭 390px(@media 가 휴대폰 폭으로 걸린다)');
    assert.ok(Math.abs(w.left - w.right) <= 1, `폭 390: 무대 가운데(${w.left} · ${w.right})`);
    await page.locator('[data-pg="width"] .ui-segmented__item', { hasText: '넓게' }).click();
    await page.waitForTimeout(300);
    const wide = await page.evaluate(() => Math.round(document.querySelector('#pg-frame').getBoundingClientRect().width) === Math.round(document.querySelector('.app-pg__stage').getBoundingClientRect().width));
    assert.ok(wide, '넓게: iframe 이 무대를 채운다');
    checks += 4;

    await page.locator('#pg-theme').selectOption('zz-test');
    await page.waitForFunction(() => /themes\/zz-test\.css/.test(document.querySelector('#pg-code').value), null, { timeout: 5000 });
    const order = await page.evaluate(() => { const c = document.querySelector('#pg-code').value; return [c.indexOf('tokens.css'), c.indexOf('themes/zz-test.css'), c.indexOf('bundle.css')]; });
    assert.ok(order[0] < order[1] && order[1] < order[2], `견본 테마 <link> 는 tokens.css 와 bundle.css 사이다(${order})`);
    await page.waitForFunction(() => !!document.querySelector('#pg-frame').contentDocument?.querySelector('link[href*="themes/zz-test.css"]'), null, { timeout: 5000 });
    await page.locator('#pg-theme').selectOption('');
    await page.waitForFunction(() => !/themes\//.test(document.querySelector('#pg-code').value), null, { timeout: 5000 });
    checks += 2;
    await page.done();
  }

  // ── 공유 주소 · 주소 복사 · 내려받기 ──
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', locale: 'ko-KR', acceptDownloads: true });
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
    const page = await open(`${SITE}playground.html`, { context: ctx });
    await frameReady(page);
    const edited = (await page.locator('#pg-code').inputValue()).replace('3분기 보고서', '공유 시험 · 따옴표 "와 <꺾쇠>');
    await page.locator('#pg-code').fill(edited);
    await page.locator('[data-pg="mode"] .ui-segmented__item', { hasText: '어두움' }).click();
    await page.locator('[data-pg="width"] .ui-segmented__item', { hasText: '390' }).click();
    await waitHash(page);
    await page.waitForTimeout(400);
    const url = page.url();
    assert.ok(url.length < edited.length * 2, `공유 주소는 줄인 글이다(${url.length}자)`);
    await page.locator('#pg-share').click();
    await page.waitForSelector('.ui-toast', { timeout: 5000 });
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(clip, page.url(), '주소 복사: 지금 주소를 클립보드에 넣는다');
    assert.match(await page.locator('.ui-toast').first().innerText(), /주소를 복사했습니다/);
    checks += 3;

    const dl = page.waitForEvent('download');
    await page.locator('#pg-download').click();
    const file = await dl;
    const text = await fs.readFile(await file.path(), 'utf8');
    assert.match(file.suggestedFilename(), /^Card-기본\.html$/, `내려받은 파일 이름(${file.suggestedFilename()})`);
    assert.ok(text.includes('공유 시험 · 따옴표 "와 <꺾쇠>'), '내려받은 파일은 편집 칸 글이다');
    assert.ok(text.includes(`href="${origin}/tokens.css"`) && text.includes(`src="${origin}/components/bundle.js"`), '내려받은 파일의 상대 주소는 절대 주소다');
    assert.ok(!/(?:src|href)="\.\.\//.test(text), '내려받은 파일에 상대 주소(../)가 남지 않는다');
    checks += 4;

    // 같은 주소를 새 쪽으로 연다
    const again = await ctx.newPage();
    await again.goto(clip, { waitUntil: 'load' });
    await again.waitForFunction(() => document.querySelector('#pg-code') && document.querySelector('#pg-code').value.length > 0, null, { timeout: 10000 });
    await again.waitForTimeout(400);
    const r = await again.evaluate(() => ({ code: document.querySelector('#pg-code').value, mode: document.querySelector('[data-pg="mode"] input:checked').value,
      width: document.querySelector('[data-pg="width"] input:checked').value, theme: document.querySelector('#pg-frame').contentDocument?.documentElement?.getAttribute('data-theme') }));
    assert.equal(r.code, edited, '공유 주소를 다시 열면 같은 코드다');
    assert.deepEqual([r.mode, r.width, r.theme], ['dark', '390', 'dark'], '공유 주소를 다시 열면 같은 테마·폭이다');
    checks += 2;
    await again.close();
    await page.done();
    await ctx.close();
  }

  // ── 불러오기 목록 · 템플릿 불러오기 · 주소로 열기 ──
  {
    const page = await open(`${SITE}playground.html`);
    const r = await page.evaluate(() => {
      const docsCount = window.PlaygroundData.examples.length;
      const opts = [...document.querySelectorAll('#pg-source option')].map(o => o.value);
      return { tpl: opts.filter(v => v.startsWith('template:')).length, ex: opts.filter(v => v.startsWith('example:')).length, docsCount,
        expectedTpl: window.SystemData.templates.length, tplNames: window.SystemData.templates.map(t => t.name).sort(),
        listed: opts.filter(v => v.startsWith('template:')).map(v => v.slice(9)).sort() };
    });
    assert.equal(r.tpl, r.expectedTpl, '불러오기: 템플릿 수 = data.templates');
    assert.deepEqual(r.listed, r.tplNames, '불러오기: 템플릿 이름 = data.templates');
    assert.ok(r.ex > 300 && r.ex === r.docsCount, `불러오기: 예시 ${r.ex}개`);
    checks += 3;
    await page.locator('#pg-source').selectOption('template:TemplateGallery');
    // 고르기만으로는 바뀌지 않는다(「불러오기」를 눌러야 편집 중인 글을 덮는다)
    await page.waitForTimeout(400);
    assert.ok(!(await page.locator('#pg-code').inputValue()).includes('TemplateGallery'), '고르기만으로는 코드가 바뀌지 않는다');
    await page.locator('#pg-load').click();
    await page.waitForFunction(() => document.querySelector('#pg-code').value.includes('<title>TemplateGallery'), null, { timeout: 5000 });
    await frameReady(page);
    await page.waitForFunction(() => document.querySelector('#pg-frame').contentDocument.querySelectorAll('img').length > 3, null, { timeout: 10000 });
    const g = await page.evaluate(() => {
      const d = document.querySelector('#pg-frame').contentDocument;
      return { density: d.documentElement.getAttribute('data-density'), imgs: d.querySelectorAll('img').length, lib: !!d.defaultView.SampleImages,
        checked: document.querySelector('[data-pg="density"] input:checked').value, status: document.querySelector('#pg-status').textContent };
    });
    assert.equal(g.density, 'spacious', '템플릿의 밀도가 그대로다');
    assert.equal(g.checked, 'spacious', '밀도 고르기가 불러온 코드를 따른다');
    // 사진 주소는 바깥 주소라 시험에서는 막혔다. 공용 사진 목록(../shared/images.js)을 읽어 사진 칸을 그렸는지만 본다
    assert.ok(g.lib && g.imgs > 3, `템플릿 미리보기: 공용 사진 목록을 읽어 사진 칸을 그린다(${g.imgs}칸, ../shared/images.js 경로가 맞다)`);
    assert.match(g.status, /TemplateGallery/);
    checks += 4;
    await page.done();

    const p2 = await open(`${SITE}playground.html?template=TemplateDashboard`);
    await frameReady(p2);
    assert.ok((await p2.locator('#pg-code').inputValue()).includes('<title>TemplateDashboard'), '?template= 로 열면 그 템플릿이다');
    assert.ok(await frameDoc(p2).locator('.ui-page').count() > 0, '?template= 미리보기가 그려진다');
    checks += 2;
    await p2.done();

    // 예시 하나(목록 가운데쯤)를 주소로 연다
    const ex = await (async () => { const p = await open(`${SITE}playground.html`); const e = await p.evaluate(() => window.PlaygroundData.examples[Math.floor(window.PlaygroundData.examples.length / 2)]); await p.done(); return e; })();
    const p3 = await open(`${SITE}playground.html?component=${encodeURIComponent(ex.component)}&example=${encodeURIComponent(ex.name)}`);
    const v3 = await p3.locator('#pg-code').inputValue();
    for (const line of ex.source.split('\n')) assert.ok(v3.includes(line), `?component=${ex.component}&example=${ex.name} 로 열면 그 예시 묶음 코드다: ${line}`);
    assert.equal(await p3.locator('#pg-source').inputValue(), `example:${ex.component}:${ex.name}`);
    checks += 2;
    await p3.done();

    const p4 = await open(`${SITE}playground.html?template=TemplateNope`);
    await p4.waitForSelector('.ui-toast', { timeout: 5000 });
    assert.match(await p4.locator('.ui-toast').first().innerText(), /불러올 코드를 찾지 못했습니다/);
    assert.equal(await p4.locator('#pg-source').inputValue(), 'example:Card:기본', '없는 이름이면 기본 예시를 연다');
    checks += 2;
    await p4.done();
  }

  // ── 컴포넌트 상세의 「놀이터에서 열기」 ──
  {
    const page = await open(`${SITE}component.html?name=Button`);
    const r = await page.evaluate(() => {
      const doc = window.SystemComponentDocs.Button;
      const links = [...document.querySelectorAll('#main .ui-example .app-play')];
      return { n: links.length, examples: doc.examples.length, hrefs: links.map(a => a.getAttribute('href')), inBar: links.every(a => a.parentElement.classList.contains('ui-example__bar')),
        first: doc.examples[0] };
    });
    assert.equal(r.n, r.examples, `예시 틀마다 「놀이터에서 열기」(${r.n}/${r.examples})`);
    assert.ok(r.inBar, '「놀이터에서 열기」는 예시 틀 막대에 있다');
    checks += 2;
    await page.locator('#main .ui-example .app-play').first().click();
    await page.waitForURL(/playground\.html\?component=Button/);
    await page.waitForFunction(() => document.querySelector('#pg-code') && document.querySelector('#pg-code').value.length > 0, null, { timeout: 10000 });
    const v = await page.locator('#pg-code').inputValue();
    for (const line of r.first.source.split('\n')) assert.ok(v.includes(line), `놀이터 코드에 예시 줄이 있다: ${line}`);
    checks++;
    await page.done();

    const t = await open(`${SITE}component.html?name=TemplateAuth`);
    const href = await t.locator('.ui-page-header__meta a', { hasText: '놀이터에서 열기' }).getAttribute('href');
    assert.equal(href, 'playground.html?template=TemplateAuth', '템플릿 상세 쪽 머리에 「놀이터에서 열기」');
    checks++;
    await t.done();
  }

  // ── 배치: 네 폭 × 두 테마 ──
  for (const width of [1440, 1200, 700, 390]) {
    for (const theme of ['light', 'dark']) {
      const page = await open(`${SITE}playground.html`, { width, theme });
      await frameReady(page);
      const where = `${width}px ${theme}`;
      const r = await page.evaluate(() => {
        const panes = [...document.querySelectorAll('.app-pg__pane')].map(p => p.getBoundingClientRect());
        const targets = [...document.querySelectorAll('#main .app-pg :is(.ui-btn, .ui-segmented, .ui-select), #main .ui-page-header .ui-btn')].map(e => ({ h: e.getBoundingClientRect().height, t: e.textContent.trim().slice(0, 12) }));
        const nav = document.querySelector('.ui-app-shell__side a[href="playground.html"]');
        return { over: document.documentElement.scrollWidth - document.documentElement.clientWidth, panes: panes.map(p => ({ top: Math.round(p.top), left: Math.round(p.left), right: Math.round(p.right), h: Math.round(p.height) })),
          minTarget: Math.min(...targets.map(t => t.h)), small: targets.filter(t => t.h < 44).map(t => `${t.t}:${Math.round(t.h)}`),
          nav: nav ? { icon: !!nav.querySelector('svg, .ui-icon'), current: nav.getAttribute('aria-current') } : null,
          h1: document.querySelector('#main h1').textContent, h2: [...document.querySelectorAll('#main .app-pg h2')].map(h => h.textContent) };
      });
      assert.equal(r.over, 0, `${where}: 가로 넘침 0`);
      assert.deepEqual([r.h1, r.h2], ['놀이터', ['HTML', '미리보기']], `${where}: 제목 차례 h1 놀이터 → h2 HTML · 미리보기`);
      const [a, b] = r.panes;
      if (width >= 1440) {
        assert.ok(a.top === b.top && a.right < b.left, `${where}: 편집 칸 왼쪽 · 미리보기 오른쪽(${JSON.stringify(r.panes)})`);
        assert.equal(a.h, b.h, `${where}: 두 칸 높이가 같다`);
      } else {
        assert.ok(b.top > a.top && a.left === b.left && a.right === b.right, `${where}: 편집 칸 위 · 미리보기 아래, 폭이 같다(${JSON.stringify(r.panes)})`);
      }
      if (width === 390) assert.deepEqual(r.small, [], `${where}: 누를 자리 44px`);
      if (width >= 768) {
        assert.ok(r.nav && r.nav.icon && r.nav.current === 'page', `${where}: 왼쪽 탐색에 아이콘 달린 놀이터 항목(지금 쪽)`);
      }
      checks += 4;
      await page.done();
    }
  }
  console.log(`test-playground: ${checks}개 통과`);
} finally {
  await browser.close();
  server.close();
}
