// auditPage(쪽 단위 검사)의 관문 열다섯을 고정 HTML 로 시험한다. 판정마다 걸려야 할 쪽과 걸리지 않아야 할 쪽을 둘 다 띄운다.
//   node tools/capture/test-page.mjs
// 빌드된 tokens.css · components/bundle.css 를 쓴다(탐침이 역할 값을 읽어야 하므로).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';
import { auditPage, PAGE_GATES, PAGE_WARNINGS } from './audit.mjs';
import { loadLayoutTokens, bundleClasses, componentReadmes } from './layout-tokens.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const tokensCss = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const bundleCss = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const { spacing } = await loadLayoutTokens(root);
const bundleJs = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const options = { spacing, classes: bundleClasses(bundleCss, bundleJs, await componentReadmes(root)) };

// 아는 클래스: CSS 선택자, 부품 스크립트가 넣는 이름, README 마크업 견본. 스크립트의 잘린 조각과 README 산문 속 이름은 넣지 않는다
{
  const k = bundleClasses('.cherrie-card{}', 'el.className = "cherrie-code-block__copy-label"; x = `cherrie-tag--${tone}`;', ['뿌리는 `cherrie-prose-only`다.\n```html\n<nav class="cherrie-breadcrumb x" aria-label="경로"></nav>\n```']);
  assert.deepEqual(k, ['cherrie-breadcrumb', 'cherrie-card', 'cherrie-code-block__copy-label']);
  for (const c of ['cherrie-breadcrumb', 'cherrie-command-palette__empty-actions', 'cherrie-example__copy', 'cherrie-do-dont__item--do']) assert(options.classes.includes(c), c);
  assert(!options.classes.includes('cherrie-stack--48'));
}

const browser = await launchBrowser();
const page = await browser.newPage();
async function run(body, { width = 1200, html = 'lang="ko" data-density="regular"', css = '' } = {}) {
  await page.setViewportSize({ width, height: 900 });
  await page.setContent(`<!doctype html><html ${html}><head><meta charset="utf-8"><style>${tokensCss}\n${bundleCss}\nbody{margin:0;font-family:Arial} main > p, .cherrie-section > p{margin:0}${css}</style></head><body class="cherrie-root">${body}</body></html>`);
  const result = await page.evaluate(auditPage, options);
  // 관문 열다섯과 이유 없는 건너뛰기만 gate: true(capture.mjs 가 샘플에서 실패로 센다). 나머지 판정은 끝까지 경고다
  for (const w of result.warnings) assert.equal(w.gate, PAGE_GATES.includes(w.category) || w.category === '건너뛰기 이유 없음', `${w.category} 의 gate`);
  seen.push(...result.warnings.filter(w => w.gate).map(w => w.category));
  return result;
}
const seen = [];
const hits = (result, category, id) => result.warnings.filter(w => w.category === category && (!id || w.selector.includes('#' + id)));
const has = (result, category, id) => hits(result, category, id).length > 0;
const none = (result, category) => assert.deepEqual(hits(result, category).map(w => w.message), [], category);

// TopNav 사이트의 바른 쪽: 상표 x = 쪽 제목 x, 절 두 개
const topNav = `<header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" id="brand" href="#">상표</a></div></header>`;
const goodPage = `${topNav}
<main class="cherrie-page" id="page">
  <header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="title">주문</h1></div><p class="cherrie-page-header__desc">설명</p></header>
  <section class="cherrie-section" id="s1"><div class="cherrie-section__header"><h2 class="cherrie-section__title">첫 절</h2></div><p>본문 한 줄</p><p>본문 둘째 덩어리</p></section>
  <section class="cherrie-section" id="s2"><div class="cherrie-section__header"><h2 class="cherrie-section__title">둘째 절</h2></div><p>본문</p></section>
</main>`;

