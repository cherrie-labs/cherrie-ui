// 디자인 시스템 사이트(examples/sample-site/system)의 컴포넌트 상세 「구성 요소」 표, 접근성 절의 「색 대비」 표, 왼쪽 탐색의 컴포넌트 거르기 칸을 본다.
// 대비 표는 1440·1200·700·390 × 밝음·어두움에서 표 상자 안 가로 스크롤이 없어야 한다(본문 폭 606·666px에서도).
//   node tools/capture/test-component-docs.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 와 system/assets/data.js · component-docs.js 를 쓴다(build_tokens · build_bundle · system/build.py 먼저).
// 대비 표의 수치는 scripts/check_contrast.py 의 pairs() 와 tokens_lib.contrast 로 따로 잰 값과 같아야 한다.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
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

// 구성 요소 표의 문장 칸이 README 어디에서 왔는지 본다: 표 칸(| …)이나 번호 목록(1. …)의 조각이면 안 된다
const docsSrc = await fs.readFile(path.join(root, SYS, 'assets/component-docs.js'), 'utf8');
const DOCS = JSON.parse(docsSrc.slice(docsSrc.indexOf('{'), docsSrc.trimEnd().lastIndexOf(';')));
let roleChecked = 0;
for (const [name, d] of Object.entries(DOCS)) {
  if (!d.parts || d.parts.head) continue;
  const readme = await fs.readFile(path.join(root, 'components', name, 'README.md'), 'utf8');
  const lines = readme.split('\n');
  for (const r of d.parts.rows) {
    if (!r.text) { assert.equal(r.kind, '', `${name} ${r.part} 빈 문장 칸의 종류`); continue; }
    const at = lines.filter(l => l.includes(r.text.replace(/\s+$/, '')) || l.includes(r.text.slice(0, 40)));
    assert(at.length, `${name} ${r.part}: 문장이 README 에 그대로 없다 — ${r.text}`);
    assert(at.every(l => !/^\s*\|/.test(l) && !/^\s*\d+\.\s/.test(l)), `${name} ${r.part}: 표 칸·번호 목록 조각 — ${r.text}`);
    const tail = r.part.split('__')[1];
    const code = `(?:\`[a-z]*\\.?(?:${r.part}|__${tail})(?:--[a-z0-9-]+)?(?:\\[[^\\]\`]*\\])?\`)`;
    if (r.kind === 'role') {
      // 주어 꼴(「`__x`은」「이름(`__x`)은」) 또는 정의 꼴(「낱말은 `__x`」)
      assert(new RegExp(`${code}(?:\\([^)]*\\))?\\)?(?:은|는|이|가)(?=\\s|$)|(?:은|는) ${code}`).test(r.text), `${name} ${r.part}: 역할 문장이 주어·정의 꼴이 아니다 — ${r.text}`);
    } else {
      assert.equal(r.kind, 'mention', `${name} ${r.part} 종류`);
      assert(new RegExp(code).test(r.text), `${name} ${r.part}: 언급 문장에 부분 이름이 없다`);
    }
    roleChecked++;
  }
  // 빈 행(이름·문장 모두 없음)은 절반 이하
  const empty = d.parts.rows.filter(r => !r.name && !r.text).length;
  assert(empty * 2 <= d.parts.rows.length, `${name} 빈 행 ${empty}/${d.parts.rows.length}`);
  // 구성 메모에는 표의 문장 칸 글이 다시 나오지 않는다
  const used = d.parts.rows.map(r => r.text).filter(Boolean);
  for (const it of d.anatomy) for (const t of used) assert(!it.text.includes(t), `${name} 구성 메모가 표 문장을 되풀이한다 — ${t}`);
}
assert(roleChecked >= 30, `문장 칸 ${roleChecked}행`);

