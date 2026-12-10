// 문서 사이트 테마 쪽(examples/sample-site/system/themes.html)과 견본 화면(theme-preview.html)을 시험한다.
//   node tools/capture/test-themes-page.mjs
// 빌드된 tokens.css · themes/*.css · components/bundle.* 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 1440·1200·700·390px × 밝음·어두움에서: 가로 넘침 0(쪽과 견본 화면 둘 다), 목록 카드 수 = data.sampleThemes, 견본 화면 iframe 이
// 견본 쪽 높이만큼 늘어나 안에서 스크롤하지 않는지, 견본 화면의 밝음·어두움이 쪽과 같은지, 390px 에서 테마 Segmented·복사 단추가 44px 인지 본다.
// 목록에서 테마를 고르면 견본 화면 전체가 그 테마 값(brand-400·font-display·radius-lg·shadow-lg)으로 바뀌고 주소에 ?id= 가 붙는지,
// 「이 테마 CSS 복사」가 themes/<id>.css 글 그대로를 클립보드에 넣고 「복사했습니다」를 보이는지, 기본 스타일에서는 단추가 꺼지는지,
// 위 막대 테마를 바꾸면 견본 화면도 따라 바뀌는지, 왼쪽 탐색에 아이콘 달린 「견본 테마」 항목이 있는지 본다.
// 배치: 600px 이상은 견본을 「넓은 화면」(1,024px 배치를 칸 폭에 맞춰 줄임)으로 열어 상품 카드가 네 칸 한 줄인지, 넓은 쪽(1440·1200)에서
// 견본을 내려 봐도 목록 칸이 위 막대 아래에 붙어 있는지, 600px 미만은 목록 카드 대신 위에 붙는 Segmented 로 고르는지 본다.
// 복사 실패: 클립보드가 막히면 코드 상자를 펼쳐 화면에 보이고 글자를 선택하며, 오류 문장을 낭독 칸에 넣는지 본다.
// 글꼴: 글꼴 주소(fonts.googleapis.com · fonts.gstatic.com)만 열어 두고 먹·숲의 @import 글꼴이 실제로 들어오는지,
// 들어온 뒤 견본 틀 높이가 견본 쪽 높이와 맞는지 본다(글꼴 주소에 닿지 못하면 그 시험만 건너뛴다고 찍는다).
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
const PAGE = 'examples/sample-site/system/themes.html';

