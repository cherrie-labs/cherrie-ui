// DataTable 행 높이 탭 시험. 빌드된 components/bundle.js·bundle.css 와 tokens.css 를 쓴다(python3 scripts/build_tokens.py · build_bundle.py 먼저).
// 탭 속성 data-rows(single · default · comfortable)와, 당분간 함께 읽는 2026-12-07 전의 data-density(compact · default · comfortable)를
// 같은 쪽에 두고 탭을 눌러 표에 걸리는 변형 클래스를 견준다. 처음 고른 탭(aria-selected)도 읽는지 본다.
// 옛 속성은 시작할 때 data-rows 로 바뀌고 지워져 밀도 선택자가 탭 단추에 걸리지 않는지(1200px, regular 사이트), 새 속성에 옛 값(compact)을 적어도 같은 값으로 읽는지, 모르는 값이면 경고를 내는지 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
const tokens = await fs.readFile(path.join(root, 'tokens.css'), 'utf8');
const css = await fs.readFile(path.join(root, 'components/bundle.css'), 'utf8');
const rows = Array.from({ length: 3 }, (_, i) => `<tr data-key="r${i}"><td data-col="name">행 ${i}</td></tr>`).join('');
const tabs = (attr, values, selected) => `<div class="cherrie-tabs cherrie-tabs--segmented" data-cherrie="tabs"><div class="cherrie-tabs__list" role="tablist" aria-label="행 높이">${
  values.map(v => `<button type="button" class="cherrie-tabs__tab" role="tab" aria-selected="${v === selected}"${v === selected ? '' : ' tabindex="-1"'} ${attr}="${v}">${v}</button>`).join('')}</div></div>`;
const table = (id, tabMarkup) => `<div class="cherrie-datatable" data-cherrie="datatable" id="${id}"><div class="cherrie-datatable__tools">${tabMarkup}</div>
  <table class="cherrie-table"><thead><tr><th data-col="name">이름</th></tr></thead><tbody>${rows}</tbody></table></div>`;
