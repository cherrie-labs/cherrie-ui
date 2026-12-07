// auditPage(쪽 단위 검사)의 관문 아홉을 고정 HTML 로 시험한다. 판정마다 걸려야 할 쪽과 걸리지 않아야 할 쪽을 둘 다 띄운다.
//   node tools/capture/test-page.mjs
// 빌드된 tokens.css · components/bundle.css 를 쓴다(탐침이 역할 값을 읽어야 하므로).
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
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
  const k = bundleClasses('.ui-card{}', 'el.className = "ui-code-block__copy-label"; x = `ui-tag--${tone}`;', ['뿌리는 `ui-prose-only`다.\n```html\n<nav class="ui-breadcrumb x" aria-label="경로"></nav>\n```']);
  assert.deepEqual(k, ['ui-breadcrumb', 'ui-card', 'ui-code-block__copy-label']);
  for (const c of ['ui-breadcrumb', 'ui-command-palette__empty-actions', 'ui-example__copy', 'ui-do-dont__item--do']) assert(options.classes.includes(c), c);
  assert(!options.classes.includes('ui-stack--48'));
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
async function run(body, { width = 1200, html = 'lang="ko" data-density="regular"', css = '' } = {}) {
  await page.setViewportSize({ width, height: 900 });
  await page.setContent(`<!doctype html><html ${html}><head><meta charset="utf-8"><style>${tokensCss}\n${bundleCss}\nbody{margin:0;font-family:Arial} main > p, .ui-section > p{margin:0}${css}</style></head><body class="ui-root">${body}</body></html>`);
  const result = await page.evaluate(auditPage, options);
  // 관문 아홉과 이유 없는 건너뛰기만 gate: true(capture.mjs 가 샘플에서 실패로 센다). 나머지 판정은 끝까지 경고다
  for (const w of result.warnings) assert.equal(w.gate, PAGE_GATES.includes(w.category) || w.category === '건너뛰기 이유 없음', `${w.category} 의 gate`);
  seen.push(...result.warnings.filter(w => w.gate).map(w => w.category));
  return result;
}
const seen = [];
const hits = (result, category, id) => result.warnings.filter(w => w.category === category && (!id || w.selector.includes('#' + id)));
const has = (result, category, id) => hits(result, category, id).length > 0;
const none = (result, category) => assert.deepEqual(hits(result, category).map(w => w.message), [], category);

// TopNav 사이트의 바른 쪽: 상표 x = 쪽 제목 x, 절 두 개
const topNav = `<header class="ui-top-nav"><div class="ui-top-nav__inner"><a class="ui-top-nav__brand" id="brand" href="#">상표</a></div></header>`;
const goodPage = `${topNav}
<main class="ui-page" id="page">
  <header class="ui-page-header"><div class="ui-page-header__row"><h1 class="ui-page-header__title" id="title">주문</h1></div><p class="ui-page-header__desc">설명</p></header>
  <section class="ui-section" id="s1"><div class="ui-section__header"><h2 class="ui-section__title">첫 절</h2></div><p>본문 한 줄</p><p>본문 둘째 덩어리</p></section>
  <section class="ui-section" id="s2"><div class="ui-section__header"><h2 class="ui-section__title">둘째 절</h2></div><p>본문</p></section>
</main>`;

