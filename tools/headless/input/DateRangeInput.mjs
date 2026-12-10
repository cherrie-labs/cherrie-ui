// DateRangeInput — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/date-range-input.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { dateRangeInput } from '../../../src/headless/core/index.js';

export const script = 'date-range-input.js';
export const edits = [
  // 이름표·도움말: 코어는 디자인 클래스로 찾지 않으므로 마크업에 부위 표시를 단다(옛 스크립트는 클래스로 찾았다)
  { part: 'label', from: /<span class="cherrie-field__label">/g, to: '<span class="cherrie-field__label" data-cherrie-part="label">' },
  { part: 'help', from: /<div class="cherrie-field__help">/g, to: '<div class="cherrie-field__help" data-cherrie-part="help">' },
  { part: null, from: /Cherrie\.dateRangeInput\.get\(/g, to: 'CherrieHeadless.get(' },
  // 예시 스크립트가 칸의 value 를 바로 바꾼다. 헤드리스 코어는 DOM 을 읽지 않고 input 이벤트로 친 글자를 받으므로 그 이벤트를 함께 보낸다
  { part: null, from: /ins\[1\]\.value = "2026-10-32";/, to: 'ins[1].value = "2026-10-32"; ins[1].dispatchEvent(new Event("input", { bubbles: true }));' }
];

const F = '#dr-filter';
const OPEN = `${F} button[aria-label="달력 열기"]`;
const START = `${F} input[data-which="start"]`;
const END = `${F} input[data-which="end"]`;
/** 이 시험이 도는 날에서 n 일 앞뒤의 ISO. 미리보기의 고를 수 있는 끝(max)이 오늘이다 */
const fromToday = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const FLIP = { wait: 700 };
/** 열린 달력에서 고를 수 있는 날 가운데 끝에서 k 째(오늘이 끝이라 날짜에 매이지 않는다). 그 날의 선택자 */
const enabledFromEnd = k => async p => {
  const iso = await p.evaluate(([root, k]) => {
    const b = [...document.querySelectorAll(`${root} td:not([data-outside]) > button[data-date]:not([aria-disabled])`)];
    return b[b.length - 1 - k].getAttribute('data-date');
  }, [F, k]);
  return `${F} td:not([data-outside]) > button[data-date="${iso}"]`;
};

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = ({ click, press }) => [
  ['달력 단추: 빠른 범위와 두 달 달력이 열린다(넓은 화면)', click(OPEN), { shot: true }],
  ['시작일을 누르면 「종료일을 고르세요」', async p => p.click(await enabledFromEnd(8)(p))],
  ['종료일 후보에 마우스를 올리면 범위와 날 수를 미리 보인다', async p => p.hover(await enabledFromEnd(2)(p)), { shot: true }],
  ['종료일을 누르면 값이 정해지고 닫힌다', async p => p.click(await enabledFromEnd(2)(p))],
  ['열고 「지난 7일」', async p => { await p.click(OPEN); await p.click(`${F} [data-preset="last7"]`); }],
  ['다시 열면 「지난 7일」이 눌려 있다', click(OPEN), { shot: true }],
  ['Esc 로 닫는다', press('Escape')],
  ['끝이 시작보다 앞이면 자리를 바꾸고 알린다', async p => { await p.fill(START, fromToday(-3)); await p.fill(END, fromToday(-9)); await p.keyboard.press('Enter'); }],
  ['없는 종료일은 오류 문장과 흔들림', async p => { await p.fill(END, '2026-13-01'); await p.keyboard.press('Enter'); }, { shot: true }],
  ['맞는 날짜를 치면 오류가 바로 사라진다', p => p.fill(END, fromToday(-1))],
  ['Enter 로 확정', press('Enter')],
  ['× 로 지우면 두 칸이 빈다', click(`${F} button[aria-label="기간 지우기"]`)],
  ['범위 밖(내일)은 오류', async p => { await p.fill(END, fromToday(1)); await p.keyboard.press('Enter'); }],
  ['종료일 칸에서 ↓ 로 열고 키보드로 고른다', async p => {
    // 옛 스크립트는 다음 차례(setTimeout)에 달력으로 초점을 옮긴다. 그 뒤에 친다
    await p.focus(END); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(50);
    await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Enter');
  }],
  ['← 두 번 다음 Enter 로 마치면 닫히고 종료일 칸에 초점', async p => { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Enter'); }],
  ['열고 이전 달 단추', async p => { await p.click(OPEN); await p.click(`${F} button[aria-label="이전 달"]`); }, FLIP],
  ['바깥을 누르면 닫힌다', p => p.mouse.click(2, 2)],
  ['꺼진 칸의 달력 단추는 꺼져 있다', p => p.click('[data-example="꺼짐"] input[data-which="start"]', { force: true })],
  ['읽기 전용 칸은 ↓ 로 열리지 않는다', async p => { await p.click('[data-example="읽기 전용"] input[data-which="start"]'); await p.keyboard.press('ArrowDown'); }]
];

const ev = (fields = {}) => {
  const e = { prevented: false, stopped: false, ...fields };
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => { e.stopped = true; };
  return e;
};
const info = (fields = {}) => ({ self: false, relatedInside: false, targetParts: [], ...fields });
const make = (options = {}) => dateRangeInput.create({ name: 'date-range-input', options: { today: '2026-10-20', ...options }, ids: {}, items: {} });
const findAll = (nodes, pred, out = []) => {
  (nodes || []).forEach(n => {
    if (!n || typeof n !== 'object') return;
    if (pred(n)) out.push(n);
    findAll(n.children, pred, out);
  });
  return out;
};
const byPart = (m, part, pred = () => true) => findAll(m.children('pop'), n => n.attrs && n.attrs['data-cherrie-part'] === part && pred(n));
const dayBtn = (m, iso) => byPart(m, 'day', n => n.attrs['data-date'] === iso)[0];
const typeIn = (m, which, text) => m.props(which).on.input(ev(), info({ value: text }));

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests({ test }) {
  test('DateRangeInput: 처음 값(뒤바뀐 값은 바로잡음)·숨은 칸 둘, 칸 틀 role=group, 꺼진 칸 틀은 data-disabled', () => {
    const m = make({ start: '2026-10-17', end: '2026-10-01', nameStart: 'from', nameEnd: 'to', disabled: true, labelId: 'lab' });
    assert.deepEqual(m.api.getValue(), { start: '2026-10-01', end: '2026-10-17' });
    assert.deepEqual([m.props('hiddenStart').attrs.name, m.props('hiddenEnd').attrs.value], ['from', '2026-10-17']);
    const box = m.props('box').attrs;
    assert.equal(box.role, 'group');
    assert.equal(box['aria-labelledby'], 'lab');
    assert.equal(box['data-disabled'], true);
    assert.equal(m.props('start').attrs.disabled, true);
    assert.equal(m.props('toggle').attrs.disabled, true);
  });

  test('DateRangeInput: 열면 빠른 범위 표시를 맞추고, 시작→종료를 고르면 값·change 를 내고 닫는다', () => {
    const m = make({ max: '2026-10-20' });
    m.props('toggle').on.click(ev(), info());
    const fx = m.takeEffects();
    assert.deepEqual(fx.map(f => f.type), ['show-popover', 'position', 'observe', 'focus']);
    assert.equal(fx[2].query, '(min-width: 1024px)');
    assert.deepEqual(byPart(m, 'preset').map(b => [b.attrs['data-preset'], b.attrs.disabled]), [['today', false], ['last7', false], ['last30', false], ['thisMonth', false], ['lastMonth', false]]);
    m.send({ type: 'media', matches: true });
    assert.equal(m.props('pop').attrs['data-layout'], 'wide');
    assert.equal(findAll(m.children('pop'), n => n.attrs && n.attrs['data-cherrie-part'] === 'grid').length, 2, '넓은 화면은 두 달');
    dayBtn(m, '2026-10-05').on.click(ev());
    m.takeEffects();
    assert.equal(m.props('start').attrs.value, '2026-10-05');
    assert.equal(byPart(m, 'status')[0].children[0].children[0], '2026-10-05부터. 종료일을 고르세요.');
    dayBtn(m, '2026-10-08').on.pointerover(ev());
    assert.equal(byPart(m, 'status')[0].children[1].children[0], ' → 2026-10-05 ~ 2026-10-08 · 4일');
    dayBtn(m, '2026-10-08').on.click(ev());
    const done = m.takeEffects();
    assert.deepEqual(done.find(f => f.name === 'cherrie-date-range-input:change').detail, { start: '2026-10-05', end: '2026-10-08' });
    assert.ok(done.some(f => f.type === 'hide-popover') && done.some(f => f.type === 'unobserve'));
    assert.equal(done.at(-1).target.$part, 'start');
  });

  test('DateRangeInput: 붙은 뒤 오늘·max 가 기기 시간대의 날로 바뀌면 열 때 Tab 날·오늘 표시·빠른 범위가 그 날을 따른다(한국 0시 30분)', () => {
    // 첫 그림은 오늘·max 가 UTC 날짜(12월 10일). 붙은 뒤 React 예시처럼 오늘·max 가 기기의 오늘(11일)로 바뀐다
    const m = make({ today: '2026-12-10', max: '2026-12-10' });
    m.connect();
    m.send({ type: '$options', options: { today: '2026-12-11', max: '2026-12-11' } });
    m.props('toggle').on.click(ev(), info());
    m.takeEffects();
    assert.equal(m.getState().cal.focus, '2026-12-11', 'Tab 날이 UTC 전날에 남지 않는다');
    assert.equal(dayBtn(m, '2026-12-11').attrs.tabindex, '0');
    assert.equal(dayBtn(m, '2026-12-11').attrs['aria-current'], 'date', '오늘 표시도 기기의 오늘');
    assert.equal(dayBtn(m, '2026-12-10').attrs['aria-current'], null);
    byPart(m, 'preset', n => n.attrs['data-preset'] === 'today')[0].on.click(ev());
    assert.deepEqual(m.api.getValue(), { start: '2026-12-11', end: '2026-12-11' });
  });

  test('DateRangeInput: 끝이 시작보다 앞이면 바꾸고 알림 칸에 적는다, 오류는 두 칸에 함께', () => {
    const m = make();
    typeIn(m, 'start', '2026-10-15');
    typeIn(m, 'end', '2026-10-03');
    m.props('end').on.change(ev(), info());
    assert.deepEqual(m.api.getValue(), { start: '2026-10-03', end: '2026-10-15' });
    assert.match(m.children('live')[0], /^끝이 시작보다 앞서 순서를 바꿨습니다/);
    typeIn(m, 'end', '2026-13-01');
    m.props('end').on.change(ev(), info());
    assert.equal(m.getState().error, '종료일이 없는 날짜입니다. 월과 일을 확인해 주세요.');
    assert.equal(m.props('start').attrs['aria-invalid'], 'true');
    assert.equal(m.props('end').attrs['aria-invalid'], 'true');
    typeIn(m, 'end', '2026-10-20');
    assert.equal(m.getState().error, '');
  });

  test('DateRangeInput: 빠른 범위는 min·max 로 자르고 통째로 밖이면 꺼진다', () => {
    const m = make({ min: '2026-10-15', max: '2026-10-20' });
    m.api.open();
    const marks = Object.fromEntries(byPart(m, 'preset').map(b => [b.attrs['data-preset'], b.attrs.disabled]));
    assert.deepEqual(marks, { today: false, last7: false, last30: false, thisMonth: false, lastMonth: true });
    byPart(m, 'preset', b => b.attrs['data-preset'] === 'last30')[0].on.click(ev());
    assert.deepEqual(m.api.getValue(), { start: '2026-10-15', end: '2026-10-20' });
  });

  test('DateRangeInput: 한글 조합 중 Enter 는 확정하지 않는다', () => {
    const m = make();
    typeIn(m, 'start', '2026-02-30');
    const e = ev({ key: 'Enter', keyCode: 229 });
    m.props('start').on.keydown(e, info());
    assert.equal(e.prevented, false);
    assert.equal(m.getState().error, '');
  });

  test('DateRangeInput: 제어 값은 「시작/끝」, 바깥이 제어하면 요청만 한다', () => {
    const m = make({ start: '2026-10-01', end: '2026-10-03' });
    assert.equal(dateRangeInput.controls.value.get(m.getState()), '2026-10-01/2026-10-03');
    assert.equal(dateRangeInput.controls.value.normalize('2026-10-05/'), '2026-10-05/');
    assert.equal(dateRangeInput.controls.value.normalize('x/y'), '');
    m.send({ type: '$controlled', name: 'value', on: true });
    m.props('clear').on.click(ev(), info());
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: '' }]);
    assert.deepEqual(m.api.getValue(), { start: '2026-10-01', end: '2026-10-03' });
    m.send({ type: '$control', name: 'value', value: '2026-10-07/2026-10-09' });
    assert.equal(m.props('end').attrs.value, '2026-10-09');
  });
}

/** React 쪽(tools/react/pages/input/DateRangeInput.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