const browser = await launchBrowser();
async function open(url, { width = 1440, theme = 'light', fonts = false, init } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme, locale: 'ko-KR' });
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin });
  // 바깥 글꼴·사진은 막는다(값 비교만 한다). fonts 를 켜면 글꼴 주소만 연다
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => (fonts && /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(r.request().url()) ? r.continue() : r.abort()));
  if (init) await context.addInitScript(init);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 10000 });
  page.frameEl = () => page.frames().find(f => f.url().includes('theme-preview.html'));
  await page.waitForFunction(() => document.querySelector('#theme-stage')?.style.blockSize, null, { timeout: 10000 });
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
    brand: v('--cherrie-brand-400'), display: v('--cherrie-font-display'), radius: v('--cherrie-radius-lg'), shadow: v('--cherrie-shadow-lg'),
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
      const r = await page.evaluate(() => {
        const box = e => document.querySelector(e).getBoundingClientRect();
        const visible = e => !!document.querySelector(e)?.getClientRects().length;
        return {
          over: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          cards: document.querySelectorAll('.app-theme-card').length, expected: window.SystemData.sampleThemes.length,
          stageH: box('#theme-stage').height, scale: Number(document.querySelector('#theme-stage').dataset.scale),
          mode: document.querySelector('input[name="preview-width"]:checked')?.value,
          list: visible('.app-theme-list'), pick: visible('.app-theme-pick'),
          pickH: visible('.app-theme-pick') ? box('.app-theme-pick .cherrie-segmented').height : 0,
          cardH: Math.min(...[...document.querySelectorAll('.app-theme-card')].map(c => c.getBoundingClientRect().height)),
          copyH: box('#theme-copy').height,
          legend: document.querySelector('.app-theme-list legend').textContent,
          bar: box('.cherrie-top-nav').bottom,
          nav: document.querySelector('.cherrie-top-nav__links a[href^="themes.html"]')?.getAttribute('aria-current') === 'page' && !document.querySelector('.cherrie-page-shell__nav'),
        };
      });
      const f = await page.frameEl().evaluate(probe);
      const inner = await page.frameEl().evaluate(() => ({ vw: innerWidth, tops: [...document.querySelectorAll('.tp-product')].map(c => Math.round(c.getBoundingClientRect().top)) }));
      assert.equal(r.over, 0, `${where}: 쪽 가로 넘침`);
      assert.equal(f.over, 0, `${where}: 견본 화면 가로 넘침`);
      assert.equal(r.cards, r.expected, `${where}: 목록 카드 수`);
      assert.ok(r.expected >= 3, `${where}: 기본 스타일 + 견본 테마 두 벌 이상`);
      assert.equal(r.legend, `기본 스타일과 견본 테마 ${r.expected - 1}벌`, `${where}: 목록 이름`);
      assert.ok(Math.abs(r.stageH - 2 - f.height * r.scale) <= 2, `${where}: 견본 틀 높이 ${r.stageH} ≠ 견본 쪽 높이 ${f.height} × ${r.scale}`);
      assert.equal(f.theme, theme, `${where}: 견본 화면이 쪽 테마를 따른다`);
      if (width >= 600) {
        // 넓은 화면 배치: 견본 안쪽 폭 1,024px 이상, 상품 카드 넷이 한 줄
        assert.equal(r.mode, 'wide', `${where}: 처음 견본 폭`);
        assert.ok(inner.vw >= 1024, `${where}: 견본 안쪽 폭 ${inner.vw}`);
        assert.equal(new Set(inner.tops).size, 1, `${where}: 상품 카드가 한 줄이 아니다 ${inner.tops}`);
        assert.ok(r.list && !r.pick, `${where}: 목록 카드로 고른다`);
      } else {
        assert.equal(r.mode, 'narrow', `${where}: 처음 견본 폭`);
        assert.ok(!r.list && r.pick, `${where}: 600px 미만은 Segmented 로 고른다`);
        assert.ok(r.pickH >= 44, `${where}: 테마 Segmented 높이 ${r.pickH}`);
        assert.ok(r.copyH >= 44, `${where}: 복사 단추 높이 ${r.copyH}`);
      }
      if (width >= 1200) {
        // 견본 가운데까지 내려도 목록 칸이 위 막대 바로 아래에 남는다
        await page.evaluate(() => { const s = document.querySelector('#theme-stage').getBoundingClientRect(); scrollTo(0, scrollY + s.top + s.height / 2 - innerHeight / 2); });
        await page.waitForTimeout(100);
        const side = await page.evaluate(() => document.querySelector('.app-themes__side').getBoundingClientRect().top);
        assert.ok(side >= r.bar && side <= r.bar + 16, `${where}: 내려 본 뒤 목록 칸 위치 ${side} (막대 아래 ${r.bar})`);
      }
      if (width === 390) {
        await page.evaluate(() => { const s = document.querySelector('#theme-stage').getBoundingClientRect(); scrollTo(0, scrollY + s.top + 1200); });
        await page.waitForTimeout(100);
        const top = await page.evaluate(() => document.querySelector('.app-theme-pick').getBoundingClientRect().top);
        assert.ok(Math.abs(top - r.bar) <= 1, `${where}: 내려 본 뒤 Segmented 위치 ${top} (막대 아래 ${r.bar})`);
      }
      if (width === 1440) assert.ok(r.nav, '위 막대의 「테마」 구역이 지금 쪽이고 왼쪽 탐색이 없다');
      checks += 9;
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
    assert.ok(css.includes(`--cherrie-brand-400: ${f.brand};`), `${id}: 견본 화면 brand-400 ${f.brand}`);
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
  // 위 막대 테마 단추로 어두움으로 바꾸면 견본 화면도 바뀐다(다시 열지 않는다)
  await page.click('.app-top-theme[data-next="dark"]');
  await page.frameEl().waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark', null, { timeout: 3000 });
  checks += 4;
  await page.done();

  // 주소로 고른 테마로 연다
  const direct = await open(`${PAGE}?id=${ids[2]}`, { width: 700, theme: 'dark' });
  assert.ok(await direct.evaluate(id => document.querySelector(`input[name="sample-theme"][value="${id}"]`).checked, ids[2]), '?id= 로 고른 카드');
  assert.ok(files[ids[2]].includes(`--cherrie-brand-400: ${(await direct.frameEl().evaluate(probe)).brand};`), '?id= 로 연 견본 화면 값');
  checks += 2;
  await direct.done();
  // 「휴대폰」으로 바꾸면 견본이 390px 배치 그대로(줄이지 않음) 가운데에 놓인다
  const wide = await open(`${PAGE}?id=${ids[1]}`, { width: 1440 });
  await wide.click('label:has(input[name="preview-width"][value="narrow"])');
  await wide.waitForFunction(() => document.querySelector('#theme-stage').dataset.scale === '1', null, { timeout: 3000 });
  await wide.waitForTimeout(300);
  const nv = await wide.frameEl().evaluate(() => innerWidth);
  const nb = await wide.evaluate(() => { const s = document.querySelector('#theme-stage').getBoundingClientRect(), c = s.parentElement ? document.querySelector('.app-themes__preview').getBoundingClientRect() : s; return { l: s.left - c.left, r: c.right - s.right }; });
  assert.equal(nv, 390, `휴대폰 폭 견본 안쪽 폭 ${nv}`);
  assert.ok(Math.abs(nb.l - nb.r) <= 1, `휴대폰 폭 견본이 가운데가 아니다 ${JSON.stringify(nb)}`);
  checks += 2;
  await wide.done();

  // 390px: 위에 붙은 Segmented 로 고르면 견본이 바뀌고, 숨은 목록 카드도 같은 값이 된다
  const small = await open(`${PAGE}?id=base`, { width: 390 });
  await small.click(`.app-theme-pick label:has(input[value="${ids[1]}"])`);
  await small.frameEl().waitForFunction(() => document.getElementById('sample-theme')?.sheet, null, { timeout: 5000 });
  assert.ok(files[ids[1]].includes(`--cherrie-brand-400: ${(await small.frameEl().evaluate(probe)).brand};`), '390px Segmented 로 고른 견본 화면 값');
  assert.ok(await small.evaluate(id => document.querySelector(`input[name="sample-theme"][value="${id}"]`).checked, ids[1]), '390px 목록 카드와 맞춘다');
  checks += 2;
  await small.done();

  // 복사 실패: 코드 상자를 펼쳐 보이고 글자를 선택한다. 단추 옆은 「선택했습니다」, 낭독은 오류 문장
  const blocked = await open(`${PAGE}?id=${ids[1]}`, { width: 1440, init: () => { Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } }); } });
  await blocked.click('#theme-copy');
  await blocked.waitForFunction(() => document.querySelector('#theme-copy-state').textContent === '선택했습니다', null, { timeout: 3000 });
  await blocked.waitForTimeout(800);
  const fl = await blocked.evaluate(() => {
    const box = document.querySelector('#theme-css'), r = box.querySelector('pre').getBoundingClientRect();
    return { live: document.querySelector('#theme-copy-live').textContent, sel: getSelection().toString(),
      collapsed: box.hasAttribute('data-collapsed'), inView: r.top < innerHeight && r.bottom > 0 };
  });
  assert.equal(fl.live, '복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.', '복사 실패 낭독');
  const flat = t => t.replace(/\s+/g, ' ').trim();  // 선택 글자는 빈 줄을 접어 읽는다
  assert.equal(flat(fl.sel), flat(files[ids[1]]), '복사 실패 때 선택한 글자');
  assert.ok(!fl.collapsed, '복사 실패 때 코드 상자를 펼친다');
  assert.ok(fl.inView, '복사 실패 때 코드 상자가 화면에 보인다');
  checks += 4;
  await blocked.done();

  // 글꼴: @import 글꼴이 실제로 들어오고, 들어온 뒤 견본 틀 높이가 맞는다
  const reach = await fetch('https://fonts.googleapis.com/css2?family=Hahmlet:wght@600&display=swap', { signal: AbortSignal.timeout(5000) }).then(r => r.ok, () => false);
  if (!reach) console.log('글꼴 주소에 닿지 못해 글꼴 시험을 건너뛴다');
  else {
    const want = { ink: '600 16px Hahmlet', forest: '400 16px "IBM Plex Sans KR"' };
    for (const [id, font] of Object.entries(want)) {
      if (!ids.includes(id)) continue;
      const fp = await open(`${PAGE}?id=${id}`, { width: 1440, fonts: true });
      await fp.frameEl().waitForFunction(f => document.fonts.check(f, '가') && [...document.fonts].some(x => x.status === 'loaded' && f.includes(x.family.replace(/"/g, ''))), font, { timeout: 15000 });
      await fp.waitForTimeout(800);
      const h = await fp.frameEl().evaluate(probe);
      const st = await fp.evaluate(() => ({ h: document.querySelector('#theme-stage').getBoundingClientRect().height, s: Number(document.querySelector('#theme-stage').dataset.scale) }));
      assert.ok(Math.abs(st.h - 2 - h.height * st.s) <= 2, `${id}: 글꼴을 받은 뒤 견본 틀 높이 ${st.h} ≠ ${h.height} × ${st.s}`);
      checks += 2;
      await fp.done();
    }
  }
  console.log(`테마 쪽 시험 통과: ${checks}개`);
} finally {
  await browser.close();
  server.close();
}
