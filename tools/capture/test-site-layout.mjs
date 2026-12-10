// 샘플 사이트 화면 구성 판정을 고정 HTML 로 시험한다: 「제목 순서」의 절 안 글 제목, 앱 틀에서의 「제목 되풀이」(본문 칸 쪽 제목·상세 상태 줄 배지),
// 「나란한 절 윗선」, 「오류 요약 순서」. 판정마다 걸려야 할 쪽(양성)과 걸리지 않아야 할 쪽(음성)을 둘 다 띄운다.
// 빌드된 tokens.css · components/bundle.css · components/bundle.js 를 쓴다(cherrie-prose--nested · cherrie-grid--align-heads · FormLayout 요약 정렬이 거기 있다).
//   node tools/capture/test-site-layout.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { auditPage, PAGE_GATES, PAGE_WARNINGS } from './audit.mjs';
import { loadLayoutTokens } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokensCss = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const bundleCss = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const bundleJs = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const { spacing } = await loadLayoutTokens(root);
assert(PAGE_GATES.includes('제목 순서'));
for (const n of ['제목 되풀이', '나란한 절 윗선', '오류 요약 순서']) assert(PAGE_WARNINGS.includes(n), `${n} 이 PAGE_WARNINGS 에 없다`);

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
async function load(body, { width = 1200 } = {}) {
  await page.setViewportSize({ width, height: 900 });
  await page.setContent(`<!doctype html><html lang="ko" data-density="compact"><head><meta charset="utf-8"><style>${tokensCss}\n${bundleCss}\nbody{font-family:Arial}</style></head><body class="cherrie-root">${body}</body></html>`);
}
const audit = only => page.evaluate(auditPage, { spacing, only });
async function run(body, only, opts) { await load(body, opts); return audit(only); }
const hits = (r, c) => r.warnings.filter(w => w.category === c);
const yes = (r, c, why) => assert(hits(r, c).length > 0, `${c} 가 걸려야 한다: ${why}`);
const no = (r, c, why) => assert.deepEqual(hits(r, c).map(w => w.message), [], `${c} 가 걸리면 안 된다: ${why}`);

// 앱 틀: 상단 막대 h1 은 상표·맥락이고 본문 칸의 h2 가 쪽 제목이다
const shell = inner => `<div class="cherrie-app-shell"><div class="cherrie-app-shell__grid"><header class="cherrie-app-shell__top"><h1 class="cherrie-app-shell__title">한마당</h1></header><main class="cherrie-app-shell__main" id="main"><div class="cherrie-page">${inner}</div></main></div></div>`;
const heading = (t, d = '') => `<div class="cherrie-heading-group"><h2 class="cherrie-heading cherrie-heading--1">${t}</h2>${d ? `<p class="cherrie-heading__desc">${d}</p>` : ''}</div>`;
const empty = (t, mod = '') => `<section class="cherrie-empty ${mod}"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="tray"></i></div><h3 class="cherrie-empty__title">${t}</h3><p class="cherrie-empty__text">설명 한 줄</p></section>`;
const section = (title, body, { desc = '', action = '', cls = '' } = {}) => `<section class="cherrie-section ${cls}"><div class="cherrie-section__header"><div class="cherrie-section__heading"><div class="cherrie-section__titleline"><h3 class="cherrie-section__title">${title}</h3></div>${desc ? `<p class="cherrie-section__desc">${desc}</p>` : ''}</div>${action ? `<div class="cherrie-section__actions">${action}</div>` : ''}</div>${body}</section>`;
const list = n => `<ul class="cherrie-list cherrie-list--divided cherrie-list--card">${Array.from({ length: n }, (_, i) => `<li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">항목 ${i + 1}</span></span></div></li>`).join('')}</ul>`;

