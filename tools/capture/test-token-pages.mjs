// system 문서 사이트의 기초 쪽(색·글자·간격·모서리·그림자) 표 폭과 색 쪽 모양을 잰다.
//   node tools/capture/test-token-pages.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
//   1. 1440·1200·700px: 본문(#view) 안 덩어리가 본문 끝선에서 멈추고, 쪽과 표 상자가 가로로 넘치지 않는다.
//      Accordion 머리의 누름 면은 README 대로 좌우 4px 바깥에 나오므로 그만큼은 허용한다
//   2. 1440px: 표마다(새 토큰 카드 안의 부품 견본 표는 빼고) 남는 폭을 가질 열이 하나다. 머리에 표시한 열이 있으면 다른 열의 남는 폭은 48px 이하다. auditPage 「끝선 수」·「칸 빈칸」 경고가 없다
//   3. 색 쪽 역할 표: 열이 셋(펼침 · 토큰 · 쓰임)이고, 이름 칸이 한 줄이며, 펼치면 상세 행에 밝음·어두움 값과 대비가 나온다.
//      「모두 펼치기」가 역할 토큰 수만큼 상세 행을 연다. 주소 #token-<이름>으로 오면 그 행이 펼쳐져 있다
//   4. 원시 팔레트는 단계마다 한 칸인 띠 한 줄이다(칸의 위 끝이 모두 같다)
//   5. 390px: 색 쪽이 가로로 넘치지 않고, 역할 표 행이 두 줄 목록 행(견본·이름 / 쓰임)으로 접힌다. 쪽 길이가 22,000px 이하다(이 단계 전 34,534px)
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
const PAGES = ['color', 'type', 'space', 'radius', 'shadow'];
const SLACK = 48;
const H390_MAX = 22000;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function open(name, width, hash = '') {
  const context = await browser.newContext({ viewport: { width, height: 900 }, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/examples/sample-site/system/foundations-${name}.html${hash}`, { waitUntil: 'load' });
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

// 표마다 열의 남는 폭. 내용 폭은 test-sample-density.mjs 와 같은 식(글자 상자·자식 상자의 오른쪽 끝)이다
const slack = () => [...document.querySelectorAll('#view table.ui-table')].filter(t => t.getBoundingClientRect().height > 0 && t.tHead && !t.closest('.app-new-demo')).map(t => {
  const head = t.tHead.rows[0];
  const rows = [...t.tBodies].flatMap(b => [...b.rows]).filter(r => r.getBoundingClientRect().height > 0 && !r.matches('.ui-table__detail')).slice(0, 30);
  const range = document.createRange();
  const right = c => {
    const rs = []; const walk = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) { if (!n.textContent.trim() || n.parentElement.closest('.ui-sr-only')) continue; range.selectNodeContents(n); rs.push(...[...range.getClientRects()].map(r => r.right)); }
    const kids = [...c.children].filter(k => k.getBoundingClientRect().width > 0 && !k.matches('.ui-sr-only')).map(k => k.getBoundingClientRect().right);
    return Math.max(c.getBoundingClientRect().left, ...rs, ...kids);
  };
  return {
    caption: (t.caption && t.caption.textContent.trim()) || '',
    primaries: [...head.cells].filter(th => th.classList.contains('ui-table__primary')).length,
    cols: [...head.cells].map(th => {
      const cells = [th, ...rows.map(r => r.cells[th.cellIndex]).filter(Boolean)];
      const cs = getComputedStyle(th);
      const inner = th.getBoundingClientRect().width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const content = Math.max(...cells.map(c => right(c) - c.getBoundingClientRect().left - parseFloat(getComputedStyle(c).paddingLeft)));
      return { head: th.textContent.trim() || '□', slack: Math.round(inner - content), primary: th.classList.contains('ui-table__primary') };
    })
  };
});

let checks = 0;
try {
  // 1·2. 넓은 폭: 끝선, 넘침, 남는 폭 열, auditPage
  for (const name of PAGES) for (const width of [1440, 1200, 700]) {
    const page = await open(name, width);
    const o = await page.evaluate(overflow);
    assert.deepEqual(o.over, [], `${name} ${width}px 본문 끝선을 넘는 요소`);
    assert.deepEqual(o.scroll, [], `${name} ${width}px 가로로 넘치는 표`);
    assert.equal(o.page, 0, `${name} ${width}px 쪽 가로 넘침`);
    if (width === 1440) {
      for (const t of await page.evaluate(slack)) {
        // 남는 폭을 가질 열은 하나: 머리에 표시한 열(ui-table__primary)이 있으면 다른 열은 내용 폭(남는 폭 SLACK 이하)이고,
        // 표시가 없는 표(README 원문 표)는 남는 폭이 SLACK 을 넘는 열이 하나 이하다
        assert(t.primaries <= 1, `${name} 「${t.caption}」 남는 폭 열 표시가 ${t.primaries}개다`);
        const loose = t.cols.filter(c => !c.primary && c.slack > SLACK);
        assert(loose.length <= (t.primaries ? 0 : 1), `${name} 「${t.caption}」 남는 폭이 ${SLACK}px 넘는 열: ${JSON.stringify(t.cols)}`);
      }
      const r = await page.evaluate(auditPage, options);
      const bad = r.warnings.filter(w => w.category === '끝선 수' || w.category === '칸 빈칸').map(w => `${w.category}: ${w.message}`);
      assert.deepEqual(bad, [], `${name} 1440px auditPage`);
    }
    await page.done(); checks++;
  }

  // 3·4. 색 쪽 역할 표와 팔레트 띠(1440)
  let page = await open('color', 1440);
  const roles = await page.evaluate(() => {
    const tables = [...document.querySelectorAll('.app-color-table')];
    const rows = tables.flatMap(t => [...t.tBodies[0].rows].filter(r => !r.matches('.ui-table__detail')));
    const nameLines = rows.map(r => { const n = r.querySelector('.app-color-name'); const kids = [...n.children].map(k => k.getBoundingClientRect()); return Math.max(...kids.map(k => k.top)) - Math.min(...kids.map(k => k.top)); });
    const strips = [...document.querySelectorAll('.app-ramp')].map(o => new Set([...o.querySelectorAll('.app-ramp__chip')].map(c => Math.round(c.getBoundingClientRect().top))).size);
    return { cols: [...new Set(tables.map(t => t.tHead.rows[0].cells.length))], rows: rows.length, tallName: Math.max(...nameLines), strips, steps: document.querySelectorAll('.app-ramp__step').length };
  });
  assert.deepEqual(roles.cols, [3], '색 역할 표의 열 수');
  assert(roles.rows > 0, '색 역할 표에 행이 없다');
  assert(roles.tallName <= 8, `색 역할 표 이름 칸이 두 줄로 감겼다(위 끝 차이 ${roles.tallName}px)`);
  assert(roles.strips.length >= 1 && roles.strips.every(n => n === 1), `원시 팔레트 띠가 한 줄이 아니다: ${roles.strips}`);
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
  // 모두 펼치기
  await page.click('[data-expand-all]');
  const all = await page.evaluate(() => ({ open: document.querySelectorAll('.app-color-table .ui-table__detail:not([hidden])').length, rows: document.querySelectorAll('.app-color-table .ui-table__detail').length }));
  assert.equal(all.open, all.rows, '「모두 펼치기」가 모든 상세 행을 열지 않았다');
  const o = await page.evaluate(overflow);
  assert.deepEqual(o.over, [], '모두 펼친 색 쪽 본문 끝선을 넘는 요소');
  await page.click('[data-expand-all]');
  assert.equal(await page.evaluate(() => document.querySelectorAll('.app-color-table .ui-table__detail:not([hidden])').length), 0, '「모두 접기」가 상세 행을 닫지 않았다');
  await page.done(); checks++;
  // 주소로 온 역할 토큰은 펼쳐져 있다
  page = await open('color', 1440, '#token-danger');
  assert.equal(await page.evaluate(() => document.getElementById('color-more-danger').hidden), false, '#token-danger 로 온 행이 펼쳐지지 않았다');
  await page.done(); checks++;

  // 5. 390px
  page = await open('color', 390);
  const narrow = await page.evaluate(() => {
    const r = [...document.querySelectorAll('.app-color-table tbody tr:not(.ui-table__detail)')][0];
    const name = r.querySelector('[data-narrow="title"]').getBoundingClientRect(), use = r.querySelector('[data-narrow="meta"]').getBoundingClientRect();
    return { height: document.scrollingElement.scrollHeight, wide: document.scrollingElement.scrollWidth, below: use.top >= name.bottom - .5 };
  });
  assert.equal(narrow.wide, 390, '390 색 쪽 가로 넘침');
  assert(narrow.below, '390 역할 표 행의 쓰임이 이름 아래 줄로 접히지 않았다');
  assert(narrow.height <= H390_MAX, `390 색 쪽 길이 ${narrow.height}px(목표 ${H390_MAX} 이하)`);
  await page.done(); checks++;
  console.log(`기초 쪽 시험 통과(${checks}개 확인, 390px 색 쪽 ${narrow.height}px)`);
} finally {
  await browser.close();
  server.close();
}
