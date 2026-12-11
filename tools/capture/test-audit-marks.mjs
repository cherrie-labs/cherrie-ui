// audit() 의 세 판정과 auditPage 「390px 수렴」의 큰 글자 판정 시험. 빌드된 tokens.css·components/bundle.css·bundle.js 를 쓴다
// (python3 scripts/build_tokens.py · build_bundle.py 먼저).
// - 켜진 아이콘 칠 면적(filledIcons): 켜진 토글의 fill 아이콘이 잉크 상자의 75% 를 넘게 칠하면 실패. ToggleButton 이 글자·정렬 아이콘을 fill 로 바꾸지 않는지도 본다.
// - cherrie-* 안 기본 링크 색(linkLeaks): <a> 로 감싼 프로필 원 글자가 브라우저 기본 파랑을 받으면 실패. TopNav 아바타 링크는 통과.
// - 프로그램 포커스 링(programFocusRing): 스크립트가 포커스를 옮긴 tabindex="-1" 알림에 윤곽이 그려지면 실패. 번들 CSS 를 얹으면 통과.
// - 켜질 때 채우는 아이콘 목록(src/design/pressed-icons.js 의 FILL_ON): 모두 묶음에 있고 fill 칠 면적이 75% 이하.
// - 대화상자 발이 본문을 덮음(footCover): 스크롤 없는 시트의 발이 본문을 덮으면 실패. 번들은 통과, 고치기 전 sticky bottom: 0 은 실패.
// - 떠 있는 층과 기준(floatAnchors): 390 폭 시각 목록이 시각 칸 아래, --top --end 팝오버가 화면 끝에 붙지 않고 단추를 덮지 않으면 통과.
// - 390px 수렴의 큰 글자: 640px 미만에서 좁은 폭 display(31px)보다 큰 글자가 있으면 관문 경고. display-lg 토큰·cherrie-heading--display-lg 는 통과.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { FILL_ON } from '../../src/design/pressed-icons.js';
import { audit, auditPage } from './audit.mjs';
import { loadLayoutTokens } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const js = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');

