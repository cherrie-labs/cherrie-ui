// 문서 사이트 놀이터 쪽(examples/sample-site/system/playground.html)과 컴포넌트 상세의 「놀이터에서 열기」를 시험한다.
//   node tools/capture/test-playground.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js · playground-data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 본다:
// - 미리보기 iframe 은 sandbox(allow-same-origin 없음)다. 미리보기 문서의 스크립트는 이 쪽 문서·localStorage 에 닿지 못한다.
//   그래서 시험도 미리보기 문서를 contentDocument 가 아니라 Playwright 의 frame(다른 출처 frame 도 읽는다)으로 읽는다.
// - 편집 칸에 글을 치면 미리보기(iframe srcdoc)가 바뀐다. 칠한 pre 와 textarea 의 글꼴·여백이 같고, highlight.js 가 있으면 문법 색 칸(hljs-*)이 생긴다.
// - 테마(밝음·어두움)는 미리보기 <html data-theme> 만 바꾸고 코드는 그대로다. 밀도는 코드의 data-density 를 고친다. 폭 390은 iframe 폭이 390px 이고 무대 가운데다.
//   폭 1280은 미리보기 문서의 창 폭이 1280px 이고, 무대가 좁으면 줄여(scale) 무대를 채운다. 390 화면(무대 356px)은 처음부터 390 이고 창 폭도 390px 이다.
// - 견본 테마를 고르면 코드에 themes/<id>.css <link> 가 bundle.css 앞에 들어가고, 기본 스타일로 돌리면 빠진다(테마 목록은 playground-data.js 를 가로채 하나 더한다).
// - 템플릿 15개를 하나씩 불러와 첫 화면의 단추·칸을 눌러도 스크립트 오류가 없다. TemplateGallery 는 사진을 누르면 크게 보기가 열린다.
// - 편집 칸의 칠한 pre 에는 코드 블록의 가로 넘침 흐림(mask-image)이 없다.
// - 고치면 주소에 #c= 가 붙고, 그 주소를 새로 열면 같은 코드·테마·폭이 열린다. 「주소 복사」는 그 주소를 클립보드에 넣고 성공 토스트를 띄운다.
//   잘린 #c= 주소를 열면 경고 토스트를 띄운다. 8,000자를 넘는 주소를 복사하면 내려받기를 권하는 경고 토스트다.
//   deflate-raw 를 못 하는 CompressionStream 이면 #t= 로 담는다.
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
import { fileURLToPath, pathToFileURL } from 'node:url';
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
const SITE = 'examples/sample-site/system/';

// 바깥 주소는 막는다. highlight.js 만 작은 대역으로 바꿔 문법 색 칸이 생기는지 본다(태그 이름을 hljs-name 칸으로 감싼다)
const HLJS_STUB = `window.hljs = { highlight(text) { const e = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
  return { value: e(text).replace(/&lt;(\\/?)([a-z][a-z0-9-]*)/g, '&lt;$1<span class="hljs-name">$2</span>') }; } };`;
