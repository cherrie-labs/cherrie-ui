// system 문서 사이트의 기초·토큰 쪽 표 폭과 색 쪽 모양을 잰다.
//   node tools/capture/test-token-pages.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 잰 쪽: 토큰 개요(tokens.html)와 기초 쪽 여덟(색·글자·간격·모서리·그림자·움직임·아이콘·레이아웃). 기초 쪽 표는 doc.js table 하나로 그려 폭 규칙을 함께 받는다.
//   1. 1440·1200·700px: 본문(#view) 안 덩어리가 본문 끝선에서 멈추고, 쪽과 표 상자가 가로로 넘치지 않는다.
//      Accordion 머리의 누름 면은 README 대로 좌우 4px 바깥에 나오므로 그만큼은 허용한다
//   2. 1440·1200·700px: 표마다(새 토큰 카드 안의 부품 견본 표는 빼고) 남는 폭을 가질 열이 하나다. 머리에 표시한 열이 있으면 다른 열의 남는 폭은 48px 이하이고,
//      다른 열 칸의 글이 줄을 바꾸지 않는다(보조 줄 ui-table__sub 는 따로 한 줄이다). 눌려서 감긴 열은 남는 폭이 0 이라 남는 폭만 재면 통과하므로 따로 잰다.
//      색 쪽 역할 표의 이름 열은 모든 역할 표가 같은 고정 폭이라 남는 폭 대신 열 시작 x 가 표마다 같은지 잰다
//   3. auditPage 「끝선 수」·「칸 빈칸」 경고가 없다(1440·1200·700px)
//   4. 색 쪽 역할 표: 열이 셋(펼침 · 토큰 · 쓰임)이고, 이름 칸이 한 줄이며, 펼치면 상세 행에 밝음·어두움 값과 대비가 나온다.
//      「모두 펼치기」는 쪽 머리 동작 자리(__actions)에 있고 aria-pressed 없이 글자로 다음 동작을 말한다. 행을 하나씩 다 펼쳐도 「모두 접기」로 바뀐다.
//      주소 #token-<이름>으로 오거나, 쪽에 머문 채 ⌘K 검색으로 다른 토큰을 고르면 그 행이 펼쳐진다. 잘못된 주소(#%E0)에도 쪽 머리·목차·이전·다음이 그려진다
//   5. 쓰임 한 줄: 첫 문장 뒤에 금지·한정 규칙(「쓰지 않는다」·「에만 쓴다」 등)이 있는 역할 토큰은 tokens.json summary 가 있고, 보이는 한 줄에 그 규칙이 있다
//   6. 원시 팔레트는 단계마다 한 칸인 띠 한 줄이다(칸의 위 끝이 모두 같다)
//   7. 390px: 색 쪽이 가로로 넘치지 않고, 역할 표의 모든 행이 두 줄 목록 행(견본·이름 / 두 테마 값·쓰임)으로 접힌다. 펼침 단추의 누름 범위가 44×44px 이상이다.
//      쪽 길이는 회귀 상한(H390_CEIL) 이하인지만 잰다. 완료 기준(이 단계 전 34,534px의 1/3, 11,511px)은 아직 못 맞췄고, 결과 줄에 「목표 미달」로 드러낸다
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { auditPage } from './audit.mjs';
import { loadLayoutTokens, bundleClasses } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { spacing } = await loadLayoutTokens(root);
const options = { spacing, classes: bundleClasses(await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'), await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8')) };
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try { const b = await fs.readFile(path.join(root, p)); res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const PAGES = ['tokens', 'color', 'type', 'space', 'radius', 'shadow', 'motion', 'icons', 'layout'];
const file = name => name === 'tokens' ? 'tokens.html' : `foundations-${name}.html`;
const SLACK = 48;
// 390px 색 쪽 길이: 완료 기준은 이 단계 전(34,534px)의 1/3 이다. 아직 못 맞춰, 회귀 상한만 실패로 두고 기준 미달은 결과 줄에 드러낸다
const H390_BEFORE = 34534;
const H390_GOAL = Math.floor(H390_BEFORE / 3);
const H390_CEIL = 21500;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function open(name, width, hash = '') {
  const context = await browser.newContext({ viewport: { width, height: 900 }, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/examples/sample-site/system/${file(name)}${hash}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .ui-skeleton'), null, { timeout: 10000 }).catch(() => {});
  await page.waitForTimeout(300);
  page.done = async () => { assert.deepEqual(errors, [], `${name} ${width}px 스크립트 오류`); await context.close(); };
  return page;
}

// 본문 끝선을 넘는 요소와 가로로 넘치는 표 상자. 숨은 열 머리(thead, 화면 밖으로 잘림)와 낭독기 전용 글자는 뺀다
const overflow = () => {
  const view = document.querySelector('#view');
  const right = view.getBoundingClientRect().right;
  const over = [];
  for (const el of view.querySelectorAll('*')) {
    if (el.closest('thead, .ui-sr-only')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width) continue;
    const allow = el.matches('.ui-accordion__trigger') ? 4 : 0;
    if (r.right > right + allow + .5) over.push(`${el.localName}.${String(el.className).split(' ')[0]} ${Math.round(r.right)} > ${Math.round(right)}`);
  }
  const scroll = [...view.querySelectorAll('.ui-table-wrap')].filter(w => w.scrollWidth > w.clientWidth + 1).map(w => (w.querySelector('caption') || w).textContent.trim());
  return { over: over.slice(0, 5), scroll, page: document.scrollingElement.scrollWidth - innerWidth };
};

// 표마다 열의 남는 폭과 감긴 칸. 내용 폭은 test-sample-density.mjs 와 같은 식(글자 상자·자식 상자의 오른쪽 끝)이다.
// 감긴 칸: 보조 줄(ui-table__sub)과 낭독기 전용 글자를 뺀 글 조각의 줄 위 끝이 둘 이상이다
const slack = () => [...document.querySelectorAll('#view table.ui-table')].filter(t => t.getBoundingClientRect().height > 0 && t.tHead && !t.closest('.app-new-demo')).map(t => {
  const head = t.tHead.rows[0];
  const stacked = getComputedStyle(t).display === 'block';
  const rows = [...t.tBodies].flatMap(b => [...b.rows]).filter(r => r.getBoundingClientRect().height > 0 && !r.matches('.ui-table__detail')).slice(0, 40);
  const range = document.createRange();
  const right = c => {
    const rs = []; const walk = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) { if (!n.textContent.trim() || n.parentElement.closest('.ui-sr-only')) continue; range.selectNodeContents(n); rs.push(...[...range.getClientRects()].map(r => r.right)); }
    const kids = [...c.children].filter(k => k.getBoundingClientRect().width > 0 && !k.matches('.ui-sr-only')).map(k => k.getBoundingClientRect().right);
    return Math.max(c.getBoundingClientRect().left, ...rs, ...kids);
  };
  const lines = c => {
    const tops = []; const walk = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (!n.textContent.trim() || n.parentElement.closest('.ui-sr-only, .ui-table__sub')) continue;
      range.selectNodeContents(n);
      for (const r of range.getClientRects()) if (r.width > 1) tops.push(r.top);
    }
    const sorted = [...new Set(tops.map(Math.round))].sort((a, b) => a - b);
    return sorted.filter((v, i) => i === 0 || v - sorted[i - 1] > 6).length;
  };
  return {
    caption: (t.caption && t.caption.textContent.trim()) || [...head.cells].map(c => c.textContent.trim()).join('·'),
    stacked,
    color: t.matches('.app-color-table'),
    primaries: [...head.cells].filter(th => th.classList.contains('ui-table__primary')).length,
    cols: [...head.cells].map(th => {
      const cells = rows.map(r => r.cells[th.cellIndex]).filter(Boolean);
      const cs = getComputedStyle(th);
      const inner = th.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const content = Math.max(...[th, ...cells].map(c => right(c) - c.getBoundingClientRect().left - parseFloat(getComputedStyle(c).paddingLeft)));
      const wrapped = cells.filter(c => lines(c) > 1).map(c => c.textContent.trim().slice(0, 30));
      return { head: th.textContent.trim() || '□', x: Math.round(th.getBoundingClientRect().left - t.getBoundingClientRect().left), slack: Math.round(inner - content), primary: th.classList.contains('ui-table__primary'), wrapped };
    })
  };
});

let checks = 0;
try {
  // 1·2·3. 넓은 폭: 끝선, 넘침, 남는 폭 열, 감긴 열, auditPage
  for (const name of PAGES) for (const width of [1440, 1200, 700]) {
    const page = await open(name, width);
    const o = await page.evaluate(overflow);
    assert.deepEqual(o.over, [], `${name} ${width}px 본문 끝선을 넘는 요소`);
    assert.deepEqual(o.scroll, [], `${name} ${width}px 가로로 넘치는 표`);
    assert.equal(o.page, 0, `${name} ${width}px 쪽 가로 넘침`);
    const tables = (await page.evaluate(slack)).filter(t => !t.stacked);
    for (const t of tables) {
      // 남는 폭을 가질 열은 하나: 머리에 표시한 열(ui-table__primary)이 있으면 다른 열은 내용 폭(남는 폭 SLACK 이하)이고 줄을 바꾸지 않는다.
      // 표시가 없는 표(README 원문 표·견본 칸이 넓은 표)는 남는 폭이 SLACK 을 넘는 열이 하나 이하다
      assert(t.primaries <= 1, `${name} ${width}px 「${t.caption}」 남는 폭 열 표시가 ${t.primaries}개다`);
      const loose = t.cols.filter((c, i) => !c.primary && c.slack > SLACK && !(t.color && i === 1));
      assert(loose.length <= (t.primaries ? 0 : 1), `${name} ${width}px 「${t.caption}」 남는 폭이 ${SLACK}px 넘는 열: ${JSON.stringify(t.cols.map(c => [c.head, c.slack]))}`);
      if (t.primaries) {
        const squeezed = t.cols.filter(c => !c.primary && c.wrapped.length).map(c => `${c.head}: ${c.wrapped.slice(0, 3).join(' / ')}`);
        assert.deepEqual(squeezed, [], `${name} ${width}px 「${t.caption}」 남는 폭 열이 아닌 열의 칸이 줄을 바꿨다`);
      }
    }
    // 색 쪽 역할 표들은 열 시작 x 가 같다(절마다 따로 내용 폭을 잡지 않는다)
    const colorXs = new Set(tables.filter(t => t.color).map(t => t.cols.map(c => c.x).join(',')));
    assert(colorXs.size <= 1, `${name} ${width}px 색 역할 표의 열 시작 x 가 표마다 다르다: ${[...colorXs].join(' | ')}`);
    const r = await page.evaluate(auditPage, options);
    const bad = r.warnings.filter(w => w.category === '끝선 수' || w.category === '칸 빈칸').map(w => `${w.category}: ${w.message}`);
    assert.deepEqual(bad, [], `${name} ${width}px auditPage`);
    await page.done(); checks++;
  }

  // 4·5·6. 색 쪽 역할 표와 팔레트 띠(1440)
  let page = await open('color', 1440);
  const roles = await page.evaluate(() => {
    const tables = [...document.querySelectorAll('.app-color-table')];
    const rows = tables.flatMap(t => [...t.tBodies[0].rows].filter(r => !r.matches('.ui-table__detail')));
    const nameLines = rows.map(r => { const n = r.querySelector('.app-color-name'); const kids = [...n.children].map(k => k.getBoundingClientRect()); return Math.max(...kids.map(k => k.top)) - Math.min(...kids.map(k => k.top)); });
    const strips = [...document.querySelectorAll('.app-ramp')].map(o => new Set([...o.querySelectorAll('.app-ramp__chip')].map(c => Math.round(c.getBoundingClientRect().top))).size);
    const all = document.querySelector('[data-expand-all]');
    return { cols: [...new Set(tables.map(t => t.tHead.rows[0].cells.length))], rows: rows.length, tallName: Math.max(...nameLines), strips, steps: document.querySelectorAll('.app-ramp__step').length,
      allIn: all && all.parentElement.className, pressed: all && all.hasAttribute('aria-pressed') };
  });
  assert.deepEqual(roles.cols, [3], '색 역할 표의 열 수');
  assert(roles.rows > 0, '색 역할 표에 행이 없다');
  assert(roles.tallName <= 8, `색 역할 표 이름 칸이 두 줄로 감겼다(위 끝 차이 ${roles.tallName}px)`);
  assert(roles.strips.length >= 1 && roles.strips.every(n => n === 1), `원시 팔레트 띠가 한 줄이 아니다: ${roles.strips}`);
  assert.equal(roles.allIn, 'ui-page-header__actions', '「모두 펼치기」가 쪽 머리 동작 자리(__actions)에 있지 않다');
  assert.equal(roles.pressed, false, '「모두 펼치기」가 글자를 바꾸면서 aria-pressed 도 단다');
  // 쓰임 한 줄: 첫 문장 뒤의 금지·한정 규칙이 보이는 줄에 있다
  const rules = await page.evaluate(() => {
    const RULE = /쓰지 않는다|에만 쓴다|에만\.|대신 쓴다|넣지 않는다|두지 않는다/;
    return window.SystemData.colors.filter(c => !/^(neutral|brand)-/.test(c.name)).flatMap(c => {
      const rest = (c.usage || '').split(/\.\s+/).slice(1).join('. ');
      if (!RULE.test(rest)) return [];
      const row = document.getElementById(`token-${c.name}`).closest('tr');
      const shown = row.querySelector('.app-color-usage').textContent.replace(/\s+/g, ' ');
      return (!c.summary || !RULE.test(shown)) ? [`${c.name}: ${shown}`] : [];
    });
  });
  assert.deepEqual(rules, [], '첫 문장 뒤에 금지·한정 규칙이 있는데 보이는 쓰임 한 줄에 없다(tokens.json summary 필요)');
  checks++;
  // 펼치기 하나: 상세 행에 밝음·어두움·대비
  const detail = await page.evaluate(() => {
    const b = document.querySelector('.app-color-table .ui-table__expand');
    b.click();
    const row = document.getElementById(b.getAttribute('aria-controls'));
    return { expanded: b.getAttribute('aria-expanded'), hidden: row.hidden, terms: [...row.querySelectorAll('dt')].map(d => d.textContent.trim()) };
  });
  assert.equal(detail.expanded, 'true'); assert.equal(detail.hidden, false, '펼친 상세 행이 숨어 있다');
  for (const t of ['밝음', '어두움', '대비']) assert(detail.terms.includes(t), `상세 행에 「${t}」가 없다: ${detail.terms}`);
  // 모두 펼치기 · 모두 접기
  await page.click('[data-expand-all]');
  const all = await page.evaluate(() => ({ open: document.querySelectorAll('.app-color-table .ui-table__detail:not([hidden])').length, rows: document.querySelectorAll('.app-color-table .ui-table__detail').length, label: document.querySelector('[data-expand-all]').textContent }));
  assert.equal(all.open, all.rows, '「모두 펼치기」가 모든 상세 행을 열지 않았다');
  assert.match(all.label, /접기/, '모두 펼친 뒤 단추 글자가 「모두 접기」가 아니다');
  const o = await page.evaluate(overflow);
  assert.deepEqual(o.over, [], '모두 펼친 색 쪽 본문 끝선을 넘는 요소');
  await page.click('[data-expand-all]');
  assert.equal(await page.evaluate(() => document.querySelectorAll('.app-color-table .ui-table__detail:not([hidden])').length), 0, '「모두 접기」가 상세 행을 닫지 않았다');
  // 행을 하나씩 다 펼치면 단추 글자도 「모두 접기」다
  const oneByOne = await page.evaluate(() => { document.querySelectorAll('.app-color-table .ui-table__expand').forEach(b => b.click()); return document.querySelector('[data-expand-all]').textContent; });
  assert.match(oneByOne, /접기/, '행을 하나씩 다 펼쳤는데 단추 글자가 「모두 펼치기」로 남았다');
  await page.done(); checks++;
  // 주소로 온 역할 토큰은 펼쳐져 있다
  page = await open('color', 1440, '#token-danger');
  assert.equal(await page.evaluate(() => document.getElementById('color-more-danger').hidden), false, '#token-danger 로 온 행이 펼쳐지지 않았다');
  // 같은 쪽에 머문 채 ⌘K 검색으로 다른 역할 토큰을 고른다
  await page.click('.app-search-open');
  await page.fill('#docs-search .ui-command-palette__input', 'accent-hover');
  await page.waitForTimeout(150);
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => location.hash === '#token-accent-hover', null, { timeout: 3000 });
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.getElementById('color-more-accent-hover').hidden), false, '쪽 안 ⌘K 로 고른 accent-hover 행이 펼쳐지지 않았다');
  await page.done(); checks++;
  // 잘못된 퍼센트 인코딩 주소에도 쪽 머리·목차·이전·다음이 그려진다
  page = await open('color', 1440, '#%E0');
  const broken = await page.evaluate(() => ({ head: !!document.querySelector('.ui-page > .ui-page-header'), pager: !!document.querySelector('.app-pager'), toc: document.querySelectorAll('.ui-toc a, .ui-table-of-contents a, [class*="toc"] a').length }));
  assert(broken.head && broken.pager && broken.toc > 0, `#%E0 주소에서 쪽 틀이 덜 그려졌다: ${JSON.stringify(broken)}`);
  await page.done(); checks++;

  // 7. 390px
  page = await open('color', 390);
  const narrow = await page.evaluate(() => {
    const rows = [...document.querySelectorAll('.app-color-table tbody tr:not(.ui-table__detail)')];
    const bad = rows.filter(r => {
      const name = r.querySelector('[data-narrow="title"]').getBoundingClientRect(), use = r.querySelector('[data-narrow="meta"]').getBoundingClientRect();
      const values = r.querySelector('.app-color-values');
      return !(use.top >= name.bottom - .5) || !values || values.getBoundingClientRect().height === 0 || values.getBoundingClientRect().top > r.querySelector('.app-color-usage').getBoundingClientRect().top;
    }).map(r => r.textContent.trim().slice(0, 30));
    // 펼침 단추의 누름 범위: 단추 가운데에서 상하좌우 21px 떨어진 점을 눌러도 단추가 받는다
    const b = rows[0].querySelector('.ui-table__expand');
    b.scrollIntoView({ block: 'center' });
    const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const hits = [[-21, 0], [21, 0], [0, -21], [0, 21]].map(([dx, dy]) => { const el = document.elementFromPoint(cx + dx, cy + dy); return !!el && el.closest('.ui-table__expand') === b; });
    const after = getComputedStyle(b, '::after');
    return { height: document.scrollingElement.scrollHeight, wide: document.scrollingElement.scrollWidth, bad, rows: rows.length, hits, hit: [Math.round(r.width + 2 * -parseFloat(after.left || 0)), Math.round(r.height + 2 * -parseFloat(after.top || 0))] };
  });
  assert.equal(narrow.wide, 390, '390 색 쪽 가로 넘침');
  assert.deepEqual(narrow.bad, [], '390 역할 표 행이 두 줄 목록 행(견본·이름 / 두 테마 값·쓰임)으로 접히지 않았다');
  assert(narrow.hits.every(Boolean) && narrow.hit.every(v => v >= 44), `390 펼침 단추의 누름 범위가 44×44px 보다 작다: ${narrow.hit} ${narrow.hits}`);
  assert(narrow.height <= H390_CEIL, `390 색 쪽 길이 ${narrow.height}px 가 회귀 상한 ${H390_CEIL}px 를 넘었다`);
  await page.done(); checks++;
  const goal = narrow.height <= H390_GOAL ? `완료 기준 ${H390_GOAL} 이하` : `목표 미달(완료 기준 ${H390_GOAL}px, 이 단계 전 ${H390_BEFORE}px)`;
  console.log(`기초 쪽 시험 통과(${checks}개 확인). 390px 색 쪽 ${narrow.height}px — ${goal}`);
} finally {
  await browser.close();
  server.close();
}
