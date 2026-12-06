// data-ui 행동의 정리와 다시 붙이기 시험. 빌드된 components/bundle.js 를 쓴다(python3 scripts/build_bundle.py 먼저).
// 1) 요소가 문서에서 빠지면 setup 이 돌려준 정리 함수가 불려 document 듣개가 사라진다.
// 2) 같은 요소가 다시 붙으면 setup 이 다시 돌고, 지은 칸이 두 겹이 되지 않으며 값·쪽이 이어진다.
// 3) 같은 묶음 안에서 옮겨진 요소는 정리도 재설정도 하지 않는다.
// 4) 명령형으로 그린 차트(Armatura.chart.render)도 요소가 빠지면 크기 감시를 끊는다.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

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
<div id="tip-host"><span class="ui-tooltip-anchor" data-ui="tooltip" id="tip"><button type="button">단추</button><span class="ui-tooltip">설명</span></span></div>
<div id="date-host"><div class="ui-field ui-date-input" data-ui="date-input" id="date" data-name="visit"><label class="ui-field__label">날짜</label><input class="ui-input"></div></div>
<div id="dt-host"><div class="ui-datatable" data-ui="datatable" id="dt" data-size="10"><table class="ui-table"><thead><tr><th data-col="name">이름</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="ui-datatable__foot"><span data-dt="range"></span><nav class="ui-pagination" data-dt="pagination"></nav></div></div></div>
<div id="chart-host"><div id="chart"></div></div>
</body></html>`;

const browser = await chromium.launch({ channel: 'chrome', headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.setContent(html);
  await page.waitForFunction(() => window.Armatura && Armatura.dateInput && Armatura.dateInput.get('date'));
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
    Armatura.dateInput.get(el).setValue('2026-10-17');
    const host = el.parentNode;
    el.remove();
    await new Promise(r => setTimeout(r, 30));
    host.appendChild(el);
    await new Promise(r => setTimeout(r, 30));
    return { boxes: el.querySelectorAll('.ui-date-input__box').length, hidden: el.querySelectorAll('input[type=hidden]').length, value: Armatura.dateInput.get(el).getValue() };
  });
  assert.deepEqual(date, { boxes: 1, hidden: 1, value: '2026-10-17' });
  const tip = await page.evaluate(async () => {
    const t = document.createElement('span');
    t.className = 'ui-tooltip-anchor'; t.setAttribute('data-ui', 'tooltip');
    t.innerHTML = '<button type="button">단추</button><span class="ui-tooltip">설명</span>';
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
  console.log('PASS: 다시 붙은 요소의 재설정(틀 한 겹, 값·쪽 이어받기)');

  // 3) 같은 묶음 안에서 옮기기
  const moved = await page.evaluate(async () => {
    const el = document.getElementById('date');
    const box = el.querySelector('.ui-date-input__box');
    document.getElementById('dt-host').appendChild(el);
    await new Promise(r => setTimeout(r, 30));
    return el.querySelector('.ui-date-input__box') === box;
  });
  assert.equal(moved, true, '옮겨진 요소는 다시 짓지 않는다');
  console.log('PASS: 옮겨진 요소는 그대로');

  // 4) 명령형 차트
  const ro = await page.evaluate(async () => {
    const el = document.getElementById('chart');
    Armatura.chart.render(el, { type: 'bar', title: '시험', data: [{ m: '가', v: 1 }, { m: '나', v: 2 }], x: { key: 'm', type: 'category' }, series: [{ key: 'v', label: '값' }] });
    const before = __roOff;
    el.parentNode.remove();
    await new Promise(r => setTimeout(r, 30));
    return __roOff - before;
  });
  assert.ok(ro >= 1, '빠진 명령형 차트의 ResizeObserver 를 끊는다');
  console.log('PASS: 명령형 차트 정리');
  assert.deepEqual(errors, []);
} finally { await browser.close(); }
