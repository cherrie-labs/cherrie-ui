// data-cherrie 행동의 정리와 다시 붙이기 시험. 빌드된 components/bundle.js 를 쓴다(python3 scripts/build_bundle.py 먼저).
// 1) 요소가 문서에서 빠지면 setup 이 돌려준 정리 함수가 불려 document 듣개가 사라진다.
// 2) 같은 요소가 다시 붙으면 setup 이 다시 돌고, 지은 칸이 두 겹이 되지 않으며 값·쪽이 이어진다.
// 3) 같은 묶음 안에서 옮겨진 요소는 정리도 재설정도 하지 않는다.
// 4) 명령형으로 그린 차트(Cherrie.chart.render)도 요소가 빠지면 크기 감시를 멈추고, 다시 붙으면 다시 건다.
// 5) 같은 순간에 붙었다 다시 빠진 요소에는 행동을 붙이지 않는다(듣개가 남지 않는다).
// 6) 시트가 열린 채 FilterBar 가 빠져도 모달 층 기록에 문서 밖 dialog 가 남지 않는다.
// 7) 상태를 가진 부품마다 components/*/preview.html 에서 값 바꿈 → 뗌 → 붙임 → 값 비교.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
// 번들보다 먼저 돌아 document 에 단 keydown 듣개 수와 ResizeObserver 끊기 수를 센다
const probe = `<script>
  window.__docKeys = new Set();
  const add = EventTarget.prototype.addEventListener, rem = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.addEventListener = function (t, fn, o) { if (this === document && t === 'keydown') __docKeys.add(fn); return add.call(this, t, fn, o); };
  EventTarget.prototype.removeEventListener = function (t, fn, o) { if (this === document && t === 'keydown') __docKeys.delete(fn); return rem.call(this, t, fn, o); };
  window.__roOff = 0;
  const off = ResizeObserver.prototype.disconnect;
  ResizeObserver.prototype.disconnect = function () { __roOff++; return off.call(this); };
</script>`;
const rows = Array.from({ length: 25 }, (_, i) => `<tr data-key="r${i}"><td data-col="name">행 ${i}</td></tr>`).join('');
const html = `<!doctype html><html><head>${probe}<script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>
<div id="tip-host"><span class="cherrie-tooltip-anchor" data-cherrie="tooltip" id="tip"><button type="button">단추</button><span class="cherrie-tooltip">설명</span></span></div>
<div id="date-host"><div class="cherrie-field cherrie-date-input" data-cherrie="date-input" id="date" data-name="visit"><label class="cherrie-field__label">날짜</label><input class="cherrie-input"></div></div>
<div id="dt-host"><div class="cherrie-datatable" data-cherrie="datatable" id="dt" data-size="10"><table class="cherrie-table"><thead><tr><th data-col="name">이름</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="cherrie-datatable__foot"><span data-dt="range"></span><nav class="cherrie-pagination" data-dt="pagination"></nav></div></div></div>
<div id="chart-host"><div id="chart"></div></div>
<div id="cb-host"><div class="cherrie-combobox" data-cherrie="combobox" data-name="city" id="cb"><div class="cherrie-combobox__control"><input class="cherrie-combobox__input" type="text"></div>
  <select class="cherrie-combobox__source" hidden><option value="seoul" selected>서울</option><option value="busan">부산</option></select></div></div>
</body></html>`;

