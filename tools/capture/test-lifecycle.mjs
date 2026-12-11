// data-cherrie 행동의 정리와 다시 붙이기 시험. 빌드된 components/bundle.js 를 쓴다(python3 scripts/build_bundle.py 먼저).
// 1) 요소가 문서에서 빠지면 연결 층이 그 요소의 기계를 destroy 하고 붙은 기록(Cherrie.machine)을 비운다.
// 2) 같은 요소가 다시 붙으면 기계가 새로 붙고, 지은 칸이 두 겹이 되지 않으며 값·쪽이 이어진다.
// 3) 같은 묶음 안에서 옮겨진 요소는 정리도 재설정도 하지 않는다.
// 4) 명령형으로 그린 차트(Cherrie.chart.render)도 요소가 빠지면 크기 감시를 멈추고, 다시 붙으면 다시 건다.
// 5) 같은 순간에 붙었다 다시 빠진 요소에는 기계를 붙이지 않는다(문서 밖 요소에 기계가 남지 않는다).
// 6) 시트가 열린 채 FilterBar 가 빠지면 시트가 닫히고, 그 뒤에도 토스트가 문서 안에 뜬다.
// 7) 상태를 가진 부품마다 components/*/preview.html 에서 값 바꿈 → 뗌 → 붙임. 계약(src/headless/CONTRACT.md): 빠지면 부품이 만든 요소를 빼고 적은 속성을 처음 값으로 되돌린다.
//    뗀 직후 마크업이 붙기 전 모습(원문의 요소 차례)이고, 다시 붙으면 새 기계가 정상 동작한다. 값이 네이티브 input·속성에 사는 부품은 값이 이어지고, 기계 안에 사는 부품은 처음 값으로 돌아간다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchBrowser } from './browser.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const bundle = await fs.readFile(path.join(root, 'components/bundle.js'), 'utf8');
// 번들보다 먼저 돌아 ResizeObserver 끊기 수를 센다. 부품이 붙고 떨어지는 것은 Cherrie.machine(뿌리)로 본다(붙은 기계, 없으면 null).
// 기계의 destroy 를 바꿔 끼워 부른 횟수를 센다(떨어질 때 연결 층이 destroy 를 부르는지)
const probe = `<script>
  window.__destroyed = 0;
  window.__watchDestroy = el => { const m = Cherrie.machine(el); if (!m) return null; const d = m.destroy; m.destroy = function () { __destroyed++; return d.apply(this, arguments); }; return m; };
  window.__roOff = 0;
  const off = ResizeObserver.prototype.disconnect;
  ResizeObserver.prototype.disconnect = function () { __roOff++; return off.call(this); };
</script>`;
const rows = Array.from({ length: 25 }, (_, i) => `<tr data-key="r${i}"><td data-col="name">행 ${i}</td></tr>`).join('');
const html = `<!doctype html><html><head>${probe}<script>${bundle.replace(/<\/script/gi, '<\\/script')}</script></head><body>
<div id="tip-host"><span class="cherrie-tooltip-anchor" data-cherrie="tooltip" id="tip"><button type="button">단추</button><span class="cherrie-tooltip" role="tooltip">설명</span></span></div>
<div id="date-host"><div class="cherrie-field cherrie-date-input" data-cherrie="date-input" id="date" data-name="visit"><label class="cherrie-field__label">날짜</label><div class="cherrie-input-wrap cherrie-date-input__box" data-cherrie-part="box"><input class="cherrie-input"></div></div></div>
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
  await page.waitForFunction(() => window.Cherrie && Cherrie.get && Cherrie.get('date'));
  const settle = () => page.evaluate(() => new Promise(r => setTimeout(r, 30)));

  // 1) 빠지면 정리, 다시 붙으면 다시 설정
  const gone = await page.evaluate(async () => {
    const el = document.getElementById('tip');
    const watched = !!__watchDestroy(el);
    el.remove();
    await new Promise(r => setTimeout(r, 30));
    return { watched, destroyed: __destroyed, machine: Cherrie.machine(el) };
  });
  assert.deepEqual(gone, { watched: true, destroyed: 1, machine: null }, '빠진 Tooltip 의 기계를 destroy 하고 붙은 기록을 비운다');
  console.log('PASS: 빠진 요소의 정리 함수');

  // 2) 같은 요소를 다시 붙이기: DateInput 값과 틀, DataTable 쪽
  const date = await page.evaluate(async () => {
    const el = document.getElementById('date');
    Cherrie.get(el).setValue('2026-10-17');
    const host = el.parentNode;
    el.remove();
    await new Promise(r => setTimeout(r, 30));
    host.appendChild(el);
    await new Promise(r => setTimeout(r, 30));
    return { boxes: el.querySelectorAll('.cherrie-date-input__box').length, hidden: el.querySelectorAll('input[type=hidden]').length, value: Cherrie.get(el).getValue() };
  });
  assert.deepEqual(date, { boxes: 1, hidden: 1, value: '2026-10-17' });
  const tip = await page.evaluate(async () => {
    const t = document.createElement('span');
    t.className = 'cherrie-tooltip-anchor'; t.setAttribute('data-cherrie', 'tooltip');
    t.innerHTML = '<button type="button">단추</button><span class="cherrie-tooltip" role="tooltip">설명</span>';
    document.body.appendChild(t);
    await new Promise(r => setTimeout(r, 30));
    const first = __watchDestroy(t);
    t.remove();
    await new Promise(r => setTimeout(r, 30));
    const dropped = __destroyed;
    document.body.appendChild(t);
    await new Promise(r => setTimeout(r, 30));
    const again = Cherrie.machine(t);
    return { added: again && again !== first ? 1 : 0, dropped, described: t.querySelector('button').getAttribute('aria-describedby').split(' ').length };
  });
  assert.deepEqual(tip, { added: 1, dropped: 2, described: 1 }, '다시 붙은 Tooltip 은 새 기계 하나·설명 연결 하나(떨어질 때 옛 기계는 destroy)');
  const dt = await page.evaluate(async () => {
    const el = document.getElementById('dt');
    el.querySelector('[data-pg="2"]').click();
    const host = el.parentNode;
    el.remove();
    await new Promise(r => setTimeout(r, 30));
    const keys = [...el.querySelectorAll('tbody tr[data-key]')].map(tr => tr.getAttribute('data-key'));
    const inOrder = keys.every((k, i) => k === 'r' + i);
    host.appendChild(el);
    await new Promise(r => setTimeout(r, 30));
    return { total: keys.length, inOrder, page: el.querySelector('[aria-current="page"]').textContent, first: el.querySelector('tbody tr').getAttribute('data-key') };
  });
  // 표의 그리기(디자인 층 datatable-draw.js)는 읽어 둔 행과 보던 쪽을 쥐고 있다가 새로 붙은 코어에 넘긴다
  assert.deepEqual(dt, { total: 25, inOrder: true, page: '2', first: 'r10' }, 'DataTable 은 뗀 뒤 모든 행을 원래 차례로 되돌려 두고, 다시 붙으면 보던 2쪽을 이어 그린다');
  // Combobox: 뗄 때 만든 칸을 빼고, 다시 붙으면 원문 <option selected> 에서 새로 시작한다
  const cb = await page.evaluate(async () => {
    const w = () => new Promise(r => setTimeout(r, 30));
    const el = document.getElementById('cb'), host = el.parentNode;
    const read = () => [Cherrie.get(el).getValue(), el.querySelector('.cherrie-combobox__input').value];
    const out = [read()];
    Cherrie.get(el).setValue('busan');
    out.push(read());
    el.remove(); await w();
    out.push(el.querySelectorAll('.cherrie-combobox__toggle').length);
    host.appendChild(el); await w();
    out.push(read(), el.querySelectorAll('.cherrie-combobox__toggle').length);
    return out;
  });
  assert.deepEqual(cb, [['seoul', '서울'], ['busan', '부산'], 0, ['seoul', '서울'], 1]);
  console.log('PASS: 다시 붙은 요소의 재설정(틀 한 겹, DOM 에 사는 값은 잇고 기계의 값·쪽은 처음으로)');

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
    const tip = '<span class="cherrie-tooltip-anchor" data-cherrie="tooltip"><button type="button">단추</button><span class="cherrie-tooltip" role="tooltip">설명</span></span>';
    view.innerHTML = tip; await w();
    // 문서 밖으로 밀려난 요소에 기계가 남으면 안 된다: 밀려난 요소를 모아 두고 끝에서 센다
    const stale = [];
    for (let i = 0; i < 10; i++) { stale.push(...view.children); view.innerHTML = tip; stale.push(...view.children); view.innerHTML = tip; await w(); }
    const last = view.firstElementChild;
    const live = Cherrie.machine(last) ? 1 : 0;
    const staleMounted = stale.filter(el => el !== last && Cherrie.machine(el)).length;
    view.remove(); await w();
    return { live, staleMounted, removed: Cherrie.machine(last) ? 1 : 0 };
  });
  assert.deepEqual(burst, { live: 1, staleMounted: 0, removed: 0 }, `연달아 그려도 문서 밖 요소에 기계가 붙어 있지 않다: ${JSON.stringify(burst)}`);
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
    // 6) 시트가 열린 채 FilterBar 가 빠지면 시트를 닫는다. 토스트가 문서 안에 뜬다
    const fb = await open('FilterBar', 390);
    const sheet = await fb.evaluate(async () => {
      const w = ms => new Promise(r => setTimeout(r, ms || 60));
      const bar = [...document.querySelectorAll('[data-cherrie~="filter-bar"]')].find(b => { const t = b.querySelector('.cherrie-filter-bar__sheet-toggle'); return t && t.offsetParent; });
      bar.querySelector('.cherrie-filter-bar__sheet-toggle').click();
      await w(300);
      const dlg = document.querySelector('dialog[data-filter-bar-sheet][open]');
      const opened = !!dlg;
      bar.remove();
      await w(300);
      // 알림 영역은 쪽이 직접 둔다. 시트가 닫힌 뒤에도 알림이 문서 안에 뜬다
      const region = document.createElement('div');
      region.className = 'cherrie-toast-region'; region.id = 'toast-region'; region.setAttribute('data-cherrie', 'toast');
      document.body.appendChild(region);
      Cherrie.get(region).show({ title: '시험' });
      await w();
      return { opened, dialogOpen: dlg.open, region: region.parentNode === document.body && region.isConnected && region.children.length > 0 };
    });
    assert.deepEqual(sheet, { opened: true, dialogOpen: false, region: true });
    await fb.close();
    console.log('PASS: 시트가 열린 채 빠진 FilterBar(시트 닫힘·토스트)');

    // 7) 값 바꿈 → 뗌 → 붙임 → 값 비교. change 는 값을 바꾸고, read 는 비교할 값을 돌려준다(문자열로 넘겨 쪽 안에서 돈다)
    const cases = [
      ['MultiSelect', '#ms-skill-root', `el => { Cherrie.get(el).setValue([...el.querySelectorAll('.cherrie-multi-select__source option')].map(o => o.value).slice(-2)); }`,
        `el => [Cherrie.get(el).getValue(), el.querySelectorAll('.cherrie-multi-select__tag').length]`],
      ['TagInput', '[data-cherrie~="tag-input"]', `el => { Cherrie.get(el).setValue(['park@example.com']); }`,
        `el => [Cherrie.get(el).getValue(), el.querySelectorAll('.cherrie-tag-input__tag').length, el.querySelectorAll('input[type=hidden]').length]`],
      ['OtpInput', '#otp4', `el => { const c = el.querySelectorAll('.cherrie-otp-input__cell'); c[0].value = '1'; c[0].dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: '1' })); c[1].value = '2'; c[1].dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: '2' })); }`,
        `el => [Cherrie.get(el).getValue(), el.querySelectorAll('.cherrie-otp-input__cell').length]`],
      ['OtpInput', '#otp4', `el => { Cherrie.get(el).setError('틀렸습니다'); }`, `el => [el.hasAttribute('data-invalid'), el.closest('.cherrie-field, body').querySelectorAll('.cherrie-field__error:not([hidden])').length]`],
      ['NumberInput', '[data-cherrie~="number-input"]', `el => { Cherrie.get(el).setValue(7); }`, `el => Cherrie.get(el).getValue()`],
      ['Slider', '[data-cherrie~="slider"]', `el => { const i = el.querySelector('input[type=range]'); i.value = '75'; i.dispatchEvent(new Event('input', { bubbles: true })); }`,
        `el => [el.querySelector('input[type=range]').value, el.textContent.replace(/\\s+/g, ' ').trim()]`],
      ['SegmentedControl', '#pv-seg1', `el => { [...el.querySelectorAll('input')].find(i => !i.checked).click(); }`, `el => Cherrie.get(el).value()`],
      ['ToggleGroup', '#pv-single', `el => { [...el.querySelectorAll('button')].find(b => b.getAttribute('aria-pressed') !== 'true').click(); }`, `el => JSON.stringify(Cherrie.get(el).value())`],
      ['Tabs', '[data-cherrie~="tabs"]', `el => { [...el.querySelectorAll('[role=tab]')].find(t => t.getAttribute('aria-selected') !== 'true').click(); }`,
        `el => [...el.querySelectorAll('[role=tab]')].map(t => t.getAttribute('aria-selected')).join()`],
      ['Pagination', '#pg-main', `el => { Cherrie.get(el).set(8); }`, `el => [Cherrie.get(el).get(), el.querySelector('[aria-current="page"]').textContent]`],
      ['Calendar', '[data-cherrie~="calendar"]', `el => { const a = Cherrie.get(el); a.setValue('2026-11-03'); a.setMarks({ '2026-12-10': 2 }); a.setView(2026, 12); }`,
        `el => [Cherrie.get(el).getValue(), el.querySelector('.cherrie-calendar__title').textContent, el.querySelectorAll('[data-mark]').length]`],
      ['DateRangeInput', '[data-cherrie~="date-range-input"]', `el => { const [s, e] = el.querySelectorAll('.cherrie-date-range-input__field'); s.value = '2026-10-01'; e.value = '2026-10-32'; e.dispatchEvent(new Event('change', { bubbles: true })); Cherrie.get(el).validate(); }`,
        `el => [...el.querySelectorAll('.cherrie-date-range-input__field')].map(i => i.value + ':' + i.getAttribute('aria-invalid')).concat(el.querySelector('.cherrie-date-range-input__box').nextElementSibling.className)`],
      ['TimeInput', '[data-cherrie~="time-input"]', `el => { const i = el.querySelector('input.cherrie-input'); i.value = '25:70'; Cherrie.get(el).validate(); }`,
        `el => [el.querySelector('input.cherrie-input').value, el.querySelector('input.cherrie-input').getAttribute('aria-invalid')]`],
      ['Timer', '[data-cherrie~="timer"]', `el => { el.querySelector('[data-timer-action="toggle"]').click(); }`, `el => el.getAttribute("data-status")`],
      ['TableOfContents', '[data-cherrie~="toc"][aria-label="이 쪽 목차 (접힘)"]', `el => { Cherrie.get(el).open(); }`, `el => [el.hasAttribute('data-open'), el.querySelector('.cherrie-toc__toggle').getAttribute('aria-expanded')].join()`],
      ['Example', '#pv-open', `el => { Cherrie.example.code(el, true); Cherrie.example.set(el, { theme: 'light', width: 'wide' }); }`,
        `el => [JSON.stringify(Cherrie.example.state(el)), el.querySelector('.cherrie-example__toggle').getAttribute('aria-expanded'), el.querySelectorAll('.cherrie-example__code').length]`],
      ['Mermaid', '[data-cherrie~="mermaid"]', `el => { el.querySelectorAll('[role=tab]')[1].click(); }`, `el => [...el.querySelectorAll('[role=tab]')].map(t => t.getAttribute('aria-selected')).join()`],
    ];
    // 값이 네이티브 input·속성에 살아 뗐다 붙여도 이어지는 부품. 나머지는 값이 기계 안에 살아 처음 값으로 돌아간다
    const DRAWN = new Set(['Pagination', 'Calendar']);
    const keeps = new Set(['NumberInput', 'Slider', 'SegmentedControl', 'ToggleGroup', 'DateRangeInput', 'TimeInput', 'Example']);
    const failures = [];
    const table = [];
    for (const [comp, sel, change, read] of cases) {
      const p = await open(comp);
      const pageErrors = [];
      p.on('pageerror', e => pageErrors.push(e.message));
      const source = await fs.readFile(path.join(root, 'components', comp, 'preview.html'), 'utf8');
      const r = await p.evaluate(async ([sel, change, read, source]) => {
        const w = ms => new Promise(res => setTimeout(res, ms || 80));
        // 요소 차례. 아이콘은 원문의 <i> 가 그려진 <svg> 로 바뀌므로(디자인 층) 같은 것으로 보고 svg 안쪽은 세지 않는다
        const tags = n => [...n.querySelectorAll('*')].filter(x => !x.closest('svg') || x.tagName.toLowerCase() === 'svg').map(x => (x.classList.contains('cherrie-icon') ? 'ICON' : x.tagName)).join();
        const el = document.querySelector(sel);
        const ch = eval(change), rd = eval(read);
        const initial = JSON.stringify(rd(el));
        ch(el); await w();
        const changed = JSON.stringify(rd(el));
        const machine = Cherrie.machine(el);
        const hasMachine = !!machine;
        const mark = document.createComment('mark'); el.before(mark);
        el.remove(); await w();
        const src = new DOMParser().parseFromString(source, 'text/html').querySelector(sel);
        const clean = !!src && tags(el) === tags(src);
        mark.replaceWith(el); await w(150);
        // 기계가 없는 부품(디자인 층 Example)은 새 기계를 따지지 않는다
        const fresh = !hasMachine || (!!Cherrie.machine(el) && Cherrie.machine(el) !== machine);
        const after = JSON.stringify(rd(el));
        ch(el); await w();
        return { initial, changed, clean, fresh, after, again: JSON.stringify(rd(el)) };
      }, [sel, change, read, source]);
      const keep = keeps.has(comp);
      const want = keep ? r.changed : r.initial;
      const bad = [];
      // 빈 뿌리 안을 코어가 통째로 그리는 부품(쪽 번호 줄·달력 칸)은 뗀 뒤에도 그린 것이 남는다(다시 붙으면 그 위에 새로 그린다). 여기서는 값과 새 기계만 본다
      if (!r.clean && !DRAWN.has(comp)) bad.push('뗀 직후 부품이 만든 요소가 남음(원문과 요소 차례가 다름)');
      if (!r.fresh) bad.push('다시 붙인 뒤 새 기계가 아님');
      if (r.after !== want) bad.push(`값 ${r.after} (기대 ${want})`);
      if (!keep && r.again !== r.changed) bad.push(`다시 바꿔도 ${r.changed} 이 아님: ${r.again}`);
      if (pageErrors.length) bad.push(pageErrors.join(' '));
      table.push(`${comp} ${keep ? '이어짐' : '처음으로'}: 처음 ${r.initial} → 바꿈 ${r.changed} → 뗌·붙임 ${r.after}${bad.length ? ' 실패: ' + bad.join('; ') : ''}`);
      if (bad.length) failures.push(`${comp} ${sel}: ${bad.join('; ')}`);
      await p.close();
    }
    assert.deepEqual(failures, [], `뗀 직후 원문으로 돌아오고, 다시 붙으면 부품별 기대대로다\n${table.join('\n')}`);
    console.log(`PASS: 값 바꿈 → 뗌 → 붙임 ${cases.length}건`);
  } finally { await context.close(); server.close(); }
} finally { await browser.close(); }
