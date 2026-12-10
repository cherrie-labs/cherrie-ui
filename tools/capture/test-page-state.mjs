// 상태 화면·쪽 틀 판정 셋(「제목 되풀이」·「바닥글 위치」·「그림 틀 빈칸」)과 가운데 한 열 쪽(data-width="narrow")의 「상표와 쪽 제목」을 고정 HTML 로 시험한다.
// 판정마다 걸려야 할 쪽(양성)과 걸리지 않아야 할 쪽(음성)을 둘 다 띄운다. 빌드된 tokens.css · components/bundle.css 를 쓴다(쪽 틀 세로 flex 가 bundle 에 있다).
//   node tools/capture/test-page-state.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditPage, PAGE_WARNINGS } from './audit.mjs';
import { loadLayoutTokens } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokensCss = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const bundleCss = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const { spacing } = await loadLayoutTokens(root);
const NAMES = ['제목 되풀이', '바닥글 위치', '그림 틀 빈칸'];
for (const n of NAMES) assert(PAGE_WARNINGS.includes(n), `${n} 이 PAGE_WARNINGS 에 없다`);

const browser = await launchBrowser();
const page = await browser.newPage();
async function run(body, { width = 1200, css = '' } = {}) {
  await page.setViewportSize({ width, height: 900 });
  await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><meta charset="utf-8"><style>${tokensCss}\n${bundleCss}\nbody{font-family:Arial}${css}</style></head><body class="cherrie-root">${body}</body></html>`);
  await page.evaluate(() => Promise.all([...document.images].map(i => i.decode().catch(() => {}))));
  return page.evaluate(auditPage, { spacing, only: [...NAMES, '상표와 쪽 제목'] });
}
const hits = (r, category) => r.warnings.filter(w => w.category === category);
const yes = (r, category, why) => assert(hits(r, category).length > 0, `${category} 가 걸려야 한다: ${why}`);
const no = (r, category, why) => assert.deepEqual(hits(r, category).map(w => w.message), [], `${category} 가 걸리면 안 된다: ${why}`);

const nav = `<header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" href="#">상표</a></div></header>`;
const head = (title, desc = '') => `<header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">${title}</h1></div>${desc ? `<p class="cherrie-page-header__desc">${desc}</p>` : ''}</header>`;
const empty = (title, text = '설명 한 줄', mod = '') => `<section class="cherrie-empty ${mod}"><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="tray"></i></div><h2 class="cherrie-empty__title">${title}</h2><p class="cherrie-empty__text">${text}</p></section>`;
const foot = `<footer id="foot" style="padding:24px;border-top:1px solid">바닥글</footer>`;
// 1×1 이 아닌 가로로 긴 그림(4:1). 4:3 틀 안에서 비율이 다르다
const wide = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="100"><rect width="400" height="100" fill="#888"/></svg>');

try {
  // ── 제목 되풀이 ──
  let r = await run(`${nav}<main class="cherrie-page">${head('주문')}${empty('아직 주문이 없습니다')}</main>`);
  no(r, '제목 되풀이', '정상 쪽 머리(「주문」) + 목록 자리 빈 상태는 규칙대로다');
  r = await run(`${nav}<main class="cherrie-page">${head('아직 올린 글이 없습니다')}${empty('첫 글을 준비하고 있습니다')}</main>`);
  yes(r, '제목 되풀이', '쪽 제목이 상태 문장이다');
  r = await run(`${nav}<main class="cherrie-page">${head('가계부', '12월 거래가 아직 없습니다. 오늘 쓴 돈부터 적어 보세요')}${empty('아직 적은 거래가 없습니다')}</main>`);
  yes(r, '제목 되풀이', '쪽 머리 설명과 빈 상태 제목이 「거래」·「없음」을 나눈다');
  r = await run(`${nav}<main class="cherrie-page">${head('공방 찾기', '아직 예약을 받는 공방이 없습니다')}${empty('아직 열린 수업이 없습니다')}</main>`);
  yes(r, '제목 되풀이', '쪽 머리 설명과 빈 상태가 둘 다 「없다」를 말한다');
  r = await run(`${nav}<main class="cherrie-page">${head('공방 찾기', '동네 공방의 수업과 작업실을 날짜로 찾습니다')}${empty('아직 열린 수업이 없습니다')}</main>`);
  no(r, '제목 되풀이', '쪽 머리 설명이 정상 화면 설명이면 통과');
  r = await run(`${nav}<main class="cherrie-page">${head('예약')}<section class="cherrie-section"><div class="cherrie-section__header"><h2 class="cherrie-section__title">예약할 수 있는 곳이 없습니다</h2></div>${empty('3명이 들어갈 빈자리가 없습니다')}</section></main>`);
  yes(r, '제목 되풀이', '절 제목과 빈 상태가 둘 다 「없다」를 말한다');
  r = await run(`${nav}<main class="cherrie-page">${head('예약')}<section class="cherrie-section"><div class="cherrie-section__header"><h2 class="cherrie-section__title">결과</h2></div>${empty('3명이 들어갈 빈자리가 없습니다')}</section></main>`);
  no(r, '제목 되풀이', '절 제목이 이름이면 통과');
  r = await run(`${nav}<main class="cherrie-page">${head('손님 차례가 되면 문자로 부릅니다')}<div class="cherrie-card">${empty('아직 대기 손님이 없습니다', '설명', 'cherrie-empty--compact')}</div></main>`);
  no(r, '제목 되풀이', '카드 안 작은 빈 상태(제품 화면 견본)는 쪽 머리와 견주지 않는다');
  r = await run(`${nav}<main class="cherrie-page">${head('오늘 현황')}<section class="cherrie-section"><div class="cherrie-section__header"><h2 class="cherrie-section__title">오래 기다린 출고 준비 주문</h2></div>${empty('출고 준비 주문을 모두 보냈습니다')}</section></main>`);
  no(r, '제목 되풀이', '이름인 절 제목은 빈 상태와 낱말을 나눠도 통과');
  r = await run(`${nav}<main class="cherrie-page">${head('옛날 시장 골목을 흑백으로 찍어 봤어요')}<p>본문</p><section class="cherrie-section"><div class="cherrie-section__header"><h2 class="cherrie-section__title">댓글</h2></div>${empty('첫 댓글을 남겨 주세요')}</section></main>`);
  no(r, '제목 되풀이', '글 제목이 문장이어도 댓글 절의 빈 상태는 쪽 머리와 견주지 않는다');
  r = await run(`${nav}<main class="cherrie-page"><div class="cherrie-page__body">${empty('글을 불러오지 못했습니다', '잠시 뒤 다시 시도해 주세요', 'cherrie-empty--danger')}</div></main>`);
  yes(r, '제목 되풀이', '오류 상태가 쪽 머리를 통째로 지웠다');
  r = await run(`${nav}<main class="cherrie-page"><section class="cherrie-empty"><h1 class="cherrie-empty__title">쪽을 찾을 수 없습니다</h1><p class="cherrie-empty__text">주소를 확인해 주세요</p></section></main>`);
  no(r, '제목 되풀이', '쪽 전체가 상태인 화면(404)은 뺀다');
  r = await run(`${nav}<main class="cherrie-page"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">주문 1024</h1><span class="cherrie-badge">주소 확인 필요</span></div></header><div class="cherrie-alert"><div class="cherrie-alert__body"><div class="cherrie-alert__title">주소 확인 필요</div></div></div></main>`);
  yes(r, '제목 되풀이', '머리 배지와 알림 제목이 같은 말이다');
  r = await run(`${nav}<main class="cherrie-page"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">주문 1024</h1><span class="cherrie-badge">주소 확인 필요</span></div></header><div class="cherrie-alert"><div class="cherrie-alert__body"><div class="cherrie-alert__title">배송지를 고쳐 다시 보내세요</div></div></div></main>`);
  no(r, '제목 되풀이', '알림 제목이 다음 할 일을 말하면 통과');

  // ── 바닥글 위치 ──
  r = await run(`${nav}<main class="cherrie-page">${head('주문')}${empty('아직 주문이 없습니다')}</main>${foot}`);
  no(r, '바닥글 위치', '공용 쪽 틀(body 세로 flex)이 짧은 쪽의 바닥글을 화면 아래에 붙인다');
  assert(Math.abs(await page.evaluate(() => document.getElementById('foot').getBoundingClientRect().bottom) - 900) <= 1, '바닥글 아래 끝 = 창 높이');
  r = await run(`${nav}<main class="cherrie-page">${head('주문')}${empty('아직 주문이 없습니다')}</main>${foot}`, { css: 'body.cherrie-root{display:block;min-height:0}' });
  yes(r, '바닥글 위치', '쪽 틀이 세로 flex 가 아니면 바닥글이 화면 중간에 뜬다');
  r = await run(`${nav}<main class="cherrie-page">${head('주문')}<div style="height:2000px"></div></main>${foot}`, { css: 'body.cherrie-root{display:block;min-height:0}' });
  no(r, '바닥글 위치', '쪽이 창보다 길면 보지 않는다');
  r = await run(`<div class="cherrie-app-shell"><div class="cherrie-app-shell__grid"><main class="cherrie-app-shell__main"><div class="cherrie-page">${head('주문')}</div></main></div></div>`);
  no(r, '바닥글 위치', '앱 틀은 본문 칸이 스크롤하므로 뺀다');
  r = await run(`${nav}<div class="cherrie-page-shell"><nav class="cherrie-page-shell__nav"></nav><main class="cherrie-page">${head('시작')}</main></div>${foot}`);
  no(r, '바닥글 위치', '왼쪽 탐색 틀도 남는 높이를 받는다');

  // ── 그림 틀 빈칸 ──
  r = await run(`${nav}<main class="cherrie-page">${head('글')}<div class="cherrie-prose"><figure><div class="cherrie-aspect cherrie-aspect--4-3"><img src="${wide}" alt=""></div></figure></div></main>`);
  no(r, '그림 틀 빈칸', '글 본문(cherrie-prose) 안 그림 틀도 사진이 틀을 채운다(prose 의 height: auto 가 덮지 않는다)');
  r = await run(`${nav}<main class="cherrie-page">${head('글')}<figure><div class="cherrie-aspect cherrie-aspect--4-3"><img id="short" src="${wide}" alt="" style="position:static;height:auto"></div></figure></main>`);
  yes(r, '그림 틀 빈칸', '사진 높이가 틀보다 낮아 아래가 빈다');
  r = await run(`${nav}<main class="cherrie-page">${head('글')}<figure><div class="cherrie-aspect cherrie-aspect--4-3"><img src="${wide}" alt="" style="object-fit:contain"></div></figure></main>`);
  yes(r, '그림 틀 빈칸', 'contain 이라 비율이 다른 사진 위아래에 띠가 남는다');
  r = await run(`${nav}<main class="cherrie-page">${head('글')}<figure><div class="cherrie-aspect cherrie-aspect--4-3"><img src="${wide}" alt="" style="object-fit:fill"></div></figure></main>`);
  yes(r, '그림 틀 빈칸', 'fill 이라 사진이 늘어난다');
  r = await run(`${nav}<main class="cherrie-page">${head('글')}<p><img src="${wide}" alt="" width="400" height="100"></p></main>`);
  no(r, '그림 틀 빈칸', '비율 틀 밖의 사진은 보지 않는다');

  // ── 가운데 한 열(data-width="narrow")의 상표와 쪽 제목 ──
  const form = `<form class="cherrie-form-layout"><div class="cherrie-field"><label class="cherrie-field__label" for="a">이름</label><input class="cherrie-input" id="a"></div></form>`;
  for (const width of [1200, 1440, 2560]) {
    r = await run(`${nav}<main class="cherrie-page" data-frame="read" data-width="narrow">${head('글쓰기')}<div class="cherrie-page__body">${form}</div></main>`, { width });
    no(r, '상표와 쪽 제목', `${width}px 가운데 한 열은 상표 대신 좌우 여백이 같은지 본다`);
    const g = await page.evaluate(() => { const p = document.querySelector('.cherrie-page'), s = getComputedStyle(p), pr = p.getBoundingClientRect(), c = p.querySelector('.cherrie-page-header').getBoundingClientRect(), m = parseFloat(getComputedStyle(p).getPropertyValue('--cherrie-measure')) || 0; return { l: c.left - pr.left - parseFloat(s.paddingLeft), r: pr.right - parseFloat(s.paddingRight) - c.right, w: c.width }; });
    assert(Math.abs(g.l - g.r) <= 1 && g.l > 0, `${width}px: 한 열이 가운데에 있다 ${JSON.stringify(g)}`);
  }
  r = await run(`${nav}<main class="cherrie-page" data-width="narrow">${head('새 프로젝트')}${form}</main>`, { width: 1200, css: '.cherrie-page[data-width="narrow"]{justify-content:start}' });
  yes(r, '상표와 쪽 제목', '가운데 한 열이 한쪽에 붙으면 걸린다');
  r = await run(`${nav}<main class="cherrie-page" data-width="narrow">${head('새 프로젝트')}${form}</main>`, { width: 390 });
  no(r, '상표와 쪽 제목', '좁은 폭에서는 한 열이 쪽 폭을 다 쓴다');

  console.log('test-page-state: 제목 되풀이 양성 6·음성 8, 바닥글 위치 양성 1·음성 4, 그림 틀 빈칸 양성 3·음성 2, 가운데 한 열 양성 1·음성 4 통과');
} finally {
  await browser.close();
}
