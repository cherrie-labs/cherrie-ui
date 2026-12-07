// 도구 견본 셋(TemplateEditor · TemplateBoard · TemplateCalendar)을 띄워 잰다.
//   node tools/capture/test-template-tools.mjs [--only TemplateBoard] [--shots <폴더>]
// 빌드된 tokens.css · components/bundle.css · bundle.js 를 쓴다(build_tokens · build_bundle 먼저). 저장소 루트를 띄운 서버에서 연다.
//   1. README: 첫 줄 한 문장, 둘째 줄 분류 주석(<!-- template: category=tools -->), 절 넷(푸는 문제 · 화면 순서 · 쓰는 부품 · 하지 말 것)
//   2. 미리보기 1행이 group="Templates" 이고 <html> 에 data-density 가 있다
//   3. 1440·1200·700·390px × 밝음·어두움에서 스크립트 오류·콘솔 오류 0, 쪽 가로 넘침 0, 앱 틀 본문 가로 넘침 0,
//      글자 대비 미달 0, 그리지 못한 아이콘 0(audit.mjs 의 audit)
//   4. 밝음 네 폭에서 auditPage 경고 0(관문과 끝까지 경고 모두). 견본은 .pv-* 틀 없이 쪽 전체를 검사 범위에 둔다
//   5. 균형: 상자(카드·패널·쪽 틀·절·대화상자 몸) 안에서 한 줄을 혼자 차지한 덩어리가 상자를 채우지도 가운데 놓이지도 않아
//      왼쪽과 오른쪽 빈 폭의 차가 max(24px, 안쪽 폭의 15%) 를 넘으면 실패다. 글줄(p·제목·label)과 인라인 요소, 단추 하나는 뺀다
//   6. 견본별 행동(아래 CASES): 레이어 고르기, 카드 옮기기, 날짜 고르기와 새 일정.
//      달력에서 ui-calendar--fill 을 떼면 균형 검사가 그 달력을 잡는지도 본다(검사기가 실제로 걸리는지)
// --shots 를 주면 폭·테마마다 앱 틀 본문 전체가 보이게 화면을 늘려 PNG 로 찍는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { audit, auditPage } from './audit.mjs';
import { loadLayoutTokens, bundleClasses, componentReadmes } from './layout-tokens.mjs';
import { loadImages } from './images.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : null; };
const ALL = ['TemplateEditor', 'TemplateBoard', 'TemplateCalendar'];
const names = arg('--only') ? arg('--only').split(',') : ALL;
const shots = arg('--shots') ? path.resolve(arg('--shots')) : null;
const WIDTHS = [1440, 1200, 700, 390];
const { spacing } = await loadLayoutTokens(root);
const options = { spacing, classes: bundleClasses(await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'), await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8'), await componentReadmes(root)) };
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.resolve(root, p.slice(1));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403); res.end(); return; }
  try { const b = await fs.readFile(file); res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await browser.newContext({ locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
if (shots) await fs.mkdir(shots, { recursive: true });
const failures = [];
let checks = 0;
const fail = (msg) => { failures.push(msg); console.log(`실패 ${msg}`); };

// 균형 검사: 브라우저에서 돈다(page.evaluate 로 글자만 넘어가므로 바깥 이름을 쓰지 않는다)
function balance() {
  const out = [];
  const BOX = '.ui-card, .ui-app-shell__detail-body, .ui-dialog__body, .ui-drawer__body, .ui-page, .ui-section, .ui-app-shell__main, [class^="app-"], [class*=" app-"]';
  const TEXT = 'p, h1, h2, h3, h4, h5, h6, label, .ui-field__label, .ui-field__help, .ui-section__header, .ui-heading-group, .ui-page-header, script, style, template, dialog';
  const vis = (el) => { const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false; for (let p = el; p; p = p.parentElement) { const s = getComputedStyle(p); if (s.display === 'none' || s.visibility === 'hidden') return false; } return true; };
  const sel = (el) => { const parts = []; for (let e = el; e && e !== document.body && parts.length < 4; e = e.parentElement) parts.unshift(e.id ? `#${e.id}` : e.localName + [...e.classList].slice(0, 2).map(c => `.${c}`).join('')); return parts.join(' > '); };
  for (const box of document.querySelectorAll(BOX)) {
    if (!vis(box) || box.closest('[data-balance-skip]')) continue;
    const s = getComputedStyle(box);
    if (!/^(block|grid|flex|flow-root)$/.test(s.display) || (s.display === 'flex' && !s.flexDirection.startsWith('column'))) continue;
    const r = box.getBoundingClientRect();
    const left = r.left + parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft);
    const right = r.right - parseFloat(s.borderRightWidth) - parseFloat(s.paddingRight);
    const inner = right - left;
    if (inner < 120) continue;
    const kids = [...box.children].filter(k => vis(k) && !k.matches(TEXT) && !['absolute', 'fixed'].includes(getComputedStyle(k).position));
    for (const k of kids) {
      const ks = getComputedStyle(k);
      if (ks.display.startsWith('inline') || k.matches('.ui-btn, .ui-link, [data-balance-skip]')) continue;
      const kr = k.getBoundingClientRect();
      const alone = !kids.some(o => o !== k && (() => { const or = o.getBoundingClientRect(); return or.top < kr.bottom - 1 && or.bottom > kr.top + 1; })());
      if (!alone) continue;
      const gl = kr.left - left, gr = right - kr.right;
      if (gl < -1 || gr < -1) continue; // 넘침은 다른 검사가 본다
      const limit = Math.max(24, inner * 0.15);
      if (Math.abs(gl - gr) > limit) out.push(`${sel(k)} — 상자 ${sel(box)} 안쪽 ${Math.round(inner)}px 에서 왼쪽 ${Math.round(gl)} · 오른쪽 ${Math.round(gr)}px`);
    }
  }
  return [...new Set(out)];
}

async function open(name, width, theme) {
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(`실행 오류: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error' && !/picsum|ERR_|Failed to load resource/.test(m.text())) errors.push(`콘솔: ${m.text()}`); });
  await page.setViewportSize({ width, height: 900 });
  await page.goto(`${origin}/components/${name}/preview.html?theme=${theme}`, { waitUntil: 'load' });
  await page.evaluate(() => Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 5000))]));
  await loadImages(page);
  await page.waitForTimeout(500);
  return { page, errors };
}

// 견본별 행동
const CASES = {
  async TemplateEditor(page) {
    // 나무에서 「사진」을 고르면 판의 사진 레이어가 골라지고, 속성 칸 제목이 바뀌고, 글자 절이 숨는다
    // 좁은 폭에서는 나무가 서랍 안이라 판 위 요소를 누른다
    const wide = await page.locator('#ed-side').isVisible();
    const pick = (id) => wide ? page.locator(`#ed-side [data-value="${id}"] > .ui-tree__row`).click() : page.locator(`#ed-board [data-layer="${id}"]`).click();
    await pick('photo');
    const r = await page.evaluate(() => ({ title: document.getElementById('ed-props-t').textContent, current: document.querySelector('#ed-board [aria-current="true"]')?.dataset.layer, textHidden: document.getElementById('ed-text').hidden }));
    assert.deepEqual(r, { title: '사진', current: 'photo', textHidden: true }, '레이어 고르기');
    // 제목으로 돌아와 너비를 바꾸면 판의 제목 폭이 바뀐다
    await pick('title');
    const before = await page.evaluate(() => document.querySelector('#ed-board [data-layer="title"]').getBoundingClientRect().width);
    if (!wide) await page.locator('#ed-props-toggle').click();
    await page.fill('#ed-w', '200');
    const after = await page.evaluate(() => document.querySelector('#ed-board [data-layer="title"]').getBoundingClientRect().width);
    assert.ok(after < before * 0.7, `너비 입력이 판에 반영되지 않았다(${before} → ${after})`);
    // 확대 단추는 배율 글자를 바꾼다(좁은 폭에서는 배율 묶음이 도구 막대의 「더보기」로 접힌다)
    if (wide) {
      const z0 = await page.textContent('#ed-zoom');
      await page.locator('[data-zoom="1"]').click();
      const z = await page.textContent('#ed-zoom');
      assert.match(z, /^\d+%$/, '배율 글자');
      assert.notEqual(z, z0, '확대해도 배율 글자가 그대로다');
    }
  },
  async TemplateBoard(page) {
    // 카드를 키보드로 다음 열에 옮긴다(Alt+→). 열 개수 글자와 알림 글이 바뀐다
    const first = page.locator('[data-col="todo"] .app-board__card').first();
    const key = await first.getAttribute('data-key');
    const n0 = await page.evaluate(() => [...document.querySelectorAll('.app-board__col')].map(c => c.querySelectorAll('.app-board__card').length));
    await first.locator('a').focus();
    await page.keyboard.press('Alt+ArrowRight');
    await page.waitForTimeout(100);
    const r = await page.evaluate((k) => ({ col: document.querySelector(`.app-board__card[data-key="${k}"]`).closest('.app-board__col').dataset.col, focus: document.activeElement.closest('.app-board__card')?.dataset.key, live: document.getElementById('bd-live').textContent, counts: [...document.querySelectorAll('.app-board__col')].map(c => c.querySelectorAll('.app-board__card').length), shown: [...document.querySelectorAll('.app-board__col')].map(c => Number(c.querySelector('.ui-section__count').textContent)) }), key);
    assert.equal(r.col, 'doing', '카드가 「진행 중」 열로 옮겨지지 않았다');
    assert.equal(r.focus, key, '옮긴 뒤 포커스가 카드에 남지 않았다');
    assert.ok(r.live.length > 0, '알림 글이 비었다');
    assert.deepEqual(r.counts, r.shown, '열 개수 글자가 카드 수와 다르다');
    assert.equal(r.counts[0], n0[0] - 1, '「할 일」 열 카드 수');
    // 끌어 놓기: 「완료」 열로 끌면 끌기 자리가 보였다가 놓은 뒤 사라진다
    const card = page.locator('[data-col="todo"] .app-board__card').first();
    const target = page.locator('[data-col="done"] .app-board__cards');
    await card.dragTo(target);
    await page.waitForTimeout(100);
    const after = await page.evaluate(() => ({ slots: document.querySelectorAll('.app-board__slot:not([data-empty])').length, done: document.querySelectorAll('[data-col="done"] .app-board__card').length }));
    assert.equal(after.slots, 0, '놓은 뒤 끌기 자리가 남았다');
    assert.ok(after.done >= 1, '끌어 놓은 카드가 「완료」 열에 없다');
  },
  async TemplateCalendar(page) {
    // 균형 검사가 실제로 잡는지: 달력에서 ui-calendar--fill 을 떼면(기본 400px 에서 멈춤) 카드 오른쪽만 비어 걸려야 한다.
    // 앱 틀이 1024px 이상일 때만 본다(좁으면 달력 카드 자체가 400px 남짓이라 비는 폭이 기준 밑이다)
    if (await page.evaluate(() => document.querySelector('.ui-app-shell').getBoundingClientRect().width >= 1024)) {
      await page.evaluate(() => document.getElementById('cal').classList.remove('ui-calendar--fill'));
      const caught = await page.evaluate(balance);
      assert.ok(caught.some(m => m.includes('#cal')), `fill 을 뗀 달력을 균형 검사가 잡지 못했다: ${caught.join(' | ') || '경고 없음'}`);
      await page.evaluate(() => document.getElementById('cal').classList.add('ui-calendar--fill'));
    }
    // 날짜를 누르면 오른쪽 목록 제목이 그날로 바뀐다
    await page.locator('#cal td[data-date="2026-12-09"]:not([data-outside]) > .ui-calendar__day').click();
    const t = await page.textContent('#cal-day-t');
    assert.match(t, /12월 9일/, `날짜 고르기 뒤 목록 제목: ${t}`);
    // 새 일정: 제목 없이 만들면 오류, 채우면 목록에 더해지고 달력 표시가 는다
    const mark = () => page.evaluate(() => Number(document.querySelector('#cal td[data-date="2026-12-09"]:not([data-outside])').getAttribute('data-mark') || 0));
    const marks0 = await mark();
    await page.locator('#cal-new').click();
    await page.waitForTimeout(400);
    await page.locator('#cal-submit').click();
    const invalid = await page.evaluate(() => document.getElementById('cal-f-title').getAttribute('aria-invalid'));
    assert.equal(invalid, 'true', '제목 없이 만들기가 막히지 않았다');
    await page.fill('#cal-f-title', '견본 일정 확인');
    await page.locator('#cal-submit').click();
    await page.waitForTimeout(400);
    const r = await page.evaluate(() => ({ open: document.getElementById('cal-dlg').open, has: [...document.querySelectorAll('#cal-day-list .ui-list__title')].some(e => e.textContent.includes('견본 일정 확인')) }));
    assert.deepEqual(r, { open: false, has: true }, '새 일정 만들기');
    assert.equal(await mark(), marks0 + 1, '12월 9일 달력 점이 하나 늘지 않았다');
  },
};

try {
  for (const name of names) {
    // 1·2. README 와 미리보기 머리
    const readme = await fs.readFile(path.join(root, 'components', name, 'README.md'), 'utf8');
    const lines = readme.split('\n');
    if (!/^[^#<].+다\.$/.test(lines[0])) fail(`${name} README 첫 줄이 한 문장이 아니다`);
    if (lines[1] !== '<!-- template: category=tools -->') fail(`${name} README 둘째 줄 분류 주석: ${lines[1]}`);
    for (const h of ['## 푸는 문제', '## 화면 순서', '## 쓰는 부품', '## 하지 말 것']) if (!readme.includes(h)) fail(`${name} README 에 「${h}」 절이 없다`);
    const pv = await fs.readFile(path.join(root, 'components', name, 'preview.html'), 'utf8');
    if (!pv.startsWith('<!-- @dsCard group="Templates"')) fail(`${name} 미리보기 1행`);
    if (!/<html[^>]*data-density="(compact|regular|spacious)"/.test(pv)) fail(`${name} <html> data-density`);
    if (/class="[^"]*\bpv-/.test(pv)) fail(`${name} 미리보기에 .pv-* 틀이 있어 쪽 검사에서 빠진다`);
    checks++;

    for (const width of WIDTHS) {
      for (const theme of ['light', 'dark']) {
        const label = `${name} ${width} ${theme}`;
        const { page, errors } = await open(name, width, theme);
        const a = await page.evaluate(audit);
        if (a.overflow) fail(`${label} 쪽 가로 넘침 ${a.overflow.scrollWidth} > ${a.overflow.viewportWidth}`);
        if (a.contrast.length) fail(`${label} 대비 미달 ${a.contrast.map(c => `${c.text}(${c.ratio})`).join(', ')}`);
        if (a.icons.length) fail(`${label} 그리지 못한 아이콘 ${a.icons.map(i => i.icon).join(', ')}`);
        const mainOver = await page.evaluate(() => [...document.querySelectorAll('.ui-app-shell__main, .ui-app-shell__detail')].filter(m => m.getClientRects().length && m.scrollWidth > m.clientWidth + 1).map(m => `${m.className.split(' ')[0]} ${m.clientWidth} < ${m.scrollWidth}`));
        if (mainOver.length) fail(`${label} 본문 가로 넘침 ${mainOver.join(', ')}`);
        if (theme === 'light') {
          const r = await page.evaluate(auditPage, options);
          if (r.warnings.length) fail(`${label} auditPage ${r.warnings.map(w => `[${w.category}${w.gate ? ' 관문' : ''}] ${w.message} @ ${w.selector || ''}`).join(' | ')}`);
          const b = await page.evaluate(balance);
          if (b.length) fail(`${label} 균형 ${b.join(' | ')}`);
        }
        if (shots) {
          const h = await page.evaluate(() => { const m = document.querySelector('.ui-app-shell__main'); return m ? Math.ceil(m.getBoundingClientRect().top + m.scrollHeight) : document.documentElement.scrollHeight; });
          if (h > 900) { await page.setViewportSize({ width, height: Math.min(h, 4000) }); await page.waitForTimeout(400); }
          await page.screenshot({ path: path.join(shots, `${name}-${width}-${theme}.png`) });
        }
        if (errors.length) fail(`${label} ${errors.join(' | ')}`);
        await page.close();
        checks++;
      }
    }
    // 6. 행동(밝음 1440·390)
    for (const width of [1440, 390]) {
      const { page, errors } = await open(name, width, 'light');
      try { await CASES[name](page); } catch (e) { fail(`${name} ${width} 행동: ${e.message.split('\n')[0]}`); }
      if (errors.length) fail(`${name} ${width} 행동 중 ${errors.join(' | ')}`);
      await page.close();
      checks++;
    }
  }
} finally {
  await browser.close();
  server.close();
}
console.log(failures.length ? `실패 ${failures.length}건 / 확인 ${checks}` : `통과: 확인 ${checks}`);
process.exit(failures.length ? 1 : 0);
