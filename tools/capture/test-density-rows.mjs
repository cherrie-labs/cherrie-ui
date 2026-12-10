// 밀도 행 높이·시작선 시험. 빌드된 tokens.css·components/bundle.css 를 쓴다(python3 scripts/build_tokens.py · build_bundle.py 먼저).
// 세 밀도에서 표 한 줄 행(글자·단추·배지·아바타·선택 칸·작은 아이콘 단추)이 row-h(33 · 45 · 55)인지, 두 줄 행이 49 · 61 · 71 인지,
// 줄이 감기는 설명 칸이 pad-row-block 여백을 지키는지 잰다. 목록 행(32 · 44 · 54)과 단추가 든 목록 행, 카드·카드 목록·촘촘 카드의 글자 시작선,
// 600px 미만 쌓인 표에서 첫 칸·끝 칸 바깥 여백이 0 으로 돌아가는지와 「한 줄」 표의 보조 줄이 보이는지도 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const LONG = '보조 줄을 화면에서만 숨겨 모든 행을 한 줄 행 높이로 둔다. 화면 낭독기는 보조 줄을 그대로 읽고, 600px 미만에서 쌓인 표는 보조 줄을 숨기지 않는다.';

const table = d => `<section data-density="${d}" id="t-${d}"><div class="cherrie-table-wrap"><table class="cherrie-table"><tbody>
  <tr data-row="text"><td>김하늘</td><td>편집자</td></tr>
  <tr data-row="button"><td>박서준</td><td><button type="button" class="cherrie-btn cherrie-btn--secondary">초대 다시 보내기</button></td></tr>
  <tr data-row="badge"><td>이도윤</td><td><span class="cherrie-badge cherrie-badge--warning">초대 대기</span></td></tr>
  <tr data-row="avatar"><td>최유진</td><td><span class="cherrie-avatar cherrie-avatar--sm">최</span></td></tr>
  <tr data-row="select-sm"><td class="cherrie-table__select"><label class="cherrie-check"><input type="checkbox" aria-label="선택"><span class="cherrie-check__box"></span></label></td><td><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="더보기">⋮</button></td></tr>
  <tr data-row="input-sm"><td>정민호</td><td><input class="cherrie-input cherrie-input--sm" aria-label="메모"></td></tr>
  <tr data-row="sub"><td>정민호<span class="cherrie-table__sub">minho@example.com</span></td><td>보기 전용</td></tr>
  <tr><td>마지막 행(아래 선 없음)</td><td></td></tr>
</tbody></table></div>
<div class="cherrie-table-wrap" style="width:320px"><table class="cherrie-table"><tbody><tr data-row="wrap"><td>cherrie-table--single</td><td data-cell="wrap">${LONG}</td></tr></tbody></table></div>
<ul class="cherrie-list cherrie-list--card cherrie-list--divided" style="width:600px">
  <li><div class="cherrie-list__row" data-row="list-text"><span class="cherrie-list__body"><span class="cherrie-list__title">배송 지연</span></span><span class="cherrie-list__meta">1건</span></div></li>
  <li><div class="cherrie-list__row" data-row="list-button"><span class="cherrie-list__body"><span class="cherrie-list__title">입금 대기</span></span><span class="cherrie-list__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary">보기</button></span></div></li>
  <li><div class="cherrie-list__row" data-row="list-icon-sm"><span class="cherrie-list__body"><span class="cherrie-list__title">입금 대기</span></span><span class="cherrie-list__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" aria-label="읽음">✓</button></span></div></li>
  <li><div class="cherrie-list__row" data-row="list-two"><span class="cherrie-list__body"><span class="cherrie-list__title">입금 대기</span><span class="cherrie-list__description">3일 안에 입금하지 않으면 취소됩니다</span></span><span class="cherrie-list__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary">보기</button></span></div></li>
</ul></section>`;