try {
  // 판정 이름: 브라우저 안 목록과 내보낸 목록이 같다
  let r = await run(goodPage);
  assert.deepEqual(r.gates, PAGE_GATES);
  assert.equal(PAGE_GATES.length, 15);
  for (const name of [...PAGE_GATES, ...PAGE_WARNINGS]) assert(name in r.checked, `판정 ${name} 이 돌지 않았다`);
  // 바른 쪽은 관문 열다섯에 걸리지 않는다
  assert.deepEqual(r.warnings.filter(w => w.gate).map(w => `${w.category}: ${w.message}`), []);

  // 1. 밀도 속성과 섬
  r = await run(goodPage, { html: 'lang="ko"' });
  assert(r.warnings.some(w => w.category === '밀도 속성과 섬' && w.tag === 'html'), '<html> 에 data-density 가 없으면 경고');
  r = await run(`${goodPage}<div data-density="compact" id="bare">맨 상자</div><div class="cherrie-card" data-density="compact" id="boxed">카드</div>`);
  assert(has(r, '밀도 속성과 섬', 'bare')); assert(!has(r, '밀도 속성과 섬', 'boxed'));
  r = await run(`<main class="cherrie-page"><form id="loose"><input class="cherrie-input"><input class="cherrie-input"><button class="cherrie-btn">보내기</button></form>
    <div class="cherrie-card" data-density="regular"><form id="island"><input class="cherrie-input"><input class="cherrie-input"><button class="cherrie-btn">보내기</button></form></div>
    <form id="search"><input class="cherrie-input"><button class="cherrie-btn">찾기</button></form></main>`, { html: 'lang="ko" data-density="spacious"' });
  assert(has(r, '밀도 속성과 섬', 'loose')); assert(!has(r, '밀도 속성과 섬', 'island')); assert(!has(r, '밀도 속성과 섬', 'search'));

  // 2. 상표와 쪽 제목 — 겉 틀 셋
  r = await run(goodPage); none(r, '상표와 쪽 제목');
  r = await run(goodPage, { css: '#page{padding-left:150px}' });
  assert(has(r, '상표와 쪽 제목', 'title'), 'TopNav: 쪽 제목이 상표에서 어긋나면 경고');
  const appShell = itemPad => `<div class="cherrie-app-shell"><div class="cherrie-app-shell__grid"><div class="cherrie-app-shell__side"><nav class="cherrie-sidebar"><p class="cherrie-sidebar__brand" id="sbrand">상표</p><ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="#" ${itemPad ? `style="padding-left:${itemPad}px"` : ''}><span class="cherrie-sidebar__label">주문</span></a></li></ul></nav></div><header class="cherrie-app-shell__top"></header><main class="cherrie-app-shell__main"><div class="cherrie-page"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h2 class="cherrie-page-header__title">주문</h2></div></header></div></main></div></div>`;
  r = await run(appShell()); none(r, '상표와 쪽 제목');
  r = await run(appShell(30)); assert(has(r, '상표와 쪽 제목', 'sbrand'), 'AppShell: 상표 x ≠ 사이드 항목 안쪽 x');
  const shell = pad => `<header class="cherrie-top-nav cherrie-top-nav--full"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" id="pbrand" href="#">상표</a></div></header><div class="cherrie-page-shell"><nav class="cherrie-page-shell__nav"><div class="cherrie-sidebar"><ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="#" ${pad ? `style="padding-left:${pad}px"` : ''}><span class="cherrie-sidebar__label">시작</span></a></li></ul></div></nav><main class="cherrie-page"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">시작</h1></div></header></main></div>`;
  r = await run(shell()); none(r, '상표와 쪽 제목');
  r = await run(shell(28)); assert(has(r, '상표와 쪽 제목', 'pbrand'), 'cherrie-page-shell: 상표 x ≠ 탐색 항목 안쪽 x');
  // 「상징 + 이름」 상표: 시작선은 글자가 아니라 상징 svg 의 왼쪽 끝이다(글자는 상징 24 + 사이 8 만큼 뒤에 선다)
  const mark = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style="display:block;flex:none"><rect width="24" height="24" fill="currentColor"/></svg>';
  const withMark = (html, id) => html.replace(`id="${id}" href="#">상표<`, `id="${id}" href="#" style="display:inline-flex;align-items:center;gap:8px">${mark}<span>상표</span><`);
  const markPage = withMark(goodPage, 'brand');
  r = await run(markPage); none(r, '상표와 쪽 제목');
  r = await run(markPage, { css: '#title{margin-left:32px}' });
  assert(has(r, '상표와 쪽 제목', 'title'), 'TopNav: 쪽 제목이 상징 대신 상표 글자에 맞으면 경고');
  r = await run(withMark(shell(), 'pbrand')); none(r, '상표와 쪽 제목');
  r = await run(withMark(shell(44), 'pbrand')); assert(has(r, '상표와 쪽 제목', 'pbrand'), 'cherrie-page-shell: 탐색 항목이 상징 대신 상표 글자에 맞으면 경고');
  const sideMark = pad => appShell(pad).replace('id="sbrand">상표<', `id="sbrand" style="display:flex;align-items:center;gap:8px">${mark}<span>상표</span><`);
  r = await run(sideMark()); none(r, '상표와 쪽 제목');
  r = await run(sideMark(44)); assert(has(r, '상표와 쪽 제목', 'sbrand'), 'AppShell: 사이드 항목이 상징 대신 상표 글자에 맞으면 경고');
  // 탐색이 서랍으로 간 폭(768px 미만)에서는 상표가 메뉴 단추 뒤에 서므로 판정하지 않는다(앱 틀 서랍 폭과 같다)
  r = await run(shell(28).replace('<a class="cherrie-top-nav__brand"', '<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" aria-label="메뉴">≡</button><a class="cherrie-top-nav__brand"'), { width: 390 }); none(r, '상표와 쪽 제목');

  // 2-2. 사이드바 간격 — 왼쪽 탐색 틀의 사이드바. 바른 것: 기본값(알약 12 안쪽, 묶음 사이 24). 걸리는 것: 옛 여백 24(알약이 떠 보임),
  //      묶음 사이 16(항목 사이와 거의 같음), 묶음마다 다른 간격, 빈 묶음 제목
  const side = (groups, css = '') => `<header class="cherrie-top-nav cherrie-top-nav--full"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" href="#">상표</a></div></header><div class="cherrie-page-shell"><nav class="cherrie-page-shell__nav"><div class="cherrie-sidebar" id="sb" style="${css}">${groups}</div></nav><main class="cherrie-page"><h1 class="cherrie-page-header__title">제목</h1></main></div>`;
  const grp = (title, n, id = '') => `<div class="cherrie-sidebar__group"${id ? ` id="${id}"` : ''}>${title == null ? '' : `<p class="cherrie-sidebar__group-title" id="${id}t">${title}</p>`}<ul class="cherrie-sidebar__list">${Array.from({ length: n }, (_, i) => `<li><a class="cherrie-sidebar__item" href="#"${i ? '' : ' aria-current="page"'}><span class="cherrie-sidebar__label">항목 ${i + 1}</span></a></li>`).join('')}</ul></div>`;
  const sideOk = grp('시작하기', 3) + grp('기초', 3) + grp(null, 2);
  r = await run(side(sideOk), { width: 1440 }); none(r, '사이드바 간격');
  r = await run(side(sideOk, 'padding-inline:24px;--_item-pad:8px'), { width: 1440 });
  assert(r.warnings.some(w => w.category === '사이드바 간격' && /24px 들어가/.test(w.message)), '알약이 가장자리에서 24px 떠 있으면 걸린다');
  r = await run(side(grp('시작하기', 3) + grp('기초', 3, 'g2') + grp(null, 2), ''), { width: 1440, css: '#sb .cherrie-sidebar__group + .cherrie-sidebar__group{margin-top:0}' });
  assert(r.warnings.some(w => w.category === '사이드바 간격' && /× 1.5/.test(w.message)), '묶음 사이 16 은 항목 사이와 갈리지 않아 걸린다');
  r = await run(side(grp('시작하기', 3) + grp('기초', 3, 'g2') + grp(null, 2, 'g3')), { width: 1440, css: '#g3{margin-top:40px}' });
  assert(r.warnings.some(w => w.category === '사이드바 간격' && /갈린다/.test(w.message)), '묶음마다 간격이 다르면 걸린다');
  r = await run(side(grp('시작하기', 3) + grp('', 2, 'g4')), { width: 1440 });
  assert(has(r, '사이드바 간격', 'g4t'), '빈 묶음 제목이 자리를 차지하면 걸린다');

  // 3. 시작선 수 — 1~7px 어긋남은 경고, 16·24 배수 들여쓰기는 통과
  r = await run(`${topNav}<main class="cherrie-page"><h1 class="cherrie-page-header__title">제목</h1><p>첫 문단</p><p id="nudged" style="margin-left:4px">어긋난 문단</p></main>`);
  assert(has(r, '시작선 수', 'nudged'));
  r = await run(`${topNav}<main class="cherrie-page"><h1 class="cherrie-page-header__title">제목</h1><p>첫 문단</p><p style="margin-left:24px">들여 쓴 문단</p></main>`);
  none(r, '시작선 수');

  // 3-2. 절 안 시작선 — 테두리 없는 덩어리의 글자·앞 표시가 덩어리 왼쪽 끝(= 절 제목 x)에서 시작한다(허용 0.5px)
  const sec = inner => `${topNav}<main class="cherrie-page"><h1 class="cherrie-page-header__title">제목</h1><section class="cherrie-section"><div class="cherrie-section__header"><h2 class="cherrie-section__title">절</h2></div>${inner}</section></main>`;
  const rows = (cls = '', lead = '') => `<ul class="cherrie-list cherrie-list--divided ${cls}" id="lst"><li><div class="cherrie-list__row">${lead}<span class="cherrie-list__body"><span class="cherrie-list__title">디자인 검토</span></span><span class="cherrie-list__meta">오늘</span></div></li><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title">배포 일정</span></span></div></li></ul>`;
  // 바른 것: 상자 밖 구분선 목록, 서랍 본문 안 목록, 묶음 머리, 작은 빈 상태, 밑줄 탭, 아바타·아이콘·앞 표시 없는 행이 섞인 목록
  r = await run(sec(rows()));
  none(r, '절 안 시작선');
  r = await run(sec(`<div class="cherrie-drawer__body">${rows()}</div>`)); none(r, '절 안 시작선');
  r = await run(sec(`<h3 class="cherrie-list__heading" id="hd">이전 알림</h3><div class="cherrie-empty cherrie-empty--compact" id="emp"><div class="cherrie-empty__mark">○</div><p class="cherrie-empty__title">이전 알림이 없습니다</p></div>`)); none(r, '절 안 시작선');
  const tabs = `<div class="cherrie-tabs" data-cherrie="tabs"><div class="cherrie-tabs__list" role="tablist"><button class="cherrie-tabs__tab" role="tab" id="t1" aria-selected="true">개요</button><button class="cherrie-tabs__tab" role="tab" aria-selected="false">활동</button></div></div>`;
  r = await run(sec(tabs)); none(r, '절 안 시작선');
  const mixed = `<ul class="cherrie-list cherrie-list--divided" id="mix"><li><div class="cherrie-list__row"><span class="cherrie-avatar" id="av">서</span><span class="cherrie-list__body"><span class="cherrie-list__title" id="t-av">서연</span></span></div></li><li><div class="cherrie-list__row"><span class="cherrie-list__leading"><svg width="20" height="20"><rect width="20" height="20"/></svg></span><span class="cherrie-list__body"><span class="cherrie-list__title" id="t-ic">새 댓글</span></span></div></li><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title" id="t-no">입금 대기</span></span></div></li></ul>`;
  r = await run(sec(mixed)); none(r, '절 안 시작선');
  // 앞 칸 폭이 목록 단위로 같다: 아바타 행·아이콘 행·앞 표시 없는 행의 제목이 같은 x 다
  {
    const xs = await page.evaluate(() => ['t-av', 't-ic', 't-no'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().left)));
    assert.equal(new Set(xs).size, 1, `앞 칸 폭이 행마다 다르다: ${xs.join(' · ')}`);
  }
  // 테두리 상자(카드 목록·카드·팝오버) 안은 행 여백이 있어도 걸리지 않는다
  r = await run(sec(rows('cherrie-list--card'))); none(r, '절 안 시작선');
  r = await run(sec(`<div class="cherrie-card">${rows()}</div>`)); none(r, '절 안 시작선');
  // 걸릴 것: 행 안쪽 여백이 남은 상자 밖 목록, 들여 쓴 묶음 머리·작은 빈 상태, 첫 탭 앞 여백, 0.5px 넘게 어긋난 행
  r = await run(sec(rows()), { css: '#lst .cherrie-list__row{padding-inline:20px !important}' });
  assert(has(r, '절 안 시작선', 'lst'), '상자 밖 목록 행 글자가 20px 들어가면 경고');
  r = await run(sec(`<h3 class="cherrie-list__heading" id="hd">이전 알림</h3>`), { css: '#hd{padding-inline:16px !important}' });
  assert(has(r, '절 안 시작선', 'hd'), '묶음 머리가 들여 쓰이면 경고');
  r = await run(sec(`<div class="cherrie-empty cherrie-empty--compact" id="emp"><div class="cherrie-empty__mark">○</div><p class="cherrie-empty__title">없습니다</p></div>`), { css: '#emp{padding:16px !important}' });
  assert(has(r, '절 안 시작선', 'emp'), '작은 빈 상태가 16px 들여 쓰이면 경고');
  r = await run(sec(tabs), { css: '#t1{padding-inline-start:12px !important}' });
  assert(has(r, '절 안 시작선', 't1'), '첫 탭 글자가 12px 들어가면 경고');
  r = await run(sec(rows()), { css: '#lst > li:first-child .cherrie-list__row{padding-left:1px !important}' });
  assert(has(r, '절 안 시작선', 'lst'), '1px 어긋남도 경고(허용 0.5px)');
  r = await run(sec(mixed), { css: '#mix .cherrie-list__leading{min-width:0 !important} #mix .cherrie-avatar{margin-left:6px}' });
  assert(has(r, '절 안 시작선', 'mix'), '아바타가 앞 칸 안에서 밀리면 경고');
  // 목록 안 제목 열 — 카드·카드 목록 안 목록도 잰다. 앞 표시 없는 행은 다른 행의 제목 x 나 앞 표시 x 에, 아래 줄 메타·동작은 본문 x 에 선다
  {
    const card = inner => sec(`<div class="cherrie-card">${inner}</div>`);
    // 번호 앞 칸(사이트가 폭 28px 을 준 글자 앞 칸): 앞 칸 폭을 모르니 밀지 않는다 — 「외 N팀」 행은 번호와 같은 x
    const ticket = `<ul class="cherrie-list cherrie-list--divided" id="tk"><li><div class="cherrie-list__row"><span class="cherrie-list__leading" style="width:28px;min-width:0">31</span><span class="cherrie-list__body"><span class="cherrie-list__title" id="tk-t">김*연 · 2명</span></span></div></li><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__description" id="tk-r">외 4팀이 더 기다립니다</span></span></div></li></ul>`;
    for (const w of [1200, 390]) { r = await run(card(ticket), { width: w }); none(r, '절 안 시작선'); }
    const tk = await page.evaluate(() => Math.round(document.getElementById('tk-r').getBoundingClientRect().left) === Math.round(document.querySelector('#tk .cherrie-list__leading').getBoundingClientRect().left));
    assert(tk, '번호 앞 칸 목록의 앞 표시 없는 행은 번호와 같은 x 에 선다(밀지 않는다)');
    // 걸릴 것: 앞 칸 폭을 20 으로 알고 민 행(28 + 8 이 아닌 20 + 8) — 제목에도 번호에도 맞지 않는다
    r = await run(card(ticket), { css: '#tk li:last-child .cherrie-list__body{margin-inline-start:28px !important}' });
    assert(r.warnings.some(w => w.category === '절 안 시작선' && w.part === '앞 표시 없는 행'), '카드 안 목록의 어중간한 x 도 경고');
    // 좁은 카드 목록(390): 아바타 행·앞 표시 없는 행·단추가 아래 줄로 내려간 행이 모두 한 제목 x, 단추도 본문 x
    const dense = `<ul class="cherrie-list cherrie-list--divided cherrie-list--card" id="dn"><li><div class="cherrie-list__row"><span class="cherrie-avatar" aria-hidden="true">서</span><span class="cherrie-list__body"><span class="cherrie-list__title" id="dn-a">서연님이 문서 검토를 요청했습니다</span></span><time class="cherrie-list__meta">3분 전</time><span class="cherrie-list__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="읽음"><i class="cherrie-icon" data-icon="check"></i></button></span></div></li><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title" id="dn-n">입금 대기</span></span><span class="cherrie-list__meta">3건</span></div></li><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title" id="dn-b">배송 지연</span></span><span class="cherrie-list__actions" id="dn-act"><button type="button" class="cherrie-btn cherrie-btn--secondary">택배사에 확인 요청</button></span></div></li></ul>`;
    for (const w of [1200, 390]) {
      r = await run(sec(dense), { width: w }); none(r, '절 안 시작선');
      const xs = await page.evaluate(() => ['dn-a', 'dn-n', 'dn-b', 'dn-act'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().left)));
      assert.equal(new Set(w === 390 ? xs : xs.slice(0, 3)).size, 1, `${w}: 제목·아래 줄 단추 x 가 하나가 아니다: ${xs.join(' · ')}`);
    }
    // 걸릴 것: 좁은 폭에서 아바타가 위로 쌓여 제목이 앞 표시 없는 행과 갈림, 아래 줄 단추만 본문보다 왼쪽
    r = await run(sec(dense), { width: 390, css: '#dn .cherrie-list__row > .cherrie-avatar{grid-column:-2/-1 !important;grid-row:auto !important}' });
    assert(r.warnings.some(w => w.category === '절 안 시작선' && w.part === '앞 표시 없는 행'), '아바타가 위로 쌓여 제목 x 가 갈리면 경고');
    r = await run(sec(dense), { width: 390, css: '#dn-act{margin-inline-start:0 !important}' });
    assert(r.warnings.some(w => w.category === '절 안 시작선' && w.part === '아래 줄 메타·동작'), '아래 줄 단추가 본문 x 에 안 맞으면 경고');
    // 걸릴 것: 앞 표시 있는 행끼리 제목 x 가 다르다(앞 칸 폭이 행마다 다름)
    r = await run(card(mixed), { css: '#mix .cherrie-list__leading{min-width:0 !important}' });
    assert(r.warnings.some(w => w.category === '절 안 시작선' && w.part === '목록 제목 열'), '카드 안 목록의 앞 칸 폭이 행마다 다르면 경고');
    // xl 아바타·크기가 섞인 행에 바로 넣은 아바타: 앞 칸 폭이 가장 큰 아바타 지름이고 제목이 한 x
    const sizes = `<ul class="cherrie-list" id="sz"><li><div class="cherrie-list__row"><span class="cherrie-avatar cherrie-avatar--xl">가</span><span class="cherrie-list__body"><span class="cherrie-list__title" id="sz-xl">큰 사진</span></span></div></li><li><div class="cherrie-list__row"><span class="cherrie-avatar cherrie-avatar--sm">나</span><span class="cherrie-list__body"><span class="cherrie-list__title" id="sz-sm">작은 사진</span></span></div></li><li><div class="cherrie-list__row"><span class="cherrie-list__body"><span class="cherrie-list__title" id="sz-no">사진 없음</span></span></div></li></ul>`;
    r = await run(card(sizes)); none(r, '절 안 시작선');
    const sz = await page.evaluate(() => ['sz-xl', 'sz-sm', 'sz-no'].map(id => Math.round(document.getElementById(id).getBoundingClientRect().left)));
    assert.equal(new Set(sz).size, 1, `xl·sm 아바타와 앞 표시 없는 행의 제목 x: ${sz.join(' · ')}`);
  }
  // 미리보기(pv-* 틀) 안은 previews 를 켤 때만 잰다
  r = await run(`<div class="pv-stack">${rows()}</div>`, { css: '#lst .cherrie-list__row{padding-inline:20px !important}' }); none(r, '절 안 시작선');
  {
    await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><style>${tokensCss}\n${bundleCss}\n#lst .cherrie-list__row{padding-inline:20px !important}</style></head><body class="cherrie-root"><div class="pv-stack">${rows()}</div></body></html>`);
    const pv = await page.evaluate(auditPage, { ...options, only: ['절 안 시작선', '시작선 수'], previews: true });
    assert(pv.warnings.some(w => w.category === '절 안 시작선'), '미리보기에서도 previews 를 켜면 잰다');
    assert.deepEqual(Object.keys(pv.checked).sort(), ['시작선 수', '절 안 시작선'].sort());
  }

  // 4. 같은 관계의 다른 단계 — 한 쪽에서 절 직속 형제 사이가 두 값이다
  r = await run(goodPage); none(r, '같은 관계의 다른 단계');
  r = await run(goodPage.replace('<p>본문 둘째 덩어리</p>', '<p id="odd" style="margin-top:8px">본문 둘째 덩어리</p>'));
  assert(has(r, '같은 관계의 다른 단계', 'odd'));
  r = await run(goodPage, { css: '#page{padding-top:20px}' });
  assert(r.warnings.some(w => w.category === '같은 관계의 다른 단계' && w.relation === '막대 아래 ↔ 쪽 머리'), '막대 아래 ↔ 쪽 머리 ≠ page-pad-top');

  // 카드 아래 줄을 바닥으로 미는 margin-top: auto 는 간격으로 세지 않는다. 작은 카드(--compact, gap 8)는 보통 카드(gap-group)와 따로 견준다
  const cards = `<main class="cherrie-page"><div class="cherrie-grid cherrie-grid--2">
    <article class="cherrie-card"><div class="cherrie-card__head"><h3 class="cherrie-card__title">가</h3></div><div class="cherrie-card__body">짧은 본문</div><div class="cherrie-card__foot"><a class="cherrie-link" href="#">열기</a></div></article>
    <article class="cherrie-card"><div class="cherrie-card__head"><h3 class="cherrie-card__title">나</h3></div><div class="cherrie-card__body">긴 본문<br>둘째 줄<br>셋째 줄<br>넷째 줄</div><div class="cherrie-card__foot"><a class="cherrie-link" href="#">열기</a></div></article>
  </div><div class="cherrie-grid cherrie-grid--2"><div class="cherrie-card cherrie-card--compact"><span>아이콘</span><span>이름</span></div><div class="cherrie-card cherrie-card--compact"><span>아이콘</span><span>이름</span></div></div></main>`;
  r = await run(cards); none(r, '같은 관계의 다른 단계');
  r = await run(cards.replace('<div class="cherrie-card__body">짧은 본문</div>', '<div class="cherrie-card__body" id="cardodd" style="margin-top:4px">짧은 본문</div>'));
  assert(has(r, '같은 관계의 다른 단계', 'cardodd'), '카드 안 형제 간격이 어긋나면 그대로 경고');

  // 5. 행 높이 — 한 줄 행은 row-h 하나, 보조 줄 행은 따로, 접힌 행은 뺀다
  const table = extra => `<main class="cherrie-page"><div class="cherrie-table-wrap"><table class="cherrie-table" style="width:600px"><thead><tr><th>이름</th><th>값</th></tr></thead><tbody id="rows">
    <tr><td>가</td><td>1</td></tr><tr><td>나</td><td>2</td></tr>
    <tr><td><span class="cherrie-table__primary">다</span><span class="cherrie-table__sub">보조 줄</span></td><td>3</td></tr>
    <tr><td style="width:40px">아주 긴 글자가 여러 줄로 접히는 칸입니다</td><td>4</td></tr>${extra}</tbody></table></div></main>`;
  r = await run(table('')); none(r, '행 높이');
  r = await run(table('<tr><td style="padding-block:20px">라</td><td>5</td></tr>'));
  assert(has(r, '행 높이', 'rows'), '한 줄 행 높이가 둘이면 경고');
  // 복사 단추가 붙은 이름(cherrie-copy-text)은 조작 요소 칸이라 행이 row-h 다. 이름 칸 글자에 싸여 있거나 조작만 든 묶음(cherrie-cluster)에 있어도 같다
  const copy = n => `<span class="cherrie-copy-text"><code class="cherrie-code">${n}</code><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" aria-label="${n} 복사"></button></span>`;
  r = await run(`<main class="cherrie-page"><div class="cherrie-table-wrap"><table class="cherrie-table" style="width:600px"><thead><tr><th>이름</th><th>값</th></tr></thead><tbody id="copyrows">
    <tr><td>${copy('gutter')}</td><td>1</td></tr><tr><td><span class="cherrie-table__primary">${copy('measure')}</span></td><td>2</td></tr>
    <tr><th scope="row" class="cherrie-table__nowrap">글자</th><td class="cherrie-table__primary"><span class="cherrie-cluster cherrie-cluster--12">${copy('label')}${copy('body')}</span></td></tr><tr><td>가</td><td>3</td></tr></tbody></table></div></main>`);
  none(r, '행 높이');
  // 글자 없는 견본 묶음이 두 줄로 감긴 칸은 접힌 행으로 보고 뺀다
  const sw = '<span style="display:inline-block;width:60px;height:20px;background:#ccc"></span>';
  r = await run(`<main class="cherrie-page"><div class="cherrie-table-wrap"><table class="cherrie-table" style="width:600px"><thead><tr><th>이름</th><th>견본</th></tr></thead><tbody id="swrows">
    <tr><td>가</td><td>1</td></tr><tr><td>나</td><td>2</td></tr><tr><td>다</td><td style="width:130px"><span class="cherrie-cluster cherrie-cluster--4">${sw}${sw}${sw}<span class="cherrie-badge">통과</span></span></td></tr></tbody></table></div></main>`);
  none(r, '행 높이');

  // 6. 제목 순서 — 카드 제목이 절 제목보다 크면 경고, 읽는 쪽 copy-lead < copy-prose 면 경고
  const order = `<main class="cherrie-page"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">쪽</h1></div></header><section class="cherrie-section"><div class="cherrie-section__header"><h2 class="cherrie-section__title">절</h2></div><article class="cherrie-card"><h3 class="cherrie-card__title" id="ctitle">카드</h3></article></section></main>`;
  r = await run(order); none(r, '제목 순서');
  r = await run(order, { css: '#ctitle{font-size:22px}' }); assert(has(r, '제목 순서', 'ctitle'));
  const read = `<main class="cherrie-page" data-frame="read"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">글</h1></div><p class="cherrie-page-header__desc" id="lead">설명</p></header><div class="cherrie-page__body"><div class="cherrie-prose"><p>본문</p><h2>소제목</h2><p>본문</p></div></div></main>`;
  r = await run(read); none(r, '제목 순서');
  r = await run(read, { css: '#lead{font-size:12px}' }); assert(has(r, '제목 순서', 'lead'), 'copy-lead < copy-prose');

  // 7. 390px 수렴 — 시작선 16, 글자 조작 요소 44 이상
  const narrowPage = `${topNav}<main class="cherrie-page"><h1 class="cherrie-page-header__title">제목</h1><p>문단</p><button class="cherrie-btn cherrie-btn--primary" id="btn">저장</button></main>`;
  r = await run(narrowPage, { width: 390 }); none(r, '390px 수렴');
  r = await run(narrowPage.replace('<p>문단</p>', '<p id="off" style="margin-left:8px">문단</p>'), { width: 390 });
  assert(has(r, '390px 수렴', 'off'));
  r = await run(narrowPage, { width: 390, css: '#btn{height:36px;min-height:0}' }); assert(has(r, '390px 수렴', 'btn'));
  r = await run(narrowPage, { width: 1200, css: '#btn{height:36px;min-height:0}' }); none(r, '390px 수렴');

  // 8. 없는 클래스
  r = await run(`<main class="cherrie-page"><div class="cherrie-card" id="real">카드</div><div class="cherrie-card cherrie-card--imaginary" id="ghost">없는 변형</div></main>`);
  assert(has(r, '없는 클래스', 'ghost')); assert(!has(r, '없는 클래스', 'real'));
  assert(hits(r, '없는 클래스').every(w => w.className === 'cherrie-card--imaginary'));

  // 읽는 쪽이 좁아 옆 칸이 쪽 머리 아래로 올라가도(CSS order) 형제 사이는 보이는 순서로 잰다
  const readPage = `<main class="cherrie-page" data-frame="read"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">제목</h1></div></header><div class="cherrie-page__body" id="rb"><p>글</p><p>글</p></div><aside class="cherrie-page__aside"><nav class="cherrie-toc"><ol class="cherrie-toc__list"><li><a class="cherrie-toc__link" href="#a">절</a></li></ol></nav></aside></main>`;
  r = await run(readPage, { width: 700, css: '#rb > p{margin:0}' }); none(r, '리듬 밖 값'); none(r, '같은 관계의 다른 단계');

  // 오른쪽 끝선 어긋남: 글 묶음은 본문 칸 끝까지 간다(부품에 글 폭 상한이 없다). 상한을 덧씌운 쪽만 걸린다
  {
    const EDGE = '오른쪽 끝선 어긋남';
    const long = '한 쪽 안의 오른쪽 끝선은 하나다. 글이 상한에서 끊기면 표와 미리보기만 칸 끝까지 가서 끝선이 들쭉날쭉하다. '.repeat(8);
    const body = (inner, desc = long) => `<main class="cherrie-page" data-frame="read" data-width="fill"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">제목</h1></div><p class="cherrie-page-header__desc" id="hd">${desc}</p></header><div class="cherrie-page__body">${inner}</div></main>`;
    const fill = `<div class="cherrie-prose" id="pr"><p>${long}</p><ul><li>${long}</li></ul></div><figure class="cherrie-example" style="height:120px"></figure><p class="cherrie-text cherrie-text--prose" id="tp">${long}</p>`;
    r = await run(body(fill), { width: 1440 }); none(r, EDGE);
    // 고치기 전 CSS(글 묶음 measure 680)를 덧씌우면 문단·쪽 머리 설명·cherrie-text--prose 가 걸린다
    r = await run(body(fill), { width: 1440, css: '.cherrie-prose, .cherrie-page-header__desc, .cherrie-text--prose { max-width: 680px }' });
    assert(has(r, EDGE, 'pr'), 'measure 에서 끊긴 cherrie-prose 는 미리보기보다 짧다');
    assert(has(r, EDGE, 'hd'), 'measure 에서 끊긴 쪽 머리 설명은 제목 줄보다 짧다');
    assert(has(r, EDGE, 'tp'), 'measure 에서 끊긴 cherrie-text--prose');
    assert(hits(r, EDGE).every(w => w.gate), '관문이다');
    assert(!hits(r, EDGE).some(w => /li\b/.test(w.selector)), '걸린 글 묶음 안의 목록은 다시 알리지 않는다');
    // 글이 실제로 짧아 상한에 닿지 않으면 통과
    r = await run(body('<p class="cherrie-text cherrie-text--prose" id="short">짧은 한 줄</p><figure class="cherrie-example" style="height:120px"></figure>', '짧은 설명'), { width: 1440, css: '.cherrie-text--prose, .cherrie-page-header__desc { max-width: 680px }' });
    none(r, EDGE);
    // 가운데 한 열(좌우 여백이 같은 칸)은 칸 자체의 폭이다
    r = await run(body(`<p class="cherrie-text" style="max-width:600px;margin-inline:auto">${long}</p><figure class="cherrie-example" style="height:120px"></figure>`), { width: 1440 });
    none(r, EDGE);
    // 더 넓은 형제가 없으면(칸 안에 글뿐) 끝선이 하나라 통과
    r = await run(`<main class="cherrie-page"><div class="cherrie-stack"><p class="cherrie-text" style="max-width:680px">${long}</p></div></main>`, { width: 1440 });
    none(r, EDGE);
    // 가로로 스크롤하는 표 감싸개 안의 긴 글은 글 묶음의 줄로 세지 않는다
    r = await run(body(`<div class="cherrie-prose" style="max-width:680px"><p>짧다</p><div class="cherrie-table-wrap"><table class="cherrie-table"><tbody><tr><td class="cherrie-table__nowrap">${'아주긴이름'.repeat(60)}</td></tr></tbody></table></div></div><figure class="cherrie-example" style="height:120px"></figure>`, '짧은 설명'), { width: 1440 });
    none(r, EDGE);
    // 폭 선이 글 폭에서 멈추게 고른 덩어리(data-span="text")는 예외 쪽의 의도라 뺀다
    r = await run(body(`<p class="cherrie-text" data-span="text" style="max-width:680px">${long}</p><figure class="cherrie-example" style="height:120px"></figure>`, '짧은 설명'), { width: 1440 });
    none(r, EDGE);
    // 이유 단 건너뛰기
    r = await run(body(`<p class="cherrie-text" data-audit-skip="오른쪽 끝선 어긋남: 시험" style="max-width:680px">${long}</p><figure class="cherrie-example" style="height:120px"></figure>`, '짧은 설명'), { width: 1440 });
    none(r, EDGE);
  }

  // 행 높이: 내용이 row-h 보다 높아 늘어난 행끼리는, 아래 선이 없는 마지막 행도 같은 높이로 본다
  const tallRows = n => `<main class="cherrie-page"><div class="cherrie-table-wrap"><table class="cherrie-table" id="tall"><tbody>${'<tr><td><span style="display:inline-block;height:28px">이름</span></td></tr>'.repeat(n)}</tbody></table></div></main>`;
  r = await run(tallRows(3)); assert(!hits(r, '행 높이').some(w => /높이가/.test(w.message)), '마지막 행의 빠진 선 1px 는 차이로 보지 않는다');

  // 상자 안 글자 시작: 첫 글자가 면이 있는 코드 조각 안이면 조각의 왼쪽 끝을 시작으로 본다(flex 안에서 block 이 된 조각도)
  r = await run(`<main class="cherrie-page"><div class="cherrie-stack cherrie-stack--block"><article class="cherrie-card"><div class="cherrie-card__head"><h3 class="cherrie-card__title"><code class="cherrie-code">border-subtle</code></h3></div></article><article class="cherrie-card"><div class="cherrie-card__head"><h3 class="cherrie-card__title">글자</h3></div></article></div></main>`);
  none(r, '상자 안 글자 시작');
  // 상자 안 글자 시작: 첫 내용이 바탕 없는 아이콘 단추면 단추 가장자리가 아니라 아이콘 글리프의 왼쪽 끝을 잰다
  const iconCards = flush => `<main class="cherrie-page"><div class="cherrie-stack cherrie-stack--block"><article class="cherrie-card"><div style="display:flex"><button class="cherrie-btn cherrie-btn--ghost${flush ? ' cherrie-flush-start' : ''}" aria-label="더보기"><svg viewBox="0 0 16 16"><rect width="16" height="16"/></svg></button></div></article><article class="cherrie-card"><div class="cherrie-card__head"><h3 class="cherrie-card__title">글자</h3></div></article></div></main>`;
  r = await run(iconCards(false)); assert(has(r, '상자 안 글자 시작'), '아이콘이 12px 들어간 카드는 글자로 시작하는 카드와 시작이 다르다');
  r = await run(iconCards(true)); none(r, '상자 안 글자 시작');

  // 9. 제목 아래 < 제목 위
  r = await run(goodPage); none(r, '제목 아래 < 제목 위');
  r = await run(goodPage, { css: '#s2 .cherrie-section__header{margin-bottom:40px}' });
  assert(has(r, '제목 아래 < 제목 위'), '제목 아래가 제목 위보다 넓으면 경고');

  // 공통 예외: data-audit-skip="판정: 이유" 는 빼고 남기며, 이유가 비면 관문처럼 실패(gate: true)
  r = await run(`<main class="cherrie-page"><div class="cherrie-card cherrie-card--imaginary" data-audit-skip="없는 클래스: 시연용 변형">카드</div></main>`);
  none(r, '없는 클래스');
  assert.deepEqual(r.skipped.map(s => [s.judgment, s.reason]), [['없는 클래스', '시연용 변형']]);
  r = await run(`<main class="cherrie-page"><div class="cherrie-card cherrie-card--imaginary" data-audit-skip="없는 클래스:">카드</div></main>`);
  assert(has(r, '건너뛰기 이유 없음'));
  assert(hits(r, '건너뛰기 이유 없음').every(w => w.gate), '이유 없는 건너뛰기는 관문 경고(실패)다');
  // 관문 열다섯 밖 판정(끝까지 경고)은 gate 가 false 다
  r = await run(`<main class="cherrie-page"><p class="cherrie-text">글</p><div class="cherrie-card" style="width:300px">카드</div><div class="cherrie-card" style="width:500px">카드</div><div class="cherrie-card">카드</div></main>`);
  assert(has(r, '끝선 수'), '끝선 수 경고가 난다');
  assert(r.warnings.filter(w => PAGE_WARNINGS.includes(w.category)).every(w => w.gate === false), '경고 판정은 gate false');

  // 좁은 폭: 메뉴 단추가 상표 앞에 서면 막대 시작선은 메뉴 아이콘의 왼쪽 끝이다(상표는 단추 뒤로 밀린다)
  const menuNav = `<header class="cherrie-top-nav"><div class="cherrie-top-nav__inner"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" aria-label="메뉴"><svg class="cherrie-icon" viewBox="0 0 24 24" width="20" height="20"></svg></button><a class="cherrie-top-nav__brand" href="#">상표</a></div></header>`;
  const menuPage = `${menuNav}<main class="cherrie-page"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title" id="mtitle">제목</h1></div></header></main>`;
  r = await run(menuPage, { width: 390 }); none(r, '상표와 쪽 제목');
  r = await run(menuPage, { width: 390, css: '#mtitle{margin-left:12px}' }); assert(has(r, '상표와 쪽 제목', 'mtitle'), '메뉴 단추 시작선 ≠ 쪽 제목 x');

  // 주소의 #절로 내려온 쪽도 맨 위 기준으로 잰다(붙어 따라오는 막대 아래 ↔ 쪽 머리)
  await page.setViewportSize({ width: 1200, height: 600 });
  await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><meta charset="utf-8"><style>${tokensCss}\n${bundleCss}\nbody{margin:0} main > p, .cherrie-section > p{margin:0}</style></head><body class="cherrie-root">${goodPage}<div style="height:3000px"></div></body></html>`);
  await page.evaluate(() => scrollTo(0, 1500));
  r = await page.evaluate(auditPage, options);
  none(r, '같은 관계의 다른 단계');
  assert.equal(await page.evaluate(() => scrollY), 1500, '잰 뒤 스크롤 자리를 되돌린다');

  // 접힌 읽는 쪽: 옆 칸이 order 로 본문 위에 오면 화면 순서대로 형제 사이를 잰다
  const folded = `${topNav}<main class="cherrie-page" data-frame="read"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">글</h1></div></header><div class="cherrie-page__body"><div class="cherrie-prose"><p>본문</p></div></div><aside class="cherrie-page__aside"><p>옆 칸</p></aside></main>`;
  r = await run(folded, { width: 700 }); none(r, '리듬 밖 값');
  r = await run(folded.replace('class="cherrie-page__aside"', 'class="cherrie-page__aside cherrie-page__aside--end"'), { width: 700 }); none(r, '리듬 밖 값');

  // 끝선 수: Cluster 안의 글 줄은 내용 폭이라 끝선으로 세지 않는다
  r = await run(`<main class="cherrie-page"><p>문단 하나가 끝선까지 가는 긴 글입니다.</p><div class="cherrie-card">카드</div><div class="cherrie-cluster"><p>짧은 메타</p><span>태그</span></div><div class="cherrie-cluster"><p>다른 길이의 메타 줄</p></div></main>`);
  none(r, '끝선 수');

  // 띠 쪽(bands): 막대 아래 ↔ 첫 띠의 제목은 쪽 위 여백이 아니라 띠 안쪽 여백(band-pad)이다
  const bandsPage = `${topNav}<main class="cherrie-page" data-frame="bands"><section class="cherrie-band"><header class="cherrie-page-header" id="bhead"><div class="cherrie-page-header__row"><h2 class="cherrie-page-header__title" id="btitle">띠 제목</h2></div></header><p>내용</p></section></main>`;
  r = await run(bandsPage); none(r, '같은 관계의 다른 단계');
  r = await run(bandsPage, { css: "#bhead{margin-top:24px}" }); assert(has(r, "같은 관계의 다른 단계", "bhead"), '띠 제목이 band-pad 에서 어긋나면 잡는다');

  // 막대와 쪽 틀 사이에 알림 띠(cherrie-banner)가 끼면 막대 아래 ↔ 쪽 머리를 재지 않는다. 띠가 없으면 그대로 잰다
  const bannered = goodPage.replace('<main class="cherrie-page" id="page">', '<div class="cherrie-banner cherrie-banner--warning" role="status">옛 판 문서를 보고 있습니다</div><main class="cherrie-page" id="page">');
  r = await run(bannered);
  assert(!r.warnings.some(w => w.relation === '막대 아래 ↔ 쪽 머리'), '알림 띠 아래 쪽 머리는 막대 아래 관계가 아니다');
  r = await run(goodPage, { css: '#page{padding-top:20px}' });
  assert(r.warnings.some(w => w.relation === '막대 아래 ↔ 쪽 머리'), '알림 띠가 없으면 여전히 잰다');

  // 표: 열 묶음 머리 행(th scope=colgroup)은 항목 행 높이에 넣지 않는다. 표 마지막 행은 아래 선이 없어도 같은 높이로 본다
  const tbl = rows => `<main class="cherrie-page"><div class="cherrie-table-wrap"><table class="cherrie-table" id="tb"><thead><tr><th>이름</th><th>값</th></tr></thead><tbody>${rows}</tbody></table></div></main>`;
  r = await run(tbl(`<tr><th scope="colgroup" colspan="2">묶음</th></tr>${'<tr><td>가</td><td>1</td></tr>'.repeat(3)}`)); none(r, '행 높이'); none(r, '390px 수렴');
  r = await run(tbl('<tr><td>가<span class="cherrie-table__sub">보조</span></td><td>1</td></tr>'.repeat(3))); none(r, '행 높이');

  // 부품 스크립트가 만들어 다는 클래스(CSS 규칙이 없는 묶음 이름)는 없는 클래스가 아니다
  assert(options.classes.includes('cherrie-chart__axis') && options.classes.includes('cherrie-filter-bar__sheet-label'), '스크립트가 다는 클래스도 안다');
  r = await run(`<main class="cherrie-page"><span class="cherrie-filter-bar__sheet-label">필터</span><span class="cherrie-nope" id="nope">x</span></main>`);
  assert(has(r, '없는 클래스', 'nope') && !hits(r, '없는 클래스').some(w => /sheet-label/.test(w.message)), '스크립트 클래스는 빼고 오타는 잡는다');

  // 제목이 배지(공지·말머리)로 시작하면 배지 상자의 왼쪽 끝이 제목 시작선이다
  r = await run(goodPage.replace('id="title">주문', 'id="title"><span class="cherrie-badge">공지</span> 주문'));
  none(r, '상표와 쪽 제목');

  // 한쪽 빈 상자(경고): 덩어리가 놓인 칸보다 좁아 한쪽에 붙으면 걸리고, 가운데·채우기·글 문단·폼 칸·가로 줄 칸·좁은 상자는 걸리지 않는다.
  // 어떤 CSS 로 좁아졌는지(max-width px·%, width, fit-content, 그림의 제 폭, 그리드 열)는 따지지 않고 결과 좌표로 본다.
  // 시험 카드는 폭을 못 박고 가운데에 둔다(카드 자체가 쪽에서 한쪽에 붙으면 그 카드가 먼저 걸린다)
  let pos = 0, neg = 0;
  const B = '한쪽 빈 상자', WRAP = '감긴 마지막 줄';
  const yes = (r, id, msg, category = B) => { assert(has(r, category, id), msg); pos++; };
  const no = (r, category = B) => { none(r, category); neg++; };
  const card = (inner, w = 560) => `<main class="cherrie-page"><div class="cherrie-card" id="box" style="width:${w}px;margin-inline:auto"><div class="cherrie-card__body">${inner}</div></div></main>`;
  const block = (id, style) => `<div id="${id}" style="height:40px;background:var(--surface-2);${style}"></div>`;
  r = await run(card(block('stuck', 'max-width:400px')));
  yes(r, 'stuck', '카드 안 400px 덩어리가 왼쪽에 붙어 오른쪽만 비면 경고');
  assert(hits(r, B, 'stuck').every(w => w.gate === false && w.right > w.left), '경고이고 오른쪽 빈 폭이 더 크다');
  // 달력(400px 에서 멈춤)은 카드 안에서 가운데에 선다. 왼쪽에 붙이면(예약 달력의 옛 모습) 걸린다
  const cal = '<div class="cherrie-calendar" id="cal"><div style="height:40px"></div></div>';
  r = await run(card(cal)); no(r);
  r = await run(card(cal), { css: '#cal{margin-inline:0}' });
  yes(r, 'cal', '왼쪽에 붙은 달력은 경고');
  r = await run(card(block('end', 'max-width:400px;margin-left:auto')));
  yes(r, 'end', '오른쪽에 붙어 왼쪽만 비어도 경고');
  r = await run(card(block('mid', 'max-width:400px;margin-inline:auto'))); no(r);
  r = await run(card(block('fill', ''))); no(r);
  r = await run(card(block('small', 'max-width:500px'))); no(r); // 빈 폭 차 12px < max(24, 8%)
  r = await run(card(block('fits', 'max-width:400px'), 420)); no(r); // 상자가 좁아 덩어리가 채운다
  // 못 박은 폭(width: 390px 휴대폰 틀)도 멈춘 폭이다. 작은 요소(점·아이콘, 폭 120 미만)와 measure 절반 미만의 짧은 글 상자
  r = await run(card(block('phone', 'width:390px'), 900));
  yes(r, 'phone', '900px 카드 안 390px 틀이 왼쪽에 붙으면 경고');
  r = await run(card(block('phone', 'width:390px;margin-inline:auto'), 900)); no(r);
  r = await run(card(`<div id="dot" style="width:8px;height:8px;background:var(--cherrie-accent)"></div>`)); no(r);
  r = await run(card(`<p id="nums" style="max-width:160px;text-align:right">1,111<br>8,888<br>12,000</p>`));
  yes(r, 'nums', '짧은 폭(160px)에서 멈춘 글 상자는 읽는 폭 예외가 아니다');
  r = await run(card(`<p id="para" style="max-width:var(--cherrie-measure)">${'긴 문단 '.repeat(80)}</p><div class="cherrie-prose" id="prose" style="max-width:480px">${'읽는 글 '.repeat(60)}</div>`, 1000)); no(r); // 읽는 폭(measure 절반 이상)에서 멈춘 글
  r = await run(card('<div class="cherrie-field cherrie-field--short"><label class="cherrie-field__label" for="z">우편번호</label><input class="cherrie-input" id="z"></div>')); no(r);
  r = await run(card(`<div style="display:flex;gap:16px">${block('row', 'max-width:200px;flex:1')}<button class="cherrie-btn">찾기</button></div>`)); no(r);
  r = await run(`<main class="cherrie-page"><div class="cherrie-table-wrap"><table class="cherrie-table"><tbody><tr><td><span class="cherrie-table__truncate" style="display:block;max-width:180px">말줄임으로 자르는 긴 이름</span></td><td>값</td></tr></tbody></table></div></main>`); no(r);
  // 쪽 본문: 덩어리가 최대 폭에서 멈추고 왼쪽에 붙으면 걸린다(가운데면 통과)
  r = await run(`<div id="wide" style="max-width:800px"><h1>제목</h1><p>본문</p></div>`, { width: 1440 });
  yes(r, 'wide', '쪽 안 본문 덩어리가 최대 폭에서 멈춰 왼쪽에 붙으면 경고');
  // 옆 칸 자리를 잡아 둔 쪽 틀(data-aside="reserve")의 빈 옆 칸은 일부러 비운 자리라 걸리지 않는다. 같은 칸 나눔을 손으로 준 쪽 틀은 걸린다
  const reservedBody = `<header class="cherrie-page-header"><h1 class="cherrie-page-header__title">목록</h1></header><div class="cherrie-page__body"><div style="height:120px;background:var(--surface-2)"></div></div>`;
  r = await run(`<main class="cherrie-page" id="cols" style="grid-template-columns:minmax(0,1fr) 240px;column-gap:48px">${reservedBody}</main>`, { width: 1440, css: '#cols > * { grid-column: 1; }' });
  yes(r, 'cols', '옆 칸 열을 손으로 비운 쪽 틀은 경고');
  r = await run(`<main class="cherrie-page" id="reserved" data-aside="reserve">${reservedBody}</main>`, { width: 1440 }); no(r);
  assert.equal(await page.$eval('#reserved > .cherrie-page__body', el => Math.round(el.getBoundingClientRect().width)), 1440 - 64 - 48 - 240, '1440 에서 자리를 잡아 둔 쪽의 본문 칸 = 쪽 안쪽 − gap-aside − 옆 칸');
  r = await run(`<div id="wide" style="max-width:800px;margin-inline:auto"><h1>제목</h1><p>본문</p></div>`, { width: 1440 }); no(r);
  // measure 예외는 글 요소에만 건다: 글 끝선(680)에서 멈춘 폼은 넓은 쪽에서 걸린다. 글만 든 목록이 measure 에서 멈춘 것은 문단과 같다
  r = await run(`<main class="cherrie-page"><form id="form680" style="max-width:var(--cherrie-measure)"><div class="cherrie-field"><label class="cherrie-field__label" for="fa">이름</label><input class="cherrie-input" id="fa"></div></form></main>`, { width: 1440 });
  yes(r, 'form680', 'measure 에서 멈춘 폼은 글 예외가 아니다');
  r = await run(`<main class="cherrie-page" data-frame="read" data-width="fill"><div class="cherrie-page__body"><ul id="ul680" style="max-width:var(--cherrie-measure)"><li>${'목록 글 '.repeat(40)}</li><li>둘째</li></ul></div><aside class="cherrie-page__aside"><div style="height:200px">목차</div></aside></main>`, { width: 1440 }); no(r);
  r = await run(card(`<div class="cherrie-table-wrap" id="tw680" style="max-width:var(--cherrie-measure)"><table class="cherrie-table"><tbody>${'<tr><td>가</td><td>1</td></tr>'.repeat(3)}</tbody></table></div>`, 1100), { width: 1440 });
  yes(r, 'tw680', '읽는 쪽 밖에서 measure 에서 멈춰 왼쪽에 붙은 표');
  // % 최대 폭·내용 폭(fit-content)으로 멈춘 덩어리도 같다
  r = await run(card(`<div id="pct" style="width:max-content;max-width:100%"><div style="width:500px;height:40px;background:var(--surface-2)"></div></div>`, 900));
  yes(r, 'pct', 'max-width:100% + 내용 폭으로 멈춘 덩어리');
  // 그리드 열: 열 합이 그릇보다 좁거나 옆 칸이 비면 그리드가 걸린다(옆 칸 없는 옛 읽는 쪽 모습). 칸을 다 채운 카드 격자는 걸리지 않는다
  r = await run(`<main class="cherrie-page" data-frame="read" id="rd" style="grid-template-columns:minmax(0,var(--cherrie-measure)) var(--cherrie-side-width)"><div class="cherrie-page__body"><div class="cherrie-card" style="height:80px">카드</div></div></main>`, { width: 1440 });
  yes(r, 'rd', '빈 옆 칸 때문에 본문 묶음이 한쪽에 붙은 읽는 쪽');
  r = await run(`<main class="cherrie-page" data-frame="read"><div class="cherrie-page__body"><div class="cherrie-card" style="height:80px">카드</div></div></main>`, { width: 1440 }); no(r); // 옆 칸이 없으면 본문 칸이 쪽 폭을 받는다
  r = await run(`<main class="cherrie-page"><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">${'<div class="cherrie-card" style="height:60px">칸</div>'.repeat(3)}</div></main>`, { width: 1440 }); no(r);
  // 옆에 형제가 있어도 그 덩어리의 그리드 칸을 그릇으로 잰다. 앞으로 모으는 정렬(justify-items: start) 안의 테두리 상자도 본다
  r = await run(card(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">${block('gcell', 'max-width:300px')}${block('gpeer', '')}</div>`, 1100));
  yes(r, 'gcell', '그리드 칸 안에서 멈춘 덩어리(옆 칸이 있어도)');
  r = await run(card(`<div style="display:grid;justify-items:start"><div class="cherrie-card" id="startcard" style="padding:16px"><div style="width:400px;height:40px"></div></div></div>`, 900));
  yes(r, 'startcard', '앞으로 모은 그리드 안의 테두리 상자');
  // 그림·iframe 은 폼 조작 칸이 아니라 덩어리다
  r = await run(card(`<img id="photo" alt="" width="400" height="200" style="max-width:400px" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'/%3E">`, 900));
  yes(r, 'photo', '카드 안 400px 사진이 왼쪽에 붙으면 경고');
  r = await run(card(`<img id="photo" alt="" width="400" height="200" style="display:block;max-width:400px;margin-inline:auto" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='200'/%3E">`, 900)); no(r);
  // 가로 줄: 상자 덩어리만 든 줄이 줄 폭을 다 쓰지 않으면 줄이 걸린다. 단추 줄(조작 칸)은 뺀다
  r = await run(card(`<div id="frow" style="display:flex;gap:16px"><div class="cherrie-card" style="width:200px;height:60px"></div><div class="cherrie-card" style="width:200px;height:60px"></div></div>`, 900));
  yes(r, 'frow', '상자 둘이 왼쪽에 모여 줄 오른쪽이 빈 가로 줄');
  r = await run(card(`<div style="display:flex;gap:8px"><button class="cherrie-btn">저장</button><button class="cherrie-btn">취소</button></div>`, 900)); no(r);
  // 들여쓰기(자동이 아닌 margin 만큼 좁아진 것)는 멈춘 것이 아니다
  r = await run(card(block('indent', 'margin-left:48px'), 900)); no(r);
  // 640px 미만은 시작선에 붙는 것이 규칙이다(390px 수렴). 같은 덩어리를 오른쪽에 붙이면 걸린다
  r = await run(`<main class="cherrie-page">${block('n390', 'max-width:280px')}</main>`, { width: 390 }); no(r);
  r = await run(`<main class="cherrie-page">${block('n390', 'width:280px;margin-left:auto')}</main>`, { width: 390 });
  yes(r, 'n390', '390 에서 오른쪽에 붙은 좁은 덩어리');
  // 폼 칸·FormLayout 안 달력은 라벨 시작선에 붙는다(가운데로 가지 않는다)
  r = await run(`<main class="cherrie-page"><div class="cherrie-field" style="width:640px"><label class="cherrie-field__label" id="flab">날짜</label><div class="cherrie-calendar" id="fcal"><div style="height:40px"></div></div></div><form class="cherrie-form-layout"><p id="flp">안내</p><div class="cherrie-calendar" id="fcal2"><div style="height:40px"></div></div></form></main>`, { width: 1200 });
  no(r);
  const calX = await page.evaluate(() => ['flab', 'fcal', 'flp', 'fcal2'].map(id => document.getElementById(id).getBoundingClientRect().left));
  assert.equal(calX[1], calX[0], `폼 칸 안 달력 x(${calX[1]}) = 라벨 x(${calX[0]})`);
  assert.equal(calX[3], calX[2], `FormLayout 안 달력 x(${calX[3]}) = 폼 글 x(${calX[2]})`);
  // 감긴 마지막 줄: 테두리 상자로 묶인 칸 줄이 감겨 마지막 줄이 덜 차면 걸린다. 칸 넷 지표 묶음은 3 + 1 대신 2 + 2 로 감긴다
  r = await run(`<main class="cherrie-page"><div id="tiles" style="display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--cherrie-border)">${'<div style="height:60px;border:1px solid var(--cherrie-border)">칸</div>'.repeat(4)}</div></main>`, { width: 1200 });
  yes(r, 'tiles', '3 + 1 로 감긴 테두리 칸 묶음', WRAP);
  const stat = n => `<div class="cherrie-stat"><span class="cherrie-stat__label">지표 ${n}</span><span class="cherrie-stat__value"><span class="cherrie-stat__number">1,234</span></span></div>`;
  r = await run(`<main class="cherrie-page"><div class="cherrie-stat-group cherrie-stat-group--joined" id="sg">${[1, 2, 3, 4].map(stat).join('')}</div></main>`, { width: 700 });
  no(r, WRAP);
  assert.equal(await page.$eval('#sg', el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 2, '700 에서 칸 넷 지표 묶음은 2열');
  r = await run(`<main class="cherrie-page"><div class="cherrie-stat-group" id="sg4">${[1, 2, 3, 4].map(stat).join('')}</div></main>`, { width: 1200 });
  assert.equal(await page.$eval('#sg4', el => getComputedStyle(el).gridTemplateColumns.split(' ').length), 4, '1200 에서 칸 넷 지표 묶음은 4열');
  // 이유를 단 건너뛰기는 뺀다
  r = await run(card(block('skipped', 'max-width:400px" data-audit-skip="한쪽 빈 상자: 견본 폭 그림')));
  no(r); assert(r.skipped.some(s => s.judgment === B));
  // only 로 이 판정만 돌릴 수 있다(check-balance.mjs)
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><style>${tokensCss}\n${bundleCss}</style></head><body class="cherrie-root">${card(block('only', 'max-width:400px'))}</body></html>`);
  const onlyResult = await page.evaluate(auditPage, { ...options, only: [B, WRAP] });
  assert.deepEqual(Object.keys(onlyResult.checked).sort(), [B, WRAP].sort(), 'only 는 고른 판정만 돌린다');
  assert.deepEqual(onlyResult.warnings.map(w => w.category), [B]);

  // 열 폭 불균형(관문): 남는 폭 열이 절반 넘게 비는데 다른 열 글이 낱말 폭으로 줄어 두 줄로 꺾이면 걸린다
  const COLS = '열 폭 불균형', HSCROLL = '표 가로 스크롤';
  const squeeze = (id, cell, extra = '') => `<main class="cherrie-page"><div class="cherrie-table-wrap" style="width:640px"${extra}><table class="cherrie-table" id="${id}"><thead><tr><th scope="col">재고</th><th scope="col" class="cherrie-table__primary">상품</th></tr></thead><tbody><tr>${cell}<td>머그</td></tr><tr><td>12</td><td>접시</td></tr></tbody></table></div></main>`;
  r = await run(squeeze('sq1', '<td>주문 제작</td>'));
  assert(hits(r, COLS).some(w => w.gate && /두 줄로 꺾였다/.test(w.message)), '「주문 / 제작」으로 꺾인 짧은 값 칸과 빈 남는 폭 열');
  r = await run(squeeze('sq2', '<td class="cherrie-table__nowrap">주문 제작</td>')); none(r, COLS);
  // 말줄임으로 잘린 칸도 같다(옆 열이 절반 넘게 빈다)
  r = await run(`<main class="cherrie-page"><div class="cherrie-table-wrap" style="width:800px"><table class="cherrie-table"><thead><tr><th scope="col">이름</th><th scope="col">최근 활동</th></tr></thead><tbody><tr><td>김하늘</td><td><span class="cherrie-table__truncate" style="--_w:120px">지난 분기 결제 흐름 개선 작업을 이어받았습니다</span></td></tr></tbody></table></div></main>`);
  assert(hits(r, COLS).some(w => /말줄임/.test(w.message)), '말줄임 칸 옆 빈 열');
  // 쌓인 표(640px 미만 감싸개)는 열이 없어 보지 않는다
  r = await run(squeeze('sq3', '<td>주문 제작</td>').replace('class="cherrie-table-wrap"', 'class="cherrie-table-wrap cherrie-table-wrap--stack"').replace('class="cherrie-table"', 'class="cherrie-table cherrie-table--stack"').replace('width:640px', 'width:360px'), { width: 390 }); none(r, COLS);
  // 부품 미리보기(pv-* 틀 안)는 previews 옵션을 줄 때만 본다
  const pv = squeeze('sq4', '<td>주문 제작</td>').replace('<main class="cherrie-page">', '<main class="cherrie-page"><div class="pv-set">').replace('</main>', '</div></main>');
  r = await run(pv); none(r, COLS);
  await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><style>${tokensCss}\n${bundleCss}</style></head><body class="cherrie-root">${pv}</body></html>`);
  assert((await page.evaluate(auditPage, { ...options, previews: true, only: [COLS] })).warnings.some(w => w.category === COLS && w.gate), '미리보기 견본도 previews 옵션이면 본다');
  // 짧은 열 규칙(table.css): 숫자 칸·배지 하나 칸은 내용 폭이고 남는 폭은 글 열이 받는다. 숫자 열 머리 정렬 화살표는 글자 왼쪽이다
  r = await run(`<main class="cherrie-page"><div class="cherrie-table-wrap" style="width:900px"><table class="cherrie-table" id="short"><thead><tr><th scope="col">이름</th><th scope="col">상태</th><th scope="col" class="cherrie-table__num" aria-sort="ascending"><button type="button" class="cherrie-table__sort">프로젝트 <svg viewBox="0 0 24 24"></svg></button></th></tr></thead><tbody><tr><td>김하늘</td><td><span class="cherrie-badge"><span class="cherrie-badge__dot"></span>초대 대기</span></td><td class="cherrie-table__num">12</td></tr></tbody></table></div></main>`);
  none(r, COLS); none(r, '칸 빈칸');
  const short = await page.evaluate(() => { const t = document.getElementById('short'); const [a, b, c] = t.tHead.rows[0].cells; const btn = c.querySelector('.cherrie-table__sort'); const txt = document.createRange(); txt.selectNodeContents(btn.firstChild); const v = t.tBodies[0].rows[0].cells[2]; const vr = document.createRange(); vr.selectNodeContents(v.firstChild); return { name: a.getBoundingClientRect().width, status: b.getBoundingClientRect().width, headEnd: txt.getBoundingClientRect().right, valueEnd: vr.getBoundingClientRect().right }; });
  assert(short.name > 600 && short.status < 140, `남는 폭은 이름 열(${short.name}), 상태 열은 배지 폭(${short.status})`);
  assert(Math.abs(short.headEnd - short.valueEnd) <= 1, `숫자 열 머리 글자 끝(${short.headEnd}) = 값 끝(${short.valueEnd})`);
  // 표 가로 스크롤(경고): 1200 에서 표가 밀리면 경고, 첫 열 고정 표는 뺀다, 1200 미만은 보지 않는다
  const wide = (id, sticky = '') => `<main class="cherrie-page"><div class="cherrie-table-wrap" id="${id}" style="width:300px"><table class="cherrie-table" style="min-width:600px"><thead><tr><th scope="col"${sticky}>이름</th><th scope="col">메일</th></tr></thead><tbody><tr><td${sticky}>김하늘</td><td>haneul@example.com</td></tr></tbody></table></div></main>`;
  r = await run(wide('hs1')); assert(has(r, HSCROLL, 'hs1') && !hits(r, HSCROLL)[0].gate, '1200 에서 가로로 밀리는 표는 경고');
  r = await run(wide('hs2', ' class="cherrie-table__sticky"')); none(r, HSCROLL);
  r = await run(wide('hs3'), { width: 700 }); none(r, HSCROLL);

  // 표 가로 스크롤: 읽는 글 표 감싸개(cherrie-prose__scroll)는 390 에서도 본다. 네 열 표는 칸 하한 폭 없이 358px 칸에 들어간다
  const proseTable = `<main class="cherrie-page"><div class="cherrie-prose"><div class="cherrie-prose__scroll" id="pt"><table><thead><tr><th>요일</th><th>배포 횟수</th><th>되돌린 횟수</th><th>되돌린 비율</th></tr></thead><tbody><tr><td>월~목</td><td>112</td><td>8</td><td>7%</td></tr><tr><td>금(오후 4시 이후)</td><td>17</td><td>4</td><td>24%</td></tr></tbody></table></div></div></main>`;
  r = await run(proseTable, { width: 390 }); none(r, HSCROLL);
  r = await run(proseTable, { width: 390, css: '.cherrie-prose .cherrie-prose__scroll > table :is(th, td){min-width:var(--cherrie-space-96)}' });
  assert(has(r, HSCROLL, 'pt') && !hits(r, HSCROLL)[0].gate, '390 에서 칸 하한 폭으로 넘치는 글 속 표는 경고');

  // 열 머리 정렬선(경고): 왼쪽 정렬 숫자 열(data-type="number" 만, cherrie-table__num 없음) 머리의 정렬 화살표는 글자 뒤에 있어 머리 글자가 값과 한 선이다.
  // 화살표를 글자 앞으로 돌리면(예전 table.css) 머리 글자가 16px 오른쪽에 서서 걸린다. 오른쪽 정렬 숫자 열(cherrie-table__num)은 끝선을 본다
  const ALIGN = '열 머리 정렬선';
  const sortBtn = t => `<button type="button" class="cherrie-table__sort">${t} <svg viewBox="0 0 24 24"><polyline points="7 9 12 4 17 9"/></svg></button>`;
  const alignTable = `<main class="cherrie-page"><div class="cherrie-table-wrap" style="width:900px"><table class="cherrie-table" id="al"><thead><tr><th scope="col" data-type="number" aria-sort="descending">${sortBtn('번호')}</th><th scope="col" class="cherrie-table__primary">제목</th><th scope="col" class="cherrie-table__num" data-type="number" aria-sort="none">${sortBtn('금액')}</th></tr></thead><tbody><tr><td>APP-140</td><td>알림 설정</td><td class="cherrie-table__num">12,000</td></tr><tr><td>APP-139</td><td>채팅 오류</td><td class="cherrie-table__num">8,500</td></tr><tr><td>APP-138</td><td>최근 본 항목</td><td class="cherrie-table__num">300</td></tr></tbody></table></div></main>`;
  r = await run(alignTable); none(r, ALIGN);
  r = await run(alignTable, { css: '.cherrie-table th[data-type="number"] .cherrie-table__sort{flex-direction:row-reverse}' });
  assert(hits(r, ALIGN).some(w => /1열 머리 「번호」/.test(w.message) && /오른쪽/.test(w.message) && !w.gate), '왼쪽 정렬 숫자 열 머리 글자가 값보다 오른쪽이면 경고');
  r = await run(alignTable, { css: '.cherrie-table th.cherrie-table__num .cherrie-table__sort{flex-direction:row}' });
  assert(hits(r, ALIGN).some(w => /3열 머리 「금액」/.test(w.message)), '오른쪽 정렬 숫자 열 머리 글자 끝이 값 끝과 어긋나면 경고');
  // 코드 조각(면을 칠한 상자)으로 시작하는 값과 머리는 상자 끝을 본다
  r = await run(`<main class="cherrie-page"><div class="cherrie-table-wrap" style="width:700px"><table class="cherrie-table"><thead><tr><th scope="col"><code>data-narrow</code></th><th scope="col" class="cherrie-table__primary">뜻</th></tr></thead><tbody><tr><td><code>title</code></td><td>제목</td></tr><tr><td><code>meta</code></td><td>보조</td></tr></tbody></table></div></main>`); none(r, ALIGN);

  // select 화살표 없음(관문): 선택 상자 감싸개에 아래 화살표 아이콘이 빠지면 글 입력 칸처럼 보인다(Stack·Cluster·Grid·FormLayout 미리보기)
  const ARROW = 'select 화살표 없음';
  const sel = (id, icon) => `<main class="cherrie-page"><div class="cherrie-field"><label class="cherrie-field__label" for="${id}-s">정렬</label><div class="cherrie-select-wrap" id="${id}"><select class="cherrie-select" id="${id}-s"><option>기본</option><option>가운데</option></select>${icon}</div></div></main>`;
  r = await run(sel('sa1', ''));
  assert(hits(r, ARROW, 'sa1').some(w => w.gate), '화살표 없는 선택 상자는 관문');
  r = await run(sel('sa2', '<i class="cherrie-icon" data-icon="caret-down"></i>')); none(r, ARROW);
  r = await run(sel('sa3', '<svg viewBox="0 0 24 24"></svg>')); none(r, ARROW); // 아이콘을 그린 뒤(svg)
  r = await run(`<template>${sel('sa4', '')}</template>`); none(r, ARROW);

  // 같은 관계의 다른 단계 — 견본 묶음 사이(부품 미리보기): 견본([data-example])이 둘 넘게 든 가장 바깥 그릇의 형제 사이는 gap-section(32) 하나,
  // 안쪽 그릇은 값 하나. 나란한 칸은 같은 줄이라 세지 않는다
  const SAME = '같은 관계의 다른 단계';
  const pvRun = async body => {
    await page.setViewportSize({ width: 1200, height: 900 });
    await page.setContent(`<!doctype html><html lang="ko"><head><style>${tokensCss}\n${bundleCss}\nbody{margin:0;padding:16px} p{margin:0}</style></head><body class="cherrie-root">${body}</body></html>`);
    return page.evaluate(auditPage, { ...options, only: [SAME], previews: true });
  };
  const ex = (n, h = 40) => `<section data-example="견본 ${n}"><div class="pv-cap">견본 ${n}</div><div style="height:${h}px"></div></section>`;
  r = await pvRun(`<div class="pv-stack" style="display:grid;gap:var(--cherrie-space-24)">${ex(1)}${ex(2)}${ex(3)}</div>`);
  assert(r.warnings.some(w => w.category === SAME && /견본 묶음 사이가 24px/.test(w.message) && /gap-section 32/.test(w.message)), '바깥 견본 사이 24 ≠ gap-section');
  r = await pvRun(`<div class="pv-stack" style="display:grid">${ex(1)}<div style="margin-top:32px">${ex(2)}</div><div style="margin-top:60px">${ex(3)}</div></div>`);
  assert(r.warnings.some(w => w.category === SAME && /32 · 60px/.test(w.message)), '견본 사이가 32·60 으로 갈리면 걸린다');
  r = await pvRun(`<div class="pv-stack" style="display:grid;gap:var(--cherrie-gap-section)">${ex(1)}${ex(2)}<section><div class="pv-group">묶음</div><div style="display:grid;gap:var(--cherrie-space-24)">${ex(3)}${ex(4)}${ex(5)}</div></section></div>`);
  assert.deepEqual(r.warnings.filter(w => w.category === SAME).map(w => w.message), [], '바깥 32 · 안쪽 묶음은 한 값(24)이면 통과');
  r = await pvRun(`<div style="display:grid;gap:var(--cherrie-gap-section)"><div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--cherrie-space-16)">${ex(1, 40)}${ex(2, 90)}</div>${ex(3)}</div>`);
  assert.deepEqual(r.warnings.filter(w => w.category === SAME).map(w => w.message), [], '나란한 두 칸은 같은 줄이라 세지 않는다');
  // 나란한 견본 상자: 한 줄에 선 견본의 주 상자(테두리 두른 가장 높은 바깥 상자) 윗선이 같고, 높은 판(120px 이상)은 아랫선도 같아야 한다
  const two = (a, b) => `<div style="display:grid;gap:var(--cherrie-gap-section)"><div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--cherrie-space-16);align-items:start">${a}${b}</div>${ex(3)}</div>`;
  const panel = (n, h, above = '') => `<section data-example="판 ${n}"><div class="pv-cap">판 ${n}</div>${above}<div class="cherrie-card" style="height:${h}px"></div></section>`;
  const btn = '<div><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">질감 켜기</button></div>';
  r = await pvRun(two(panel(1, 300, btn), panel(2, 300)));
  assert(r.warnings.some(w => w.category === SAME && w.relation === '나란한 견본 윗선' && /상자 윗선이 \d/.test(w.message)), '한 칸에만 카드 위 단추가 있으면 윗선이 어긋나 걸린다(Chart 첫 줄)');
  r = await pvRun(two(panel(1, 300), panel(2, 200)));
  assert(r.warnings.some(w => w.category === SAME && w.relation === '나란한 견본 아랫선' && /100px/.test(w.message)), '판 높이가 100px 다르면 아랫선으로 걸린다');
  const sub = a => `<section data-example="판 ${a.n}" style="display:grid;grid-row:span 2;grid-template-rows:subgrid;row-gap:var(--cherrie-space-8)"><div style="align-self:end;display:flex;justify-content:space-between"><div class="pv-cap">판 ${a.n}</div>${a.btn || ''}</div><div class="cherrie-card" style="height:300px"></div></section>`;
  r = await pvRun(`<div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--cherrie-gap-section) var(--cherrie-space-16)">${sub({ n: 1, btn: '<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm">질감 켜기</button>' })}${sub({ n: 2 })}</div>`);
  assert.deepEqual(r.warnings.filter(w => w.category === SAME).map(w => w.message), [], '이름표 줄을 subgrid 로 맞추고 판 높이가 같으면 통과(작은 단추는 주 상자가 아니다)');
  const input = (n, h) => `<section data-example="칸 ${n}"><div class="pv-cap">칸 ${n}</div><input class="cherrie-input" style="height:${h}px"></section>`;
  r = await pvRun(two(input(1, 40), input(2, 32)));
  assert.deepEqual(r.warnings.filter(w => w.category === SAME).map(w => w.message), [], '낮은 상자(입력 칸 크기 견본)는 윗선만 보고 아랫선은 보지 않는다');
  r = await pvRun(`<div class="pv-stack" style="display:grid;gap:var(--cherrie-space-12)" data-audit-skip="같은 관계의 다른 단계: 여는 단추를 한 칸에 모았다">${ex(1)}${ex(2)}</div>`);
  assert.deepEqual(r.warnings.filter(w => w.category === SAME).map(w => w.message), [], '이유 단 건너뛰기');
  // 샘플 쪽(previews 없음)은 견본을 보지 않는다
  await page.setContent(`<!doctype html><html lang="ko"><head><style>${tokensCss}\n${bundleCss}</style></head><body class="cherrie-root"><div class="pv-stack" style="display:grid;gap:var(--cherrie-space-24)">${ex(1)}${ex(2)}</div></body></html>`);
  assert.deepEqual((await page.evaluate(auditPage, { ...options, only: [SAME] })).warnings.map(w => w.message), [], '샘플 쪽은 견본 관계를 재지 않는다');

  // 13. 옆 칸 겹침 — 본문 요소가 읽는 쪽 옆 칸(목차)·왼쪽 탐색·앱 틀 사이드 칸에 들어간다
  {
    const SIDE = '옆 칸 겹침';
    const readShell = (inner, frame = 'data-frame="read" data-width="fill"') => `<header class="cherrie-top-nav cherrie-top-nav--full"><div class="cherrie-top-nav__inner"><a class="cherrie-top-nav__brand" href="#">상표</a></div></header>
      <div class="cherrie-page-shell"><nav class="cherrie-page-shell__nav"><div class="cherrie-sidebar"><ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="#">항목</a></li></ul></div></nav>
      <main class="cherrie-page" ${frame}><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">제목</h1></div></header>
      <div class="cherrie-page__body">${inner}</div><aside class="cherrie-page__aside"><nav class="cherrie-toc"><ul class="cherrie-toc__list"><li><a class="cherrie-toc__link" href="#a">개요</a></li></ul></nav></aside></main></div>`;
    const fig = (id, style = '') => `<figure class="cherrie-example" id="${id}" style="height:200px;${style}"></figure>`;
    r = await run(readShell(fig('fit')), { width: 1440 }); none(r, SIDE);
    r = await run(readShell(fig('wide', 'width:calc(100% + 288px)')), { width: 1440 });
    assert(has(r, SIDE, 'wide'), '본문 칸 밖으로 목차 칸까지 펴진 예시는 걸린다(템플릿 상세 「넓게」)');
    assert.equal(hits(r, SIDE).length, 1, '걸린 요소의 자손은 다시 알리지 않는다');
    r = await run(readShell(fig('left', 'margin-left:-120px')), { width: 1440 });
    assert(has(r, SIDE, 'left'), '왼쪽 탐색 칸으로 들어간 덩어리도 걸린다');
    // 자기 상자 안에서 가로로 스크롤하는 넓은 표는 상자가 본문 칸 안이라 통과
    r = await run(readShell(`<div class="cherrie-table-wrap" id="wrap"><table class="cherrie-table" style="width:2000px"><tbody><tr><td>칸</td></tr></tbody></table></div>`), { width: 1440 });
    none(r, SIDE);
    // 목차가 접혀 본문 위로 온 폭(1200, fill 쪽 안쪽 896 < 968)에서는 옆 칸이 칸이 아니다
    r = await run(readShell(fig('folded', 'width:calc(100% + 40px)')), { width: 1200 });
    assert(!has(r, SIDE, 'folded'), '접힌 목차는 옆 칸으로 세지 않는다');
    // 넓게 본 예시(data-width="full")는 쪽 틀이 목차를 접어 본문 칸을 넓히므로 통과
    r = await run(readShell(`<figure class="cherrie-example" data-width="full" style="height:200px"></figure>`), { width: 1440 });
    none(r, SIDE);
    r = await run(readShell(fig('skipped', 'width:calc(100% + 288px)')).replace('id="skipped"', 'id="skipped" data-audit-skip="옆 칸 겹침: 시험"'), { width: 1440 });
    none(r, SIDE); assert(r.skipped.some(x => x.judgment === SIDE), '이유 단 건너뛰기는 skipped 에 남는다');
    // 앱 틀 사이드 칸
    const app = style => `<div class="cherrie-app-shell"><div class="cherrie-app-shell__grid"><div class="cherrie-app-shell__side"><nav class="cherrie-sidebar"><p class="cherrie-sidebar__brand">상표</p><ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="#">항목</a></li></ul></nav></div>
      <main class="cherrie-app-shell__main"><div class="cherrie-page"><header class="cherrie-page-header"><div class="cherrie-page-header__row"><h1 class="cherrie-page-header__title">제목</h1></div></header><div class="cherrie-card" id="card" style="height:100px;${style}"></div></div></main></div></div>`;
    r = await run(app(''), { width: 1440 }); none(r, SIDE);
    r = await run(app('margin-left:-80px'), { width: 1440 });
    none(r, SIDE); // 앱 틀 본문은 스크롤 상자라 밖으로 밀린 카드가 잘려 사이드 칸에 그려지지 않는다
    r = await run(app('margin-left:-80px'), { width: 1440, css: '.cherrie-app-shell__main{overflow:visible}' });
    assert(has(r, SIDE, 'card'), '본문이 자르지 않으면 앱 틀 사이드 칸으로 들어간 카드는 걸린다');
  }

  // 관문 열다섯이 저마다 한 번 이상 실패(gate: true)로 잡혔다
  assert.deepEqual(PAGE_GATES.filter(g => !seen.includes(g)), [], '실패로 잡힌 적 없는 관문');
  // 경고 행은 관문 여부와 위치를 갖는다
  assert(r.warnings.every(w => typeof w.gate === 'boolean' && w.selector && w.rect));
  console.log(`PASS: 관문 열다섯(밀도 속성과 섬 · 상표와 쪽 제목 3틀 + 상징 붙은 상표 + 좁은 폭 메뉴 단추 · 시작선 수 · 절 안 시작선(상자 밖 목록·묶음 머리·작은 빈 상태·밑줄 탭·앞 칸 폭·상자 안 목록 제목 열·아래 줄 동작) · 같은 관계의 다른 단계 · 행 높이 · 제목 순서 · 390px 수렴 · 없는 클래스 · 제목 아래 < 제목 위 · 사이드바 간격 · 옆 칸 겹침(목차·왼쪽 탐색·앱 틀 사이드, 접힌 목차·스크롤 상자·넓게 예시는 통과) · 오른쪽 끝선 어긋남(measure 덧씌운 문단·설명·cherrie-text--prose 걸림, 짧은 글·가운데 한 열·넓은 형제 없음·스크롤 표·data-span="text" 통과)) · data-audit-skip · 스크롤된 쪽 · 접힌 옆 칸 순서 · Cluster 안 글 줄 · 띠 쪽 머리 · 표 묶음 머리 행과 마지막 행 · 스크립트가 다는 클래스 · 배지로 시작하는 제목 · 알림 띠 아래 쪽 머리 · 한쪽 빈 상자 · 감긴 마지막 줄 · 열 폭 불균형 · 짧은 열 폭 · 표 가로 스크롤(글 속 표 390 포함) · select 화살표 없음 · 견본 묶음 사이 · 나란한 견본 윗선·아랫선 · 열 머리 정렬선(걸릴 것 ${pos} · 안 걸릴 것 ${neg} · only)`);
} finally {
  await browser.close();
}
