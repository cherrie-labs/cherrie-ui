// 좁은 칸의 목록 두 부품(RowList 쌓기 · SectionSummary 열 수) 시험. 빌드된 tokens.css·components/bundle.css 를 쓴다(python3 scripts/build_bundle.py 먼저).
// 미리보기는 견본 하나(타일 8개, 행 11개)뿐이라 타일 수·칸 폭·칸 순서가 바뀌는 경우를 캡처로는 못 본다. 여기서 경우를 늘려 좌표로 잰다.
// RowList(목록 폭 358px): 끝 칸 오른쪽 끝이 모든 행에서 같다(+n 이 있는 행 포함). 둘째 줄 첫 칸이 제목 시작선에 선다(제목 바로 뒤가 숨긴 data-collapse 칸이어도). 제목 바로 뒤가 끝 칸이면 끝 칸은 행 끝에 선다.
// SectionSummary: 타일 1~30개 × 칸 폭 280~2560px 에서 마지막 줄이 타일 하나로 끝나면, 그 타일은 줄을 다 써야 한다(한쪽만 빈 줄 금지). 한 칸은 148px 이상이다.
// 음성 견본: 고치기 전 규칙(+n 이 끝 칸 뒤, 시작선 여백이 제목 바로 뒤 칸에만 걸림, auto-fill 열)을 덧씌우면 같은 판정이 걸려야 한다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');

const end = '<span class="cherrie-row-list__cell cherrie-row-list__cell--end">10-07 · #191</span>';
const kind = '<span class="cherrie-row-list__cell"><span class="cherrie-row-list__kind">웹</span></span>';
const more = n => `<span class="cherrie-row-list__cell cherrie-row-list__more">${n ? `+${n}` : ''}</span>`;
const row = (id, cells) => `<li class="cherrie-row-list__row" id="${id}"><span class="cherrie-row-list__mark"></span><span class="cherrie-row-list__title">신고 검토 화면 ${id}</span>${cells}</li>`;
const rowList = `<div class="cherrie-row-list" style="width:358px;--_cols:28px minmax(0,1fr) max-content max-content max-content max-content"><ul class="cherrie-row-list__rows">
  ${row('plain', kind + end + more(0))}
  ${row('more', kind + end + more(3))}
  ${row('more12', kind + end + more(12))}
  ${row('collapse', '<span class="cherrie-row-list__cell" data-collapse>정다은</span>' + kind + end + more(0))}
  ${row('collapse-more', '<span class="cherrie-row-list__cell" data-collapse>정다은</span>' + kind + end + more(2))}
  ${row('two', kind + '<span class="cherrie-row-list__cell">담당 오민재</span>' + end + more(0))}
  ${row('end-only', end + more(0))}
  ${row('end-only-more', end + more(4))}
</ul></div>`;
// 고치기 전 규칙(3b7deed)
const oldRowCss = `@container cherrie-row-list (max-width: 479.98px) {
  .cherrie-row-list .cherrie-row-list__row > * { order: 0 !important; margin-inline-start: 0 !important; margin-left: 0 !important; }
  .cherrie-row-list .cherrie-row-list__row > .cherrie-row-list__title + .cherrie-row-list__cell { margin-inline-start: calc(18px + 4px + 6px + 8px) !important; }
  .cherrie-row-list .cherrie-row-list__row > .cherrie-row-list__cell--end { margin-inline-start: auto !important; }
  .cherrie-row-list .cherrie-row-list__row > .cherrie-row-list__more { margin-left: -4px !important; }
}`;