try {
  // 판정 이름: 브라우저 안 목록과 내보낸 목록이 같다
  let r = await run(goodPage);
  assert.deepEqual(r.gates, PAGE_GATES);
  assert.equal(PAGE_GATES.length, 9);
  for (const name of [...PAGE_GATES, ...PAGE_WARNINGS]) assert(name in r.checked, `판정 ${name} 이 돌지 않았다`);
  // 바른 쪽은 관문 아홉에 걸리지 않는다
  assert.deepEqual(r.warnings.filter(w => w.gate).map(w => `${w.category}: ${w.message}`), []);

  // 1. 밀도 속성과 섬
  r = await run(goodPage, { html: 'lang="ko"' });
  assert(r.warnings.some(w => w.category === '밀도 속성과 섬' && w.tag === 'html'), '<html> 에 data-density 가 없으면 경고');
  r = await run(`${goodPage}<div data-density="compact" id="bare">맨 상자</div><div class="ui-card" data-density="compact" id="boxed">카드</div>`);
  assert(has(r, '밀도 속성과 섬', 'bare')); assert(!has(r, '밀도 속성과 섬', 'boxed'));
  r = await run(`<main class="ui-page"><form id="loose"><input class="ui-input"><input class="ui-input"><button class="ui-btn">보내기</button></form>
    <div class="ui-card" data-density="regular"><form id="island"><input class="ui-input"><input class="ui-input"><button class="ui-btn">보내기</button></form></div>
    <form id="search"><input class="ui-input"><button class="ui-btn">찾기</button></form></main>`, { html: 'lang="ko" data-density="spacious"' });
  assert(has(r, '밀도 속성과 섬', 'loose')); assert(!has(r, '밀도 속성과 섬', 'island')); assert(!has(r, '밀도 속성과 섬', 'search'));

  // 2. 상표와 쪽 제목 — 겉 틀 셋
  r = await run(goodPage); none(r, '상표와 쪽 제목');
  r = await run(goodPage, { css: '#page{padding-left:150px}' });
  assert(has(r, '상표와 쪽 제목', 'title'), 'TopNav: 쪽 제목이 상표에서 어긋나면 경고');
  const appShell = itemPad => `<div class="ui-app-shell"><div class="ui-app-shell__grid"><div class="ui-app-shell__side"><nav class="ui-sidebar"><p class="ui-sidebar__brand" id="sbrand">상표</p><ul class="ui-sidebar__list"><li><a class="ui-sidebar__item" href="#" ${itemPad ? `style="padding-left:${itemPad}px"` : ''}><span class="ui-sidebar__label">주문</span></a></li></ul></nav></div><header class="ui-app-shell__top"></header><main class="ui-app-shell__main"><div class="ui-page"><header class="ui-page-header"><div class="ui-page-header__row"><h2 class="ui-page-header__title">주문</h2></div></header></div></main></div></div>`;
  r = await run(appShell()); none(r, '상표와 쪽 제목');
  r = await run(appShell(30)); assert(has(r, '상표와 쪽 제목', 'sbrand'), 'AppShell: 상표 x ≠ 사이드 항목 안쪽 x');
  const shell = pad => `<header class="ui-top-nav ui-top-nav--full"><div class="ui-top-nav__inner"><a class="ui-top-nav__brand" id="pbrand" href="#">상표</a></div></header><div class="ui-page-shell"><nav class="ui-page-shell__nav"><div class="ui-sidebar"><ul class="ui-sidebar__list"><li><a class="ui-sidebar__item" href="#" ${pad ? `style="padding-left:${pad}px"` : ''}><span class="ui-sidebar__label">시작</span></a></li></ul></div></nav><main class="ui-page"><header class="ui-page-header"><div class="ui-page-header__row"><h1 class="ui-page-header__title">시작</h1></div></header></main></div>`;
  r = await run(shell()); none(r, '상표와 쪽 제목');
  r = await run(shell(20)); assert(has(r, '상표와 쪽 제목', 'pbrand'), 'ui-page-shell: 상표 x ≠ 탐색 항목 안쪽 x');
  // 탐색이 서랍으로 간 폭(768px 미만)에서는 상표가 메뉴 단추 뒤에 서므로 판정하지 않는다(앱 틀 서랍 폭과 같다)
  r = await run(shell(20).replace('<a class="ui-top-nav__brand"', '<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" aria-label="메뉴">≡</button><a class="ui-top-nav__brand"'), { width: 390 }); none(r, '상표와 쪽 제목');

  // 3. 시작선 수 — 1~7px 어긋남은 경고, 16·24 배수 들여쓰기는 통과
  r = await run(`${topNav}<main class="ui-page"><h1 class="ui-page-header__title">제목</h1><p>첫 문단</p><p id="nudged" style="margin-left:4px">어긋난 문단</p></main>`);
  assert(has(r, '시작선 수', 'nudged'));
  r = await run(`${topNav}<main class="ui-page"><h1 class="ui-page-header__title">제목</h1><p>첫 문단</p><p style="margin-left:24px">들여 쓴 문단</p></main>`);
  none(r, '시작선 수');

  // 4. 같은 관계의 다른 단계 — 한 쪽에서 절 직속 형제 사이가 두 값이다
  r = await run(goodPage); none(r, '같은 관계의 다른 단계');
  r = await run(goodPage.replace('<p>본문 둘째 덩어리</p>', '<p id="odd" style="margin-top:8px">본문 둘째 덩어리</p>'));
  assert(has(r, '같은 관계의 다른 단계', 'odd'));
  r = await run(goodPage, { css: '#page{padding-top:20px}' });
  assert(r.warnings.some(w => w.category === '같은 관계의 다른 단계' && w.relation === '막대 아래 ↔ 쪽 머리'), '막대 아래 ↔ 쪽 머리 ≠ page-pad-top');

  // 카드 아래 줄을 바닥으로 미는 margin-top: auto 는 간격으로 세지 않는다. 작은 카드(--compact, gap 8)는 보통 카드(gap-group)와 따로 견준다
  const cards = `<main class="ui-page"><div class="ui-grid ui-grid--2">
    <article class="ui-card"><div class="ui-card__head"><h3 class="ui-card__title">가</h3></div><div class="ui-card__body">짧은 본문</div><div class="ui-card__foot"><a class="ui-link" href="#">열기</a></div></article>
    <article class="ui-card"><div class="ui-card__head"><h3 class="ui-card__title">나</h3></div><div class="ui-card__body">긴 본문<br>둘째 줄<br>셋째 줄<br>넷째 줄</div><div class="ui-card__foot"><a class="ui-link" href="#">열기</a></div></article>
  </div><div class="ui-grid ui-grid--2"><div class="ui-card ui-card--compact"><span>아이콘</span><span>이름</span></div><div class="ui-card ui-card--compact"><span>아이콘</span><span>이름</span></div></div></main>`;
  r = await run(cards); none(r, '같은 관계의 다른 단계');
  r = await run(cards.replace('<div class="ui-card__body">짧은 본문</div>', '<div class="ui-card__body" id="cardodd" style="margin-top:4px">짧은 본문</div>'));
  assert(has(r, '같은 관계의 다른 단계', 'cardodd'), '카드 안 형제 간격이 어긋나면 그대로 경고');

  // 5. 행 높이 — 한 줄 행은 row-h 하나, 보조 줄 행은 따로, 접힌 행은 뺀다
  const table = extra => `<main class="ui-page"><div class="ui-table-wrap"><table class="ui-table" style="width:600px"><thead><tr><th>이름</th><th>값</th></tr></thead><tbody id="rows">
    <tr><td>가</td><td>1</td></tr><tr><td>나</td><td>2</td></tr>
    <tr><td><span class="ui-table__primary">다</span><span class="ui-table__sub">보조 줄</span></td><td>3</td></tr>
    <tr><td style="width:40px">아주 긴 글자가 여러 줄로 접히는 칸입니다</td><td>4</td></tr>${extra}</tbody></table></div></main>`;
  r = await run(table('')); none(r, '행 높이');
  r = await run(table('<tr><td style="padding-block:20px">라</td><td>5</td></tr>'));
  assert(has(r, '행 높이', 'rows'), '한 줄 행 높이가 둘이면 경고');
  // 복사 단추가 붙은 이름(ui-copy-text)은 조작 요소 칸이라 행이 row-h 다. 이름 칸 글자에 싸여 있거나 조작만 든 묶음(ui-cluster)에 있어도 같다
  const copy = n => `<span class="ui-copy-text"><code class="ui-code">${n}</code><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-btn--xs ui-copy" aria-label="${n} 복사"></button></span>`;
  r = await run(`<main class="ui-page"><div class="ui-table-wrap"><table class="ui-table" style="width:600px"><thead><tr><th>이름</th><th>값</th></tr></thead><tbody id="copyrows">
    <tr><td>${copy('gutter')}</td><td>1</td></tr><tr><td><span class="ui-table__primary">${copy('measure')}</span></td><td>2</td></tr>
    <tr><th scope="row" class="ui-table__nowrap">글자</th><td class="ui-table__primary"><span class="ui-cluster ui-cluster--12">${copy('label')}${copy('body')}</span></td></tr><tr><td>가</td><td>3</td></tr></tbody></table></div></main>`);
  none(r, '행 높이');
  // 글자 없는 견본 묶음이 두 줄로 감긴 칸은 접힌 행으로 보고 뺀다
  const sw = '<span style="display:inline-block;width:60px;height:20px;background:#ccc"></span>';
  r = await run(`<main class="ui-page"><div class="ui-table-wrap"><table class="ui-table" style="width:600px"><thead><tr><th>이름</th><th>견본</th></tr></thead><tbody id="swrows">
    <tr><td>가</td><td>1</td></tr><tr><td>나</td><td>2</td></tr><tr><td>다</td><td style="width:130px"><span class="ui-cluster ui-cluster--4">${sw}${sw}${sw}<span class="ui-badge">통과</span></span></td></tr></tbody></table></div></main>`);
  none(r, '행 높이');

  // 6. 제목 순서 — 카드 제목이 절 제목보다 크면 경고, 읽는 쪽 copy-lead < copy-prose 면 경고
  const order = `<main class="ui-page"><header class="ui-page-header"><div class="ui-page-header__row"><h1 class="ui-page-header__title">쪽</h1></div></header><section class="ui-section"><div class="ui-section__header"><h2 class="ui-section__title">절</h2></div><article class="ui-card"><h3 class="ui-card__title" id="ctitle">카드</h3></article></section></main>`;
  r = await run(order); none(r, '제목 순서');
  r = await run(order, { css: '#ctitle{font-size:22px}' }); assert(has(r, '제목 순서', 'ctitle'));
  const read = `<main class="ui-page" data-frame="read"><header class="ui-page-header"><div class="ui-page-header__row"><h1 class="ui-page-header__title">글</h1></div><p class="ui-page-header__desc" id="lead">설명</p></header><div class="ui-page__body"><div class="ui-prose"><p>본문</p><h2>소제목</h2><p>본문</p></div></div></main>`;
  r = await run(read); none(r, '제목 순서');
  r = await run(read, { css: '#lead{font-size:12px}' }); assert(has(r, '제목 순서', 'lead'), 'copy-lead < copy-prose');

  // 7. 390px 수렴 — 시작선 16, 글자 조작 요소 44 이상
  const narrowPage = `${topNav}<main class="ui-page"><h1 class="ui-page-header__title">제목</h1><p>문단</p><button class="ui-btn ui-btn--primary" id="btn">저장</button></main>`;
  r = await run(narrowPage, { width: 390 }); none(r, '390px 수렴');
  r = await run(narrowPage.replace('<p>문단</p>', '<p id="off" style="margin-left:8px">문단</p>'), { width: 390 });
  assert(has(r, '390px 수렴', 'off'));
  r = await run(narrowPage, { width: 390, css: '#btn{height:36px;min-height:0}' }); assert(has(r, '390px 수렴', 'btn'));
  r = await run(narrowPage, { width: 1200, css: '#btn{height:36px;min-height:0}' }); none(r, '390px 수렴');

  // 8. 없는 클래스
  r = await run(`<main class="ui-page"><div class="ui-card" id="real">카드</div><div class="ui-card ui-card--imaginary" id="ghost">없는 변형</div></main>`);
  assert(has(r, '없는 클래스', 'ghost')); assert(!has(r, '없는 클래스', 'real'));
  assert(hits(r, '없는 클래스').every(w => w.className === 'ui-card--imaginary'));

  // 읽는 쪽이 좁아 옆 칸이 쪽 머리 아래로 올라가도(CSS order) 형제 사이는 보이는 순서로 잰다
  const readPage = `<main class="ui-page" data-frame="read"><header class="ui-page-header"><div class="ui-page-header__row"><h1 class="ui-page-header__title">제목</h1></div></header><div class="ui-page__body" id="rb"><p>글</p><p>글</p></div><aside class="ui-page__aside"><nav class="ui-toc"><ol class="ui-toc__list"><li><a class="ui-toc__link" href="#a">절</a></li></ol></nav></aside></main>`;
  r = await run(readPage, { width: 700, css: '#rb > p{margin:0}' }); none(r, '리듬 밖 값'); none(r, '같은 관계의 다른 단계');

  // 글 폭: 가로로 스크롤하는 표 감싸개 안의 긴 글은 감싸개 끝에서 자른다
  r = await run(`<main class="ui-page" data-frame="read"><div class="ui-page__body"><div class="ui-prose" id="pr"><p>글</p><div class="ui-table-wrap"><table class="ui-table"><tbody><tr><td class="ui-table__nowrap">${'아주긴이름'.repeat(60)}</td></tr></tbody></table></div></div></div></main>`);
  assert(!r.warnings.some(w => w.category === '글 폭'), '스크롤 상자 안 글은 글 폭에 넣지 않는다');
  r = await run(`<main class="ui-page"><div class="ui-prose" id="pr2" style="max-width:none"><p style="white-space:nowrap">${'넓은문단'.repeat(80)}</p></div></main>`);
  assert(r.warnings.some(w => w.category === '글 폭'), '넓은 문단은 글 폭 경고');

  // 행 높이: 내용이 row-h 보다 높아 늘어난 행끼리는, 아래 선이 없는 마지막 행도 같은 높이로 본다
  const tallRows = n => `<main class="ui-page"><div class="ui-table-wrap"><table class="ui-table" id="tall"><tbody>${'<tr><td><span style="display:inline-block;height:28px">이름</span></td></tr>'.repeat(n)}</tbody></table></div></main>`;
  r = await run(tallRows(3)); assert(!hits(r, '행 높이').some(w => /높이가/.test(w.message)), '마지막 행의 빠진 선 1px 는 차이로 보지 않는다');

  // 상자 안 글자 시작: 첫 글자가 면이 있는 코드 조각 안이면 조각의 왼쪽 끝을 시작으로 본다(flex 안에서 block 이 된 조각도)
  r = await run(`<main class="ui-page"><div class="ui-stack ui-stack--block"><article class="ui-card"><div class="ui-card__head"><h3 class="ui-card__title"><code class="ui-code">border-subtle</code></h3></div></article><article class="ui-card"><div class="ui-card__head"><h3 class="ui-card__title">글자</h3></div></article></div></main>`);
  none(r, '상자 안 글자 시작');

  // 9. 제목 아래 < 제목 위
  r = await run(goodPage); none(r, '제목 아래 < 제목 위');
  r = await run(goodPage, { css: '#s2 .ui-section__header{margin-bottom:40px}' });
  assert(has(r, '제목 아래 < 제목 위'), '제목 아래가 제목 위보다 넓으면 경고');

  // 공통 예외: data-audit-skip="판정: 이유" 는 빼고 남기며, 이유가 비면 관문처럼 실패(gate: true)
  r = await run(`<main class="ui-page"><div class="ui-card ui-card--imaginary" data-audit-skip="없는 클래스: 시연용 변형">카드</div></main>`);
  none(r, '없는 클래스');
  assert.deepEqual(r.skipped.map(s => [s.judgment, s.reason]), [['없는 클래스', '시연용 변형']]);
  r = await run(`<main class="ui-page"><div class="ui-card ui-card--imaginary" data-audit-skip="없는 클래스:">카드</div></main>`);
  assert(has(r, '건너뛰기 이유 없음'));
  assert(hits(r, '건너뛰기 이유 없음').every(w => w.gate), '이유 없는 건너뛰기는 관문 경고(실패)다');
  // 관문 아홉 밖 판정(끝까지 경고)은 gate 가 false 다
  r = await run(`<main class="ui-page"><p id="wide" class="ui-text" style="max-width:none">${'글 '.repeat(400)}</p><div class="ui-prose" id="wp" style="max-width:none"><p>${'글 '.repeat(400)}</p></div></main>`);
  assert(has(r, '글 폭'), '글 폭 경고가 난다');
  assert(r.warnings.filter(w => PAGE_WARNINGS.includes(w.category)).every(w => w.gate === false), '경고 판정은 gate false');

  // 좁은 폭: 메뉴 단추가 상표 앞에 서면 막대 시작선은 메뉴 아이콘의 왼쪽 끝이다(상표는 단추 뒤로 밀린다)
  const menuNav = `<header class="ui-top-nav"><div class="ui-top-nav__inner"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" aria-label="메뉴"><svg class="ui-icon" viewBox="0 0 24 24" width="20" height="20"></svg></button><a class="ui-top-nav__brand" href="#">상표</a></div></header>`;
  const menuPage = `${menuNav}<main class="ui-page"><header class="ui-page-header"><div class="ui-page-header__row"><h1 class="ui-page-header__title" id="mtitle">제목</h1></div></header></main>`;
  r = await run(menuPage, { width: 390 }); none(r, '상표와 쪽 제목');
  r = await run(menuPage, { width: 390, css: '#mtitle{margin-left:12px}' }); assert(has(r, '상표와 쪽 제목', 'mtitle'), '메뉴 단추 시작선 ≠ 쪽 제목 x');

  // 주소의 #절로 내려온 쪽도 맨 위 기준으로 잰다(붙어 따라오는 막대 아래 ↔ 쪽 머리)
  await page.setViewportSize({ width: 1200, height: 600 });
  await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><meta charset="utf-8"><style>${tokensCss}\n${bundleCss}\nbody{margin:0} main > p, .ui-section > p{margin:0}</style></head><body class="ui-root">${goodPage}<div style="height:3000px"></div></body></html>`);
  await page.evaluate(() => scrollTo(0, 1500));
  r = await page.evaluate(auditPage, options);
  none(r, '같은 관계의 다른 단계');
  assert.equal(await page.evaluate(() => scrollY), 1500, '잰 뒤 스크롤 자리를 되돌린다');

  // 접힌 읽는 쪽: 옆 칸이 order 로 본문 위에 오면 화면 순서대로 형제 사이를 잰다
  const folded = `${topNav}<main class="ui-page" data-frame="read"><header class="ui-page-header"><div class="ui-page-header__row"><h1 class="ui-page-header__title">글</h1></div></header><div class="ui-page__body"><div class="ui-prose"><p>본문</p></div></div><aside class="ui-page__aside"><p>옆 칸</p></aside></main>`;
  r = await run(folded, { width: 700 }); none(r, '리듬 밖 값');
  r = await run(folded.replace('class="ui-page__aside"', 'class="ui-page__aside ui-page__aside--end"'), { width: 700 }); none(r, '리듬 밖 값');

  // 글 폭: 스크롤하는 코드·표 안의 글자는 세지 않는다. Cluster 안의 글 줄은 내용 폭이라 끝선으로 세지 않는다
  r = await run(`<main class="ui-page" data-frame="read"><div class="ui-page__body"><div class="ui-prose" id="pr"><p>본문</p><pre style="overflow:auto"><code>${'x'.repeat(300)}</code></pre></div></div></main>`);
  none(r, '글 폭');
  r = await run(`<main class="ui-page"><p>문단 하나가 끝선까지 가는 긴 글입니다.</p><div class="ui-card">카드</div><div class="ui-cluster"><p>짧은 메타</p><span>태그</span></div><div class="ui-cluster"><p>다른 길이의 메타 줄</p></div></main>`);
  none(r, '끝선 수');

  // 띠 쪽(bands): 막대 아래 ↔ 첫 띠의 제목은 쪽 위 여백이 아니라 띠 안쪽 여백(band-pad)이다
  const bandsPage = `${topNav}<main class="ui-page" data-frame="bands"><section class="ui-band"><header class="ui-page-header" id="bhead"><div class="ui-page-header__row"><h2 class="ui-page-header__title" id="btitle">띠 제목</h2></div></header><p>내용</p></section></main>`;
  r = await run(bandsPage); none(r, '같은 관계의 다른 단계');
  r = await run(bandsPage, { css: "#bhead{margin-top:24px}" }); assert(has(r, "같은 관계의 다른 단계", "bhead"), '띠 제목이 band-pad 에서 어긋나면 잡는다');

  // 막대와 쪽 틀 사이에 알림 띠(ui-banner)가 끼면 막대 아래 ↔ 쪽 머리를 재지 않는다. 띠가 없으면 그대로 잰다
  const bannered = goodPage.replace('<main class="ui-page" id="page">', '<div class="ui-banner ui-banner--warning" role="status">옛 판 문서를 보고 있습니다</div><main class="ui-page" id="page">');
  r = await run(bannered);
  assert(!r.warnings.some(w => w.relation === '막대 아래 ↔ 쪽 머리'), '알림 띠 아래 쪽 머리는 막대 아래 관계가 아니다');
  r = await run(goodPage, { css: '#page{padding-top:20px}' });
  assert(r.warnings.some(w => w.relation === '막대 아래 ↔ 쪽 머리'), '알림 띠가 없으면 여전히 잰다');

  // 표: 열 묶음 머리 행(th scope=colgroup)은 항목 행 높이에 넣지 않는다. 표 마지막 행은 아래 선이 없어도 같은 높이로 본다
  const tbl = rows => `<main class="ui-page"><div class="ui-table-wrap"><table class="ui-table" id="tb"><thead><tr><th>이름</th><th>값</th></tr></thead><tbody>${rows}</tbody></table></div></main>`;
  r = await run(tbl(`<tr><th scope="colgroup" colspan="2">묶음</th></tr>${'<tr><td>가</td><td>1</td></tr>'.repeat(3)}`)); none(r, '행 높이'); none(r, '390px 수렴');
  r = await run(tbl('<tr><td>가<span class="ui-table__sub">보조</span></td><td>1</td></tr>'.repeat(3))); none(r, '행 높이');

  // 부품 스크립트가 만들어 다는 클래스(CSS 규칙이 없는 묶음 이름)는 없는 클래스가 아니다
  assert(options.classes.includes('ui-chart__axis') && options.classes.includes('ui-filter-bar__sheet-label'), '스크립트가 다는 클래스도 안다');
  r = await run(`<main class="ui-page"><span class="ui-filter-bar__sheet-label">필터</span><span class="ui-nope" id="nope">x</span></main>`);
  assert(has(r, '없는 클래스', 'nope') && !hits(r, '없는 클래스').some(w => /sheet-label/.test(w.message)), '스크립트 클래스는 빼고 오타는 잡는다');

  // 제목이 배지(공지·말머리)로 시작하면 배지 상자의 왼쪽 끝이 제목 시작선이다
  r = await run(goodPage.replace('id="title">주문', 'id="title"><span class="ui-badge">공지</span> 주문'));
  none(r, '상표와 쪽 제목');

  // 한쪽 빈 상자(경고): 상자 안 덩어리가 최대 폭에서 멈춰 한쪽에 붙으면 걸리고, 가운데·채우기·글 문단·폼 칸·줄 배치·좁은 상자는 걸리지 않는다
  // 시험 카드는 폭을 못 박고 가운데에 둔다(카드 자체가 쪽에서 한쪽에 붙으면 그 카드가 먼저 걸린다)
  const card = (inner, w = 560) => `<main class="ui-page"><div class="ui-card" id="box" style="width:${w}px;margin-inline:auto"><div class="ui-card__body">${inner}</div></div></main>`;
  const block = (id, style) => `<div id="${id}" style="height:40px;background:var(--surface-2);${style}"></div>`;
  r = await run(card(block('stuck', 'max-width:400px')));
  assert(has(r, '한쪽 빈 상자', 'stuck'), '카드 안 400px 덩어리가 왼쪽에 붙어 오른쪽만 비면 경고');
  assert(hits(r, '한쪽 빈 상자', 'stuck').every(w => w.gate === false && w.right > w.left), '경고이고 오른쪽 빈 폭이 더 크다');
  // 달력(400px 에서 멈춤)은 카드 안에서 가운데에 선다. 왼쪽에 붙이면(예약 달력의 옛 모습) 걸린다
  const cal = '<div class="ui-calendar" id="cal"><div style="height:40px"></div></div>';
  r = await run(card(cal)); none(r, '한쪽 빈 상자');
  r = await run(card(cal), { css: '#cal{margin-inline:0}' });
  assert(has(r, '한쪽 빈 상자', 'cal'), '왼쪽에 붙은 달력은 경고');
  r = await run(card(block('end', 'max-width:400px;margin-left:auto')));
  assert(has(r, '한쪽 빈 상자', 'end'), '오른쪽에 붙어 왼쪽만 비어도 경고');
  r = await run(card(block('mid', 'max-width:400px;margin-inline:auto'))); none(r, '한쪽 빈 상자');
  r = await run(card(block('fill', ''))); none(r, '한쪽 빈 상자');
  r = await run(card(block('small', 'max-width:500px'))); none(r, '한쪽 빈 상자'); // 빈 폭 차 12px < max(24, 8%)
  r = await run(card(block('fits', 'max-width:400px'), 420)); none(r, '한쪽 빈 상자'); // 상자가 좁아 덩어리가 채운다
  // 못 박은 폭(width: 390px 휴대폰 틀)도 멈춘 폭이다. 작은 요소(점·아이콘, 폭 120 미만)와 measure 절반 미만의 짧은 글 상자
  r = await run(card(block('phone', 'width:390px'), 900));
  assert(has(r, '한쪽 빈 상자', 'phone'), '900px 카드 안 390px 틀이 왼쪽에 붙으면 경고');
  r = await run(card(block('phone', 'width:390px;margin-inline:auto'), 900)); none(r, '한쪽 빈 상자');
  r = await run(card(`<div id="dot" style="width:8px;height:8px;background:var(--accent)"></div>`)); none(r, '한쪽 빈 상자');
  r = await run(card(`<p id="nums" style="max-width:160px;text-align:right">1,111<br>8,888<br>12,000</p>`));
  assert(has(r, '한쪽 빈 상자', 'nums'), '짧은 폭(160px)에서 멈춘 글 상자는 읽는 폭 예외가 아니다');
  r = await run(card(`<p id="para" style="max-width:var(--measure)">${'긴 문단 '.repeat(80)}</p><div class="ui-prose" id="prose" style="max-width:480px">${'읽는 글 '.repeat(60)}</div>`, 1000)); none(r, '한쪽 빈 상자'); // 읽는 폭(measure 절반 이상)에서 멈춘 글
  r = await run(card('<div class="ui-field ui-field--short"><label class="ui-field__label" for="z">우편번호</label><input class="ui-input" id="z"></div>')); none(r, '한쪽 빈 상자');
  r = await run(card(`<div style="display:flex;gap:16px">${block('row', 'max-width:200px;flex:1')}<button class="ui-btn">찾기</button></div>`)); none(r, '한쪽 빈 상자');
  r = await run(`<main class="ui-page"><div class="ui-table-wrap"><table class="ui-table"><tbody><tr><td><span class="ui-table__truncate" style="display:block;max-width:180px">말줄임으로 자르는 긴 이름</span></td><td>값</td></tr></tbody></table></div></main>`); none(r, '한쪽 빈 상자');
  // 쪽 본문: 덩어리가 최대 폭에서 멈추고 왼쪽에 붙으면 걸린다(가운데면 통과)
  r = await run(`<div id="wide" style="max-width:800px"><h1>제목</h1><p>본문</p></div>`, { width: 1440 });
  assert(has(r, '한쪽 빈 상자', 'wide'), '쪽 안 본문 덩어리가 최대 폭에서 멈춰 왼쪽에 붙으면 경고');
  r = await run(`<div id="wide" style="max-width:800px;margin-inline:auto"><h1>제목</h1><p>본문</p></div>`, { width: 1440 }); none(r, '한쪽 빈 상자');
  // 이유를 단 건너뛰기는 뺀다
  r = await run(card(block('skipped', 'max-width:400px" data-audit-skip="한쪽 빈 상자: 견본 폭 그림')));
  none(r, '한쪽 빈 상자'); assert(r.skipped.some(s => s.judgment === '한쪽 빈 상자'));
  // only 로 이 판정만 돌릴 수 있다(check-balance.mjs)
  await page.setViewportSize({ width: 1200, height: 900 });
  await page.setContent(`<!doctype html><html lang="ko" data-density="regular"><head><style>${tokensCss}\n${bundleCss}</style></head><body class="ui-root">${card(block('only', 'max-width:400px'))}</body></html>`);
  const onlyResult = await page.evaluate(auditPage, { ...options, only: ['한쪽 빈 상자'] });
  assert.deepEqual(Object.keys(onlyResult.checked), ['한쪽 빈 상자'], 'only 는 고른 판정만 돌린다');
  assert.deepEqual(onlyResult.warnings.map(w => w.category), ['한쪽 빈 상자']);

  // 관문 아홉이 저마다 한 번 이상 실패(gate: true)로 잡혔다
  assert.deepEqual(PAGE_GATES.filter(g => !seen.includes(g)), [], '실패로 잡힌 적 없는 관문');
  // 경고 행은 관문 여부와 위치를 갖는다
  assert(r.warnings.every(w => typeof w.gate === 'boolean' && w.selector && w.rect));
  console.log('PASS: 관문 아홉(밀도 속성과 섬 · 상표와 쪽 제목 3틀 + 좁은 폭 메뉴 단추 · 시작선 수 · 같은 관계의 다른 단계 · 행 높이 · 제목 순서 · 390px 수렴 · 없는 클래스 · 제목 아래 < 제목 위) · data-audit-skip · 스크롤된 쪽 · 접힌 옆 칸 순서 · 글 폭의 코드 · Cluster 안 글 줄 · 띠 쪽 머리 · 표 묶음 머리 행과 마지막 행 · 스크립트가 다는 클래스 · 배지로 시작하는 제목 · 알림 띠 아래 쪽 머리 · 한쪽 빈 상자(걸릴 것 6 · 안 걸릴 것 13 · only)');
} finally {
  await browser.close();
}
