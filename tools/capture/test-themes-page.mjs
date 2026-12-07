// 문서 사이트 테마 쪽(examples/sample-site/system/themes.html)과 견본 화면(theme-preview.html)을 시험한다.
//   node tools/capture/test-themes-page.mjs
// 빌드된 tokens.css · themes/*.css · components/bundle.* 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 1440·1200·700·390px × 밝음·어두움에서: 가로 넘침 0(쪽과 견본 화면 둘 다), 목록 카드 수 = data.sampleThemes, 견본 화면 iframe 이
// 견본 쪽 높이만큼 늘어나 안에서 스크롤하지 않는지, 견본 화면의 밝음·어두움이 쪽과 같은지, 390px 에서 목록 카드·복사 단추가 44px 인지 본다.
// 목록에서 테마를 고르면 견본 화면 전체가 그 테마 값(brand-400·font-display·radius-lg·shadow-lg)으로 바뀌고 주소에 ?id= 가 붙는지,
// 「이 테마 CSS 복사」가 themes/<id>.css 글 그대로를 클립보드에 넣고 「복사했습니다」를 보이는지, 기본 스타일에서는 단추가 꺼지는지,
// 위 막대 테마를 바꾸면 견본 화면도 따라 바뀌는지, 왼쪽 탐색에 아이콘 달린 「견본 테마」 항목이 있는지 본다.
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
const PAGE = 'examples/sample-site/system/themes.html';

const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function open(url, { width = 1440, theme = 'light' } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, locale: 'ko-KR' });
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
  // 바깥 글꼴·사진은 막는다(값 비교만 한다)
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .ui-skeleton'), null, { timeout: 10000 });
  page.frameEl = () => page.frames().find(f => f.url().includes('theme-preview.html'));
  await page.waitForFunction(() => document.querySelector('#theme-frame')?.style.blockSize, null, { timeout: 10000 });
  await page.frameEl().waitForFunction(() => document.querySelector('.tp-stock'), null, { timeout: 10000 });
  await page.waitForTimeout(300);
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); await context.close(); };
  return page;
}
// 견본 화면 안에서 테마 값과 그 값을 쓰는 부품의 계산값
const probe = () => {
  const cs = getComputedStyle(document.documentElement);
  const v = n => cs.getPropertyValue(n).trim();
  return {
    brand: v('--brand-400'), display: v('--font-display'), radius: v('--radius-lg'), shadow: v('--shadow-lg'),
    h1Font: getComputedStyle(document.querySelector('#tp-shop')).fontFamily,
    cardRadius: getComputedStyle(document.querySelector('.tp-checkout')).borderTopLeftRadius,
    panelShadow: getComputedStyle(document.querySelector('.tp-chat')).boxShadow,
    theme: document.documentElement.getAttribute('data-theme'),
    over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    height: Math.ceil(document.querySelector('#tp').getBoundingClientRect().bottom),
  };
};

