// 데이터 화면 견본 셋(TemplateTable · TemplateAnalytics · TemplateInbox)을 띄워 배치와 행동을 시험한다.
//   node tools/capture/test-template-data.mjs
// 빌드된 tokens.css · components/bundle.css · bundle.js 를 쓴다(build_tokens · build_bundle 먼저).
// 네 폭(1440·1200·700·390) × 두 테마에서 스크립트 오류·콘솔 오류·가로 넘침이 없는지 본다.
// 받은편지함은 1200px 에서 목록·읽기 창이 나란하고, 700·390px 에서 한 칸씩 보이며(고르면 읽기 창, 「← 받은편지함」으로 돌아옴),
// 읽는 글 열이 읽기 창 가운데에 있는지(좌우 여백 차 1px 이하) 잰다. 보관하면 목록에서 빠지고 토스트 「되돌리기」로 돌아오는지,
// 둘을 보관하고 차례로 되돌려도 받은 시각 순서가 그대로인지, 좁은 폭에서 처음 열 때와 보관 뒤에 보지 않은 메일이 읽음으로 바뀌지 않는지,
// 좁은 폭의 돋보기 단추가 찾기 줄을 열어 찾기와 빈 상태에 닿는지, 제목 단계가 h1 → h2 로 이어지는지, 상단 막대 단추의 누를 자리가 44px 인지 본다.
// 분석은 지표 타일이 한 줄에 다 차는지(빈 칸 없음: 넓은 화면 4칸, 700·390px 2칸 2줄), 한 줄의 카드 높이가 같은지, 한 열로 쌓인 카드 사이가 고른지,
// 기간을 바꾸면 방문자 수가 바뀌는지, 선 차트의 지난 기간이 지표 타일과 같은 기준(오늘과 맞서는 날은 같은 시각까지)인지,
// 머문 시간 분포의 구간 이름이 다 보이는지 본다. 표는 열 메뉴로 열을 끄면 머리·칸이 함께 숨는지, 행을 고르면 일괄 동작 줄이 뜨는지,
// 창고를 고르면 칩 건수가 그 창고 기준으로 다시 세어지는지, 「내보내기」가 거른 행 수를 말하는지, 700px 에서 표가 가로로 넘치지 않게
// 덜 중요한 열이 숨고 열 메뉴에도 꺼져 보이는지, 390px 에서 행이 쌓이고 「고르기」로 선택 칸이 나오며 제목과 둘째 줄이 같은 선에서 시작하는지 본다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = http.createServer(async (req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  try { const b = await fs.readFile(path.join(root, p)); res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const origin = `http://127.0.0.1:${server.address().port}`;
const browser = await launchBrowser();

async function open(name, { width = 1440, theme = 'light' } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, locale: 'ko-KR' });
  // 글꼴 CDN 은 막는다(배치는 대체 글꼴로 잰다)
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.goto(`${origin}/components/${name}/preview.html?theme=${theme}`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.Cherrie && document.querySelector('.cherrie-app-shell'), null, { timeout: 10000 });
  await page.waitForTimeout(500);
  page.done = async () => { assert.deepEqual(errors, [], `${name} ${width} ${theme} 오류`); await context.close(); };
  return page;
}
const visible = (page, sel) => page.$eval(sel, el => { const r = el.getBoundingClientRect(); return getComputedStyle(el).display !== 'none' && r.width > 0 && r.height > 0; });