const browser = await launchBrowser();
async function open(url, { width = 1440, touch = false, theme = '' } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, hasTouch: touch, isMobile: touch, locale: 'ko-KR' });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  if (theme) await context.addInitScript(t => { try { localStorage.setItem('armatura-docs-theme', t); } catch (e) { /* 없음 */ } }, theme);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`${origin}/${SYS}${url}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !document.querySelector('#view .cherrie-skeleton'), null, { timeout: 10000 });
  await page.waitForTimeout(300);
  page.done = async () => { assert.deepEqual(errors, [], `${url} 스크립트 오류`); await context.close(); };
  return page;
}
const partRows = page => page.$$eval('.app-doc-parts-table tbody tr', trs => trs.map(tr => ({ part: tr.getAttribute('data-part'), kind: tr.getAttribute('data-kind'), copy: [...tr.querySelectorAll('[data-copy]')].map(b => b.getAttribute('data-copy')), cells: [...tr.cells].map(td => td.textContent.trim()) })));

try {
  // 1. 구성 요소 표
  // Chat: 마크업 차례의 부분 행. 줄인 이름(`__avatar`)도 주된 블록(cherrie-chat)의 부분이면 센다. 코드에 없는 부분(`__jump`)은 끝에 요소 칸 — 로
  let page = await open('component.html?name=Chat');
  let parts = await partRows(page);
  assert.deepEqual(parts.slice(0, 4).map(r => r.part), ['cherrie-chat__day', 'cherrie-chat__msg', 'cherrie-chat__text', 'cherrie-chat__foot'], 'Chat 부분 차례');
  const byPart = Object.fromEntries(parts.map(r => [r.part, r]));
  assert.equal(byPart['cherrie-chat__avatar'].cells[2], '얼굴', '「얼굴(`__avatar`)」');
  assert.equal(byPart['cherrie-chat__day'].cells[2], '날짜 구분', '「날짜 구분은 `cherrie-chat__day`」');
  assert.equal(byPart['cherrie-chat__day'].kind, 'role');
  assert.equal(byPart['cherrie-chat__jump'].cells[1], '—', '코드에 없는 부분의 요소 칸');
  assert(parts.every(r => r.copy.length === 1 && r.copy[0] === r.part), '부분마다 복사 단추');
  assert.equal(await page.$eval('#s-anatomy', h => h.textContent), '구성 요소');
  assert.equal(await page.$eval('.app-doc-parts-table thead', t => t.textContent), '부분요소이름README 문장');
  const chatNotes = await page.$$eval('#s-anatomy-notes + ul > li', lis => lis.map(li => li.textContent));
  assert(chatNotes.every(t => !t.includes('날짜 구분은')), '구성 메모에 표 문장이 다시 나오지 않는다');
  await page.done();
  // Toast: 이름·문장이 없는 행이 절반을 넘어 표 대신 구성 메모만. 「부분:」 목록의 __close 는 메모에 남는다
  page = await open('component.html?name=Toast');
  assert(!await page.$('.app-doc-parts-table'), 'Toast 는 빈 행이 많아 표가 없다');
  assert((await page.$eval('section[aria-labelledby="s-anatomy"], #s-anatomy', el => (el.closest('section') || el.parentElement).textContent)).includes('__close'));
  await page.done();
  // FilterBar: 좁은 폭 표의 칸 조각(「`__search` 남은 폭을 다 쓴다」)은 문장 칸에 오지 않는다
  page = await open('component.html?name=FilterBar');
  parts = await partRows(page);
  assert(parts.length && parts.every(r => !/남은 폭|숨는다\.$/.test(r.cells[3])), `FilterBar 문장 칸 ${parts.map(r => r.cells[3])}`);
  await page.done();
  // Table: README 표에서 옮긴 표도 클래스마다 복사 단추, 상태 선택자 행은 없다
  page = await open('component.html?name=Table');
  parts = await partRows(page);
  assert(parts.length >= 8 && parts.every(r => r.copy.length >= 1 && r.part === r.copy[0]), 'Table 부분 표 복사 단추');
  assert(parts.every(r => !/aria-busy|와 같은 행/.test(r.cells[0])), 'Table 상태 선택자·쓰는 법 행은 뺀다');
  assert(parts.some(r => r.copy.includes('cherrie-table__detail')), '태그를 뗀 복사 값(tr.cherrie-table__detail → cherrie-table__detail)');
  await page.done();
  // 템플릿은 표가 없고 절 이름이 「구성」
  page = await open('component.html?name=TemplateDashboard');
  assert.equal(await page.$eval('#s-anatomy', h => h.textContent), '구성');
  assert(!await page.$('#s-a11y-contrast'), '템플릿에는 대비 절이 없다');
  await page.done();
  page = await open('component.html?name=Button');
  assert(!await page.$('.app-doc-parts-table'), 'Button 은 부분 클래스가 없어 구성 요소 표가 없다');

  // 2. 색 대비 표: 수치가 check_contrast 계산과 같고, 기준·WCAG 항목이 맞다
  const rows = await page.$$eval('.app-doc-contrast tbody tr', trs => trs.map(tr => ({ pair: tr.getAttribute('data-pair'), need: tr.cells[1].textContent, ratios: [...tr.querySelectorAll('[data-ratio]')].map(s => Number(s.getAttribute('data-ratio'))), shown: [...tr.querySelectorAll('[data-ratio]')].map(s => s.textContent) })));
  assert(rows.length >= 5, `Button 대비 쌍 ${rows.length}`);
  for (const r of rows) {
    assert(truth[r.pair], `${r.pair} 는 check_contrast 의 쌍이다`);
    assert.deepEqual(r.ratios, [truth[r.pair].light, truth[r.pair].dark], `${r.pair} 수치`);
    assert.deepEqual(r.shown, r.ratios.map(v => `${v.toFixed(2)}:1`));
    assert(/^4\.5:1WCAG 1\.4\.3$/.test(r.need) || /^3:1WCAG 1\.4\.11$/.test(r.need), `${r.pair} 기준 칸: ${r.need}`);
  }
  assert(rows.some(r => r.pair === 'text-on-accent/accent'), 'Button 주 단추 글자 쌍');
  // 1440: 칸 안에 테마 이름이 다시 붙지 않고(열 머리에 있다), 통과 배지 시작선이 행마다 같다
  await page.$$eval('#s-a11y-contrast ~ * details', ds => ds.forEach(d => { d.open = true; }));
  const cellText = await page.$eval('.app-doc-contrast tbody tr td[data-label]', td => td.textContent);
  assert(!/밝음|어두움/.test(cellText), `칸 안 테마 이름: ${cellText}`);
  const badgeX = await page.$$eval('.app-doc-contrast tbody tr td[data-label="밝음"] .cherrie-badge', bs => [...new Set(bs.map(b => Math.round(b.getBoundingClientRect().left)))]);
  assert.equal(badgeX.length, 1, `배지 시작선 ${badgeX}`);
  await page.done();
  // 다른 부품 파일의 규칙은 그 부품 몫: tooltip.css 의 `.cherrie-kbd` 규칙(text-2 / surface-sunken)은 Kbd 표에 있고 Tooltip 표에는 없다
  page = await open('component.html?name=Kbd');
  assert(await page.$('.app-doc-contrast tr[data-pair="text-2/surface-sunken"]'), 'Kbd 에 text-2/surface-sunken');
  await page.done();
  page = await open('component.html?name=Tooltip');
  assert(!await page.$('.app-doc-contrast tr[data-pair="text-2/surface-sunken"]'), 'Tooltip 에 Kbd 쌍이 없다');
  await page.done();
  // 바탕을 정하지 않는 글자·선 토큰은 쪽 바탕 위에서 잰다(Progress 의 key, Link 의 accent-text)
  for (const [n, pair] of [['Progress', 'key/bg'], ['Link', 'accent-text/surface']]) {
    page = await open(`component.html?name=${n}`);
    assert(await page.$(`.app-doc-contrast tr[data-pair="${pair}"][data-page]`), `${n} 쪽 바탕 행 ${pair}`);
    await page.done();
  }
  // 대비 표가 없는 부품은 까닭을 적는다
  page = await open('component.html?name=Stack');
  assert(/대비 표가 없다/.test(await page.$eval('#s-a11y-contrast + p', p => p.textContent)), 'Stack 대비 표 없음 안내');
  await page.done();
  // 「움직임」이 「없다.」 한 문장뿐이면 문단(Stack)이든 항목 하나짜리 목록(Section)이든 행동과 움직임 절을 세우지 않는다. 움직임이 있는 Link 는 세운다
  for (const [n, want] of [['Stack', false], ['Section', false], ['Link', true]]) {
    page = await open(`component.html?name=${n}`);
    assert.equal(!!await page.$('#s-behavior'), want, `${n} 행동과 움직임 절 ${want ? '없음' : '있음'}`);
    await page.done();
  }

  // 3. 대비 표가 본문 폭 안에 든다: 표 상자 scrollWidth ≤ clientWidth (Button·Badge × 1440·1200·700·390 × 밝음·어두움)
  let fits = 0;
  for (const n of ['Button', 'Badge']) for (const width of [1440, 1200, 700, 390]) for (const theme of ['light', 'dark']) {
    page = await open(`component.html?name=${n}`, { width, theme });
    await page.$$eval('#s-a11y-contrast ~ * details', ds => ds.forEach(d => { d.open = true; }));
    const m = await page.$eval('.app-doc-contrast', t => { const w = t.closest('.cherrie-table-wrap'); return { sw: w.scrollWidth, cw: w.clientWidth, doc: document.scrollingElement.scrollWidth, vw: innerWidth }; });
    assert(m.sw <= m.cw, `${n} ${width} ${theme}: 대비 표 상자 가로 스크롤 ${m.sw} > ${m.cw}`);
    assert(m.doc <= m.vw, `${n} ${width} ${theme}: 문서 가로 넘침 ${m.doc}`);
    fits++;
    await page.done();
  }

  // 4. 거르기 칸(1440): 글자를 치면 이름에 든 것만, 묶음 펼침·건수, ↓ 첫 결과, ↑ 칸으로, Esc 원래대로, Enter 첫 결과 열기
  page = await open('component.html?name=Button');
  const side = '.cherrie-page-shell__nav';
  const before = await page.$$eval(`${side} .cherrie-sidebar__sub`, subs => subs.map(s => s.hidden));
  await page.fill(`${side} [data-comp-filter]`, 'date');
  const vis = await page.$$eval(`${side} .cherrie-sidebar__sub:not([hidden]) > li:not([hidden]) .cherrie-sidebar__sublink`, as => as.map(a => a.textContent.trim()));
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
  assert.deepEqual(await page.$$eval(`${side} .cherrie-sidebar__sub`, subs => subs.map(s => s.hidden)), before, 'Esc 뒤 처음 펼침 상태');
  await page.fill(`${side} [data-comp-filter]`, '없는부품');
  assert.equal(await page.$eval(`${side} [data-comp-filter-empty]`, p => !p.hidden && p.textContent), '「없는부품」에 맞는 컴포넌트가 없다.');
  // 한글 입력기 조합 중 Enter(isComposing·keyCode 229)는 결과로 옮기지 않는다
  await page.fill(`${side} [data-comp-filter]`, 'tab');
  const imeMoved = await page.$eval(`${side} [data-comp-filter]`, i => {
    const before = location.href;
    i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true, cancelable: true }));
    const ev = new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    Object.defineProperty(ev, 'keyCode', { get: () => 229 });
    i.dispatchEvent(ev);
    return location.href !== before;
  });
  await page.waitForTimeout(300);
  assert.equal(imeMoved || /name=Table/.test(page.url()), false, '조합 중 Enter 로 옮겨 가면 안 된다');
  await page.fill(`${side} [data-comp-filter]`, 'tabs');
  await Promise.all([page.waitForURL(/name=Tabs/), page.press(`${side} [data-comp-filter]`, 'Enter')]);
  await page.done();

  // 5. 390 손가락 화면: 휴대폰 메뉴 안 거르기 칸이 44px. 칸에 들어가면 서랍 본문이 굴러 칸이 서랍 머리 바로 아래에 오고 첫 결과가 보인다.
  //    Esc 첫 번째는 글자를 지우고, 두 번째는 서랍을 닫는다
  page = await open('component.html?name=AppShell', { width: 390, touch: true });
  assert.equal(await page.evaluate(() => document.scrollingElement.scrollWidth), 390, '390 가로 넘침');
  await page.click('.cherrie-top-nav__toggle');
  await page.waitForTimeout(300);
  const h = await page.$eval('#m-comp-filter', i => i.getBoundingClientRect().height);
  assert.equal(Math.round(h), 44, `휴대폰 메뉴 거르기 칸 높이 ${h}`);
  await page.focus('#m-comp-filter');
  await page.keyboard.type('date');
  await page.waitForTimeout(100);
  const pos = await page.evaluate(() => {
    const head = document.querySelector('#site-menu .cherrie-drawer__head').getBoundingClientRect();
    const box = document.querySelector('#site-menu [data-comp-filter-box]').getBoundingClientRect();
    const first = document.querySelector('#site-menu .cherrie-sidebar__sub:not([hidden]) > li:not([hidden]) .cherrie-sidebar__sublink').getBoundingClientRect();
    return { head: head.bottom, box: box.top, first: first.bottom, vh: innerHeight };
  });
  assert(pos.box >= pos.head - 1 && pos.box - pos.head < 48, `칸이 서랍 머리 아래에 있다 ${JSON.stringify(pos)}`);
  assert(pos.first <= pos.vh / 2, `첫 결과가 화면 위쪽 반 안에 보인다 ${JSON.stringify(pos)}`);
  const mob = await page.$$eval('#site-menu .cherrie-sidebar__sub:not([hidden]) > li:not([hidden])', lis => lis.map(li => li.textContent.trim()));
  assert(mob.length > 0 && mob.every(t => t.toLowerCase().includes('date')), `휴대폰 메뉴 결과 ${mob}`);
  await page.keyboard.press('Escape');
  assert.equal(await page.$eval('#m-comp-filter', i => i.value), '', 'Esc 첫 번째는 글자를 지운다');
  assert(await page.$eval('#site-menu', d => d.open), 'Esc 첫 번째에 서랍은 열려 있다');
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('#site-menu').open, null, { timeout: 3000 });
  await page.done();

  console.log(`PASS: 구성 요소 표(Chat 차례·줄인 이름·코드 밖 부분, 문장 칸 ${roleChecked}행 원천·꼴, Toast 표 대신 메모, Table 복사·상태 행 제외, 템플릿 「구성」) · 대비 ${rows.length}쌍 = check_contrast · 부품 몫(Kbd·Tooltip)·쪽 바탕·없음 안내 · 표 상자 넘침 없음 ${fits}상태 · 거르기 칸(결과·↓↑·Esc·없음·조합 Enter·Enter) · 390 메뉴(칸 44·위로 굴림·Esc 두 번)`);
} finally {
  await browser.close();
  server.close();
}
