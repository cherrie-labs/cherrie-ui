// 디자인 시스템 사이트(examples/sample-site/system)의 컴포넌트 상세 「구성 요소」 표, 접근성 절의 「색 대비」 표, 왼쪽 탐색의 컴포넌트 거르기 칸을 본다.
//   node tools/capture/test-component-docs.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js · component-docs.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 대비 표의 수치는 scripts/check_contrast.py 의 pairs() 와 tokens_lib.contrast 로 따로 잰 값과 같아야 한다.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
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
const SYS = 'examples/sample-site/system/';

// 저장소 검사와 같은 계산: pairs() 의 쌍마다 기본 프리셋 두 테마의 대비(소수 둘째 자리)
const py = spawnSync('python3', ['-c', `
import json, sys
sys.path.insert(0, "scripts")
from check_contrast import pairs
from tokens_lib import contrast, load, themes
d = load()
print(json.dumps({f"{fg}/{bg}": {t: round(contrast(fg, bg, t, d), 2) for t in themes(d)} for fg, bg, _ in pairs()}))
`], { cwd: root, encoding: 'utf8' });
assert.equal(py.status, 0, py.stderr);
const truth = JSON.parse(py.stdout);

const browser = await chromium.launch({ channel: 'chrome', headless: true });
async function open(url, { width = 1440, touch = false } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${SYS}${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .ui-skeleton'), null, { timeout: 10000 });
  await page.waitForTimeout(300);
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); await context.close(); };
  return page;
}