const doc = body => `<!doctype html><html><head><style>${tokens}
${css}</style></head><body class="cherrie-root" style="margin:0;padding:16px">${body}</body></html>`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
  await page.setContent(doc(['compact', 'regular', 'spacious'].map(table).join('')));
  const measure = d => page.evaluate(d => {
    const sec = document.getElementById(`t-${d}`);
    const h = sel => Array.from(sec.querySelectorAll(`[data-row="${sel}"]`), r => Math.round(r.getBoundingClientRect().height));
    const cell = sec.querySelector('[data-cell="wrap"]');
    const cs = getComputedStyle(cell);
    const range = document.createRange(); range.selectNodeContents(cell);
    const rects = Array.from(range.getClientRects());
    const top = Math.min(...rects.map(r => r.top)), bottom = Math.max(...rects.map(r => r.bottom));
    const box = cell.getBoundingClientRect();
    return {
      one: ['text', 'button', 'badge', 'avatar', 'select-sm', 'input-sm'].map(s => h(s)[0]),
      sub: h('sub')[0], wrapPad: parseFloat(cs.paddingTop), wrapGap: Math.round(Math.min(top - box.top, box.bottom - 1 - bottom)),
      wrapLines: rects.length > 1,
      list: ['list-text', 'list-button', 'list-icon-sm', 'list-two'].map(s => h(s)[0]),
    };
  }, d);
  const want = { compact: [33, 49, 6, [32, 32, 32]], regular: [45, 61, 12, [44, 44, 44]], spacious: [55, 71, 16, [54, 54, 54]] };
  for (const [d, [row, two, pad, list]] of Object.entries(want)) {
    const m = await measure(d);
    assert.deepEqual(m.one, Array(6).fill(row), `${d}: 글자·단추·배지·아바타·선택 칸+작은 아이콘 단추·작은 입력 칸 행이 모두 ${row}px`);
    assert.equal(m.sub, two, `${d}: 보조 줄이 있는 두 줄 행은 ${two}px`);
    assert.ok(m.wrapLines, `${d}: 설명 칸이 여러 줄로 감긴다(시험 조건)`);
    assert.equal(m.wrapPad, pad, `${d}: 감기는 설명 칸의 위아래 여백은 pad-row-block ${pad}px`);
    assert.ok(m.wrapGap >= pad, `${d}: 감긴 글자와 행 선 사이가 ${pad}px 이상(잰 값 ${m.wrapGap})`);
    assert.deepEqual(m.list.slice(0, 3), list, `${d}: 글자·단추·작은 아이콘 단추 목록 행이 모두 ${list[0]}px`);
    assert.ok(m.list[3] > list[0], `${d}: 설명이 있는 목록 행은 pad-row-block 여백의 두 줄 행이다`);
  }
  console.log('PASS: 세 밀도의 표 한 줄 행·두 줄 행·감기는 칸 여백, 목록 행 높이');

  // 시작선: 카드 테두리 왼쪽에서 글자까지. 카드·나눔 없는 카드 목록·촘촘 카드·표 첫 칸이 같다
  const lines = `<div style="display:grid;gap:16px;width:640px">
    <div class="cherrie-card" id="card"><p class="cherrie-card__body">카드 본문</p></div>
    <div class="cherrie-card cherrie-card--compact" id="compact"><p class="cherrie-card__body">촘촘 카드 본문</p></div>
    <ul class="cherrie-list cherrie-list--card" id="list"><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">목록 행</span></span></div></li></ul>
    <div class="cherrie-table-wrap" id="table"><table class="cherrie-table" style="width:100%"><tbody><tr><td>표 첫 칸</td><td>둘째 칸</td></tr></tbody></table></div>
  </div>`;
  for (const width of [1200, 700]) {
    await page.setViewportSize({ width, height: 900 });
    await page.setContent(doc(lines));
    const x = await page.evaluate(() => Object.fromEntries(['card', 'compact', 'list', 'table'].map(id => {
      const box = document.getElementById(id);
      const textEl = box.querySelector('.cherrie-card__body, .cherrie-list__title, td');
      const r = document.createRange(); r.selectNodeContents(textEl);
      return [id, Math.round(r.getBoundingClientRect().left - box.getBoundingClientRect().left)];
    })));
    assert.deepEqual(new Set(Object.values(x)).size, 1, `${width}px: 카드·촘촘 카드·카드 목록·표 글자가 같은 x 에서 시작한다 ${JSON.stringify(x)}`);
  }
  console.log('PASS: 카드·촘촘 카드·카드 목록·표 첫 칸의 글자 시작선(1200 · 700px)');

  // 600px 미만 쌓인 표: 첫 칸·끝 칸 바깥 여백이 0, 「한 줄」 표의 보조 줄은 보인다
  await page.setViewportSize({ width: 390, height: 900 });
  await page.setContent(doc(`<div class="cherrie-table-wrap cherrie-table-wrap--stack"><table class="cherrie-table cherrie-table--stack cherrie-table--single"><tbody>
    <tr><td data-narrow="title" id="first">김하늘<span class="cherrie-table__sub" id="sub">haneul@example.com</span></td><td data-narrow="meta">편집자</td><td data-narrow="end" id="last">12</td></tr>
  </tbody></table></div>`));
  const stack = await page.evaluate(() => ({
    first: getComputedStyle(document.getElementById('first')).paddingLeft,
    last: getComputedStyle(document.getElementById('last')).paddingRight,
    sub: document.getElementById('sub').getBoundingClientRect().height,
  }));
  assert.equal(stack.first, '0px', '쌓인 행의 첫 칸(제목) 왼쪽 여백은 0');
  assert.equal(stack.last, '0px', '쌓인 행의 끝 칸 오른쪽 여백은 0');
  assert.ok(stack.sub > 1, '쌓인 표에서는 「한 줄」이어도 보조 줄이 보인다');
  console.log('PASS: 600px 미만 쌓인 표의 첫 칸·끝 칸 여백과 보조 줄');

  // 640px 미만(쌓지 않는 표): 감기는 칸 여백이 손가락 값 pad-row-block 12 를 지킨다
  await page.setContent(doc(`<div class="cherrie-table-wrap" style="width:300px"><table class="cherrie-table"><tbody><tr><td>이름</td><td id="w">${LONG}</td></tr></tbody></table></div>`));
  assert.equal(await page.evaluate(() => getComputedStyle(document.getElementById('w')).paddingTop), '12px', '640px 미만에서 감기는 칸 위 여백은 12px');
  console.log('PASS: 640px 미만 감기는 칸 여백');
} finally {
  await browser.close();
}