const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 800, height: 600 } });
async function load(body, { bundle = true, script = true } = {}) {
  await page.goto('about:blank'); // setContent 는 창(window)을 다시 쓰므로 번들이 한 번만 돌지 않게 새 창에서 연다
  await page.setContent(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>${tokens}\n${bundle ? css : ''}</style></head><body class="cherrie-root">${body}${script ? `<script>${js.replace(/<\/script/gi, '<\\/script')}</script>` : ''}</body></html>`);
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
}

try {
  // ── 켜진 아이콘 칠 면적 ──
  // 음성: 번들 스크립트가 켜진 글자 아이콘은 regular, 별은 fill 로 그린다
  await load(`<div class="cherrie-toolbar">
    <button type="button" data-cherrie="toggle-button" class="cherrie-toggle-button cherrie-toggle-button--icon" aria-pressed="true" aria-label="기울임"><i class="cherrie-icon" data-icon="text-italic"></i></button>
    <button type="button" data-cherrie="toggle-button" class="cherrie-toggle-button cherrie-toggle-button--icon" aria-pressed="true" aria-label="왼쪽 정렬"><i class="cherrie-icon" data-icon="text-align-left"></i></button>
    <button type="button" data-cherrie="toggle-button" class="cherrie-toggle-button" aria-pressed="true"><i class="cherrie-icon" data-icon="star"></i>즐겨찾기</button>
  </div>`);
  const weights = await page.evaluate(() => [...document.querySelectorAll('.cherrie-toggle-button svg')].map(s => `${s.dataset.icon}:${s.dataset.weight}`));
  assert.deepEqual(weights, ['text-italic:regular', 'text-align-left:regular', 'star:fill'], '켜진 글자·정렬 아이콘은 regular, 별은 fill');
  let r = await page.evaluate(audit);
  assert.equal(r.filledIcons.length, 0, `음성: 별 fill 은 칠 면적 70% 이하 (${JSON.stringify(r.filledIcons)})`);
  // 끄면 regular, 다시 켜면 별만 fill
  const star = page.locator('.cherrie-toggle-button').nth(2);
  await star.click(); await star.click();
  assert.equal(await star.evaluate(b => b.querySelector('svg').dataset.weight), 'fill', '다시 켠 별은 fill');
  // data-fill-on="false" 는 목록 안 아이콘도 채우지 않는다(속성이 svg 로 바뀐 뒤에도 남아 두 번 켜도 같다)
  await load(`<button type="button" data-cherrie="toggle-button" class="cherrie-toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="star" data-fill-on="false"></i>즐겨찾기</button>`);
  for (let i = 0; i < 3; i++) await page.click('.cherrie-toggle-button');
  assert.deepEqual(await page.evaluate(() => { const s = document.querySelector('.cherrie-toggle-button svg'); return [s.dataset.weight, s.dataset.fillOn]; }), ['regular', 'false'], 'data-fill-on="false" 별은 켜져도 regular');
  // 양성: 글자 아이콘을 fill 로 그린 켜진 단추(고치기 전 ToggleButton 이 그리던 모양). 스크립트가 다시 그리지 않게 svg 글만 옮겨 스크립트 없이 연다
  await load('');
  const italicFill = await page.evaluate(() => Cherrie.icon('text-italic', { weight: 'fill' }).outerHTML);
  await load(`<button type="button" class="cherrie-toggle-button cherrie-toggle-button--icon" aria-pressed="true" aria-label="기울임">${italicFill}</button>`, { script: false });
  r = await page.evaluate(audit);
  assert.equal(r.filledIcons.length, 1, '양성: 켜진 text-italic fill 은 칠 면적 75% 초과');
  assert.ok(r.filledIcons[0].ratio > .75, `칠 면적 ${r.filledIcons[0].ratio}`);

  // ── cherrie-* 안 기본 링크 색 ──
  // 양성: 부품 안 <a> 가 color 를 이어받지 않는다
  await load(`<div class="cherrie-card"><a href="#me" class="x-avatar-link"><span class="x-avatar">보</span></a></div>`);
  r = await page.evaluate(audit);
  assert.equal(r.linkLeaks.length, 1, `양성: 기본 링크 파랑 (${JSON.stringify(r.linkLeaks)})`);
  // 음성: TopNav 아바타 링크는 글자색을 이어받는다
  await load(`<header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__avatar" href="#me"><span class="cherrie-avatar cherrie-avatar--sm">보</span></a></div></header>`);
  r = await page.evaluate(audit);
  assert.equal(r.linkLeaks.length, 0, `음성: TopNav 아바타 (${JSON.stringify(r.linkLeaks)})`);
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.cherrie-top-nav__avatar')).textDecorationLine), 'none', '아바타 링크 밑줄 없음');

  // ── 프로그램 포커스 링 ──
  const alertBox = `<div class="cherrie-alert cherrie-alert--danger" role="alert" tabindex="-1" id="a"><div class="cherrie-alert__body">저장하지 못했습니다.</div></div><button type="button" id="b">다시</button>`;
  // 양성: 번들 CSS 없이(브라우저 기본 :focus-visible) 키보드 뒤 스크립트 포커스 → 윤곽
  await load(alertBox, { bundle: false, script: false });
  await page.keyboard.press('Tab');
  await page.evaluate(() => document.getElementById('a').focus());
  r = await page.evaluate(audit);
  assert.ok(r.programFocusRing, '양성: tabindex=-1 알림에 윤곽');
  // 음성: 번들 CSS 를 얹으면 tabindex=-1 알림에는 링이 없다
  await load(alertBox);
  await page.keyboard.press('Tab');
  await page.evaluate(() => document.getElementById('a').focus());
  r = await page.evaluate(audit);
  assert.equal(r.programFocusRing, null, `음성: 번들 CSS (${JSON.stringify(r.programFocusRing)})`);
  // 음성: Tab 으로 닿는 단추의 링은 판정 밖이고, 링도 그대로 그려진다
  await load(`<button type="button" class="cherrie-btn cherrie-btn--primary" id="c">저장</button>`);
  await page.keyboard.press('Tab');
  r = await page.evaluate(audit);
  assert.equal(r.programFocusRing, null, '음성: 단추 포커스');
  assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('c')).outlineStyle), 'solid', '단추 링은 남는다');

  // ── 390px 수렴: 좁은 폭 display 보다 큰 글자 ──
  await page.setViewportSize({ width: 390, height: 800 });
  const options = { ...(await loadLayoutTokens(root)), only: ['390px 수렴'] };
  const narrowCase = async (cls, style = '') => {
    await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><meta charset="utf-8"><style>${tokens}\n${css}\nbody{margin:0}</style></head><body class="cherrie-root"><main class="cherrie-page" style="padding:0 16px"><p class="${cls}" style="margin:0;${style}">0123456789</p></main></body></html>`);
    const res = await page.evaluate(auditPage, options);
    return res.warnings.filter(w => w.category === '390px 수렴' && /좁은 폭 display/.test(w.message));
  };
  assert.equal((await narrowCase('', 'font:var(--cherrie-type-display-lg)')).length, 0, '음성: display-lg 토큰은 390 에서 31px');
  assert.equal((await narrowCase('cherrie-heading cherrie-heading--display-lg')).length, 0, '음성: cherrie-heading--display-lg');
  assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('p')).fontSize), '31px', 'display-lg 좁은 폭 31px');
  const big = await narrowCase('', 'font-size:56px;line-height:64px');
  assert.equal(big.length, 1, '양성: 56px 글자');
  assert.equal(big[0].gate, true, '관문 경고');
  // ── 켜질 때 채우는 아이콘 목록: 모두 아이콘 묶음에 있고, fill 칠 면적이 문턱(75%) 아래 ──
  await page.setViewportSize({ width: 800, height: 600 });
  await load('');
  const fillOn = [...FILL_ON];
  assert.ok(fillOn.length > 0, 'fillOn 목록');
  const missingIcons = await page.evaluate(names => names.filter(n => !Cherrie.icon(n, { weight: 'fill' })), fillOn);
  assert.deepEqual(missingIcons, [], `fillOn 의 아이콘은 모두 묶음에 있다 (${missingIcons})`);
  await load(fillOn.map(n => `<button type="button" data-cherrie="toggle-button" class="cherrie-toggle-button cherrie-toggle-button--icon" aria-pressed="true" aria-label="${n}"><i class="cherrie-icon" data-icon="${n}"></i></button>`).join(''));
  assert.equal(await page.evaluate(() => document.querySelectorAll('.cherrie-toggle-button svg[data-weight="fill"]').length), fillOn.length, 'fillOn 아이콘은 켜지면 fill');
  r = await page.evaluate(audit);
  assert.equal(r.filledIcons.length, 0, `fillOn 아이콘의 칠 면적은 75% 이하 (${JSON.stringify(r.filledIcons)})`);

  // ── 대화상자 발이 본문을 덮음(foot-cover) ──
  await page.setViewportSize({ width: 390, height: 844 });
  const sheet = `<dialog class="cherrie-overlay cherrie-overlay--sheet" id="d"><div class="cherrie-dialog" role="document">
    <div class="cherrie-dialog__head"><h2 class="cherrie-dialog__title">상점을 닫을까요?</h2></div>
    <div class="cherrie-dialog__body">닫는 동안 새 주문을 받지 않습니다. 이미 받은 주문은 그대로 처리합니다.</div>
    <div class="cherrie-dialog__foot"><button type="button" class="cherrie-btn cherrie-btn--secondary">취소</button><button type="button" class="cherrie-btn cherrie-btn--primary">닫기</button></div>
  </div></dialog>`;
  // 음성: 번들 CSS 의 시트 발은 짧은 대화상자에서 제자리(시트 맨 아래)
  await load(sheet);
  await page.evaluate(() => document.getElementById('d').showModal());
  await page.waitForTimeout(300);
  r = await page.evaluate(audit);
  assert.deepEqual(r.footCover, [], `음성: 시트 발 (${JSON.stringify(r.footCover)})`);
  const gap = await page.evaluate(() => { const d = document.querySelector('.cherrie-dialog').getBoundingClientRect(), f = document.querySelector('.cherrie-dialog__foot').getBoundingClientRect(); return Math.round(d.bottom - f.bottom); });
  assert.equal(gap, 0, `시트 발 아래 빈 띠 없음 (${gap}px)`);
  // 양성: 고치기 전 규칙(sticky bottom: 0)은 발이 안쪽 여백만큼 떠올라 본문을 덮는다
  await load(sheet + `<style>@media (max-width: 479.98px) { .cherrie-overlay--sheet .cherrie-dialog__foot { bottom: 0 } }</style>`);
  await page.evaluate(() => document.getElementById('d').showModal());
  await page.waitForTimeout(300);
  r = await page.evaluate(audit);
  assert.equal(r.footCover.length, 1, '양성: bottom: 0 시트 발');

  // ── 떠 있는 층과 기준(float-anchor) ──
  const time = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px">
    <div class="cherrie-field"><label class="cherrie-field__label" for="dd">날짜</label><input class="cherrie-input" id="dd"></div>
    <div class="cherrie-field cherrie-time-input" data-cherrie="time-input" data-value="14:30" data-step="30"><label class="cherrie-field__label" for="tt">시각</label><div class="cherrie-input-wrap cherrie-time-input__box" data-cherrie-part="box"><input class="cherrie-input" id="tt"></div></div>
  </div>`;
  const openTime = async () => { await page.click('#tt'); await page.keyboard.press('Alt+ArrowDown'); await page.evaluate(() => { const p = document.querySelector('.cherrie-time-input__pop'); if (!p.matches(':popover-open')) Cherrie.get(document.querySelector('.cherrie-time-input')).open(); }); await page.waitForTimeout(300); };
  // 음성: 시각 목록은 390 폭에서도 시각 칸 아래
  await load(time);
  await openTime();
  r = await page.evaluate(audit);
  assert.deepEqual(r.floatAnchors, [], `음성: 시각 목록 (${JSON.stringify(r.floatAnchors)})`);
  // 양성: 좁은 폭 팝오버 규칙이 펼침 상자에도 걸리면(고치기 전) 목록이 왼쪽 여백선(날짜 칸 아래)에 뜬다
  await load(time + `<style>@media (max-width: 639.98px) { .cherrie-popover[popover] { position-area: block-end; inset-inline: var(--cherrie-space-16); justify-self: start; } }</style>`);
  await openTime();
  r = await page.evaluate(audit);
  assert.equal(r.floatAnchors.length, 1, '양성: 날짜 칸 아래로 옮겨진 시각 목록');
  assert.ok(r.floatAnchors[0].problems.includes('detached'), JSON.stringify(r.floatAnchors));
  // 음성: --top --end 팝오버는 390 폭에서 오른쪽 여백선에 서고 단추를 덮지 않는다(위에 자리가 있을 때·없을 때)
  const topEnd = top => `<div style="display:flex;justify-content:center;padding:${top}px 16px 600px"><div class="cherrie-popover-anchor">
    <button type="button" class="cherrie-btn cherrie-btn--secondary" data-cherrie="popover" aria-controls="pp">필터</button>
    <div class="cherrie-popover cherrie-popover--top cherrie-popover--end" id="pp" popover><p class="cherrie-popover__body">기간과 상태로 거릅니다.</p></div></div></div>`;
  for (const top of [400, 40]) {
    await load(topEnd(top));
    await page.click('[aria-controls="pp"]');
    await page.waitForTimeout(300);
    r = await page.evaluate(audit);
    assert.deepEqual(r.floatAnchors, [], `음성: --top --end 위 여백 ${top} (${JSON.stringify(r.floatAnchors)})`);
  }
  // 양성: 고치기 전처럼 기본 규칙(block-start span-inline-start)이 이기면 화면 왼쪽 끝(x=0)에 붙는다
  await load(topEnd(400) + `<style>#pp[popover] { position-area: block-start span-inline-start !important; inset-inline: auto !important; justify-self: auto !important; }</style>`);
  await page.click('[aria-controls="pp"]');
  await page.waitForTimeout(300);
  r = await page.evaluate(audit);
  assert.equal(r.floatAnchors.length, 1, `양성: x=0 에 붙은 --top --end (${JSON.stringify(r.floatAnchors)})`);
  assert.ok(r.floatAnchors[0].problems.includes('edge'), JSON.stringify(r.floatAnchors));
  console.log('test-audit-marks: 통과');
} finally {
  await browser.close();
}