try {
  // 1. 구성 요소 표: 원천이 있는 부품(Card)은 마크업 차례의 부분 행, 이름·역할은 README 글. 원천이 없는 부품(Button)은 표가 없다
  let page = await open('component.html?name=Card');
  const card = await page.$$eval('#s-anatomy ~ * .app-doc-parts-table tbody tr, section[aria-labelledby="s-anatomy"] .app-doc-parts-table tbody tr', trs => trs.map(tr => ({ part: tr.getAttribute('data-part'), cells: [...tr.cells].map(td => td.textContent.trim()) })));
  assert.deepEqual(card.map(r => r.part), ['ui-card__head', 'ui-card__title', 'ui-card__meta', 'ui-card__body', 'ui-card__foot', 'ui-card__price'], 'Card 부분 차례');
  const price = card.find(r => r.part === 'ui-card__price');
  assert.equal(price.cells[1], 'span'); assert.equal(price.cells[2], '가격');
  const readme = await fs.readFile(path.join(root, 'components/Card/README.md'), 'utf8');
  assert(readme.includes('가격(`ui-card__price`)은 `title`에 `tabular-nums`다.'), '역할 문장은 README 에 그대로 있다');
  // 안에 든 부분(__title)은 들여 쓴다
  const indent = await page.$eval('tr[data-part="ui-card__title"] .app-part', el => getComputedStyle(el).marginInlineStart);
  assert.equal(indent, '16px', '__head 안의 __title 들여쓰기');
  assert.equal(await page.$eval('#s-anatomy', h => h.textContent), '구성 요소');
  await page.done();
  page = await open('component.html?name=Button');
  assert.equal(await page.$('.app-doc-parts-table'), null, 'Button 은 부분 클래스가 없어 구성 요소 표가 없다');

  // 2. 색 대비 표: 수치가 check_contrast 계산과 같고, 기준·WCAG 항목이 맞다
  const rows = await page.$$eval('.app-doc-contrast tbody tr', trs => trs.map(tr => ({ pair: tr.getAttribute('data-pair'), need: tr.cells[1].textContent, ratios: [...tr.querySelectorAll('[data-ratio]')].map(s => Number(s.getAttribute('data-ratio'))), shown: [...tr.querySelectorAll('[data-ratio]')].map(s => s.textContent) })));
  assert(rows.length >= 5, `Button 대비 쌍 ${rows.length}`);
  for (const r of rows) {
    assert(truth[r.pair], `${r.pair} 는 check_contrast 의 쌍이다`);
    assert.deepEqual(r.ratios, [truth[r.pair].light, truth[r.pair].dark], `${r.pair} 수치`);
    assert.deepEqual(r.shown, r.ratios.map(v => `${v.toFixed(2)}:1`));
    assert(/4\.5:1WCAG 1\.4\.3/.test(r.need) || /^3:1WCAG 1\.4\.11/.test(r.need), `${r.pair} 기준 칸: ${r.need}`);
  }
  assert(rows.some(r => r.pair === 'text-on-accent/accent'), 'Button 주 단추 글자 쌍');
  await page.done();

  // 3. 거르기 칸(1440): 글자를 치면 이름에 든 것만, 묶음 펼침·건수, ↓ 첫 결과, ↑ 칸으로, Esc 원래대로, Enter 첫 결과 열기
  page = await open('component.html?name=Button');
  const side = '.ui-app-shell__side';
  const before = await page.$$eval(`${side} .ui-sidebar__sub`, subs => subs.map(s => s.hidden));
  await page.fill(`${side} [data-comp-filter]`, 'date');
  const vis = await page.$$eval(`${side} .ui-sidebar__sub:not([hidden]) > li:not([hidden]) .ui-sidebar__sublink`, as => as.map(a => a.textContent.trim()));
  assert.deepEqual(vis, ['DateInput', 'DateRangeInput', 'DateTimeInput'], `date 결과 ${vis}`);
  assert.equal(await page.$eval(`${side} [data-comp-filter-status]`, p => p.textContent), '컴포넌트 3개');
  await page.press(`${side} [data-comp-filter]`, 'ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'DateInput', '↓ 는 첫 결과로');
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.evaluate(() => document.activeElement.textContent.trim()), 'DateRangeInput');
  await page.keyboard.press('ArrowUp'); await page.keyboard.press('ArrowUp');
  assert(await page.evaluate(() => document.activeElement.matches('[data-comp-filter]')), '첫 결과에서 ↑ 는 칸으로');
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval(`${side} [data-comp-filter]`, i => i.value), '');
  assert.deepEqual(await page.$$eval(`${side} .ui-sidebar__sub`, subs => subs.map(s => s.hidden)), before, 'Esc 뒤 처음 펼침 상태');
  await page.fill(`${side} [data-comp-filter]`, '없는부품');
  assert.equal(await page.$eval(`${side} [data-comp-filter-empty]`, p => !p.hidden && p.textContent), '「없는부품」에 맞는 컴포넌트가 없다.');
  await page.fill(`${side} [data-comp-filter]`, 'tabs');
  await Promise.all([page.waitForURL(/name=Tabs/), page.press(`${side} [data-comp-filter]`, 'Enter')]);
  await page.done();

  // 4. 390 손가락 화면: 휴대폰 메뉴 안 거르기 칸이 44px, 구성 요소·대비 표가 가로로 넘치지 않는다
  page = await open('component.html?name=AppShell', { width: 390, touch: true });
  assert.equal(await page.evaluate(() => document.scrollingElement.scrollWidth), 390, '390 가로 넘침');
  await page.click('.ui-app-shell__menu');
  await page.waitForTimeout(300);
  const h = await page.$eval('#m-comp-filter', i => i.getBoundingClientRect().height);
  assert.equal(Math.round(h), 44, `휴대폰 메뉴 거르기 칸 높이 ${h}`);
  await page.fill('#m-comp-filter', 'tab');
  const mob = await page.$$eval('#site-menu .ui-sidebar__sub:not([hidden]) > li:not([hidden])', lis => lis.map(li => li.textContent.trim()));
  assert(mob.length > 0 && mob.every(t => t.toLowerCase().includes('tab')), `휴대폰 메뉴 결과 ${mob}`);
  await page.done();

  console.log(`PASS: 구성 요소 표(Card 차례·이름·들여쓰기, Button 없음) · 대비 ${rows.length}쌍 = check_contrast · 거르기 칸(결과·↓↑·Esc·없음·Enter) · 390 메뉴 칸 44·넘침 없음`);
} finally {
  await browser.close();
  server.close();
}