const browser = await launchBrowser();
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
    await ctx.route(/themes\/zz-test\.css$/, r => r.fulfill({ contentType: 'text/css', body: ':root { --cherrie-radius-md: 0px; }' }));
  }
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 10000 });
  await page.waitForTimeout(400);
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); if (!context) await ctx.close(); };
  return page;
}
const frameDoc = page => page.frameLocator('#pg-frame');
// 미리보기는 sandbox(불투명 출처)라 contentDocument 가 null 이다. Playwright frame 으로 읽는다
const frameOf = async page => (await page.waitForSelector('#pg-frame', { state: 'attached' })).contentFrame();
const frameEval = async (page, fn, arg) => (await frameOf(page)).evaluate(fn, arg);
async function inFrame(page, fn, arg, timeout = 10000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try { const v = await frameEval(page, fn, arg); if (v) return v; } catch { /* srcdoc 를 바꾸는 사이 문서가 바뀐다 */ }
    await page.waitForTimeout(100);
  }
  throw new Error(`미리보기 조건을 기다리다 시간이 지났다: ${fn}`);
}
async function frameReady(page) {
  await inFrame(page, () => document.readyState === 'complete' && !!document.body && !!window.Cherrie);
}
async function waitHash(page) { await page.waitForFunction(() => /^#c=/.test(location.hash), null, { timeout: 5000 }); }

// file:// 로 연다. 이 사이트는 파일로 여는 것이 기본인데, 위 open 과 캡처(capture.mjs)는 http 서버로 연다.
// file:// 쪽의 sandbox srcdoc 문서는 불투명 출처라 file:// 하위 자원(<link>·<script src>·<img src>)을 부르면
// 「Not allowed to load local resource」로 막힌다(2026-12-08 「놀이터는 css 적용 안 됨」). 그 문구를 콘솔에서 센다
const LOCAL_BLOCKED = /Not allowed to load local resource/;
async function openFile(query) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', locale: 'ko-KR' });
  await ctx.route(/^https?:\/\//, r => r.abort());
  const page = await ctx.newPage();
  const errors = [], blocked = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (LOCAL_BLOCKED.test(m.text())) blocked.push(m.text()); });
  await page.goto(`${pathToFileURL(path.join(root, SITE, 'playground.html')).href}${query}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 10000 });
  page.blocked = blocked;
  page.done = async () => { assert.deepEqual(errors, [], `file:// playground.html${query} 스크립트 오류`); await ctx.close(); };
  return page;
}
// 미리보기 문서에 Armatura 가 실렸는지: 토큰(--cherrie-bg), 주 단추 바탕(투명이 아니다), 글꼴(Pretendard), 스크립트(window.Cherrie)
const styled = () => {
  const b = document.createElement('button');
  b.className = 'cherrie-btn cherrie-btn--primary';
  b.textContent = '시험';
  document.body.appendChild(b);
  const cs = getComputedStyle(b);
  const out = { bg: cs.backgroundColor, font: getComputedStyle(document.body).fontFamily, token: getComputedStyle(document.documentElement).getPropertyValue('--cherrie-bg').trim(), armatura: !!window.Cherrie };
  b.remove();
  return out;
};

// <html>·<head> 없이 부품만 적은 코드(공유 주소로 들어온다)
const FRAGMENT = `<link rel="stylesheet" href="../../../tokens.css">
<link rel="stylesheet" href="../../../components/bundle.css">
<script src="../../../components/bundle.js"></script>
<button class="cherrie-btn cherrie-btn--primary">저장</button>`;

let checks = 0;
try {
  // ── file:// 로 연 놀이터: 미리보기에 CSS·JS 가 실린다 ──
  // 기본 예시 · 템플릿(공용 사진 images.js 를 부르는 Gallery 포함) · 사진이 든 부품 예시 · 견본 테마
  {
    const cases = [
      { query: '', label: '기본 예시(Card)' },
      { query: '?template=TemplateDashboard', label: '템플릿 Dashboard' },
      { query: '?template=TemplateGallery', label: '템플릿 Gallery(images.js)', check: () => !!window.SampleImages },
      { query: `?component=Dialog&example=${encodeURIComponent('거의 화면 전체')}`, label: 'Dialog 거의 화면 전체(사진)', check: () => { const i = document.querySelector('.cherrie-dialog__body img'); return !!i && i.complete && i.naturalWidth > 0; } },
      // <html>·<head> 가 없는 조각 코드. 넣은 bundle.js 주석 속 <html …> 글에 shim 이 끼어 스크립트가 끊기던 경우(본문에 bundle.js 원문이 쏟아졌다)
      { query: '#t=' + encodeURIComponent(JSON.stringify({ v: 1, code: FRAGMENT, theme: 'light', width: 'wide' })), label: '<html>·<head> 없는 조각 코드', noFont: true, check: () => document.body.innerText.trim() === '저장' },
    ];
    for (const c of cases) {
      const page = await openFile(c.query);
      await inFrame(page, () => document.readyState === 'complete' && !!document.body);
      await page.waitForTimeout(300);
      const r = await frameEval(page, styled);
      const where = `file:// ${c.label}`;
      assert.deepEqual(page.blocked, [], `${where}: 막힌 파일 불러오기 0(${page.blocked[0] || ''})`);
      assert.ok(r.token, `${where}: tokens.css 의 --cherrie-bg 가 있다`);
      assert.ok(r.bg && r.bg !== 'rgba(0, 0, 0, 0)' && r.bg !== 'transparent', `${where}: .cherrie-btn--primary 바탕이 투명이 아니다(${r.bg})`);
      // 조각 코드는 본문 글꼴을 거는 <body class> 가 없어 글꼴은 보지 않는다
      if (!c.noFont) assert.match(r.font, /Pretendard/, `${where}: 본문 글꼴이 Pretendard 다`);
      assert.ok(r.armatura, `${where}: bundle.js 가 실려 window.Cherrie 가 있다`);
      if (c.check) assert.ok(await frameEval(page, c.check), `${where}: 템플릿·예시가 부르는 다른 파일도 실린다`);
      checks += (c.check ? 6 : 5) - (c.noFont ? 1 : 0);
      await page.done();
    }
    // 견본 테마를 고르면 그 테마 CSS 도 실린다(첫 견본 테마의 brand-400 이 기본값과 다르다)
    const page = await openFile('');
    await inFrame(page, () => !!window.Cherrie);
    const base = await frameEval(page, () => getComputedStyle(document.documentElement).getPropertyValue('--cherrie-brand-400').trim());
    const id = await page.evaluate(() => (window.PlaygroundData.themes[0] || {}).id);
    assert.ok(id, '견본 테마가 하나 이상 있다');
    await page.selectOption('#pg-theme', id);
    await inFrame(page, b => !!window.Cherrie && getComputedStyle(document.documentElement).getPropertyValue('--cherrie-brand-400').trim() !== b, base);
    assert.deepEqual(page.blocked, [], `file:// 견본 테마 ${id}: 막힌 파일 불러오기 0`);
    assert.match(await page.locator('#pg-code').inputValue(), new RegExp(`<link rel="stylesheet" href="\\.\\./\\.\\./\\.\\./themes/${id}\\.css">`), '편집 칸 코드는 <link> 그대로다(내려받기·공유에 남는 글)');
    checks += 3;
    await page.done();
  }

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
    await inFrame(page, () => document.body?.textContent.includes('놀이터 시험 제목'));
    await frameReady(page);
    assert.ok(await frameDoc(page).locator('.cherrie-card__title', { hasText: '놀이터 시험 제목' }).count() === 1, '고친 제목이 미리보기에 그려진다');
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
    await page.locator('[data-pg="mode"] .cherrie-segmented__item', { hasText: '어두움' }).click();
    await inFrame(page, () => document.documentElement.getAttribute('data-theme') === 'dark');
    await frameReady(page);
    const dark = await frameEval(page, () => getComputedStyle(document.body).backgroundColor);
    assert.equal(await page.locator('#pg-code').inputValue(), before, '테마는 코드를 고치지 않는다');
    await page.locator('[data-pg="mode"] .cherrie-segmented__item', { hasText: '밝음' }).click();
    await inFrame(page, () => document.documentElement.getAttribute('data-theme') === 'light');
    await frameReady(page);
    const light = await frameEval(page, () => getComputedStyle(document.body).backgroundColor);
    assert.notEqual(dark, light, `테마를 바꾸면 미리보기 바탕이 바뀐다(${dark} · ${light})`);
    checks += 2;

    await page.locator('[data-pg="density"] .cherrie-segmented__item', { hasText: '촘촘' }).click();
    await inFrame(page, () => document.documentElement.getAttribute('data-density') === 'compact');
    assert.match(await page.locator('#pg-code').inputValue(), /<html[^>]*data-density="compact"/, '밀도는 코드의 data-density 를 고친다');
    // 코드에서 밀도를 고치면 고르기가 따라온다
    const t2 = (await page.locator('#pg-code').inputValue()).replace('data-density="compact"', 'data-density="spacious"');
    await page.locator('#pg-code').fill(t2);
    await page.waitForFunction(() => document.querySelector('[data-pg="density"] input[value="spacious"]').checked, null, { timeout: 5000 });
    checks += 2;

    await page.locator('[data-pg="width"] .cherrie-segmented__item', { hasText: '390' }).click();
    await page.waitForTimeout(400);
    const w = await page.evaluate(() => {
      const f = document.querySelector('#pg-frame').getBoundingClientRect(), s = document.querySelector('.app-pg__stage').getBoundingClientRect();
      return { width: Math.round(f.width), left: Math.round(f.left - s.left), right: Math.round(s.right - f.right), note: document.querySelector('#pg-scale').hidden };
    });
    await frameReady(page);
    const inner390 = await frameEval(page, () => innerWidth);
    assert.equal(w.width, 390, '폭 390: iframe 폭 390px');
    assert.equal(inner390, 390, '폭 390: 미리보기 문서의 창 폭 390px(@media 가 휴대폰 폭으로 걸린다)');
    assert.ok(Math.abs(w.left - w.right) <= 1, `폭 390: 무대 가운데(${w.left} · ${w.right})`);
    assert.ok(w.note, '폭 390: 1440 화면에서는 줄이지 않아 「줄여 보임」 표시가 없다');
    await page.locator('[data-pg="width"] .cherrie-segmented__item', { hasText: '1280' }).click();
    await page.waitForTimeout(300);
    await frameReady(page);
    const wide = await page.evaluate(() => ({ f: Math.round(document.querySelector('#pg-frame').getBoundingClientRect().width), s: Math.round(document.querySelector('.app-pg__stage').getBoundingClientRect().width),
      note: document.querySelector('#pg-scale').hidden ? '' : document.querySelector('#pg-scale').textContent }));
    const inner1280 = await frameEval(page, () => innerWidth);
    assert.equal(inner1280, 1280, '폭 1280: 미리보기 문서의 창 폭 1280px(넓은 화면 배치가 걸린다)');
    assert.ok(Math.abs(wide.f - wide.s) <= 1, `폭 1280: 줄인 화면이 무대를 채운다(${wide.f} · ${wide.s})`);
    assert.match(wide.note, /^\d+%로 줄여 보임$/, `폭 1280: 무대가 1280보다 좁으면 줄인 비율을 적는다(${wide.note})`);
    checks += 7;

    await page.locator('#pg-theme').selectOption('zz-test');
    await page.waitForFunction(() => /themes\/zz-test\.css/.test(document.querySelector('#pg-code').value), null, { timeout: 5000 });
    const order = await page.evaluate(() => { const c = document.querySelector('#pg-code').value; return [c.indexOf('tokens.css'), c.indexOf('themes/zz-test.css'), c.indexOf('bundle.css')]; });
    assert.ok(order[0] < order[1] && order[1] < order[2], `견본 테마 <link> 는 tokens.css 와 bundle.css 사이다(${order})`);
    await inFrame(page, () => !!document.querySelector('link[href*="themes/zz-test.css"]'));
    await page.locator('#pg-theme').selectOption('default');
    await page.waitForFunction(() => !/themes\//.test(document.querySelector('#pg-code').value), null, { timeout: 5000 });
    // 「기본 스타일」은 고른 값이라 빈 값(자리표시 글자 색)이 아니다
    const def = await page.evaluate(() => ({ v: document.querySelector('#pg-theme').value, c: getComputedStyle(document.querySelector('#pg-theme')).color,
      text: getComputedStyle(document.querySelector('#pg-code').closest('.app-pg__pane').querySelector('.app-pg__title')).color }));
    assert.equal(def.v, 'default', '견본 테마 고르기: 기본 스타일 값은 default 다');
    assert.equal(def.c, def.text, `견본 테마 고르기: 기본 스타일 글자는 본문 글자 색이다(${def.c} · ${def.text})`);
    // 견본 테마가 있으면 쪽 머리 설명이 견본 테마를 말한다
    assert.match(await page.locator('.cherrie-page-header__meta:not(.app-agent-line)').innerText(), /견본 테마/);
    checks += 5;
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
    await page.locator('[data-pg="mode"] .cherrie-segmented__item', { hasText: '어두움' }).click();
    await page.locator('[data-pg="width"] .cherrie-segmented__item', { hasText: '390' }).click();
    await waitHash(page);
    await page.waitForTimeout(400);
    const url = page.url();
    assert.ok(url.length < edited.length * 2, `공유 주소는 줄인 글이다(${url.length}자)`);
    await page.locator('#pg-share').click();
    await page.waitForSelector('.cherrie-toast', { timeout: 5000 });
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(clip, page.url(), '주소 복사: 지금 주소를 클립보드에 넣는다');
    assert.match(await page.locator('.cherrie-toast').first().innerText(), /주소를 복사했습니다/);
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
      width: document.querySelector('[data-pg="width"] input:checked').value }));
    r.theme = await inFrame(again, () => document.documentElement.getAttribute('data-theme'));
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
    await inFrame(page, () => document.querySelectorAll('img').length > 3);
    const g = { ...(await frameEval(page, () => ({ density: document.documentElement.getAttribute('data-density'), imgs: document.querySelectorAll('img').length, lib: !!window.SampleImages }))),
      ...(await page.evaluate(() => ({ checked: document.querySelector('[data-pg="density"] input:checked').value, status: document.querySelector('#pg-status').textContent }))) };
    assert.equal(g.density, 'spacious', '템플릿의 밀도가 그대로다');
    assert.equal(g.checked, 'spacious', '밀도 고르기가 불러온 코드를 따른다');
    // 사진 주소는 바깥 주소라 시험에서는 막혔다. 공용 사진 목록(../shared/images.js)을 읽어 사진 칸을 그렸는지만 본다
    assert.ok(g.lib && g.imgs > 3, `템플릿 미리보기: 공용 사진 목록을 읽어 사진 칸을 그린다(${g.imgs}칸, ../shared/images.js 경로가 맞다)`);
    // 화면에 보이는 이름은 폴더 이름에서 「Template」을 뗀 것이다
    assert.match(g.status, /「Gallery」/);
    checks += 4;
    // 첫 상호작용: 사진을 누르면 크게 보기가 열린다(srcdoc 에서 history.replaceState 가 던지는 오류를 미리보기가 삼킨다)
    // 1280 화면을 줄여(scale) 보이므로 Playwright 의 좌표 누르기가 빗나간다. 미리보기 문서 안에서 click() 을 부른다
    await frameEval(page, () => document.querySelector('a[data-index]').click());
    assert.ok(await inFrame(page, () => document.querySelector('#gl-viewer')?.open === true, null, 5000), 'TemplateGallery: 사진을 누르면 크게 보기가 열린다');
    await frameEval(page, () => { const v = document.querySelector('#gl-viewer'); v.focus(); });
    await page.keyboard.press('Escape');
    assert.ok(await inFrame(page, () => document.querySelector('#gl-viewer')?.open === false, null, 5000), 'TemplateGallery: Esc 로 크게 보기가 닫힌다');
    assert.ok(!(await page.locator('#pg-code').inputValue()).includes('"replaceState","pushState"'), '오류를 삼키는 스크립트는 코드에 들어가지 않는다');
    checks += 3;
    await page.done();

    const p2 = await open(`${SITE}playground.html?template=TemplateDashboard`);
    await frameReady(p2);
    assert.ok((await p2.locator('#pg-code').inputValue()).includes('<title>TemplateDashboard'), '?template= 로 열면 그 템플릿이다');
    assert.ok(await frameDoc(p2).locator('.cherrie-page').count() > 0, '?template= 미리보기가 그려진다');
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
    await p4.waitForSelector('.cherrie-toast', { timeout: 5000 });
    assert.match(await p4.locator('.cherrie-toast').first().innerText(), /불러올 코드를 찾지 못했습니다/);
    assert.equal(await p4.locator('#pg-source').inputValue(), 'example:Card:기본', '없는 이름이면 기본 예시를 연다');
    checks += 2;
    await p4.done();
  }

  // ── 컴포넌트 상세의 「놀이터에서 열기」 ──
  {
    const page = await open(`${SITE}component.html?name=Button`);
    const r = await page.evaluate(() => {
      const doc = window.SystemComponentDocs.Button;
      const links = [...document.querySelectorAll('#main .cherrie-example .app-play')];
      return { n: links.length, examples: doc.examples.length, hrefs: links.map(a => a.getAttribute('href')), inBar: links.every(a => a.parentElement.classList.contains('cherrie-example__bar')),
        first: doc.examples[0] };
    });
    assert.equal(r.n, r.examples, `예시 틀마다 「놀이터에서 열기」(${r.n}/${r.examples})`);
    assert.ok(r.inBar, '「놀이터에서 열기」는 예시 틀 막대에 있다');
    checks += 2;
    await page.locator('#main .cherrie-example .app-play').first().click();
    await page.waitForURL(/playground\.html\?component=Button/);
    await page.waitForFunction(() => document.querySelector('#pg-code') && document.querySelector('#pg-code').value.length > 0, null, { timeout: 10000 });
    const v = await page.locator('#pg-code').inputValue();
    for (const line of r.first.source.split('\n')) assert.ok(v.includes(line), `놀이터 코드에 예시 줄이 있다: ${line}`);
    checks++;
    await page.done();

    const t = await open(`${SITE}component.html?name=TemplateAuth`);
    const href = await t.locator('.cherrie-page-header__meta a', { hasText: '놀이터에서 열기' }).getAttribute('href');
    assert.equal(href, 'playground.html?template=TemplateAuth', '템플릿 상세 쪽 머리에 「놀이터에서 열기」');
    checks++;
    await t.done();
  }

  // ── 격리: 미리보기 스크립트는 이 쪽 문서·저장소에 닿지 못한다 ──
  {
    const page = await open(`${SITE}playground.html`);
    await frameReady(page);
    await page.evaluate(() => { localStorage.setItem('pg-secret', 'S3CRET'); });
    const title = await page.title();
    const attack = '<!doctype html><html><head><title>x</title></head><body><p id="r">-</p><script>'
      + 'var r = [];'
      + 'try { parent.document.title = "PWNED:" + parent.localStorage.getItem("pg-secret"); r.push("parent-doc"); } catch (e) { r.push("blocked-parent"); }'
      + 'try { localStorage.getItem("pg-secret"); r.push("own-storage"); } catch (e) { r.push("blocked-storage"); }'
      + 'document.getElementById("r").textContent = r.join(",");'
      + '</script></body></html>';
    await page.locator('#pg-code').fill(attack);
    const got = await inFrame(page, () => { const t = document.getElementById('r')?.textContent; return t && t !== '-' ? t : null; });
    assert.equal(got, 'blocked-parent,blocked-storage', `미리보기 스크립트는 부모 문서와 저장소에 닿지 못한다(${got})`);
    assert.equal(await page.title(), title, '부모 쪽 제목이 그대로다');
    const sandbox = await page.getAttribute('#pg-frame', 'sandbox');
    assert.ok(sandbox.includes('allow-scripts') && !sandbox.includes('allow-same-origin'), `iframe sandbox 에 allow-same-origin 이 없다(${sandbox})`);
    checks += 3;
    // 공유 주소로 같은 코드를 열어도 막힌다
    await waitHash(page);
    await page.waitForTimeout(400);
    const again = await page.context().newPage();
    await again.goto(page.url(), { waitUntil: 'load' });
    const got2 = await inFrame(again, () => { const t = document.getElementById('r')?.textContent; return t && t !== '-' ? t : null; });
    assert.equal(got2, 'blocked-parent,blocked-storage', '공유 주소로 연 코드도 부모에 닿지 못한다');
    assert.ok(!(await again.title()).startsWith('PWNED'), '공유 주소로 열어도 부모 쪽 제목이 그대로다');
    checks += 2;
    await again.close();
    await page.done();
  }

  // ── 미리보기 오류를 잡는지(시험 자체 점검) · 템플릿마다 첫 상호작용 ──
  {
    const page = await open(`${SITE}playground.html`);
    await frameReady(page);
    const errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.locator('#pg-code').fill('<!doctype html><html><head></head><body><script>throw new Error("pg-probe")</script></body></html>');
    await page.waitForTimeout(800);
    assert.ok(errs.some(m => m.includes('pg-probe')), 'sandbox 미리보기의 스크립트 오류도 pageerror 로 잡힌다(아래 템플릿 시험의 전제)');
    checks++;
    await page.context().close();
  }
  {
    const names = await (async () => { const p = await open(`${SITE}playground.html`); const n = await p.evaluate(() => window.PlaygroundData.templates.map(t => t.name)); await p.done(); return n; })();
    assert.ok(names.length >= 15, `템플릿 ${names.length}개`);
    for (const name of names) {
      const page = await open(`${SITE}playground.html?template=${name}`);
      await frameReady(page);
      await page.waitForTimeout(300);
      // 첫 화면에서 보이는 단추·주소 안 이동 링크·사진 칸을 셋까지 누른다. 누를 때마다 Esc 로 연 것을 닫는다
      // 줄여 보인 화면이라 좌표 누르기 대신 미리보기 문서 안에서 click() 을 부른다
      let pressed = 0;
      for (let i = 0; i < 3; i++) {
        const ok = await frameEval(page, k => {
          const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < innerHeight; };
          const list = [...document.querySelectorAll('main :is(button:not([disabled]), a[href^="#"], a[data-index])')].filter(vis);
          if (!list[k]) return false;
          list[k].focus(); list[k].click();
          return true;
        }, i).catch(() => false);
        if (!ok) break;
        pressed++;
        await page.waitForTimeout(150);
        await page.keyboard.press('Escape');
      }
      await page.done();
      checks++;
      if (!pressed) console.log(`  ${name}: 첫 화면에 누를 단추가 없다`);
    }
  }

  // ── 편집 칸: 가로 넘침 흐림 없음 ──
  {
    const page = await open(`${SITE}playground.html`);
    await frameReady(page);
    const ta = page.locator('#pg-code');
    await ta.focus();
    await page.keyboard.press('Control+Home');
    for (let i = 0; i < 7; i++) await page.keyboard.press('ArrowDown');
    await page.keyboard.press('End');
    await page.keyboard.type('ABCDEFGHIJ');
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => { const cs = getComputedStyle(document.querySelector('.app-pg__editor > pre')); return [cs.maskImage, cs.webkitMaskImage]; });
    assert.ok(m.every(v => !v || v === 'none'), `편집 칸 pre 에 mask-image 가 없다(${m})`);
    checks++;
    await page.done();
  }

  // ── 잘린 공유 주소 · 긴 주소 경고 · deflate-raw 를 못 하는 브라우저 ──
  {
    const page = await open(`${SITE}playground.html#c=AbCdEfGh`);
    await page.waitForSelector('.cherrie-toast', { timeout: 5000 });
    assert.match(await page.locator('.cherrie-toast').first().innerText(), /주소에 담긴 코드를 열지 못했습니다/, '잘린 #c= 주소: 경고 토스트');
    assert.equal(await page.locator('#pg-source').inputValue(), 'example:Card:기본', '잘린 주소: 기본 예시를 연다');
    checks += 2;
    await page.done();

    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light', locale: 'ko-KR' });
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
    const p2 = await open(`${SITE}playground.html?template=TemplateEditor`, { context: ctx });
    await frameReady(p2);
    await p2.locator('#pg-share').click();
    await p2.waitForSelector('.cherrie-toast', { timeout: 5000 });
    const len = (await p2.evaluate(() => navigator.clipboard.readText())).length;
    assert.ok(len > 8000, `TemplateEditor 공유 주소는 8,000자를 넘는다(${len})`);
    assert.match(await p2.locator('.cherrie-toast').first().innerText(), /자로 깁니다[\s\S]*HTML 내려받기/, '긴 주소: 내려받기를 권하는 경고 토스트');
    checks += 2;
    await p2.done();
    await ctx.close();

    const ctx3 = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'ko-KR' });
    await ctx3.addInitScript(() => { const C = window.CompressionStream; window.CompressionStream = function (f) { if (f === 'deflate-raw') throw new TypeError('Unsupported compression format'); return new C(f); }; });
    const p3 = await open(`${SITE}playground.html`, { context: ctx3 });
    await frameReady(p3);
    await p3.locator('#pg-code').fill((await p3.locator('#pg-code').inputValue()).replace('3분기 보고서', '압축 못 함'));
    await p3.waitForFunction(k => /^#t=/.test(location.hash) && location.hash.includes(k), encodeURIComponent('압축 못 함'), { timeout: 5000 });
    const again = await ctx3.newPage();
    await again.goto(p3.url(), { waitUntil: 'load' });
    await again.waitForFunction(() => document.querySelector('#pg-code')?.value.includes('압축 못 함'), null, { timeout: 10000 });
    checks += 2;
    await again.close();
    await p3.done();
    await ctx3.close();
  }

  // ── 390 화면: 처음부터 390 으로 열고, 창 폭 390 그대로 줄여 보인다 ──
  {
    const page = await open(`${SITE}playground.html`, { width: 390 });
    await frameReady(page);
    assert.equal(await page.locator('[data-pg="width"] input:checked').inputValue(), '390', '390 화면: 미리보기 폭은 처음부터 390 이다');
    checks++;
    await page.waitForTimeout(400);
    await frameReady(page);
    const inner = await frameEval(page, () => innerWidth);
    const r = await page.evaluate(() => ({ f: document.querySelector('#pg-frame').getBoundingClientRect().width, s: document.querySelector('.app-pg__stage').clientWidth,
      note: document.querySelector('#pg-scale').hidden ? '' : document.querySelector('#pg-scale').textContent, over: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
    assert.equal(inner, 390, `390 화면: 고른 390 은 미리보기 창 폭 390px(${inner})`);
    assert.ok(r.f <= r.s + 0.5, `390 화면: 줄인 화면이 무대 안이다(${r.f} ≤ ${r.s})`);
    assert.match(r.note, /%로 줄여 보임/, '390 화면: 줄인 비율을 적는다');
    assert.equal(r.over, 0, '390 화면: 가로 넘침 0');
    checks += 4;
    await page.done();
  }

  // ── 배치: 네 폭 × 두 테마 ──
  for (const width of [1440, 1200, 700, 390]) {
    for (const theme of ['light', 'dark']) {
      const page = await open(`${SITE}playground.html`, { width, theme });
      await frameReady(page);
      const where = `${width}px ${theme}`;
      const r = await page.evaluate(() => {
        const panes = [...document.querySelectorAll('.app-pg__pane')].map(p => p.getBoundingClientRect());
        const targets = [...document.querySelectorAll('#main .app-pg :is(.cherrie-btn, .cherrie-segmented, .cherrie-select), #main .cherrie-page-header .cherrie-btn')].map(e => ({ h: e.getBoundingClientRect().height, t: e.textContent.trim().slice(0, 12) }));
        const nav = document.querySelector('.cherrie-top-nav__links a[href="playground.html"]');
        return { over: document.documentElement.scrollWidth - document.documentElement.clientWidth, panes: panes.map(p => ({ top: Math.round(p.top), left: Math.round(p.left), right: Math.round(p.right), h: Math.round(p.height) })),
          minTarget: Math.min(...targets.map(t => t.h)), small: targets.filter(t => t.h < 44).map(t => `${t.t}:${Math.round(t.h)}`),
          nav: nav ? { current: nav.getAttribute('aria-current'), side: !!document.querySelector('.cherrie-page-shell__nav') } : null,
          h1: document.querySelector('#main h1').textContent, h2: [...document.querySelectorAll('#main .app-pg h2')].filter(h => !h.closest('dialog:not([open])')).map(h => h.textContent) };
      });
      assert.equal(r.over, 0, `${where}: 가로 넘침 0`);
      assert.deepEqual([r.h1, r.h2], ['놀이터', ['HTML', '미리보기']], `${where}: 제목 차례 h1 놀이터 → h2 HTML · 미리보기`);
      const [a, b] = r.panes;
      // 놀이터는 왼쪽 탐색이 없는 구역이라 쪽 폭이 화면 폭이다. 1200px 에서도 놀이터 상자가 960 이상이라 두 칸이 나란히 선다
      if (width >= 1200) {
        assert.ok(a.top === b.top && a.right < b.left, `${where}: 편집 칸 왼쪽 · 미리보기 오른쪽(${JSON.stringify(r.panes)})`);
        assert.equal(a.h, b.h, `${where}: 두 칸 높이가 같다`);
      } else {
        assert.ok(b.top > a.top && a.left === b.left && a.right === b.right, `${where}: 편집 칸 위 · 미리보기 아래, 폭이 같다(${JSON.stringify(r.panes)})`);
      }
      if (width === 390) assert.deepEqual(r.small, [], `${where}: 누를 자리 44px`);
      if (width >= 768) {
        assert.ok(r.nav && r.nav.current === 'page' && !r.nav.side, `${where}: 위 막대 「놀이터」 구역이 지금 쪽이고 왼쪽 탐색이 없다`);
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