let checks = 0;
try {
  const files = Object.fromEntries(await Promise.all((await fs.readdir(path.join(root, 'themes'))).filter(f => f.endsWith('.css'))
    .map(async f => [f.replace(/\.css$/, ''), await fs.readFile(path.join(root, 'themes', f), 'utf8')])));
  for (const width of [1440, 1200, 700, 390]) {
    for (const theme of ['light', 'dark']) {
      const page = await open(PAGE, { width, theme });
      const where = `${width}px ${theme}`;
      const r = await page.evaluate(() => ({
        over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        cards: document.querySelectorAll('.app-theme-card').length, expected: window.SystemData.sampleThemes.length,
        frameH: document.querySelector('#theme-frame').getBoundingClientRect().height,
        cardH: Math.min(...[...document.querySelectorAll('.app-theme-card')].map(c => c.getBoundingClientRect().height)),
        copyH: document.querySelector('#theme-copy').getBoundingClientRect().height,
        nav: !!document.querySelector('.ui-app-shell__side a[href^="themes.html"] svg[data-icon="swatches"]'),
      }));
      const f = await page.frameEl().evaluate(probe);
      assert.equal(r.over, 0, `${where}: 쪽 가로 넘침`);
      assert.equal(f.over, 0, `${where}: 견본 화면 가로 넘침`);
      assert.equal(r.cards, r.expected, `${where}: 목록 카드 수`);
      assert.ok(r.expected >= 3 && r.expected <= 4, `${where}: 기본 스타일 + 견본 테마 두세 벌`);
      assert.ok(Math.abs(r.frameH - 2 - f.height) <= 2, `${where}: 견본 화면 틀 높이 ${r.frameH} ≠ 견본 쪽 높이 ${f.height}`);
      assert.equal(f.theme, theme, `${where}: 견본 화면이 쪽 테마를 따른다`);
      if (width === 1440) assert.ok(r.nav, '왼쪽 탐색의 「견본 테마」 항목과 아이콘');
      if (width === 390) {
        assert.ok(r.cardH >= 44, `${where}: 목록 카드 높이 ${r.cardH}`);
        assert.ok(r.copyH >= 44, `${where}: 복사 단추 높이 ${r.copyH}`);
      }
      checks += 6;
      await page.done();
    }
  }

  // 테마 고르기: 견본 화면 전체가 바뀌고 주소에 남는다. 복사 단추가 그 파일 글 그대로를 넣는다
  const page = await open(`${PAGE}?id=base`, { width: 1440 });
  const ids = await page.evaluate(() => window.SystemData.sampleThemes.map(t => t.id));
  assert.equal(ids[0], 'base', '첫 항목은 기본 스타일');
  const base = await page.frameEl().evaluate(probe);
  const seen = new Set();
  for (const id of ids.slice(1)) {
    await page.click(`.app-theme-card:has(input[value="${id}"])`);
    await page.frameEl().waitForFunction(() => document.getElementById('sample-theme')?.sheet, null, { timeout: 5000 });
    await page.waitForTimeout(200);
    const f = await page.frameEl().evaluate(probe);
    const css = files[id];
    assert.ok(css, `themes/${id}.css`);
    assert.ok(css.includes(`--brand-400: ${f.brand};`), `${id}: 견본 화면 brand-400 ${f.brand}`);
    assert.notEqual(f.brand, base.brand, `${id}: 브랜드 색이 기본과 같다`);
    assert.notEqual(f.radius, base.radius, `${id}: 모서리가 기본과 같다`);
    assert.equal(f.cardRadius, f.radius, `${id}: 카드 모서리가 radius-lg 를 따른다`);
    assert.notEqual(f.panelShadow, base.panelShadow, `${id}: 대화창 그림자가 기본과 같다`);
    if (f.display !== base.display) assert.ok(f.h1Font.startsWith(f.display.split(',')[0]), `${id}: 제목 글꼴 ${f.h1Font}`);
    seen.add(f.brand);
    assert.equal(new URL(page.url()).searchParams.get('id'), id, `${id}: 주소의 ?id=`);
    await page.click('#theme-copy');
    await page.waitForFunction(() => document.querySelector('#theme-copy-state').textContent === '복사했습니다', null, { timeout: 3000 });
    const clip = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(clip, css, `${id}: 복사한 글이 themes/${id}.css 와 다르다`);
    checks += 9;
  }
  assert.equal(seen.size, ids.length - 1, '견본 테마마다 브랜드 색이 다르다');
  // 기본 스타일로 돌아오면 덮어쓰기가 빠지고 복사 단추가 꺼진다
  await page.click('.app-theme-card:has(input[value="base"])');
  await page.waitForTimeout(300);
  const back = await page.frameEl().evaluate(probe);
  assert.deepEqual([back.brand, back.radius], [base.brand, base.radius], '기본 스타일로 돌아온다');
  assert.ok(await page.evaluate(() => document.querySelector('#theme-copy').disabled), '기본 스타일에서는 복사 단추가 꺼진다');
  // 위 막대 테마를 어두움으로 바꾸면 견본 화면도 바뀐다(다시 열지 않는다)
  await page.click('[data-theme-switch] label:has(input[value="dark"])');
  await page.frameEl().waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark', null, { timeout: 3000 });
  checks += 4;
  await page.done();

  // 주소로 고른 테마로 연다
  const direct = await open(`${PAGE}?id=${ids[2]}`, { width: 700, theme: 'dark' });
  assert.ok(await direct.evaluate(id => document.querySelector(`input[name="sample-theme"][value="${id}"]`).checked, ids[2]), '?id= 로 고른 카드');
  assert.ok(files[ids[2]].includes(`--brand-400: ${(await direct.frameEl().evaluate(probe)).brand};`), '?id= 로 연 견본 화면 값');
  checks += 2;
  await direct.done();
  console.log(`테마 쪽 시험 통과: ${checks}개`);
} finally {
  await browser.close();
  server.close();
}
