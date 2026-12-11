// auditPage 의 샘플 사이트 구성 경고 셋 시험. 빌드된 tokens.css·components/bundle.css 를 쓴다(python3 scripts/build_bundle.py 먼저).
// - 머리표 뒤 글 시작: 배지 폭이 다른 목록에서 글 x 가 갈리면 경고, 머리표 열을 격자로 맞추면 없음.
// - 쌓인 표 빈 이름표: 390 에서 값 없는 data-label 칸이 보이면 경고, data-narrow="hide" 면 없음.
// - 한 열 몰림: 2560 화면의 넓은 쪽(data-width="full")에서 남는 폭을 이름 열 하나에 몰면 경고, table.css 의 넓은 쪽 규칙대로 나누면 없음. 1200 에서는 보지 않는다.
// - 도움말 되풀이: 오류의 한 문장이 도움말과 같은 말(인증번호·문자·보냅니다)을 하면 경고, 오류가 고칠 것만 말하거나 겹치는 낱말이 문장마다 흩어지면 없음.
// - 감긴 마지막 줄(카드 격자): 카드 4장이 3열에 3 + 1로 감기면 경고, 2 × 2 나 카드가 많은 격자의 덜 찬 끝 줄은 없음.
// - 제목 되풀이: 쪽 제목과 첫 묶음 제목이 같으면 경고, 다르면 없음. 앱 틀 머리 막대의 h1(TemplateSettings)도 쪽 제목으로 친다. 판정은 하나뿐이다(같은 이름 판정 두 벌 금지).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { auditPage, PAGE_WARNINGS } from './audit.mjs';
import { loadLayoutTokens } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const layout = await loadLayoutTokens(root);

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
async function run(body, only, extra = '', wrap = b => `<main class="cherrie-page">${b}</main>`, opts = {}) {
  await page.setContent(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>${tokens}\n${css}\nbody{margin:0}${extra}</style></head><body class="cherrie-root">${wrap(body)}</body></html>`);
  const res = await page.evaluate(auditPage, { ...layout, only: [only], ...opts });
  return res.warnings.filter(w => w.category === only);
}

try {
  // ── 머리표 뒤 글 시작 ──
  const changes = `<ul class="x-changes" style="list-style:none;padding:0">
    <li><span class="cherrie-badge">추가</span> 알림을 미루는 함수를 더했습니다.</li>
    <li><span class="cherrie-badge">쓰지 않음</span> setQuietHours 는 더 이상 쓰지 않습니다.</li>
    <li><span class="cherrie-badge">고침</span> 오래 닫아 둔 탭의 알림을 고쳤습니다.</li></ul>`;
  let w = await run(changes, '머리표 뒤 글 시작');
  assert.equal(w.length, 1, `양성: 배지 폭에 따라 글 x 가 갈린다 (${JSON.stringify(w)})`);
  w = await run(changes, '머리표 뒤 글 시작', '.x-changes{display:grid;grid-template-columns:max-content minmax(0,1fr);column-gap:12px}.x-changes li{display:grid;grid-column:1/-1;grid-template-columns:subgrid;align-items:baseline}');
  assert.equal(w.length, 0, `음성: 머리표 열을 격자로 맞춘다 (${JSON.stringify(w)})`);
  w = await run(`<ul><li>하나</li><li>둘</li><li>셋</li></ul>`, '머리표 뒤 글 시작');
  assert.equal(w.length, 0, '음성: 머리표 없는 목록');

  // ── 쌓인 표 빈 이름표 ──
  await page.setViewportSize({ width: 390, height: 800 });
  const table = hide => `<div class="cherrie-table-wrap cherrie-table-wrap--stack"><table class="cherrie-table cherrie-table--stack"><thead><tr><th>기능</th><th>메모</th></tr></thead><tbody>
    <tr><td data-narrow="title">내보내기</td><td data-narrow="${hide ? 'hide' : 'block'}" data-label="메모"> </td></tr>
    <tr><td data-narrow="title">가져오기</td><td data-narrow="block" data-label="메모">CSV 만 받는다</td></tr></tbody></table></div>`;
  w = await run(table(false), '쌓인 표 빈 이름표');
  assert.equal(w.length, 1, `양성: 값 없는 「메모」 칸 (${JSON.stringify(w)})`);
  w = await run(table(true), '쌓인 표 빈 이름표');
  assert.equal(w.length, 0, `음성: 값 없는 칸을 숨긴다 (${JSON.stringify(w)})`);
  await page.setViewportSize({ width: 1200, height: 800 });
  w = await run(table(false), '쌓인 표 빈 이름표');
  assert.equal(w.length, 0, '음성: 넓은 폭에서는 표 칸이라 보지 않는다');

  // ── 한 열 몰림 ──
  const stock = `<div class="cherrie-table-wrap"><table class="cherrie-table"><thead><tr><th scope="col" class="cherrie-table__primary">상품</th><th scope="col">분류</th><th scope="col">창고</th><th scope="col">상태</th><th scope="col" class="cherrie-table__num">재고</th><th scope="col" class="cherrie-table__num">단가</th><th scope="col" data-type="date">최근 입고</th></tr></thead><tbody>
    ${['무선 마우스', 'USB-C 충전기 65W', '노트북 거치대'].map((n, i) => `<tr><td class="cherrie-table__primary">${n}</td><td>전자기기</td><td>이천</td><td><span class="cherrie-badge">품절</span></td><td class="cherrie-table__num">${i * 13}개</td><td class="cherrie-table__num">18,900원</td><td><time>12-0${i + 1}</time></td></tr>`).join('')}</tbody></table></div>`;
  const wide = b => `<main class="cherrie-page" data-width="full">${b}</main>`;
  // 넓은 쪽 규칙을 끈다: 남는 폭을 이름 열 하나가 갖던 예전 모습
  const hog = '.cherrie-table :is(thead th, th[scope="col"]).cherrie-table__primary{width:100% !important}.cherrie-table :is(th, td).cherrie-table__num, .cherrie-table [data-type="date"], .cherrie-table td:has(> .cherrie-badge:only-child){width:1% !important}';
  await page.setViewportSize({ width: 2560, height: 900 });
  w = await run(stock, '한 열 몰림', hog, wide);
  assert.equal(w.length, 1, `양성: 2560 넓은 쪽에서 상품 열 하나가 남는 폭을 다 갖는다 (${JSON.stringify(w)})`);
  w = await run(stock, '한 열 몰림', '', wide);
  assert.equal(w.length, 0, `음성: 넓은 쪽 규칙이 남는 폭을 열마다 나눈다 (${JSON.stringify(w)})`);
  await page.setViewportSize({ width: 1200, height: 800 });
  w = await run(stock, '한 열 몰림', hog, wide);
  assert.equal(w.length, 0, `음성: 본문 폭(1200) 안의 표는 보지 않는다 (${JSON.stringify(w)})`);

  // ── 도움말 되풀이 ──
  const field = err => `<div class="cherrie-field"><label class="cherrie-field__label" for="m">담당자 휴대폰 번호</label><input class="cherrie-input" id="m" aria-invalid="true"><div class="cherrie-field__help">다음 단계에서 이 번호로 인증번호를 문자로 보냅니다.</div><div class="cherrie-field__error">${err}</div></div>`;
  w = await run(field('담당자 휴대폰 번호를 입력해 주세요. 인증번호를 문자로 보냅니다.'), '도움말 되풀이');
  assert.equal(w.length, 1, `양성: 오류가 도움말을 되풀이한다 (${JSON.stringify(w)})`);
  w = await run(field('담당자 휴대폰 번호를 입력해 주세요.'), '도움말 되풀이');
  assert.equal(w.length, 0, `음성: 오류는 고칠 것만 말한다 (${JSON.stringify(w)})`);
  w = await run(field('010으로 시작하는 휴대폰 번호를 입력해 주세요. 유선 번호로는 인증번호를 받을 수 없습니다.'), '도움말 되풀이');
  assert.equal(w.length, 0, `음성: 낱말 하나(인증번호)만 겹친다 (${JSON.stringify(w)})`);
  // 가입 인증번호 칸: 낱말 셋(인증번호·문자·다시)이 겹쳐도 문장마다 보면 다른 말이다
  w = await run(`<div class="cherrie-field"><span class="cherrie-field__label">인증번호 6자리</span><input class="cherrie-input"><div class="cherrie-field__help">문자가 오지 않으면 스팸 문자함을 보고, 3분이 지난 뒤 다시 받습니다. 예시 화면이라 문자는 가지 않고, 인증번호는 123456입니다.</div><div class="cherrie-field__error">인증번호가 맞지 않습니다. 문자로 받은 6자리를 다시 확인해 주세요. 남은 시도 4번.</div></div>`, '도움말 되풀이');
  assert.equal(w.length, 0, `음성: 겹치는 낱말이 여러 문장에 흩어져 있다 (${JSON.stringify(w)})`);

  // ── 감긴 마지막 줄(테두리 없는 카드 격자) ──
  const cards = (n, cols) => `<div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:16px">${Array.from({ length: n }, (_, i) => `<a class="cherrie-card cherrie-card--compact" href="#"><h3 class="cherrie-card__title">영역 ${i + 1}</h3><p class="cherrie-card__desc">무엇이 되고 무엇이 남았나</p></a>`).join('')}</div>`;
  w = await run(cards(4, 3), '감긴 마지막 줄');
  assert.equal(w.length, 1, `양성: 카드 4장이 3열에 3 + 1 (${JSON.stringify(w)})`);
  w = await run(cards(4, 2), '감긴 마지막 줄');
  assert.equal(w.length, 0, `음성: 2 × 2 (${JSON.stringify(w)})`);
  w = await run(cards(10, 3), '감긴 마지막 줄');
  assert.equal(w.length, 0, `음성: 카드가 많은 격자의 덜 찬 끝 줄(3 + 3 + 3 + 1) (${JSON.stringify(w)})`);
  w = await run(cards(5, 3), '감긴 마지막 줄');
  assert.equal(w.length, 0, `음성: 끝 줄이 첫 줄의 절반 넘게 찬다(3 + 2) (${JSON.stringify(w)})`);

  // ── 제목 되풀이 ──
  const settings = first => `<header class="cherrie-page-header"><h1 class="cherrie-page-header__title">프로필</h1></header><form><fieldset><legend>${first}</legend><input></fieldset></form>`;
  w = await run(settings('프로필'), '제목 되풀이');
  assert.equal(w.length, 1, `양성: 「프로필」 아래 「프로필」 (${JSON.stringify(w)})`);
  w = await run(settings('공개 정보'), '제목 되풀이');
  assert.equal(w.length, 0, `음성: 묶음 내용으로 지은 이름 (${JSON.stringify(w)})`);

  // 앱 틀 머리 막대의 쪽 제목(TemplateSettings 의 #st-title). 화면 견본은 previews: true 로 잰다(capture.mjs 의 TEMPLATE_PAGE_CHECKS)
  const shell = b => `<div class="cherrie-app-shell"><div class="cherrie-app-shell__bar"><h1 class="cherrie-app-shell__title">프로필</h1></div><main class="cherrie-app-shell__main">${b}</main></div>`;
  const group = first => `<form class="cherrie-form-layout"><fieldset><legend class="cherrie-form-layout__legend">${first}</legend><input class="cherrie-input"></fieldset></form>`;
  w = await run(group('프로필'), '제목 되풀이', '', shell, { previews: true });
  assert.equal(w.length, 1, `양성: 앱 틀 머리 막대 「프로필」 아래 「프로필」 묶음 (${JSON.stringify(w)})`);
  w = await run(group('공개 정보'), '제목 되풀이', '', shell, { previews: true });
  assert.equal(w.length, 0, `음성: 앱 틀 머리 막대 아래 「공개 정보」 묶음 (${JSON.stringify(w)})`);
  // 판정은 하나: 경고 목록에 한 번, audit.mjs 안 판정 본문도 한 벌
  const src = await fs.readFile(path.join(root, 'tools/capture/audit.mjs'), 'utf8');
  assert.equal(PAGE_WARNINGS.filter(x => x === '제목 되풀이').length, 1, 'PAGE_WARNINGS 에 「제목 되풀이」가 한 번');
  assert.equal(src.split("const name = '제목 되풀이'").length - 1, 1, `audit.mjs 에 「제목 되풀이」 판정 본문이 한 벌`);
  assert.equal(new Set(PAGE_WARNINGS).size, PAGE_WARNINGS.length, 'PAGE_WARNINGS 에 같은 이름이 두 번 없다');

  console.log('PASS: 머리표 뒤 글 시작 · 쌓인 표 빈 이름표 · 한 열 몰림 · 도움말 되풀이 · 감긴 마지막 줄(카드 격자) · 제목 되풀이');
} finally {
  await browser.close();
}