const html = `<!doctype html><html><head><style>${tokens}
${css}</style><script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>
${table('new', tabs('data-rows', ['single', 'default', 'comfortable'], 'default'))}
${table('old', tabs('data-density', ['compact', 'default', 'comfortable'], 'default'))}
${table('new-init', tabs('data-rows', ['single', 'default', 'comfortable'], 'single'))}
${table('old-init', tabs('data-density', ['compact', 'default', 'comfortable'], 'compact'))}
${table('mixed', tabs('data-rows', ['compact', 'default', 'comfortable'], 'compact'))}
${table('unknown', tabs('data-rows', ['tight', 'default', 'comfortable'], 'default'))}
<div class="cherrie-datatable" data-cherrie="datatable" id="sub"><div class="cherrie-datatable__tools">${tabs('data-rows', ['single', 'default', 'comfortable'], 'default')}</div>
  <table class="cherrie-table"><thead><tr><th data-col="name">이름</th><th data-col="n">수</th></tr></thead><tbody>
  <tr data-key="a"><td data-col="name">김하늘<span class="cherrie-table__sub">haneul@example.com</span></td><td data-col="n">1</td></tr>
  <tr data-key="b"><td data-col="name" title="원래 말풍선">박서준<span class="cherrie-table__sub">seojun@example.com</span></td><td data-col="n">2</td></tr>
  <tr data-key="c"><td data-col="name">이도윤</td><td data-col="n">3</td></tr></tbody></table></div>
</body></html>`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  const errors = [];
  const warnings = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'warning') warnings.push(m.text()); });
  await page.setContent(html);
  await page.waitForFunction(() => window.Cherrie && document.querySelectorAll('.cherrie-datatable').length === 7);
  await page.evaluate(() => new Promise(r => setTimeout(r, 50)));
  const variant = id => page.evaluate(id => {
    const t = document.querySelector(`#${id} .cherrie-table`);
    return ['cherrie-table--compact', 'cherrie-table--comfortable'].filter(c => t.classList.contains(c)).join(' ') || 'none';
  }, id);
  const click = (id, i) => page.evaluate(([id, i]) => document.querySelectorAll(`#${id} [role=tab]`)[i].click(), [id, i]);

  assert.equal(await variant('new-init'), 'cherrie-table--compact', 'data-rows="single" 이 처음부터 골라져 있으면 한 줄 변형을 건다');
  assert.equal(await variant('old-init'), 'cherrie-table--compact', '옛 data-density="compact" 가 처음부터 골라져 있으면 한 줄 변형을 건다');
  assert.equal(await variant('mixed'), 'cherrie-table--compact', 'data-rows="compact"(새 속성에 옛 값)도 한 줄 변형을 건다');
  console.log('PASS: 처음 고른 탭');

  const attrs = await page.evaluate(() => Array.from(document.querySelectorAll('#old [role=tab], #mixed [role=tab]'), t => [t.getAttribute('data-rows'), t.hasAttribute('data-density')]));
  assert.deepEqual(attrs, [['single', false], ['default', false], ['comfortable', false], ['single', false], ['default', false], ['comfortable', false]],
    '옛 data-density 는 data-rows 로 바뀌고 지워진다. 옛 값 compact 는 single 이 된다');
  const roles = await page.evaluate(() => {
    const names = ['--cherrie-control-h', '--cherrie-page-gutter', '--cherrie-gap-block'];
    const of = el => names.map(n => getComputedStyle(el).getPropertyValue(n).trim()).join(' ');
    return { root: of(document.documentElement), tabs: Array.from(document.querySelectorAll('[role=tab]'), of) };
  });
  assert.ok(roles.tabs.every(t => t === roles.root), `모든 탭 단추의 역할 토큰이 :root(${roles.root})와 같다: ${roles.tabs.join(' | ')}`);
  assert.equal(warnings.filter(w => w.includes('data-rows="tight"')).length, 1, '모르는 값 tight 는 경고 한 번');
  console.log('PASS: 옛 속성 바꿔 쓰기와 모르는 값 경고');

  for (const id of ['new', 'old']) {
    const seen = [];
    for (const i of [0, 2, 1]) {
      await click(id, i);
      seen.push(await variant(id));
    }
    assert.deepEqual(seen, ['cherrie-table--compact', 'cherrie-table--comfortable', 'none'], `${id}: 한 줄 → 넉넉 → 기본 순서로 변형이 바뀐다`);
  }
  console.log('PASS: 새 속성(data-rows)과 옛 속성(data-density) 탭 누르기');
  // 「한 줄」: 보조 줄을 숨기고 그 글을 칸의 title 로 옮긴다. 다른 탭으로 돌아오면 원래 title 로 되돌린다. 모든 행이 한 줄 행 높이(33px)다
  const sub = () => page.evaluate(() => {
    const t = document.querySelector('#sub .cherrie-table');
    return { cls: t.classList.contains('cherrie-table--single'), titles: Array.from(t.querySelectorAll('tbody td[data-col=name]'), c => c.getAttribute('title')),
      subShown: Array.from(t.querySelectorAll('.cherrie-table__sub'), s => s.getBoundingClientRect().height > 1), heights: Array.from(t.querySelectorAll('tbody tr'), r => r.getBoundingClientRect().height) };
  });
  await click('sub', 0);
  await page.evaluate(() => new Promise(r => setTimeout(r, 100)));
  const one = await sub();
  assert.equal(one.cls, true, '한 줄 탭은 cherrie-table--single 을 건다');
  assert.deepEqual(one.titles, ['haneul@example.com', 'seojun@example.com', null], '보조 줄 글이 칸 title 로 간다');
  assert.deepEqual(one.subShown, [false, false], '보조 줄을 화면에서 숨긴다(1px 낭독 전용 상자)');
  assert.deepEqual(one.heights, [33, 33, 33], '한 줄 탭의 모든 행이 33px');
  await click('sub', 1);
  const back = await sub();
  assert.deepEqual(back.titles, [null, '원래 말풍선', null], '기본 탭으로 돌아오면 원래 title 로 되돌린다');
  assert.deepEqual(back.subShown, [true, true], '기본 탭은 보조 줄을 보인다');
  console.log('PASS: 한 줄 탭의 보조 줄 숨김과 title 옮기기');
  assert.deepEqual(errors, [], '쪽 오류가 없다');

  // 짧은 열 폭 잠금은 글꼴을 받는 동안의 대체 글꼴 폭을 붙잡지 않는다. 글꼴이 다 오면 잠금을 풀고 다시 잰다.
  // document.fonts 의 status·ready 를 바꿔 「받는 중」을 흉내 내고, 그동안은 글자 간격으로 마감 열을 넓혀 둔다
  // 다 받았다는 신호는 loadingdone 사건이다(그리기 스크립트는 status 를 보지 않고 loadingdone 마다 다시 재게 한다)
  const lock = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  lock.on('pageerror', e => errors.push(e.message));
  const fakeFonts = `<script>(() => { let done; const ready = new Promise(r => { done = r; }); let status = 'loading';
    Object.defineProperty(document.fonts, 'status', { get: () => status, configurable: true });
    Object.defineProperty(document.fonts, 'ready', { get: () => ready, configurable: true });
    window.__fontsLoaded = () => { status = 'loaded'; done(document.fonts); document.fonts.dispatchEvent(new Event('loadingdone')); }; })();</script>`;
  const lockRows = Array.from({ length: 3 }, (_, i) => `<tr data-key="l${i}"><td data-col="title">이슈 제목 ${i}</td><td data-col="due">12-0${i + 1}(토)</td></tr>`).join('');
  await lock.setContent(`<!doctype html><html><head><style>${tokens}
${css} .fallback [data-col="due"] { letter-spacing: 4px; }</style>${fakeFonts}<script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>
<div class="cherrie-datatable fallback" data-cherrie="datatable" id="lk"><table class="cherrie-table"><thead><tr><th class="cherrie-table__primary" data-col="title" data-type="text">제목</th><th data-col="due" data-type="number">마감일</th></tr></thead><tbody>${lockRows}</tbody></table></div></body></html>`);
  await lock.evaluate(() => new Promise(r => setTimeout(r, 100)));
  const wide = await lock.evaluate(() => parseFloat(document.querySelector('#lk th[data-col="due"]').style.minWidth) || 0);
  assert(wide > 0, '받는 중에도 짧은 열을 잠근다');
  await lock.evaluate(() => { document.getElementById('lk').classList.remove('fallback'); window.__fontsLoaded(); });
  await lock.evaluate(() => new Promise(r => setTimeout(r, 100)));
  const after = await lock.evaluate(() => { const th = document.querySelector('#lk th[data-col="due"]'); const locked = parseFloat(th.style.minWidth) || 0; th.style.minWidth = ''; return { locked, free: th.getBoundingClientRect().width }; });
  assert(after.locked < wide - 4, `글꼴이 오면 잠금을 풀고 다시 잰다(받는 중 ${wide}px → ${after.locked}px)`);
  assert(Math.abs(after.locked - after.free) <= 1, `다시 잰 잠금 폭(${after.locked})이 내용 폭(${after.free})과 같다`);
  console.log('PASS: 짧은 열 폭 잠금을 글꼴이 온 뒤 다시 잰다');
  assert.deepEqual(errors, [], '쪽 오류가 없다');
} finally {
  await browser.close();
}