const tiles = n => Array.from({ length: n }, (_, i) => `<li><a class="cherrie-section-summary__item" href="#s${i}"><span class="cherrie-section-summary__count">${i + 1}</span><span class="cherrie-section-summary__label">절 ${i + 1}</span></a></li>`).join('');
const oldSummaryCss = `.cherrie-section-summary .cherrie-section-summary__list { grid-template-columns: repeat(auto-fill, minmax(max(min(100%, 148px), (100% - (var(--_cols) - 1) * var(--cherrie-space-12)) / var(--_cols)), 1fr)) !important; }
  .cherrie-section-summary .cherrie-section-summary__list > li { grid-column: auto !important; }
  .cherrie-section-summary .cherrie-section-summary__list { --_cols: 4 !important; }
  ${[[5, 5], [1, 1], [2, 2], [3, 3], [4, 4], [6, 3], [9, 3], [10, 5]].map(([n, c]) => `.cherrie-section-summary[data-n="${n}"] .cherrie-section-summary__list { --_cols: ${c} !important; }`).join('\n')}`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 2600, height: 900 } });

  // RowList ----------------------------------------------------------------
  const measureRows = () => page.evaluate(() => {
    const out = {};
    for (const r of document.querySelectorAll('.cherrie-row-list__row')) {
      const title = r.querySelector('.cherrie-row-list__title').getBoundingClientRect();
      const kids = [...r.children].filter(k => getComputedStyle(k).display !== 'none' && !k.matches('.cherrie-row-list__mark, .cherrie-row-list__title'));
      const lineTwo = kids.map(k => ({ k, b: k.getBoundingClientRect() })).filter(x => x.b.top >= title.bottom - 1);
      const first = lineTwo.sort((a, b) => a.b.left - b.b.left)[0];
      const endCell = r.querySelector('.cherrie-row-list__cell--end').getBoundingClientRect();
      const box = r.getBoundingClientRect(), pr = parseFloat(getComputedStyle(r).paddingRight);
      out[r.id] = { titleLeft: title.left, firstLeft: first.b.left, firstIsEnd: first.k.matches('.cherrie-row-list__cell--end, .cherrie-row-list__more'), endRight: endCell.right, rowEnd: box.right - pr, endTop: endCell.top, titleBottom: title.bottom };
    }
    return out;
  });
  const rowFailures = m => {
    const f = [];
    const rights = Object.values(m).map(v => v.endRight);
    for (const [id, v] of Object.entries(m)) {
      if (Math.abs(v.endRight - Math.max(...rights)) > 1 || Math.abs(v.endRight - v.rowEnd) > 1) f.push(`${id}: 끝 칸 오른쪽 ${v.endRight} ≠ 행 끝 ${v.rowEnd}`);
      if (v.endTop < v.titleBottom - 1) f.push(`${id}: 끝 칸이 제목 줄에 섰다`);
      if (!v.firstIsEnd && Math.abs(v.firstLeft - v.titleLeft) > 1) f.push(`${id}: 둘째 줄 첫 칸 x ${v.firstLeft} ≠ 제목 x ${v.titleLeft}`);
    }
    return f;
  };
  await page.setContent(`<!doctype html><html><head><style>${tokens}\n${css}</style></head><body class="cherrie-root" style="margin:0;padding:16px">${rowList}</body></html>`);
  const rows = await measureRows();
  assert.deepEqual(rowFailures(rows), [], 'RowList 358px: 끝선·시작선');
  assert(rows.more.endRight === rows.plain.endRight, '+n 행의 끝 칸이 다른 행과 같은 x 에서 끝난다');
  assert(Math.abs(rows.collapse.firstLeft - rows.plain.firstLeft) <= 1, 'collapse 칸 뒤 분류도 제목 시작선');
  // 음성: 고치기 전 규칙이면 걸린다
  await page.addStyleTag({ content: oldRowCss });
  const oldFailures = rowFailures(await measureRows());
  assert(oldFailures.some(f => f.startsWith('more:')), '고치기 전 규칙: +n 행 끝선 어긋남을 잡는다');
  assert(oldFailures.some(f => f.startsWith('collapse:')), '고치기 전 규칙: collapse 뒤 시작선 어긋남을 잡는다');
  assert(oldFailures.some(f => f.startsWith('end-only:')), '고치기 전 규칙: 제목 바로 뒤 끝 칸이 행 끝에 서지 않는 것을 잡는다');

  // SectionSummary --------------------------------------------------------
  const widths = [280, 300, 308, 320, 358, 400, 460, 468, 500, 536, 600, 628, 636, 700, 744, 787, 788, 800, 1000, 1136, 1400, 1800, 2560];
  const counts = Array.from({ length: 30 }, (_, i) => i + 1);
  const html = `<!doctype html><html><head><style>${tokens}\n${css}</style></head><body class="cherrie-root" style="margin:0">${
    counts.map(n => `<nav class="cherrie-section-summary" data-n="${n}"><ul class="cherrie-section-summary__list">${tiles(n)}</ul></nav>`).join('')}</body></html>`;
  const judge = () => page.evaluate(ws => {
    const fails = [];
    let narrowest = Infinity;
    for (const w of ws) {
      for (const nav of document.querySelectorAll('.cherrie-section-summary')) nav.style.width = w + 'px';
      for (const nav of document.querySelectorAll('.cherrie-section-summary')) {
        const items = [...nav.querySelectorAll('.cherrie-section-summary__list > li')].map(li => li.getBoundingClientRect());
        const lines = [];
        for (const r of items) { const l = lines.find(x => Math.abs(x.top - r.top) <= 1); if (l) l.items.push(r); else lines.push({ top: r.top, items: [r] }); }
        lines.sort((a, b) => a.top - b.top);
        const list = nav.firstElementChild.getBoundingClientRect();
        const last = lines.at(-1);
        if (lines.length > 1 && last.items.length === 1 && Math.abs(last.items[0].right - list.right) > 1) fails.push(`${nav.dataset.n}개 · ${w}px: 줄마다 ${lines.map(l => l.items.length).join('+')}, 마지막 타일 하나가 오른쪽 ${Math.round(list.right - last.items[0].right)}px 를 비운다`);
        if (nav.dataset.n > 1) narrowest = Math.min(narrowest, w >= 308 ? Math.min(...items.map(r => r.width)) : Infinity);
      }
    }
    return { fails, narrowest };
  }, widths);
  await page.setContent(html);
  const summary = await judge();
  assert.deepEqual(summary.fails, [], 'SectionSummary: 마지막 줄 하나');
  assert(summary.narrowest >= 148 - .5, `SectionSummary: 한 칸 148px 이상(가장 좁은 칸 ${summary.narrowest})`);
  // 리뷰에서 잰 경우: 358px 3·5개, 536px 4·7개, 700px 5개, 13개
  const shape = (n, w) => page.evaluate(([n, w]) => {
    const nav = document.querySelector(`.cherrie-section-summary[data-n="${n}"]`); nav.style.width = w + 'px';
    const tops = [...nav.querySelectorAll('li')].map(li => Math.round(li.getBoundingClientRect().top));
    const counts = {}; for (const t of tops) counts[t] = (counts[t] || 0) + 1;
    return Object.keys(counts).sort((a, b) => a - b).map(k => counts[k]).join('+');
  }, [n, w]);
  assert.equal(await shape(4, 358), '2+2');
  assert.equal(await shape(4, 536), '2+2');
  assert.equal(await shape(5, 700), '3+2');
  assert.equal(await shape(5, 1136), '5');
  assert.equal(await shape(7, 1136), '4+3');
  assert.equal(await shape(8, 1136), '4+4');
  assert.equal(await shape(8, 358), '2+2+2+2');
  assert.equal(await shape(13, 1136), '5+5+3');
  // 음성: 고치기 전 규칙이면 걸린다
  await page.addStyleTag({ content: oldSummaryCss });
  const before = await judge();
  for (const want of ['3개 · 358px', '5개 · 358px', '4개 · 536px', '7개 · 536px', '5개 · 700px', '13개 · 1136px']) assert(before.fails.some(f => f.startsWith(want)), `고치기 전 규칙: ${want} 를 잡는다`);
  console.log(`ok — RowList 행 ${Object.keys(rows).length}개, SectionSummary ${counts.length}개 수 × ${widths.length}폭 (고치기 전 규칙 실패 ${before.fails.length}건)`);
} finally {
  await browser.close();
}
