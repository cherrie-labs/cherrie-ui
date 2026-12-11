// Calendar — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/calendar.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { calendar, dateInput, dateRangeInput, datetimeInput, timeInput, timestamp, timer } from '../../../src/headless/core/index.js';
import { calInit, calLive, calPatch } from '../../../src/headless/core/calendar.js';
import { firstToday, toISO, NO_TODAY } from '../../../src/headless/core/date.js';

const day = (root, iso) => `${root} button[data-date="${iso}"]`;
const R = '#cal-range';
const B = '#cal-book';
// 달을 넘기면 이전 판(나가는 판)이 움직임이 끝날 때까지 남는다. 두 쪽 모두 사라진 뒤에 견준다
// 달 넘김: 나가는 판(옛 .cherrie-calendar__ghost, 헤드리스 data-cherrie-part="ghost")이 움직임 뒤에 지워질 때까지 기다린다.
// 옛 스크립트는 animationend 나 600ms 타이머로 지우므로, 부하로 쪽의 타이머가 밀리면 700ms 기다림만으로는 남은 판을 관찰한다
export const FLIP = { wait: 700, gone: '.cherrie-calendar__ghost, [data-cherrie-part="ghost"]' };
const TWO = '[data-months="2"][data-cherrie="calendar"]';

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = ({ click, press }) => [
  ['기간: 시작일(10-14)을 누르면 종료일이 비고 시작만 고름', click(day(R, '2026-10-14')), { shot: true }],
  ['마우스를 10-22 에 올리면 범위를 미리 보인다', p => p.hover(day(R, '2026-10-22')), { shot: true }],
  ['몸 밖으로 나가면 미리보기가 사라진다', p => p.mouse.move(2, 2)],
  ['10-22 를 누르면 기간이 완성된다', click(day(R, '2026-10-22'))],
  ['→ 는 다음 날로 초점', press('ArrowRight')],
  ['↓ 는 한 주 뒤', press('ArrowDown')],
  ['Home·End 는 주의 처음·끝', async p => { await p.keyboard.press('Home'); await p.keyboard.press('End'); }],
  ['PageDown 은 다음 달(판이 넘어간다)', press('PageDown'), { shot: true, ...FLIP }],
  ['Shift+PageUp 은 열두 달 앞', press('Shift+PageUp'), FLIP],
  ['PageDown 으로 돌아와 Enter 는 새 시작일', async p => { await p.keyboard.press('Shift+PageDown'); await p.keyboard.press('Enter'); }, FLIP],
  ['제목을 누르면 달 고르기 판', click(`${R} button[data-i="0"]`), { shot: true }],
  ['→·↓ 로 달 사이를 옮긴다', async p => { await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowDown'); }],
  ['Enter 로 그 달의 날 판', press('Enter')],
  ['제목 두 번이면 연도 판', async p => { await p.click(`${R} button[data-i="0"]`); await p.click(`${R} button[data-i="0"]`); }, { shot: true }],
  ['Esc 는 날 판으로 돌아간다', press('Escape')],
  ['이전 단추', click(`${R} button[aria-label="이전 달"]`), FLIP],
  ['다음 단추 두 번', async p => { await p.click(`${R} button[aria-label="다음 달"]`); await p.click(`${R} button[aria-label="다음 달"]`); }, FLIP],
  ['예약: 주말과 오늘 앞은 꺼져 있다. 다음 평일을 누르면 출력이 바뀐다', async p => {
    const iso = await p.evaluate(sel => {
      const b = [...document.querySelectorAll(`${sel} td:not([data-outside]) button[data-date]:not([aria-disabled])`)];
      return b.length > 1 ? b[1].getAttribute('data-date') : b[0].getAttribute('data-date');
    }, B);
    await p.click(day(B, iso));
  }, { shot: true }],
  ['꺼진 날(주말)을 눌러도 바뀌지 않는다', async p => {
    const iso = await p.evaluate(sel => document.querySelector(`${sel} td:not([data-outside]) button[aria-disabled="true"]`).getAttribute('data-date'), B);
    await p.click(day(B, iso), { force: true });
  }],
  ['두 달 달력: 다음 단추', click(`${TWO} button[aria-label="다음 달"]`), FLIP],
  ['두 달 달력: 11-10 을 누르면 새 시작', click(`${TWO} td:not([data-outside]) > button[data-date="2026-11-10"]`), { shot: true }]
];

const ev = (fields = {}) => {
  const e = { prevented: false, stopped: false, ...fields };
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => { e.stopped = true; };
  return e;
};
const make = (options = {}) => calendar.create({ name: 'calendar', options: { today: '2026-10-05', ...options }, ids: {}, items: {} });
/** VNode 나무에서 조건에 맞는 마디를 모두 찾는다 */
const findAll = (nodes, pred, out = []) => {
  (nodes || []).forEach(n => {
    if (!n || typeof n !== 'object') return;
    if (pred(n)) out.push(n);
    findAll(n.children, pred, out);
  });
  return out;
};
const part = name => n => n.attrs && n.attrs['data-cherrie-part'] === name;
const cells = m => findAll(m.children('root'), part('cell'));
const cell = (m, iso) => cells(m).find(n => n.attrs['data-date'] === iso && !n.attrs['data-outside']);
const btn = (m, iso) => cell(m, iso).children[0];

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests({ test }) {
  test('날짜 부품: 오늘을 받지 않으면 만들고 그리는 동안 기기 시계를 읽지 않는다(new Date()·Date.now() 를 막아 놓고 create·props·children)', () => {
    const RealDate = globalThis.Date;
    let reads = 0;
    globalThis.Date = /** @type {DateConstructor} */ (/** @type {unknown} */ (class extends RealDate {
      /** @param {...any} a */
      constructor(...a) { if (a.length) super(...a); else { reads++; super(); } }
      static now() { reads++; return RealDate.now(); }
    }));
    try {
      for (const spec of [calendar, dateInput, dateRangeInput, datetimeInput, timeInput, timestamp, timer]) {
        const m = spec.create({ name: spec.name, options: {}, ids: {}, items: {}, idBase: 'x' });
        Object.keys(spec.parts).forEach(part => { m.props(part); m.children(part); });
        assert.equal(reads, 0, `${spec.name}: 붙기 전에 시계를 ${reads}번 읽었다`);
      }
    } finally { globalThis.Date = RealDate; }
  });
  test('날짜 부품: 오늘을 받지 않으면 붙기 전에는 자리 날을 쥐고 달력을 감추는 표시를 단다. 붙으면 기기의 오늘이 들어오고 표시가 사라진다', () => {
    const now = new Date();
    const dev = toISO(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
    const m = calendar.create({ name: 'calendar', options: {}, ids: {}, items: {} });
    assert.equal(m.getState().cal.today, NO_TODAY);
    assert.equal(m.props('root').attrs['data-today-pending'], true);
    assert.equal(findAll(m.children('root'), n => n.attrs && n.attrs['aria-current'] === 'date').length, 0, '자리 날을 오늘로 표시하지 않는다');
    m.connect();
    assert.equal(m.getState().cal.today, dev);
    assert.equal(m.getState().cal.focus, dev, 'Tab 날과 보는 달이 기기의 오늘을 따른다');
    assert.equal(m.props('root').attrs['data-today-pending'], false);
    // 값이나 시작 달이 있으면 그 달을 그리므로 붙기 전에도 감추지 않는다
    assert.equal(calendar.create({ name: 'calendar', options: { value: '2026-10-17' }, ids: {}, items: {} }).props('root').attrs['data-today-pending'], false);
    assert.equal(calendar.create({ name: 'calendar', options: { month: '2026-10' }, ids: {}, items: {} }).props('root').attrs['data-today-pending'], false);
    // 오늘을 받았으면 붙기 전부터 그 오늘이다
    assert.equal(make().props('root').attrs['data-today-pending'], false);
    const di = dateInput.create({ name: 'date-input', options: {}, ids: {}, items: {}, idBase: 'x' });
    assert.equal(di.getState().today, '');
    di.connect();
    assert.equal(di.getState().today, dev);
    const dr = dateRangeInput.create({ name: 'date-range-input', options: {}, ids: {}, items: {}, idBase: 'x' });
    dr.connect();
    assert.equal(dr.getState().today, dev);
  });
  test('Calendar: 첫 그림의 오늘은 받은 값만 쓴다(없으면 모른다). 붙으면 기기의 오늘로 Tab 날·보는 달을 다시 잡는다(값·시작 달이 있으면 그대로)', () => {
    assert.equal(firstToday(), null);
    assert.equal(toISO(/** @type {Date} */ (firstToday({ today: '2026-03-04' }))), '2026-03-04');
    const c = calInit({ today: '2026-01-31' }, 'u');
    assert.equal(c.focus, '2026-01-31');
    const live = calLive(c, '2026-02-01');
    assert.equal(live.focus, '2026-02-01');
    assert.equal(live.live, true);
    const withValue = calLive(calInit({ today: '2026-01-31', value: '2026-01-10' }, 'u'), '2026-02-01');
    assert.equal(withValue.focus, '2026-01-10');
    assert.equal(calLive(live, '2026-02-01'), live);
  });
  test('Calendar: 붙은 뒤 오늘·범위(min·max)가 바뀌면 아직 처음 자리인 Tab 날·보는 달을 다시 잡는다(한국 0시 30분: 첫 그림은 UTC 전날)', () => {
    // 첫 그림은 오늘·max 가 UTC 날짜(12월 10일). 붙으면 기기의 오늘(11일)이 되고, 그 뒤 예시가 max 를 11일로 바꾼다
    let c = calInit({ today: '2026-12-10', max: '2026-12-10', mode: 'range' }, 'u');
    assert.equal(c.focus, '2026-12-10');
    c = calLive(c, '2026-12-11');
    assert.equal(c.focus, '2026-12-10', 'max 가 아직 전날이면 그 날에 머문다');
    c = calPatch(c, { max: '2026-12-11' });
    assert.equal(c.focus, '2026-12-11', 'max 가 기기의 오늘로 바뀌면 Tab 날도 오늘로');
    assert.deepEqual([c.vy, c.vm], [2026, 11]);
    // 오늘만 바뀌어도(data-today·now) 같다. 첫 그림 뒤 한 번만이 아니라 처음 자리인 동안 계속 따른다
    const live = calLive(calInit({ today: '2026-12-31' }, 'u'), '2026-12-31');
    assert.equal(calPatch(live, { today: '2027-01-01' }).focus, '2027-01-01');
    assert.equal(calLive(live, '2027-01-01').focus, '2027-01-01');
    // 사람이 옮긴 Tab 날·고른 값·시작 달은 범위가 바뀌어도 그대로
    const moved = { ...calInit({ today: '2026-12-10', max: '2026-12-31' }, 'u'), focus: '2026-12-03' };
    assert.equal(calPatch(moved, { max: '2026-12-30' }).focus, '2026-12-03');
    assert.equal(calPatch(calInit({ today: '2026-12-10', value: '2026-11-02' }, 'u'), { today: '2026-12-11' }).focus, '2026-11-02');
    assert.equal(calPatch(calInit({ today: '2026-12-10', month: '2026-08' }, 'u'), { today: '2026-12-11' }).focus, '2026-08-01');
  });
  test('Calendar: 오늘·범위가 바뀌어도 사람·API 가 옮긴 보는 달, 값이 있는 달력의 보는 달, 날 판이 아닐 때의 보는 달은 그대로', () => {
    const cal = m => m.getState().cal;
    // setView 로 옮긴 보는 달은 min 이 바뀌어도 그대로다. Tab 날만 새 범위로 다시 잡는다
    const a = make({ today: '2026-12-11' });
    a.connect();
    a.api.setView(2027, 3);
    a.api.setOptions({ min: '2026-12-15' });
    assert.deepEqual([cal(a).vy, cal(a).vm], [2027, 2], 'setView 로 옮긴 2027년 3월에 머문다');
    assert.equal(cal(a).focus, '2026-12-15');
    // 값이 있으면 보는 달도 Tab 날도 옮기지 않는다(옛 스크립트와 같다)
    const b = make({ today: '2026-12-11', value: '2026-10-15' });
    b.connect();
    b.api.setOptions({ min: '2026-11-01' });
    assert.deepEqual([cal(b).vy, cal(b).vm, cal(b).focus], [2026, 9, '2026-10-15'], '값의 달(10월)에 머문다');
    // 달·연 고르기 판을 보는 동안 오늘이 바뀌면 숨은 보는 달을 옮기지 않는다
    const c = { ...calLive(calInit({ today: '2026-12-31' }, 'u'), '2026-12-31'), view: /** @type {'months'} */ ('months') };
    const n = calPatch(c, { today: '2027-01-01' });
    assert.deepEqual([n.vy, n.vm, n.view], [2026, 11, 'months']);
  });
  test('Calendar: 붙은 뒤 today 속성을 떼면 오늘은 기기 시간대의 날(한국 0시 30분이면 UTC 전날이 아니라 그날)', () => {
    // 이 시험만 Node 의 시간대를 서울로, 시계를 한국 2026-12-11 0시 30분(UTC 12-10 15:30)으로 둔다
    const tz0 = process.env.TZ, RealDate = globalThis.Date;
    const at = RealDate.UTC(2026, 11, 10, 15, 30);
    process.env.TZ = 'Asia/Seoul';
    globalThis.Date = /** @type {DateConstructor} */ (/** @type {unknown} */ (class extends RealDate {
      /** @param {...any} a */
      constructor(...a) { if (a.length) super(...a); else super(at); }
      static now() { return at; }
    }));
    try {
      const m = make({ today: '2026-12-01' });
      m.connect();
      m.send({ type: '$options', options: { today: '' } });
      assert.equal(m.getState().cal.today, '2026-12-11');
      assert.equal(btn(m, '2026-12-11').attrs['aria-current'], 'date');
    } finally {
      globalThis.Date = RealDate;
      if (tz0 === undefined) delete process.env.TZ; else process.env.TZ = tz0;
    }
  });
  test('Calendar: 처음 그림 — 보는 판·달 수, 6주 42칸, 고름은 aria-selected, 오늘은 붙은 뒤에 aria-current="date"', () => {
    const m = make({ value: '2026-10-17' });
    // 서버에서 그린 첫 화면과 브라우저의 첫 그림이 같게, 오늘 표시는 붙기($mount) 전에는 없다
    assert.equal(btn(m, '2026-10-05').attrs['aria-current'], null);
    m.connect();
    assert.deepEqual(m.props('root').attrs, { 'data-view': 'days', 'data-months': '1', 'data-today-pending': false });
    assert.equal(cells(m).length, 42);
    assert.equal(cell(m, '2026-10-17').attrs['aria-selected'], 'true');
    assert.equal(cell(m, '2026-10-18').attrs['aria-selected'], 'false');
    assert.equal(btn(m, '2026-10-05').attrs['aria-current'], 'date');
    assert.equal(btn(m, '2026-10-17').attrs.tabindex, '0', 'Tab 이 닿는 날은 고른 날 하나');
    assert.equal(findAll(m.children('root'), n => n.attrs && n.attrs.tabindex === '0').length, 1);
    const grid = findAll(m.children('root'), part('grid'))[0];
    assert.equal(grid.attrs.role, 'grid');
    assert.equal(grid.attrs['data-pane-month'], '2026-10');
  });

  test('Calendar: 날을 누르면 값이 바뀌고 change(cherrie- 이름만)를 낸다. 꺼진 날은 무시', () => {
    const m = make({ min: '2026-10-08' });
    btn(m, '2026-10-12').on.click(ev());
    const fx = m.takeEffects();
    const emits = fx.filter(f => f.type === 'emit');
    assert.deepEqual(emits.map(f => f.name), ['cherrie-calendar:change']);
    assert.deepEqual(emits[0].detail, { value: '2026-10-12' });
    assert.equal(m.api.getValue(), '2026-10-12');
    btn(m, '2026-10-03').on.click(ev());
    assert.equal(m.api.getValue(), '2026-10-12');
    assert.equal(btn(m, '2026-10-03').attrs['aria-disabled'], 'true');
  });

  test('Calendar: 기간 — 시작만 고르면 미리보기(data-preview, aria-selected 거짓), 완성하면 가운데도 aria-selected', () => {
    const m = make({ mode: 'range' });
    btn(m, '2026-10-12').on.click(ev());
    let e = m.takeEffects().find(f => f.type === 'emit');
    assert.deepEqual(e.detail, { start: '2026-10-12', end: '', complete: false });
    btn(m, '2026-10-15').on.pointerover(ev());
    assert.equal(cell(m, '2026-10-14').attrs['data-preview'], true);
    assert.equal(cell(m, '2026-10-14').attrs['aria-selected'], 'false');
    assert.equal(cell(m, '2026-10-12').attrs['data-range'], 'start');
    btn(m, '2026-10-10').on.click(ev());
    e = m.takeEffects().find(f => f.type === 'emit');
    assert.deepEqual(e.detail, { start: '2026-10-10', end: '2026-10-12', complete: true }, '끝이 시작보다 앞이면 자리를 바꾼다');
    assert.equal(cell(m, '2026-10-11').attrs['data-range'], 'middle');
    assert.equal(cell(m, '2026-10-11').attrs['aria-selected'], 'true');
    assert.equal(cell(m, '2026-10-11').attrs['data-preview'], false);
  });

  test('Calendar: 화살표·PageDown 은 초점을 옮기고 달을 넘기면 나가는 판과 들어오는 움직임', () => {
    const m = make({ value: '2026-10-30' });
    btn(m, '2026-10-30').on.keydown(ev({ key: 'ArrowDown' }));
    const fx = m.takeEffects();
    assert.deepEqual(fx.map(f => f.type), ['exit', 'replay', 'focus']);
    assert.equal(fx[2].target.key, '[data-cherrie-part="day"][tabindex="0"]');
    assert.equal(btn(m, '2026-11-06').attrs.tabindex, '0');
    assert.equal(findAll(m.children('root'), part('ghost')).length, 1);
    m.send(fx[0].then);
    assert.equal(findAll(m.children('root'), part('ghost')).length, 0);
    btn(m, '2026-11-06').on.keydown(ev({ key: 'End' }));
    assert.equal(btn(m, '2026-11-07').attrs.tabindex, '0', '일요일 시작 주의 끝은 토요일');
  });

  test('Calendar: 제목 → 달 고르기 → 연도 고르기, Esc 는 날 판으로(전파를 멈춘다)', () => {
    const m = make({ value: '2026-10-17' });
    const title = () => findAll(m.children('root'), part('title'))[0];
    title().on.click(ev());
    assert.equal(m.props('root').attrs['data-view'], 'months');
    assert.equal(title().attrs['aria-expanded'], 'true');
    const picks = findAll(m.children('root'), part('pick'));
    assert.equal(picks.length, 12);
    assert.equal(picks[9].attrs['aria-pressed'], 'true');
    title().on.click(ev());
    assert.equal(m.props('root').attrs['data-view'], 'years');
    const esc = ev({ key: 'Escape' });
    m.props('root').on.keydown(esc);
    assert.equal(m.props('root').attrs['data-view'], 'days');
    assert.equal(esc.stopped, true);
    const esc2 = ev({ key: 'Escape' });
    m.props('root').on.keydown(esc2);
    assert.equal(esc2.stopped, false, '날 판의 Esc 는 바깥(팝오버)에 맡긴다');
  });

  test('Calendar: 제어 값 — 단일은 ISO, 기간은 「시작/끝」', () => {
    const m = make();
    assert.equal(calendar.controls.value.get(m.getState()), '');
    m.send({ type: '$control', name: 'value', value: '2026-10-20' });
    assert.equal(m.api.getValue(), '2026-10-20');
    const r = make({ mode: 'range', start: '2026-10-01', end: '2026-10-03' });
    assert.equal(calendar.controls.value.get(r.getState()), '2026-10-01/2026-10-03');
    r.send({ type: '$control', name: 'value', value: '2026-10-05/2026-10-09' });
    assert.deepEqual(r.api.getRange(), { start: '2026-10-05', end: '2026-10-09' });
  });

  test('Calendar: 날마다 표시 — data-mark 와 낭독 문구', () => {
    const m = make({ marks: '{"2026-10-07":5}', markLabel: '일정 {n}건' });
    assert.equal(cell(m, '2026-10-07').attrs['data-mark'], '3');
    assert.match(btn(m, '2026-10-07').attrs['aria-label'], /, 일정 5건$/);
    m.api.setMarks({ '2026-10-08': true });
    assert.equal(cell(m, '2026-10-07').attrs['data-mark'], null);
    assert.equal(cell(m, '2026-10-08').attrs['data-mark'], '1');
  });
}

/** React 쪽(tools/react/pages/input/Calendar.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