try {
  // ── 제목 순서: 절 제목 ≥ 절 안 글 제목 ──
  const md = '<h3>무엇이 문제인가</h3><p>결제 화면에서 돌아오면 장바구니가 다시 열린다.</p><h3>재현 순서</h3><ol><li>결제 화면을 연다.</li></ol>';
  let r = await run(shell(heading('이슈') + section('설명', `<div class="cherrie-prose">${md}</div>`)), ['제목 순서']);
  yes(r, '제목 순서', '절 「설명」 안 읽는 글 제목(### )이 절 제목보다 크다');
  r = await run(shell(heading('이슈') + section('설명', `<div class="cherrie-prose cherrie-prose--nested">${md}</div>`)), ['제목 순서']);
  no(r, '제목 순서', 'cherrie-prose--nested 는 글 안 제목을 label 크기로 낮춘다');
  r = await run(shell(heading('이슈') + section('설명', `<div class="cherrie-prose cherrie-prose--nested">${md}</div>`)), ['제목 순서']);
  const sizes = await page.evaluate(() => [parseFloat(getComputedStyle(document.querySelector('.cherrie-section__title')).fontSize), parseFloat(getComputedStyle(document.querySelector('.cherrie-prose h3')).fontSize)]);
  assert(sizes[1] <= sizes[0], `--nested 제목 ${sizes[1]}px ≤ 절 제목 ${sizes[0]}px`);
  r = await run(shell(heading('이슈') + section('설명', '<div><h4 class="app-sub" style="font-size:15px;font-weight:800">무엇이 문제인가</h4></div>')), ['제목 순서']);
  const t = await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.cherrie-section__title')).fontSize));
  if (t === 15) yes(r, '제목 순서', '같은 크기인데 더 굵은 절 안 제목');
  r = await run(shell(heading('이슈') + section('관련 글', '<article class="cherrie-card"><div class="cherrie-card__body"><h4 class="cherrie-card__title">카드 제목</h4><div class="cherrie-prose"><h3>카드 안 글 제목</h3><p>본문</p></div></div></article>')), ['제목 순서']);
  no(r, '제목 순서', '절 안 카드 제목은 카드 단계라 따로 본다');
  r = await run(shell(heading('이슈') + section('바깥', section('안쪽 절', list(1)))), ['제목 순서']);
  no(r, '제목 순서', '안쪽 절 제목은 그 절이 따로 본다');

  // ── 제목 되풀이: 앱 틀 ──
  r = await run(shell(heading('첫 주문을 기다리고 있습니다', '상점을 연 지 3일 됐습니다') + empty('아직 주문이 없습니다')), ['제목 되풀이']);
  yes(r, '제목 되풀이', '앱 틀 본문의 쪽 제목(h2)이 상태 문장이다 — 상단 막대 h1 이 아니라 이것을 쪽 제목으로 본다');
  assert(hits(r, '제목 되풀이')[0].message.includes('쪽의 제목'), '절 제목이 아니라 쪽 제목으로 센다: ' + hits(r, '제목 되풀이')[0].message);
  r = await run(shell(heading('이번 달', '12월 거래가 아직 없습니다') + empty('아직 적은 거래가 없습니다')), ['제목 되풀이']);
  yes(r, '제목 되풀이', '앱 틀 쪽 머리 설명(cherrie-heading__desc)과 빈 상태가 둘 다 「없다」를 말한다');
  r = await run(shell(heading('오늘 현황', '상점을 연 지 3일 됐습니다. 주문이 들어오면 이 화면에 출고할 주문과 매출이 보입니다') + empty('아직 주문이 없습니다')), ['제목 되풀이']);
  no(r, '제목 되풀이', '앱 틀 쪽 제목이 화면 이름이면 통과');
  r = await run(shell(empty('주문을 불러오지 못했습니다', 'cherrie-empty--danger')), ['제목 되풀이']);
  yes(r, '제목 되풀이', '앱 틀 오류 상태가 쪽 머리를 지웠다(상단 막대 h1 만 남음)');
  r = await run(shell(`<div class="cherrie-stack cherrie-stack--section">${heading('오늘 현황')}${empty('주문을 불러오지 못했습니다', 'cherrie-empty--danger')}</div>`), ['제목 되풀이']);
  no(r, '제목 되풀이', '앱 틀 오류 상태가 쪽 제목을 남겼다');
  const detail = title => shell(heading('주문') + `<div class="app-detail"><div class="app-detail__status"><span class="cherrie-badge cherrie-badge--danger"><span class="cherrie-badge__dot"></span>주소 확인 필요</span><span>12-04 11:58 주문</span></div><div class="cherrie-alert cherrie-alert--danger"><div class="cherrie-alert__body"><div class="cherrie-alert__title">${title}</div></div></div></div>`);
  r = await run(detail('주소 확인 필요'), ['제목 되풀이']);
  yes(r, '제목 되풀이', '상세 맨 위 상태 줄 배지와 바로 아래 알림 제목이 같은 말이다');
  r = await run(detail('주소를 고쳐 다시 보내세요'), ['제목 되풀이']);
  no(r, '제목 되풀이', '알림 제목이 다음 할 일을 말한다');
  r = await run(shell(heading('주문') + `<ul class="cherrie-list">${['주소 확인 필요', '입금 대기'].map(b => `<li><span class="cherrie-badge">${b}</span></li>`).join('')}</ul><div class="cherrie-alert"><div class="cherrie-alert__body"><div class="cherrie-alert__title">주소 확인 필요 주문이 있습니다</div></div></div>`), ['제목 되풀이']);
  no(r, '제목 되풀이', '앞 목록 행의 배지는 머리 배지가 아니다');

  // ── 나란한 절 윗선 ──
  const two = cls => `<div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top ${cls}">${section('오래 기다린 출고 준비 주문', list(3), { cls: 'cherrie-grid__span-7', desc: '오래된 순서입니다. 결제 뒤 2일이 지난 주문은 경과 시간을 경고색으로 표시합니다. 위에서부터 포장합니다. 두 줄이 되도록 길게 씁니다.', action: '<a class="cherrie-btn cherrie-btn--secondary" href="#">모두 보기</a>' })}${section('많이 팔린 상품', list(3), { cls: 'cherrie-grid__span-5', desc: '최근 30일' })}</div>`;
  r = await run(shell(heading('오늘 현황') + two('')), ['나란한 절 윗선']);
  yes(r, '나란한 절 윗선', '머리 높이가 달라 두 목록 상자의 윗선이 계단이다');
  r = await run(shell(heading('오늘 현황') + two('cherrie-grid--align-heads')), ['나란한 절 윗선']);
  no(r, '나란한 절 윗선', 'cherrie-grid--align-heads 가 머리 행을 함께 써 본문 윗선이 같다');
  const tops = await page.evaluate(() => [...document.querySelectorAll('.cherrie-grid > .cherrie-section > .cherrie-list')].map(l => Math.round(l.getBoundingClientRect().top)));
  assert.equal(tops[0], tops[1], `align-heads 본문 윗선 ${tops}`);
  const gap = await page.evaluate(() => { const s = document.querySelector('.cherrie-grid > .cherrie-section:nth-child(2)'); return Math.round(s.querySelector('.cherrie-list').getBoundingClientRect().top - s.querySelector('.cherrie-section__header').getBoundingClientRect().bottom); });
  assert(gap >= 12, `짧은 머리 아래도 본문까지 gap-block 이상이 빈다(${gap})`);
  // 본문 행 높이는 긴 쪽이 정한다. 짧은 쪽 상자가 그 높이로 늘어나면(예전 stretch) 상자 아래가 빈다
  const uneven = stretch => `<div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top cherrie-grid--align-heads">${section('출고 준비', list(8), { cls: 'cherrie-grid__span-7', action: '<a class="cherrie-btn cherrie-btn--secondary" href="#">모두 보기</a>' })}${section('많이 팔린 상품', list(3).replace('<ul class="cherrie-list', `<ul${stretch ? ' style="align-self:stretch"' : ''} class="cherrie-list`), { cls: 'cherrie-grid__span-5', desc: '최근 30일' })}</div>`;
  r = await run(shell(heading('오늘 현황') + uneven(true)), ['나란한 절 윗선']);
  yes(r, '나란한 절 윗선', '짧은 목록 상자가 긴 쪽 높이로 늘어나 아래가 빈다');
  assert(hits(r, '나란한 절 윗선').some(w => w.message.includes('내용보다')), '늘어난 상자를 「내용보다 길다」로 센다');
  r = await run(shell(heading('오늘 현황') + uneven(false)), ['나란한 절 윗선']);
  no(r, '나란한 절 윗선', 'align-heads 의 본문은 제 내용 높이에서 끝난다');
  const ends = await page.evaluate(() => { const ul = document.querySelectorAll('.cherrie-grid > .cherrie-section > .cherrie-list')[1]; return Math.round(ul.getBoundingClientRect().bottom - ul.lastElementChild.getBoundingClientRect().bottom); });
  assert(ends <= 8, `짧은 목록 상자 아래 빈 높이 ${ends}px`);
  r = await run(shell(heading('오늘 현황') + two('cherrie-grid--align-heads')), ['나란한 절 윗선'], { width: 700 });
  no(r, '나란한 절 윗선', '한 열로 접히면 나란한 절이 없다');
  const stacked = await page.evaluate(() => { const [a, b] = document.querySelectorAll('.cherrie-grid > .cherrie-section'); return Math.round(b.getBoundingClientRect().top - a.getBoundingClientRect().bottom); });
  assert(stacked >= 24, `700px 에서 쌓인 두 절 사이는 gap-section(${stacked})`);

  // ── 오류 요약 순서 ──
  const form = order => `<main class="cherrie-page"><form class="cherrie-form-layout" data-cherrie="form-layout" novalidate><div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1"><div class="cherrie-alert__body"><div class="cherrie-alert__title">입력을 확인해 주세요</div><ul class="cherrie-form-layout__errors">${order.map(id => `<li><a href="#${id}">${id} 칸을 고쳐 주세요</a></li>`).join('')}</ul></div></div>${['a', 'b', 'c'].map(id => `<div class="cherrie-field"><label class="cherrie-field__label" for="${id}">${id}</label><input class="cherrie-input" id="${id}"></div>`).join('')}</form></main>`;
  r = await run(form(['a', 'c', 'b']), ['오류 요약 순서']);
  yes(r, '오류 요약 순서', '요약이 a → c → b 로 칸 순서와 다르다');
  r = await run(form(['a', 'b', 'c']), ['오류 요약 순서']);
  no(r, '오류 요약 순서', '요약이 칸 순서다');
  // FormLayout.showSummary 는 넘겨받은 순서와 상관없이 칸의 문서 순서로 적는다
  await load(form([]));
  await page.addScriptTag({ content: bundleJs });
  await page.evaluate(() => Cherrie.formLayout.showSummary(document.querySelector('form'), [{ id: 'c', message: 'c' }, { id: 'zz', message: '없는 칸' }, { id: 'a', message: 'a' }, { id: 'b', message: 'b' }]));
  const order = await page.evaluate(() => [...document.querySelectorAll('.cherrie-form-layout__errors a')].map(a => a.getAttribute('href')));
  assert.deepEqual(order, ['#a', '#b', '#c', '#zz'], 'showSummary 가 문서 순서로 줄 세우고 없는 칸은 맨 뒤');
  no(await audit(['오류 요약 순서']), '오류 요약 순서', 'showSummary 로 채운 요약');

  console.log('test-site-layout: 제목 순서 양성 2·음성 3, 제목 되풀이 양성 4·음성 4, 나란한 절 윗선 양성 2·음성 3, 오류 요약 순서 양성 1·음성 2와 showSummary 정렬 통과');
} finally {
  await browser.close();
}
