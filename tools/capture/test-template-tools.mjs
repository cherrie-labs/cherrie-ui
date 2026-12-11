// 도구 견본 셋(TemplateEditor · TemplateBoard · TemplateCalendar)을 띄워 잰다.
//   node tools/capture/test-template-tools.mjs [--only TemplateBoard] [--shots <폴더>]
// 빌드된 tokens.css · components/bundle.css · bundle.js 를 쓴다(build_tokens · build_bundle 먼저). 저장소 루트를 띄운 서버에서 연다.
//   1. README: 첫 줄 한 문장, 둘째 줄 분류 주석(<!-- template: category=tools -->), 절 넷(푸는 문제 · 화면 순서 · 쓰는 부품 · 하지 말 것)
//   2. 미리보기 1행이 group="Templates" 이고 <html> 에 data-density 가 있다
//   3. 1440·1200·700·390px × 밝음·어두움에서 스크립트 오류·콘솔 오류 0, 쪽 가로 넘침 0, 앱 틀 본문 가로 넘침 0,
//      글자 대비 미달 0, 그리지 못한 아이콘 0(audit.mjs 의 audit)
//   4. 네 폭 × 두 테마에서 auditPage 경고 0(관문과 끝까지 경고 모두). 견본은 .pv-* 틀 없이 쪽 전체를 검사 범위에 둔다
//   5. 균형(네 폭 × 두 테마): 상자(카드·패널·쪽 틀·절·대화상자 몸) 안에서 한 줄을 혼자 차지한 덩어리가 상자를 채우지도 가운데 놓이지도 않아
//      왼쪽과 오른쪽 빈 폭의 차가 max(24px, 안쪽 폭의 15%) 를 넘으면 실패다. 글줄(p·제목·label)과 인라인 요소, 단추 하나는 뺀다
//      세로: 카드가 옆에 나란히 선 칸보다 max(24px, 옆 칸 높이의 15%) 넘게 일찍 끝나면 실패다
//   6. 견본별 행동(아래 CASES, 밝음 1440·1200·1000·390 · 어두움 1440·390):
//      편집기 — 레이어 고르기, 묶음 행을 눌러도 나무·판·속성 패널이 한 레이어, 숫자 칸 범위 오류(-30 · 너비 1000),
//               맞추기 배율에서 한 단계, 150% 에서 판 위·왼쪽이 스크롤로 닿음, 판 색이 테마를 따르지 않음,
//               속성 패널이 768px 미만에서 화면 폭 전체 · 그 위 폭에서 도구 막대 단추를 덮지 않음
//      보드 — Alt+→ 옮기기와 알림, 거르기를 켠 끌어 놓기 자리와 알림 순번(1200px 이상), 거른 채 Alt+↑(좁은 폭), 마감 MM-DD 꼴,
//               640px 미만 서랍 닫기 단추 누름 범위 44px
//      달력 — 설명 글에 방향 없음, 두 칸일 때 카드·옆 칸 바닥이 맞고 날을 바꿔도 카드 높이가 그대로, 새 일정과 제출 검사,
//               시작 시각 비우면 막힘 · 「하루 종일」, 다른 달(2027-01) 일정 뒤 설명·칩 수, 640px 미만 날 단추 44px · 대화상자 닫기 44px.
//      달력에서 cherrie-calendar--fill 을 떼고 시작선에 붙이면 균형 검사가 그 달력을 잡는지도 본다(검사기가 실제로 걸리는지)
// --shots 를 주면 폭·테마마다 앱 틀 본문 전체가 보이게 화면을 늘려 PNG 로 찍는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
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
const browser = await launchBrowser();
const ctx = await browser.newContext({ locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
if (shots) await fs.mkdir(shots, { recursive: true });
const failures = [];
let checks = 0;
const fail = (msg) => { failures.push(msg); console.log(`실패 ${msg}`); };

// 균형 검사: 브라우저에서 돈다(page.evaluate 로 글자만 넘어가므로 바깥 이름을 쓰지 않는다)
function balance() {
  const out = [];
  const BOX = '.cherrie-card, .cherrie-app-shell__detail-body, .cherrie-dialog__body, .cherrie-drawer__body, .cherrie-page, .cherrie-section, .cherrie-app-shell__main, [class^="app-"], [class*=" app-"]';
  const TEXT = 'p, h1, h2, h3, h4, h5, h6, label, .cherrie-field__label, .cherrie-field__help, .cherrie-section__header, .cherrie-heading-group, .cherrie-page-header, script, style, template, dialog';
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
      if (ks.display.startsWith('inline') || k.matches('.cherrie-btn, .cherrie-link, [data-balance-skip]')) continue;
      const kr = k.getBoundingClientRect();
      const alone = !kids.some(o => o !== k && (() => { const or = o.getBoundingClientRect(); return or.top < kr.bottom - 1 && or.bottom > kr.top + 1; })());
      if (!alone) continue;
      const gl = kr.left - left, gr = right - kr.right;
      if (gl < -1 || gr < -1) continue; // 넘침은 다른 검사가 본다
      const limit = Math.max(24, inner * 0.15);
      if (Math.abs(gl - gr) > limit) out.push(`${sel(k)} — 상자 ${sel(box)} 안쪽 ${Math.round(inner)}px 에서 왼쪽 ${Math.round(gl)} · 오른쪽 ${Math.round(gr)}px`);
    }
  }
  // 세로 균형: 바탕·테두리가 있는 상자(카드)가 옆에 나란히 선 칸보다 일찍 끝나 상자 아래만 비면 실패다.
  // 기준은 가로와 같다: 두 바닥의 차가 max(24px, 긴 쪽 높이의 15%) 를 넘으면 걸린다
  for (const card of document.querySelectorAll('.cherrie-card')) {
    if (!vis(card) || card.closest('[data-balance-skip]') || !card.parentElement) continue;
    const ps = getComputedStyle(card.parentElement);
    if (!/grid|flex/.test(ps.display)) continue;
    const cr = card.getBoundingClientRect();
    for (const sib of card.parentElement.children) {
      if (sib === card || !vis(sib) || ['absolute', 'fixed'].includes(getComputedStyle(sib).position)) continue;
      const sr = sib.getBoundingClientRect();
      const beside = (sr.left >= cr.right - 1 || sr.right <= cr.left + 1) && sr.top < cr.bottom && sr.bottom > cr.top;
      if (!beside) continue;
      const gap = sr.bottom - cr.bottom;
      if (gap > Math.max(24, sr.height * 0.15)) out.push(`${sel(card)} — 옆 칸 ${sel(sib)} 보다 ${Math.round(gap)}px 일찍 끝나 상자 아래가 빈다(세로)`);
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

// 견본별 행동. ctx = { width, theme }
const hit = (sel, dx = 0, dy = 0) => ({ sel, dx, dy });
// 요소 가운데에서 (dx, dy) 떨어진 점을 누르면 그 요소(또는 그 안)가 받는지 본다
async function hits(page, { sel, dx, dy }) {
  return page.evaluate(({ sel, dx, dy }) => {
    const el = document.querySelector(sel); if (!el) return null;
    const r = el.getBoundingClientRect();
    const at = document.elementFromPoint(r.left + r.width / 2 + dx, r.top + r.height / 2 + dy);
    return !!at && (at === el || el.contains(at));
  }, { sel, dx, dy });
}
const CASES = {
  async TemplateEditor(page, { width, theme }) {
    const wide = await page.locator('#ed-side').isVisible();
    const pick = (id) => wide ? page.locator(`#ed-side [data-value="${id}"] > .cherrie-tree__row .cherrie-tree__label`).click() : page.locator(`#ed-board [data-layer="${id}"]`).click();
    const state = () => page.evaluate(() => ({
      title: document.getElementById('ed-props-t').textContent,
      current: document.querySelector('#ed-board [aria-current="true"]')?.dataset.layer,
      tree: [...document.querySelectorAll('#ed-side [aria-selected="true"]')].map(e => e.dataset.value),
      textHidden: document.getElementById('ed-text').hidden,
    }));
    // 판은 사용자 문서라 테마와 상관없이 밝은 바탕 · 어두운 글자다
    const tone = await page.evaluate(() => {
      // 계산된 색 글자(oklch·color() 등 어떤 꼴이든)를 캔버스에 칠해 RGB 로 읽는다
      const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      const lum = (c) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1); const m = ctx.getImageData(0, 0, 1, 1).data; return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; };
      return { bg: lum(getComputedStyle(document.getElementById('ed-board')).backgroundColor), text: lum(getComputedStyle(document.querySelector('#ed-board [data-layer="title"]')).color) };
    });
    assert.ok(tone.bg > 0.9 && tone.text < 0.3, `${theme} 테마에서 판 색이 테마를 따라 바뀌었다(바탕 밝기 ${tone.bg.toFixed(2)}, 제목 밝기 ${tone.text.toFixed(2)})`);
    // 나무에서 「사진」을 고르면 판의 사진 레이어가 골라지고, 속성 칸 제목이 바뀌고, 글자 절이 숨는다
    await pick('photo');
    const r = await state();
    assert.deepEqual({ title: r.title, current: r.current, textHidden: r.textHidden }, { title: '사진', current: 'photo', textHidden: true }, '레이어 고르기');
    if (wide) {
      assert.deepEqual(r.tree, ['photo'], '나무 선택');
      // 묶음 행(안내)을 누르면 접히기만 하고, 나무 · 판 · 속성 패널은 「사진」에 남는다
      await page.locator('#ed-side [data-value="info"] > .cherrie-tree__row .cherrie-tree__label').click();
      const g = await state();
      assert.deepEqual({ title: g.title, current: g.current, tree: g.tree }, { title: '사진', current: 'photo', tree: ['photo'] }, '묶음 행을 누른 뒤 나무 · 판 · 속성 패널이 어긋났다');
      assert.equal(await page.getAttribute('#ed-side [data-value="info"]', 'aria-expanded'), 'false', '묶음 행을 눌러도 접히지 않았다');
      await page.locator('#ed-side [data-value="info"] > .cherrie-tree__row .cherrie-tree__label').click();
      assert.equal(await page.getAttribute('#ed-side [data-value="info"]', 'aria-expanded'), 'true', '묶음 행을 다시 눌러도 펼쳐지지 않았다');
    }
    // 제목으로 돌아와 너비를 바꾸면 판의 제목 폭이 바뀐다
    await pick('title');
    const props = await page.locator('#ed-props').isVisible();
    if (!props) { await page.locator('#ed-props-toggle').click(); await page.waitForTimeout(600); }
    // 속성 패널: 768px 미만이면 화면 폭 전체, 1024px 미만이면 도구 막대의 단추가 패널 밑에 깔리지 않는다
    const cover = await page.evaluate(() => {
      const shell = document.querySelector('.app-editor').getBoundingClientRect(), p = document.getElementById('ed-props').getBoundingClientRect();
      const buried = [...document.querySelectorAll('.app-canvas__bar button')].filter(b => b.getClientRects().length && getComputedStyle(b).visibility !== 'hidden').filter(b => {
        const r = b.getBoundingClientRect(); const at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !at || !(at === b || b.contains(at));
      }).map(b => b.getAttribute('aria-label') || b.textContent.trim());
      return { shell: shell.width, left: p.left - shell.left, width: p.width, buried };
    });
    if (cover.shell < 768) assert.ok(cover.left <= 0.5 && Math.abs(cover.width - cover.shell) <= 1, `768px 미만에서 속성 패널이 화면 폭을 덮지 않는다(x ${cover.left}, 폭 ${cover.width} / ${cover.shell})`);
    else assert.deepEqual(cover.buried, [], '속성 패널이 도구 막대 단추를 덮는다');
    const box = () => page.evaluate(() => { const b = document.querySelector('#ed-board [data-layer="title"]').getBoundingClientRect(); return { left: b.left, width: b.width }; });
    const before = await box();
    await page.fill('#ed-w', '200');
    const after = await box();
    assert.ok(after.width < before.width * 0.7, `너비 입력이 판에 반영되지 않았다(${before.width} → ${after.width})`);
    // 범위 밖 값은 판에 반영하지 않고 칸 아래에 오류를 띄운다
    const err = (id) => page.evaluate((id) => ({ invalid: document.getElementById(id).getAttribute('aria-invalid'), shown: !document.getElementById(`${id}-err`).hidden, text: document.getElementById(`${id}-err`).textContent.trim() }), id);
    await page.fill('#ed-x', '-30');
    const neg = await err('ed-x');
    assert.ok(neg.invalid === 'true' && neg.shown && neg.text, `가로 위치 -30 에 오류가 없다: ${JSON.stringify(neg)}`);
    assert.ok(Math.abs((await box()).left - after.left) < 0.5, '가로 위치 -30 이 판에 반영되었다');
    await page.fill('#ed-x', '30');
    assert.equal((await err('ed-x')).shown, false, '맞는 값을 넣어도 오류가 남았다');
    await page.fill('#ed-w', '1000');
    const big = await err('ed-w');
    assert.ok(big.invalid === 'true' && big.shown, '너비 1000 에 오류가 없다');
    const inside = await page.evaluate(() => { const b = document.getElementById('ed-board').getBoundingClientRect(), t = document.querySelector('#ed-board [data-layer="title"]').getBoundingClientRect(); return t.right <= b.right + 0.5; });
    assert.ok(inside, '너비 1000 이 반영되어 제목이 판 밖으로 나갔다');
    await page.fill('#ed-w', '200');
    // 배율(넓은 폭: 배율 묶음이 막대에 보일 때). 좁은 폭에서는 배율 묶음이 「더보기」로 접힌다
    if (!props) await page.locator('#ed-props-toggle').click();
    if (await page.locator('[data-zoom="1"]').isVisible()) {
      const pct = async () => Number((await page.textContent('#ed-zoom')).replace('%', ''));
      const STEPS = [50, 75, 100, 125, 150];
      // 「맞추기」 배율에서 확대는 그보다 큰 첫 단계, 축소는 그보다 작은 첫 단계
      await page.locator('[data-zoom="0"]').click();
      const fit = await pct();
      await page.locator('[data-zoom="1"]').click();
      const up = STEPS.find(v => v > fit + 0.5);
      if (up) assert.equal(await pct(), up, `맞추기 ${fit}% 에서 확대`);
      await page.locator('[data-zoom="0"]').click();
      await page.locator('[data-zoom="-1"]').click();
      const down = [...STEPS].reverse().find(v => v < fit - 0.5);
      if (down) assert.equal(await pct(), down, `맞추기 ${fit}% 에서 축소`);
      // 최대 배율에서 무대를 맨 위 · 맨 왼쪽으로 스크롤하면 판의 위 · 왼쪽 끝이 보인다
      for (let i = 0; i < 6; i++) await page.locator('[data-zoom="1"]').click();
      assert.equal(await pct(), 150, '확대를 거듭해도 150% 가 아니다');
      const edge = await page.evaluate(() => { const st = document.querySelector('.app-canvas__stage'); st.scrollTop = 0; st.scrollLeft = 0; const b = document.getElementById('ed-board').getBoundingClientRect(), s = st.getBoundingClientRect(); return { top: b.top - s.top, left: b.left - s.left }; });
      assert.ok(edge.top >= -0.5 && edge.left >= -0.5, `150% 에서 판 위 · 왼쪽이 스크롤로 닿지 않는다(판 − 무대: 위 ${edge.top}, 왼쪽 ${edge.left})`);
      await page.locator('[data-zoom="0"]').click();
    }
  },
  async TemplateBoard(page, { width }) {
    // 마감은 시스템 짧은 꼴(MM-DD)이다
    const dues = await page.evaluate(() => [...document.querySelectorAll('.app-board__foot')].map(f => f.textContent).filter(t => t.includes('마감')));
    for (const t of dues) assert.match(t, /\d{2}-\d{2} 마감/, `마감 글자 꼴: ${t}`);
    // 카드를 키보드로 다음 열에 옮긴다(Alt+→). 열 개수 글자와 알림 글이 바뀐다
    const first = page.locator('[data-col="todo"] .app-board__card').first();
    const key = await first.getAttribute('data-key');
    const n0 = await page.evaluate(() => [...document.querySelectorAll('.app-board__col')].map(c => c.querySelectorAll('.app-board__card').length));
    await first.locator('a').focus();
    await page.keyboard.press('Alt+ArrowRight');
    await page.waitForTimeout(100);
    const r = await page.evaluate((k) => ({ col: document.querySelector(`.app-board__card[data-key="${k}"]`).closest('.app-board__col').dataset.col, focus: document.activeElement.closest('.app-board__card')?.dataset.key, live: document.getElementById('bd-live').textContent, counts: [...document.querySelectorAll('.app-board__col')].map(c => c.querySelectorAll('.app-board__card').length), shown: [...document.querySelectorAll('.app-board__col')].map(c => Number(c.querySelector('.cherrie-section__count').textContent)) }), key);
    assert.equal(r.col, 'doing', '카드가 「진행 중」 열로 옮겨지지 않았다');
    assert.equal(r.focus, key, '옮긴 뒤 포커스가 카드에 남지 않았다');
    assert.equal(r.live, `${key}를 「진행 중」 1번째로 옮겼습니다.`, '알림 글');
    assert.deepEqual(r.counts, r.shown, '열 개수 글자가 카드 수와 다르다');
    assert.equal(r.counts[0], n0[0] - 1, '「할 일」 열 카드 수');
    // 되돌려 처음 순서로 둔다(아래 시험이 처음 순서를 쓴다)
    await page.reload(); await page.waitForTimeout(400);
    const order = (col) => page.evaluate((col) => [...document.querySelectorAll(`[data-col="${col}"] .app-board__card`)].map(c => c.dataset.key), col);
    if (width >= 1200) {
      // 거르기를 켠 채 옮기기: 「디자인」만 보이면 할 일 열은 [APP-49, APP-47]
      await page.locator('#bd-labels [data-label="디자인"]').click();
      assert.deepEqual(await order('todo'), ['APP-49', 'APP-47'], '디자인 거르기 뒤 할 일 열');
      // APP-40(진행 중)을 APP-47 윗부분에 놓으면 49 와 47 사이에 들어간다
      const target = page.locator('[data-col="todo"] [data-key="APP-47"]');
      const tb = await target.boundingBox();
      await page.locator('[data-col="doing"] [data-key="APP-40"]').dragTo(target, { targetPosition: { x: tb.width / 2, y: 4 } });
      await page.waitForTimeout(150);
      assert.deepEqual(await order('todo'), ['APP-49', 'APP-40', 'APP-47'], '거른 채 끌어 놓은 자리');
      assert.equal(await page.textContent('#bd-live'), 'APP-40를 「할 일」 2번째로 옮겼습니다.', '거른 채 끌어 놓은 알림 순번');
      // 거르기를 끄면 숨었던 카드 사이에서도 같은 자리다: 52 · 49 · 40 · 47 · 45
      await page.locator('#bd-labels [data-label="디자인"]').click();
      assert.deepEqual(await order('todo'), ['APP-52', 'APP-49', 'APP-40', 'APP-47', 'APP-45'], '거르기를 끈 뒤 할 일 열 순서');
      // 「완료」 열로 끌면 끌기 자리가 보였다가 놓은 뒤 사라진다
      await page.locator('[data-col="todo"] .app-board__card').first().dragTo(page.locator('[data-col="done"] .app-board__cards'));
      await page.waitForTimeout(100);
      const after = await page.evaluate(() => ({ slots: document.querySelectorAll('.app-board__slot:not([data-empty])').length, done: document.querySelectorAll('[data-col="done"] .app-board__card').length }));
      assert.equal(after.slots, 0, '놓은 뒤 끌기 자리가 남았다');
      assert.equal(after.done, 4, '끌어 놓은 카드가 「완료」 열에 없다');
    } else {
      // 좁은 폭(분류 칩은 「필터」 시트 안이라 찾기 칸으로 거른다): 「APP-4」로 찾으면 할 일 열은 [APP-49, APP-47, APP-45]이고 APP-52 가 숨는다.
      // 거른 채 Alt+↑ 는 보이는 바로 위 카드와 자리를 바꾼다(숨은 APP-52 를 세지 않는다)
      await page.fill('#bd-q', 'APP-4');
      assert.deepEqual(await order('todo'), ['APP-49', 'APP-47', 'APP-45'], '찾기 뒤 할 일 열');
      await page.locator('[data-col="todo"] [data-key="APP-47"] > a').focus();
      await page.keyboard.press('Alt+ArrowUp');
      await page.waitForTimeout(100);
      assert.deepEqual(await order('todo'), ['APP-47', 'APP-49', 'APP-45'], '거른 채 Alt+↑');
      assert.equal(await page.textContent('#bd-live'), 'APP-47를 「할 일」 1번째로 옮겼습니다.', '거른 채 Alt+↑ 알림 순번');
      await page.fill('#bd-q', '');
      assert.deepEqual(await order('todo'), ['APP-52', 'APP-47', 'APP-49', 'APP-45'], '찾기를 지운 뒤 할 일 열 순서');
    }
    // 640px 미만: 서랍 닫기 단추의 누름 범위가 44 × 44px 이다(가운데에서 ±21px 이 단추에 닿는다)
    if (width < 640) {
      await page.locator('.cherrie-app-shell__menu').click();
      await page.waitForTimeout(400);
      for (const [dx, dy] of [[21, 0], [-21, 0], [0, 21], [0, -21]]) assert.ok(await hits(page, hit('#bd-nav .cherrie-drawer__close', dx, dy)), `서랍 닫기 단추 누름 범위(${dx}, ${dy})`);
      await page.keyboard.press('Escape');
    }
  },
  async TemplateCalendar(page, { width }) {
    const two = await page.evaluate(() => document.querySelector('.cherrie-app-shell').getBoundingClientRect().width >= 1024);
    const summary = () => page.textContent('#cal-summary');
    // 쪽 머리 설명에 방향을 쓰지 않는다(1024px 미만에서는 목록이 달력 아래다)
    assert.ok(!/오른쪽|왼쪽|아래/.test(await summary()), `설명 글에 방향이 있다: ${await summary()}`);
    // 균형 검사가 실제로 잡는지: 달력에서 cherrie-calendar--fill 을 떼고 시작선에 붙이면(400px 에서 멈춤) 카드 오른쪽만 비어 걸려야 한다.
    // (fill 만 떼면 달력 기본이 가운데라 한쪽이 비지 않는다)
    // 앱 틀이 1024px 이상일 때만 본다(좁으면 달력 카드 자체가 400px 남짓이라 비는 폭이 기준 밑이다)
    if (two && width >= 1440) {
      await page.evaluate(() => { const c = document.getElementById('cal'); c.classList.remove('cherrie-calendar--fill'); c.style.marginInline = '0'; });
      const caught = await page.evaluate(balance);
      assert.ok(caught.some(m => m.includes('#cal')), `fill 을 뗀 달력을 균형 검사가 잡지 못했다: ${caught.join(' | ') || '경고 없음'}`);
      await page.evaluate(() => { const c = document.getElementById('cal'); c.classList.add('cherrie-calendar--fill'); c.style.marginInline = ''; });
      // 세로도: 카드를 내용 높이로 되돌리면(align-items: start) 옆 칸보다 일찍 끝나 걸려야 한다
      await page.addStyleTag({ content: '.app-cal { align-items: start !important } .app-cal__side { height: auto !important; overflow: visible !important }' });
      const tall = await page.evaluate(balance);
      assert.ok(tall.some(m => m.includes('(세로)')), `내용 높이로 되돌린 달력 카드를 세로 균형 검사가 잡지 못했다: ${tall.join(' | ') || '경고 없음'}`);
      await page.evaluate(() => document.querySelector('style:last-of-type').remove());
    }
    // 두 칸일 때 달력 카드와 옆 칸 바닥이 맞고, 날을 바꿔도 달력 카드 높이가 그대로다
    const bottoms = () => page.evaluate(() => ({ card: document.querySelector('.app-cal > .cherrie-card').getBoundingClientRect(), side: document.querySelector('.app-cal__side').getBoundingClientRect() })).then(b => ({ card: b.card.bottom, side: b.side.bottom, h: b.card.height }));
    const b0 = two ? await bottoms() : null;
    if (two) assert.ok(Math.abs(b0.card - b0.side) <= 2, `달력 카드 바닥 ${b0.card} · 옆 칸 바닥 ${b0.side}`);
    // 날짜를 누르면 목록 제목이 그날로 바뀐다
    await page.locator('#cal td[data-date="2026-12-09"]:not([data-outside]) > .cherrie-calendar__day').click();
    const t = await page.textContent('#cal-day-t');
    assert.match(t, /12월 9일/, `날짜 고르기 뒤 목록 제목: ${t}`);
    if (two) { const b1 = await bottoms(); assert.ok(Math.abs(b1.h - b0.h) <= 1, `날을 바꾸자 달력 카드 높이가 바뀌었다(${b0.h} → ${b1.h})`); }
    // 640px 미만: 날 단추 높이 44px, 대화상자 닫기 단추 누름 범위 44 × 44px
    if (width < 640) {
      const small = await page.evaluate(() => [...document.querySelectorAll('#cal .cherrie-calendar__day')].filter(b => b.getBoundingClientRect().height < 44 - 0.5).length);
      assert.equal(small, 0, '640px 미만에서 44px 보다 낮은 날 단추');
    }
    // 새 일정: 제목 없이 만들면 오류, 채우면 목록에 더해지고 달력 표시가 는다
    const mark = () => page.evaluate(() => Number(document.querySelector('#cal td[data-date="2026-12-09"]:not([data-outside])').getAttribute('data-mark') || 0));
    const marks0 = await mark();
    const openDialog = async () => { await page.locator('#cal-new').click(); await page.waitForTimeout(400); };
    await openDialog();
    if (width < 640) for (const [dx, dy] of [[21, 0], [-21, 0], [0, 21], [0, -21]]) assert.ok(await hits(page, hit('#cal-dlg .cherrie-dialog__close', dx, dy)), `대화상자 닫기 단추 누름 범위(${dx}, ${dy})`);
    await page.locator('#cal-submit').click();
    const invalid = await page.evaluate(() => document.getElementById('cal-f-title').getAttribute('aria-invalid'));
    assert.equal(invalid, 'true', '제목 없이 만들기가 막히지 않았다');
    await page.fill('#cal-f-title', '견본 일정 확인');
    await page.locator('#cal-submit').click();
    await page.waitForTimeout(400);
    const r = await page.evaluate(() => ({ open: document.getElementById('cal-dlg').open, has: [...document.querySelectorAll('#cal-day-list .cherrie-list__title')].some(e => e.textContent.includes('견본 일정 확인')) }));
    assert.deepEqual(r, { open: false, has: true }, '새 일정 만들기');
    assert.equal(await mark(), marks0 + 1, '12월 9일 달력 점이 하나 늘지 않았다');
    // 시작 시각을 비우고 만들면 막힌다. 「하루 종일」을 켜면 시각 칸이 꺼지고 하루 종일 일정이 된다
    await openDialog();
    await page.fill('#cal-f-title', '하루 종일 확인');
    await page.fill('#cal-f-start', '');
    await page.locator('#cal-f-title').focus();
    await page.locator('#cal-submit').click();
    await page.waitForTimeout(200);
    const blocked = await page.evaluate(() => ({ open: document.getElementById('cal-dlg').open, invalid: document.getElementById('cal-f-start').getAttribute('aria-invalid') }));
    assert.deepEqual(blocked, { open: true, invalid: 'true' }, '시작 시각 없이 만들기가 막히지 않았다');
    await page.locator('label.cherrie-switch:has(#cal-f-allday)').click();
    assert.equal(await page.evaluate(() => document.getElementById('cal-f-start').disabled && document.getElementById('cal-f-end').disabled), true, '「하루 종일」을 켜도 시각 칸이 꺼지지 않았다');
    await page.locator('#cal-submit').click();
    await page.waitForTimeout(400);
    const allDay = await page.evaluate(() => ({ open: document.getElementById('cal-dlg').open, desc: [...document.querySelectorAll('#cal-day-list .cherrie-list__row')].find(r => r.textContent.includes('하루 종일 확인'))?.querySelector('.cherrie-list__description').textContent }));
    assert.equal(allDay.open, false, '「하루 종일」 일정이 만들어지지 않았다');
    assert.match(allDay.desc || '', /^하루 종일/, `「하루 종일」 일정 설명: ${allDay.desc}`);
    // 다른 달(2027-01-05)로 만들면 달력 · 쪽 머리 설명 · 칩 수가 모두 1월 기준이다
    await openDialog();
    await page.fill('#cal-f-title', '새해 첫 회의');
    await page.fill('#cal-f-date', '2027-01-05');
    await page.locator('#cal-f-title').focus();
    await page.locator('#cal-submit').click();
    await page.waitForTimeout(400);
    const jan = await page.evaluate(() => ({ head: document.querySelector('#cal .cherrie-calendar__title').textContent.trim(), day: document.getElementById('cal-day-t').textContent, summary: document.getElementById('cal-summary').textContent, chips: [...document.querySelectorAll('#cal-kinds [data-kind]')].map(b => b.textContent.replace(/\s+/g, ' ').trim()) }));
    assert.match(jan.head, /2027년 1월/, `달력 머리: ${jan.head}`);
    assert.match(jan.day, /^1월 5일/, `목록 제목: ${jan.day}`);
    assert.match(jan.summary, /^2027년 1월 일정 1개\./, `다른 달 일정 뒤 쪽 머리 설명: ${jan.summary}`);
    assert.deepEqual(jan.chips, ['회의 1', '팀 0', '휴가 0'], '다른 달 일정 뒤 칩 수');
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
        const mainOver = await page.evaluate(() => [...document.querySelectorAll('.cherrie-app-shell__main, .cherrie-app-shell__detail')].filter(m => m.getClientRects().length && m.scrollWidth > m.clientWidth + 1).map(m => `${m.className.split(' ')[0]} ${m.clientWidth} < ${m.scrollWidth}`));
        if (mainOver.length) fail(`${label} 본문 가로 넘침 ${mainOver.join(', ')}`);
        const ap = await page.evaluate(auditPage, options);
        if (ap.warnings.length) fail(`${label} auditPage ${ap.warnings.map(w => `[${w.category}${w.gate ? ' 관문' : ''}] ${w.message} @ ${w.selector || ''}`).join(' | ')}`);
        const b = await page.evaluate(balance);
        if (b.length) fail(`${label} 균형 ${b.join(' | ')}`);
        if (shots) {
          const h = await page.evaluate(() => { const m = document.querySelector('.cherrie-app-shell__main'); return m ? Math.ceil(m.getBoundingClientRect().top + m.scrollHeight) : document.documentElement.scrollHeight; });
          if (h > 900) { await page.setViewportSize({ width, height: Math.min(h, 4000) }); await page.waitForTimeout(400); }
          await page.screenshot({ path: path.join(shots, `${name}-${width}-${theme}.png`) });
        }
        if (errors.length) fail(`${label} ${errors.join(' | ')}`);
        await page.close();
        checks++;
      }
    }
    // 6. 행동: 밝음 1440 · 1200 · 1000 · 390, 어두움 1440 · 390
    for (const [width, theme] of [[1440, 'light'], [1200, 'light'], [1000, 'light'], [390, 'light'], [1440, 'dark'], [390, 'dark']]) {
      const { page, errors } = await open(name, width, theme);
      try { await CASES[name](page, { width, theme }); } catch (e) { fail(`${name} ${width} ${theme} 행동: ${e.message.split('\n')[0]}`); }
      if (errors.length) fail(`${name} ${width} ${theme} 행동 중 ${errors.join(' | ')}`);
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
