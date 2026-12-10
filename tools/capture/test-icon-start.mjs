// 줄 맨 앞 아이콘 시작선(auditIconStart)의 양성·음성 시험. 실제 tokens.css·bundle.css 를 얹어,
// cherrie-flush-start·Composer·좁은 List 의 음수 여백이 판정을 통과하는지도 함께 본다
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditIconStart } from './audit.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const css = (await fs.readFile(path.join(root, 'tokens.css'), 'utf8')) + (await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8'));
const svg = '<svg viewBox="0 0 16 16"><rect width="16" height="16"/></svg>';
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  const run = async body => { await page.setContent(`<!doctype html><html data-theme="light"><style>${css}</style><body class="cherrie-root" style="margin:0;padding:16px">${body}</body></html>`); return page.evaluate(auditIconStart); };
  const flagged = (r, label) => r.warnings.some(w => w.text === label);

  // 양성: 줄 맨 앞 아이콘 도구 단추 · 테두리 없는 토글 · 도구 줄 상자 안 단추
  let r = await run(`<p>위 글</p><div style="display:flex;gap:8px"><button class="cherrie-btn cherrie-btn--ghost" aria-label="첫 단추">${svg}</button><span>뒤 글</span></div>`);
  assert(flagged(r, '첫 단추'), '줄 맨 앞 ghost 단추의 아이콘이 12px 들어가 있으면 잡는다');
  r = await run(`<div style="display:flex"><button class="cherrie-toggle-button" aria-pressed="false">${svg}즐겨찾기</button></div>`);
  assert(flagged(r, '즐겨찾기'), '테두리 없는 토글의 아이콘');
  r = await run(`<div style="display:flex"><button class="cherrie-toggle-button" aria-pressed="false">초안만 보기</button></div>`);
  assert(flagged(r, '초안만 보기'), '아이콘 없는 토글은 글자의 왼쪽 끝을 잰다');
  r = await run(`<span class="cherrie-tooltip-anchor"><button class="cherrie-btn cherrie-btn--ghost" aria-label="말풍선 단추">${svg}</button><span class="cherrie-tooltip">도움말</span></span>`);
  assert(flagged(r, '말풍선 단추'), '말풍선 고정점으로 감싼 단추도 줄의 시작선과 견준다');

  // 양성(더 당겨짐): 이미 시작선에 맞은 단추에 음수 여백을 또 준 경우 · 줄 맨 앞이 아닌 단추에 cherrie-flush-start
  r = await run(`<div style="display:flex"><button class="cherrie-btn cherrie-btn--ghost cherrie-flush-start" aria-label="두 번 당긴 단추" style="margin-left:calc(var(--_flush) * 2)">${svg}</button></div>`);
  assert(r.warnings.some(w => w.text === '두 번 당긴 단추' && w.ink < w.start), '아이콘이 시작선보다 밖으로 나가면 잡는다: ' + JSON.stringify(r.warnings));
  r = await run(`<div style="display:flex;gap:2px"><button class="cherrie-btn cherrie-btn--ghost cherrie-flush-start" aria-label="첫 단추">${svg}</button><button class="cherrie-btn cherrie-btn--ghost cherrie-flush-start" aria-label="둘째 단추">${svg}</button></div>`);
  assert(flagged(r, '둘째 단추') && !flagged(r, '첫 단추'), '줄 맨 앞이 아닌 단추의 cherrie-flush-start 는 앞 단추와 겹쳐 잡는다: ' + JSON.stringify(r.warnings));
  r = await run(`<div style="display:flex;gap:8px"><span>앞 글</span><span class="cherrie-tooltip-anchor"><button class="cherrie-btn cherrie-btn--ghost cherrie-flush-start" aria-label="글 뒤 단추">${svg}</button></span></div>`);
  assert(flagged(r, '글 뒤 단추'), '말풍선 고정점으로 감싸도 같은 줄의 앞 글과 겹치면 잡는다: ' + JSON.stringify(r.warnings));

  // 음성: cherrie-flush-start · 부품이 건 규칙 · 바탕 있는 단추 · 줄 가운데 · 묶음 안 · 가운데 정렬 · 끝 정렬
  r = await run(`<div style="display:flex"><button class="cherrie-btn cherrie-btn--ghost cherrie-flush-start" aria-label="당긴 단추">${svg}</button></div>`);
  assert(!flagged(r, '당긴 단추') && r.checked === 1, 'cherrie-flush-start 를 단 단추는 통과한다');
  r = await run(`<div style="display:flex"><button class="cherrie-toggle-button cherrie-flush-start" aria-pressed="false">${svg}당긴 토글</button><button class="cherrie-toggle-button cherrie-toggle-button--icon cherrie-flush-start" aria-pressed="false" aria-label="당긴 아이콘 토글" style="margin-left:0">${svg}</button></div>`);
  assert(!flagged(r, '당긴 토글'), '토글의 1px 투명 테두리까지 당긴다');
  r = await run(`<form class="cherrie-composer" style="width:400px"><textarea class="cherrie-composer__input" placeholder="쓰기"></textarea><div class="cherrie-composer__bar"><div class="cherrie-composer__tools"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--sm" aria-label="붙이기">${svg}</button></div><button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon" aria-label="보내기">${svg}</button></div></form>`);
  assert(r.checked >= 1 && !flagged(r, '붙이기'), 'Composer 도구 줄 첫 단추는 부품 규칙으로 입력 글자 시작선에 선다');
  r = await run(`<div style="display:flex"><button class="cherrie-btn cherrie-btn--secondary" aria-label="상자 단추">${svg}저장</button></div>`);
  assert(!flagged(r, '상자 단추'), '바탕·테두리 있는 단추는 단추 가장자리가 시작이다');
  r = await run(`<div style="display:flex;gap:8px"><span>앞 글</span><button class="cherrie-btn cherrie-btn--ghost" aria-label="가운데 단추">${svg}</button></div>`);
  assert(!flagged(r, '가운데 단추'), '앞에 글자가 있으면 줄 맨 앞이 아니다');
  r = await run(`<div class="cherrie-toolbar" role="toolbar"><button class="cherrie-btn cherrie-btn--ghost" aria-label="도구 막대 단추">${svg}</button></div>`);
  assert(!flagged(r, '도구 막대 단추'), '단추가 상자를 채우는 묶음은 뺀다');
  r = await run(`<div style="display:flex;justify-content:center"><button class="cherrie-btn cherrie-btn--ghost" aria-label="가운데 정렬">${svg}</button></div><div style="display:flex;justify-content:flex-end"><button class="cherrie-btn cherrie-btn--ghost" aria-label="끝 정렬">${svg}</button></div>`);
  assert(!flagged(r, '가운데 정렬') && !flagged(r, '끝 정렬'), '가운데·끝 정렬 줄은 뺀다');
  r = await run(`<div style="display:flex;flex-wrap:wrap;width:200px"><span style="flex-basis:100%">제목</span><div style="display:flex;margin-inline-start:auto"><button class="cherrie-btn cherrie-btn--ghost" aria-label="오른쪽에 민 묶음">${svg}</button><button class="cherrie-btn cherrie-btn--ghost" aria-label="둘째">${svg}</button></div></div>`);
  assert(!flagged(r, '오른쪽에 민 묶음'), 'margin-inline-start: auto 로 오른쪽 끝에 민 묶음은 감겨도 줄 맨 앞이 아니다');

  r = await run(`<section style="display:grid;width:240px"><p>칸 제목</p><button class="cherrie-btn cherrie-btn--text">17개 더 보기</button></section>`);
  assert(!flagged(r, '17개 더 보기'), '칸 폭으로 늘린 단추의 가운데 글자는 줄 맨 앞 글자가 아니다: ' + JSON.stringify(r.warnings));
  r = await run(`<section style="display:grid;width:240px"><p>칸 제목</p><button class="cherrie-btn cherrie-btn--text" style="justify-content:flex-start;padding-inline:40px">왼쪽 글자</button></section>`);
  assert(flagged(r, '왼쪽 글자'), '늘린 단추라도 글자가 왼쪽에 붙어 들어가 있으면 잡는다');

  // 좁은 List: 본문 아래 줄로 내려간 첫 동작 단추는 부품 규칙으로 통과한다
  await page.setViewportSize({ width: 390, height: 900 });
  r = await run(`<ul class="cherrie-list cherrie-list--divided"><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">알림 제목이 길어 본문 아래로 동작이 내려간다</span><span class="cherrie-list__description">설명</span></span><span class="cherrie-list__actions"><button class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="읽음 표시">${svg}</button></span></div></li></ul>`);
  assert(r.checked >= 1 && !flagged(r, '읽음 표시'), JSON.stringify(r.warnings));
  console.log('PASS: 줄 맨 앞 아이콘 시작선 — 양성 4(ghost·토글 아이콘·토글 글자·말풍선 고정점) · 더 당겨짐 3(두 번 당김·둘째 단추·글 뒤 단추) · 음성 10(cherrie-flush-start·토글 테두리·Composer·상자 단추·앞 글자·묶음·가운데·끝 정렬·오른쪽에 민 묶음·칸 폭 단추 가운데 글자) · 늘린 단추 왼쪽 글자 · 좁은 List');
} finally { await browser.close(); }