const browser = await launchBrowser();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setContent(html);
  await page.waitForFunction(() => window.Cherrie && Cherrie.dateInput && Cherrie.dateInput.get('date'));
  const settle = () => page.evaluate(() => new Promise(r => setTimeout(r, 30)));

  // 1) 빠지면 정리, 다시 붙으면 다시 설정
  const base = await page.evaluate(() => __docKeys.size);
  await page.evaluate(() => document.getElementById('tip').remove());
  await settle();
  assert.equal(await page.evaluate(() => __docKeys.size), base - 1, '빠진 Tooltip 의 document keydown 듣개를 뗀다');
  console.log('PASS: 빠진 요소의 정리 함수');

  // 2) 같은 요소를 다시 붙이기: DateInput 값과 틀, DataTable 쪽
  const date = await page.evaluate(async () => {
    const el = document.getElementById('date');
    Cherrie.dateInput.get(el).setValue('2026-10-17');
    const host = el.parentNode;
    el.remove();
    await new Promise(r => setTimeout(r, 30));
    host.appendChild(el);
    await new Promise(r => setTimeout(r, 30));
    return { boxes: el.querySelectorAll('.cherrie-date-input__box').length, hidden: el.querySelectorAll('input[type=hidden]').length, value: Cherrie.dateInput.get(el).getValue() };
  });
  assert.deepEqual(date, { boxes: 1, hidden: 1, value: '2026-10-17' });
  const tip = await page.evaluate(async () => {
    const t = document.createElement('span');
    t.className = 'cherrie-tooltip-anchor'; t.setAttribute('data-cherrie', 'tooltip');
    t.innerHTML = '<button type="button">단추</button><span class="cherrie-tooltip">설명</span>';
    const before = __docKeys.size;
    document.body.appendChild(t);
    await new Promise(r => setTimeout(r, 30));
    t.remove();
    await new Promise(r => setTimeout(r, 30));
    document.body.appendChild(t);
    await new Promise(r => setTimeout(r, 30));
    return { added: __docKeys.size - before, described: t.querySelector('button').getAttribute('aria-describedby').split(' ').length };
  });
  assert.deepEqual(tip, { added: 1, described: 1 }, '다시 붙은 Tooltip 은 듣개 하나·설명 연결 하나');
  const dt = await page.evaluate(async () => {
    const el = document.getElementById('dt');
    el.querySelector('[data-pg="2"]').click();
    const host = el.parentNode;
    el.remove();
    await new Promise(r => setTimeout(r, 30));
    const total = el.querySelectorAll('tbody tr[data-key]').length;
    host.appendChild(el);
    await new Promise(r => setTimeout(r, 30));
    return { total, page: el.querySelector('[aria-current="page"]').textContent, first: el.querySelector('tbody tr').getAttribute('data-key') };
  });
  assert.deepEqual(dt, { total: 25, page: '2', first: 'r10' }, 'DataTable 은 모든 행을 되돌려 두고 2쪽을 이어 보인다');
  // Combobox: 원문 <option selected> 가 아니라 떼기 직전에 고른 값(지운 경우 빈 값)을 잇는다
  const cb = await page.evaluate(async () => {
    const w = () => new Promise(r => setTimeout(r, 30));
    const el = document.getElementById('cb'), host = el.parentNode;
    const read = () => [Cherrie.combobox.getValue(el), el.querySelector('.cherrie-combobox__input').value];
    const out = [read()];
    Cherrie.combobox.setValue(el, 'busan');
    el.remove(); await w(); host.appendChild(el); await w();
    out.push(read());
    Cherrie.combobox.clear(el);
    el.remove(); await w(); host.appendChild(el); await w();
    out.push(read(), el.querySelectorAll('.cherrie-combobox__toggle').length);
    return out;
  });
  assert.deepEqual(cb, [['seoul', '서울'], ['busan', '부산'], ['', ''], 1]);
  console.log('PASS: 다시 붙은 요소의 재설정(틀 한 겹, 값·쪽 이어받기)');

  // 3) 같은 묶음 안에서 옮기기
  const moved = await page.evaluate(async () => {
    const el = document.getElementById('date');
    const box = el.querySelector('.cherrie-date-input__box');
    document.getElementById('dt-host').appendChild(el);
    await new Promise(r => setTimeout(r, 30));
    return el.querySelector('.cherrie-date-input__box') === box;
  });
  assert.equal(moved, true, '옮겨진 요소는 다시 짓지 않는다');
  console.log('PASS: 옮겨진 요소는 그대로');

  // 4) 명령형 차트: 빠지면 크기 감시를 멈추고, 다시 붙으면 다시 건다. data-cherrie 만 단 차트도 같다
  const spec = { type: 'bar', title: '시험', data: [{ m: '가', v: 1 }, { m: '나', v: 2 }], x: { key: 'm', type: 'category' }, series: [{ key: 'v', label: '값' }] };
  const charts = await page.evaluate(async spec => {
    const w = ms => new Promise(r => setTimeout(r, ms || 60));
    const host = document.getElementById('chart-host');
    const el = document.getElementById('chart');
    const bare = document.createElement('div'); bare.setAttribute('data-cherrie', 'chart');
    host.appendChild(bare);
    await w();
    Cherrie.chart.render(el, spec);
    Cherrie.chart.render(bare, spec);
    host.style.width = '600px';
    await w(120);
    const before = __roOff;
    host.remove();
    await w();
    const off = __roOff - before;
    document.body.appendChild(host);
    await w();
    host.style.width = '300px';
    await w(200);
    const svgW = n => Math.round(n.querySelector('svg').getBoundingClientRect().width);
    return { off, widths: [svgW(el), svgW(bare)], updated: [!!Cherrie.chart.update(el, { title: '바뀜' }), !!Cherrie.chart.update(bare, { title: '바뀜' })] };
  }, spec);
  assert.ok(charts.off >= 2, '빠진 차트의 ResizeObserver 를 끊는다');
  assert.ok(charts.widths.every(x => x <= 300), `다시 붙은 차트는 폭 변화에 맞춰 다시 그린다: ${charts.widths}`);
  assert.deepEqual(charts.updated, [true, true], '다시 붙은 차트도 update 가 된다');
  console.log('PASS: 차트 정리와 다시 붙이기(명령형·원문 없는 data-cherrie)');

  // 5) 한 틱에 innerHTML 을 두 번 바꾸면 첫 번째로 그린 요소는 이미 문서 밖이다. 거기에 행동을 붙이지 않는다
  const burst = await page.evaluate(async () => {
    const w = ms => new Promise(r => setTimeout(r, ms || 30));
    const view = document.createElement('div'); document.body.appendChild(view);
    const tip = '<span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button">단추</button><span class="cherrie-tooltip">설명</span></span>';
    view.innerHTML = tip; await w();
    const base = __docKeys.size;
    for (let i = 0; i < 10; i++) { view.innerHTML = tip; view.innerHTML = tip; await w(); }
    const after = __docKeys.size;
    view.remove(); await w();
    return { base, after, removed: __docKeys.size };
  });
  assert.equal(burst.after, burst.base, `연달아 그려도 document keydown 듣개가 늘지 않는다: ${JSON.stringify(burst)}`);
  assert.equal(burst.removed, burst.base - 1, '마지막으로 그린 요소를 지우면 듣개가 하나 줄어든다');
  console.log('PASS: 같은 순간에 붙었다 빠진 요소는 건너뜀');
  assert.deepEqual(errors, []);

  // 미리보기 쪽을 띄울 작은 정적 서버. 바깥 주소(글꼴·CDN)는 막는다
  const server = http.createServer(async (req, res) => {
    try {
      const file = path.join(root, decodeURIComponent(new URL(req.url, 'http://x').pathname));
      if (!file.startsWith(root)) throw new Error('outside');
      const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' }[path.extname(file)] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': type }); res.end(await fs.readFile(file));
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const context = await browser.newContext({ viewport: { width: 1200, height: 900 } });
  await context.route(/^https?:\/\/(?!127\.0\.0\.1)/, route => route.abort());
  const open = async (comp, width = 1200) => {
    const p = await context.newPage();
    await p.setViewportSize({ width, height: 900 });
    await p.goto(`${origin}/components/${comp}/preview.html`, { waitUntil: 'load' });
    await p.waitForFunction(() => window.Cherrie);
    await p.waitForTimeout(200);
    return p;
  };
  try {
    // 6) 시트가 열린 채 FilterBar 가 빠지면 시트를 닫는다. 모달 층 기록에 문서 밖 dialog 가 남지 않고 토스트가 문서 안에 뜬다
    const fb = await open('FilterBar', 390);
    const sheet = await fb.evaluate(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms || 60));
      const bar = [...document.querySelectorAll('[data-cherrie~="filter-bar"]')].find(b => { const t = b.querySelector('.cherrie-filter-bar__sheet-toggle'); return t && t.offsetParent; });
      bar.querySelector('.cherrie-filter-bar__sheet-toggle').click();
      await w(300);
      const dlg = Cherrie.modal.top();
      const opened = !!dlg && dlg.open;
      bar.remove();
      await w(300);
      Cherrie.toast.show({ title: '시험' });
      await w();
      const region = document.querySelector('.cherrie-toast-region');
      return { opened, top: Cherrie.modal.top(), dialogOpen: dlg.open, region: !!region && region.parentNode === document.body };
    });
    assert.deepEqual(sheet, { opened: true, top: null, dialogOpen: false, region: true });
    await fb.close();
    console.log('PASS: 시트가 열린 채 빠진 FilterBar(모달 층·토스트)');

    // 7) 값 바꿈 → 뗌 → 붙임 → 값 비교. change 는 값을 바꾸고, read 는 비교할 값을 돌려준다(문자열로 넘겨 쪽 안에서 돈다)
    const cases = [
      ['MultiSelect', '#ms-skill-root', `el => { Cherrie.multiSelect.setValue(el, [...el.querySelectorAll('.cherrie-multi-select__source option')].map(o => o.value).slice(-2)); }`,
        `el => [Cherrie.multiSelect.getValue(el), el.querySelectorAll('.cherrie-multi-select__tag').length]`],
      ['TagInput', '[data-cherrie~="tag-input"]', `el => { Cherrie.tagInput.setValue(el, ['park@example.com']); }`,
        `el => [Cherrie.tagInput.getValue(el), el.querySelectorAll('.cherrie-tag-input__tag').length, el.querySelectorAll('input[type=hidden]').length]`],
      ['OtpInput', '#otp4', `el => { const c = el.querySelectorAll('.cherrie-otp-input__cell'); c[0].value = '1'; c[0].dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: '1' })); c[1].value = '2'; c[1].dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: '2' })); }`,
        `el => [Cherrie.otpInput.getValue(el), el.querySelectorAll('.cherrie-otp-input__cell').length]`],
      ['OtpInput', '#otp4', `el => { Cherrie.otpInput.setError(el, '틀렸습니다'); }`, `el => [el.hasAttribute('data-error'), el.closest('.cherrie-field, body').querySelectorAll('.cherrie-field__error:not([hidden])').length]`],
      ['NumberInput', '[data-cherrie~="number-input"]', `el => { Cherrie.numberInput.setValue(el, 7); }`, `el => Cherrie.numberInput.getValue(el)`],
      ['Slider', '[data-cherrie~="slider"]', `el => { const i = el.querySelector('input[type=range]'); i.value = '75'; i.dispatchEvent(new Event('input', { bubbles: true })); }`,
        `el => [el.querySelector('input[type=range]').value, el.textContent.replace(/\\s+/g, ' ').trim()]`],
      ['SegmentedControl', '#pv-seg1', `el => { [...el.querySelectorAll('input')].find(i => !i.checked).click(); }`, `el => Cherrie.segmented.value(el)`],
      ['ToggleGroup', '#pv-single', `el => { [...el.querySelectorAll('button')].find(b => b.getAttribute('aria-pressed') !== 'true').click(); }`, `el => JSON.stringify(Cherrie.toggleGroup.value(el))`],
      ['Tabs', '[data-cherrie~="tabs"]', `el => { [...el.querySelectorAll('[role=tab]')].find(t => t.getAttribute('aria-selected') !== 'true').click(); }`,
        `el => [...el.querySelectorAll('[role=tab]')].map(t => t.getAttribute('aria-selected')).join()`],
      ['Pagination', '#pg-main', `el => { Cherrie.pagination.set(el, 8); }`, `el => [Cherrie.pagination.get(el), el.querySelector('[aria-current="page"]').textContent]`],
      ['Calendar', '[data-cherrie~="calendar"]', `el => { const a = Cherrie.calendar.get(el); a.setValue('2026-11-03'); a.setMarks({ '2026-12-10': 2 }); a.setView(2026, 12); }`,
        `el => [Cherrie.calendar.get(el).getValue(), el.querySelector('.cherrie-calendar__title').textContent, el.querySelectorAll('[data-mark]').length]`],
      ['DateRangeInput', '[data-cherrie~="date-range-input"]', `el => { const [s, e] = el.querySelectorAll('.cherrie-date-range-input__field'); s.value = '2026-10-01'; e.value = '2026-10-32'; e.dispatchEvent(new Event('change', { bubbles: true })); Cherrie.dateRangeInput.get(el).validate(); }`,
        `el => [...el.querySelectorAll('.cherrie-date-range-input__field')].map(i => i.value + ':' + i.getAttribute('aria-invalid')).concat(el.querySelector('.cherrie-date-range-input__box').nextElementSibling.className)`],
      ['TimeInput', '[data-cherrie~="time-input"]', `el => { const i = el.querySelector('input.cherrie-input'); i.value = '25:70'; Cherrie.timeInput.get(el).validate(); }`,
        `el => [el.querySelector('input.cherrie-input').value, el.querySelector('input.cherrie-input').getAttribute('aria-invalid')]`],
      ['Timer', '[data-cherrie~="timer"]', `el => { el.querySelector('[data-timer-action="toggle"]').click(); }`, `el => el.getAttribute("data-status")`],
      ['TableOfContents', '[data-cherrie~="toc"][aria-label="이 쪽 목차 (접힘)"]', `el => { Cherrie.toc.open(el); }`, `el => [el.hasAttribute('data-open'), el.querySelector('.cherrie-toc__toggle').getAttribute('aria-expanded')].join()`],
      ['Example', '#pv-open', `el => { Cherrie.example.code(el, true); Cherrie.example.set(el, { theme: 'light', width: 'wide' }); }`,
        `el => [JSON.stringify(Cherrie.example.state(el)), el.querySelector('.cherrie-example__toggle').getAttribute('aria-expanded'), el.querySelectorAll('.cherrie-example__code').length]`],
      ['Mermaid', '[data-cherrie~="mermaid"]', `el => { el.querySelectorAll('[role=tab]')[1].click(); }`, `el => [...el.querySelectorAll('[role=tab]')].map(t => t.getAttribute('aria-selected')).join()`],
    ];
    const failures = [];
    for (const [comp, sel, change, read] of cases) {
      const p = await open(comp);
      const pageErrors = [];
      p.on('pageerror', e => pageErrors.push(e.message));
      const r = await p.evaluate(async ([sel, change, read]) => {
        const w = ms => new Promise(res => setTimeout(res, ms || 80));
        const el = document.querySelector(sel);
        const ch = eval(change), rd = eval(read);
        ch(el); await w();
        const before = JSON.stringify(rd(el));
        const mark = document.createComment('mark'); el.before(mark);
        el.remove(); await w(); mark.replaceWith(el); await w(150);
        return { before, after: JSON.stringify(rd(el)) };
      }, [sel, change, read]);
      if (r.before !== r.after || pageErrors.length) failures.push(`${comp} ${sel}: ${r.before} → ${r.after} ${pageErrors.join(' ')}`);
      await p.close();
    }
    assert.deepEqual(failures, [], '다시 붙은 부품은 바꾼 값을 잇는다');
    console.log(`PASS: 값 바꿈 → 뗌 → 붙임 → 값 비교 ${cases.length}건`);
  } finally { await context.close(); server.close(); }
} finally { await browser.close(); }