let checks = 0;
try {
  // 1. 네 폭 × 두 테마: 오류와 가로 넘침이 없다
  for (const name of ['TemplateTable', 'TemplateAnalytics', 'TemplateInbox']) {
    for (const width of [1440, 1200, 700, 390]) {
      for (const theme of ['light', 'dark']) {
        const page = await open(name, { width, theme });
        const over = await page.evaluate(() => document.scrollingElement.scrollWidth - document.documentElement.clientWidth);
        assert.equal(over, 0, `${name} ${width} ${theme} 쪽이 가로로 넘친다(${over}px)`);
        await page.done(); checks++;
      }
    }
  }

  // 2. 받은편지함: 넓으면 두 칸, 좁으면 한 칸씩
  let page = await open('TemplateInbox', { width: 1200 });
  assert(await visible(page, '.pv-list') && await visible(page, '.pv-read'), '1200 목록·읽기 창이 나란하다');
  const letter = await page.evaluate(() => { const pane = document.querySelector('#ib-body').getBoundingClientRect(); const col = document.querySelector('.pv-letter').getBoundingClientRect(); return { left: col.left - pane.left, right: pane.right - col.right }; });
  assert(Math.abs(letter.left - letter.right) <= 1, `1200 읽는 글 열이 창 가운데에 있다(왼쪽 ${letter.left} · 오른쪽 ${letter.right})`);
  const before = await page.$$eval('#ib-list [role="option"]', r => r.length);
  await page.click('#ib-tools [data-act="archive"]');
  assert.equal(await page.$$eval('#ib-list [role="option"]', r => r.length), before - 1, '보관하면 목록에서 한 통 빠진다');
  await page.click('.cherrie-toast__action');
  await page.waitForTimeout(100);
  assert.equal(await page.$$eval('#ib-list [role="option"]', r => r.length), before, '「되돌리기」로 제자리에 돌아온다');
  const order = () => page.$$eval('#ib-list [role="option"]', r => r.map(o => o.dataset.value).join(' '));
  const original = await order();
  await page.click('#ib-tools [data-act="archive"]');
  await page.click('#ib-tools [data-act="archive"]');
  await page.$$eval('.cherrie-toast__action', bs => bs.forEach(b => b.click()));
  await page.waitForTimeout(100);
  assert.equal(await order(), original, '둘을 보관하고 차례로 되돌려도 목록이 받은 시각 순서 그대로다');
  await page.fill('#ib-search', 'zzz');
  const heads = await page.$$eval('h1, h2, h3', hs => hs.filter(h => h.getBoundingClientRect().height).map(h => h.tagName));
  assert.deepEqual(heads.slice(0, 2), ['H1', 'H2'], `찾기 결과가 없을 때 제목 단계가 h1 → h2 로 이어진다(${heads})`);
  assert(heads.every((h, i) => i === 0 || Number(h[1]) <= Number(heads[i - 1][1]) + 1), `제목 단계를 건너뛰지 않는다(${heads})`);
  await page.done(); checks++;
  for (const width of [700, 390]) {
    page = await open('TemplateInbox', { width });
    const unread = () => page.$$eval('#ib-list [role="option"]', r => r.filter(o => o.querySelector('.cherrie-status-dot')).map(o => o.dataset.value).join(' '));
    assert.equal(await unread(), 'm1 m2 m3', `${width} 처음에 목록만 보일 때는 아무 메일도 읽음으로 바꾸지 않는다`);
    assert(await visible(page, '.pv-list'), `${width} 처음에는 목록이 보인다`);
    assert(!(await visible(page, '.pv-read')), `${width} 처음에는 읽기 창이 숨는다`);
    await page.click('#ib-list [data-value="m2"]');
    assert(!(await visible(page, '.pv-list')) && await visible(page, '.pv-read'), `${width} 고르면 읽기 창만 보인다`);
    assert.equal(await page.$eval('#ib-subject', el => el.textContent), '디자인 검토 회의를 목요일 오후 3시로 옮깁니다', `${width} 고른 메일이 열린다`);
    const fill = await page.evaluate(() => [document.querySelector('.pv-read').getBoundingClientRect().width, document.querySelector('#ib-main').clientWidth]);
    assert(Math.abs(fill[0] - fill[1]) <= 1, `${width} 읽기 창이 본문 폭을 다 쓴다(${fill[0]} · ${fill[1]})`);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'ib-subject', `${width} 포커스가 메일 제목으로 간다`);
    const head = await page.$eval('#ib-back', el => el.getBoundingClientRect().left);
    const title = await page.$eval('.cherrie-app-shell__menu svg', el => el.getBoundingClientRect().left);
    assert(Math.abs(head - title) <= 1, `${width} 「← 받은편지함」이 상단 막대 메뉴 아이콘과 같은 선에서 시작한다(${head} · ${title})`);
    await page.click('#ib-back');
    assert(await visible(page, '.pv-list') && !(await visible(page, '.pv-read')), `${width} 돌아오면 목록만 보인다`);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('data-value')), 'm2', `${width} 포커스가 연 행으로 돌아온다`);
    await page.click('#ib-list [data-value="m2"]');
    await page.click('#ib-tools [data-act="archive"]');
    assert(await visible(page, '.pv-list'), `${width} 보관하면 목록으로 돌아온다`);
    assert.equal(await unread(), 'm1 m3', `${width} 보관 뒤 열어 보지 않은 다음 메일(m3)은 안 읽음 그대로다`);
    assert.equal(await page.evaluate(() => document.activeElement.getAttribute('data-value')), 'm3', `${width} 포커스가 다음 메일 행에 간다`);
    // 좁은 폭의 찾기: 돋보기 단추가 목록 칸의 찾기 줄을 연다
    await page.click('#ib-search-open');
    assert(await visible(page, '#ib-search-narrow'), `${width} 돋보기 단추가 찾기 줄을 연다`);
    await page.keyboard.type('견적');
    assert.equal(await page.$$eval('#ib-list [role="option"]', r => r.map(o => o.dataset.value).join(' ')), 'm6', `${width} 찾기 줄로 메일을 찾는다`);
    await page.keyboard.type('zzz');
    assert(await visible(page, '#ib-list-empty .cherrie-empty'), `${width} 찾는 메일이 없으면 빈 상태가 보인다`);
    await page.keyboard.press('Escape');
    assert(!(await visible(page, '#ib-search-narrow')) && await page.$$eval('#ib-list [role="option"]', r => r.length) === 7, `${width} Esc 로 찾기 줄을 닫으면 찾기가 풀린다`);
    // 상단 막대의 단추는 보이는 크기가 작아도 누를 자리(::after 포함)가 44px 이상이다
    const hits = await page.$$eval('.cherrie-app-shell__top .cherrie-btn', bs => bs.filter(b => b.getBoundingClientRect().width).map(b => {
      const r = b.getBoundingClientRect(), a = getComputedStyle(b, '::after');
      const grow = a.content === 'none' ? 0 : -2 * parseFloat(a.top);
      return [b.getAttribute('aria-label') || b.textContent.trim(), Math.round(Math.min(r.width, r.height) + Math.max(0, grow))];
    }));
    if (width === 390) assert(hits.every(h => h[1] >= 44), `${width} 상단 막대 단추의 누를 자리가 44px 이상이다: ${JSON.stringify(hits)}`);
    await page.done(); checks++;
  }

  // 3. 분석: 지표 타일 줄에 빈 칸이 없고, 한 줄의 카드 높이가 같고, 기간을 바꾸면 숫자가 바뀐다
  for (const [width, cols] of [[1440, 4], [1200, 4], [700, 2], [390, 2]]) {
    page = await open('TemplateAnalytics', { width });
    const tops = await page.$$eval('#an-stats > .cherrie-stat', els => els.map(e => Math.round(e.getBoundingClientRect().top)));
    const perRow = tops.filter(t => t === tops[0]).length;
    assert.equal(perRow, cols, `${width} 지표 타일 한 줄 ${perRow}칸(기대 ${cols})`);
    assert.equal(tops.length % cols, 0, `${width} 지표 타일 마지막 줄이 다 찬다`);
    for (const row of await page.$$('.pv-row')) {
      const hs = await row.$$eval(':scope > .cherrie-card', cs => cs.map(c => { const r = c.getBoundingClientRect(); return { top: Math.round(r.top), h: Math.round(r.height) }; }));
      const same = hs.filter(x => x.top === hs[0].top);
      if (same.length > 1) assert(same.every(x => x.h === same[0].h), `${width} 한 줄의 카드 높이가 같다: ${same.map(x => x.h)}`);
    }
    // 한 열로 쌓인 카드 사이 간격이 고르다(줄 안과 줄 사이가 같다)
    const cards = await page.$$eval('.pv-row > .cherrie-card', cs => cs.map(c => { const r = c.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.bottom)]; }));
    const column = cards.filter(c => c[0] === cards[0][0]);
    if (column.length === cards.length) {
      const gaps = column.slice(1).map((c, i) => c[1] - column[i][2]);
      assert(gaps.every(g => g === gaps[0]), `${width} 한 열로 쌓인 카드 사이가 고르다: ${gaps}`);
    }
    // 머문 시간 분포: 구간 이름 여섯이 다 보인다(세로 막대 x축처럼 하나 걸러 빠지지 않는다)
    const dwell = await page.$$eval('#an-dwell svg text', ts => ts.map(t => t.textContent));
    for (const k of ['10초 미만', '10~30초', '30초~1분', '1~3분', '3~10분', '10분 넘게']) assert(dwell.includes(k), `${width} 머문 시간 구간 「${k}」가 보인다`);
    if (width === 1440) {
      // 선 차트의 두 기간 합이 지표 타일의 방문자 수·변화량과 같다(차트와 타일이 같은 지난 기간을 쓴다)
      await page.click('#an-trend .cherrie-chart__switch label:nth-of-type(2)');
      await page.waitForTimeout(100);
      const sums = await page.$$eval('#an-trend table tbody tr', rs => rs.reduce((a, r) => { const c = [...r.cells].map(x => Number(x.textContent.replace(/[^0-9]/g, ''))); return [a[0] + c[1], a[1] + c[2]]; }, [0, 0]));
      const tileNow = await page.$eval('#an-stats .cherrie-stat__number', el => Number(el.textContent.replace(/[^0-9]/g, '')));
      const tileDelta = await page.$eval('#an-stats .cherrie-stat__delta span', el => el.textContent);
      assert.equal(sums[0], tileNow, '차트 이번 기간 합 = 지표 타일 방문자');
      const expect = `${(Math.abs(sums[0] - sums[1]) / sums[1] * 100).toFixed(1)}%`;
      assert.equal(tileDelta, expect, `차트 지난 기간 합으로 센 변화량(${expect})이 지표 타일 변화량과 같다(${tileDelta})`);
      assert(/%p$/.test(await page.$eval('#an-stats .cherrie-stat:nth-child(4) .cherrie-stat__delta span', el => el.textContent)), '전환율 변화는 퍼센트포인트(%p)다');
    }
    if (width === 1200) {
      const seven = await page.$eval('#an-stats .cherrie-stat__number', el => el.textContent);
      await page.click('#an-period label:nth-of-type(2)');
      await page.waitForTimeout(200);
      const thirty = await page.$eval('#an-stats .cherrie-stat__number', el => el.textContent);
      assert.notEqual(seven, thirty, '기간을 30일로 바꾸면 방문자 수가 바뀐다');
      assert(await page.$eval('#an-range', el => el.textContent.includes('바로 앞 30일')), '설명이 고른 기간을 말한다');
    }
    await page.done(); checks++;
  }

  // 4. 표: 열 끄기, 일괄 동작 줄, 창고 거르기, 390 쌓기와 고르기
  page = await open('TemplateTable', { width: 1440 });
  await page.click('[data-dt-columns]');
  await page.click('#tb-cols [data-value="price"]');
  assert(!(await visible(page, 'th[data-col="price"]')), '열 메뉴로 단가 열을 끄면 머리가 숨는다');
  assert(!(await visible(page, 'tbody td[data-col="price"]')), '열 메뉴로 단가 열을 끄면 칸이 숨는다');
  await page.keyboard.press('Escape');
  await page.click('tbody tr:first-child .cherrie-check');
  await page.waitForTimeout(300);
  assert(await visible(page, '.cherrie-datatable__bulk'), '행을 고르면 일괄 동작 줄이 뜬다');
  assert.equal(await page.$eval('[data-dt="count"]', el => el.textContent), '1', '고른 수 1');
  await page.click('[data-dt="clear"]');
  const all = await page.$eval('#tb-status [data-value="품절"] .cherrie-tag__n', el => el.textContent);
  await page.selectOption('#tb-wh', '김해');
  await page.waitForTimeout(200);
  const gh = await page.$$eval('tbody tr[data-key]', rs => rs.map(r => r.querySelector('[data-col="wh"]').textContent));
  assert(gh.length && gh.every(w => w === '김해'), '창고를 고르면 그 창고 행만 남는다');
  const ghOut = await page.$eval('#tb-status [data-value="품절"] .cherrie-tag__n', el => el.textContent);
  assert(Number(ghOut) <= Number(all), `창고를 고르면 칩 건수가 그 창고 기준이다(${all} → ${ghOut})`);
  await page.click('#tb-export-all');
  assert.equal(await page.$eval('.cherrie-toast__title', el => el.textContent), `거른 ${await page.$eval('[data-dt="range"]', el => el.textContent.match(/\/ (\d+)/)[1])}행을 엑셀 파일로 만들었다`, '「내보내기」는 거른 행 수를 말한다');
  assert.equal(await page.$eval('.cherrie-table-wrap', el => el.getAttribute('style')), null, '표 감싸개에 인라인 --_max 를 두지 않는다');
  await page.done(); checks++;
  // 700 은 표 감싸개가 634px 라 쌓기(640px 미만)다. 쌓이지 않으면서 표가 한 줄에 다 들지 않는 720 에서 덜 중요한 열이 숨는다
  for (const width of [700, 720, 1200]) {
    page = await open('TemplateTable', { width });
    const fitted = await page.$eval('.cherrie-table-wrap', el => el.scrollWidth - el.clientWidth);
    assert.equal(fitted, 0, `${width} 표가 가로로 넘치지 않는다(${fitted}px)`);
    const off = await page.$$eval('#tb-cols [aria-checked="false"]', is => is.map(i => i.dataset.value));
    const stacked = await page.$eval('#tb-table .cherrie-table', t => getComputedStyle(t.tHead).position === 'absolute');
    if (width === 700) { assert(stacked, '700 표 감싸개가 640px 미만이라 쌓인다'); assert.deepEqual(off, [], `700 쌓인 표는 열을 숨기지 않는다: ${off}`); }
    else if (width === 720) { assert(!stacked, '720 표가 쌓이지 않는다'); assert.deepEqual(off, ['safe', 'price'], `720 덜 중요한 열(안전 재고·단가)이 숨고 열 메뉴에도 꺼져 보인다: ${off}`); }
    else assert.deepEqual(off, [], `${width} 모든 열이 보인다`);
    await page.done(); checks++;
  }
  page = await open('TemplateTable', { width: 390 });
  assert(await page.$eval('#tb-table .cherrie-table', t => t.classList.contains('cherrie-table--stack')), '390 표가 쌓인다');
  assert(!(await visible(page, 'tbody tr:first-child .cherrie-table__select')), '390 선택 칸이 처음에는 숨는다');
  await page.click('#tb-pick');
  assert(await visible(page, 'tbody tr:first-child .cherrie-table__select'), '390 「고르기」를 누르면 선택 칸이 나온다');
  const starts = await page.$eval('tbody tr:first-child', tr => ['name', 'cat'].map(k => Math.round(tr.querySelector(`[data-col="${k}"]`).getBoundingClientRect().left)));
  assert.equal(starts[0], starts[1], `390 고르기 중에도 제목과 둘째 줄이 같은 선에서 시작한다(${starts})`);
  await page.done(); checks++;

  console.log(`데이터 화면 견본 시험 ${checks}건 통과`);
} finally {
  await browser.close();
  server.close();
}
