// DateInput — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/date-input.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { dateInput } from '../../../src/headless/core/index.js';
import { fromToday } from './today.mjs';

export const script = 'date-input.js';
export const edits = [
  // 칸 틀: 옛 스크립트는 입력 칸을 스스로 감쌌다. 헤드리스는 작성자의 요소를 옮기지 않으므로 마크업에 쓴다(팝오버의 기준이자 흔들리는 자리)
  { part: 'box', from: /(<input class="cherrie-input" id="di-[^"]*"[^>]*>)/g, to: '<div class="cherrie-input-wrap cherrie-date-input__box" data-cherrie-part="box">$1</div>' },
  { part: null, from: /Cherrie\.dateInput\.get\(/g, to: 'CherrieHeadless.get(' }
];

const BOOK = '#di-book-in';
const OPEN = '#di-book button[aria-label="달력 열기"]';
const enter = (sel, text) => async p => { await p.fill(sel, text); await p.keyboard.press('Enter'); };

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = ({ click, press }) => [
  ['달력 단추를 누르면 팝오버가 열리고 오늘에 초점', click(OPEN), { shot: true }],
  ['→ 다음 Enter 로 내일을 고르면 닫히고 폼 값이 바뀐다', async p => { await p.keyboard.press('ArrowRight'); await p.keyboard.press('Enter'); }],
  ['칸에서 ↓ 는 연다', async p => { await p.focus(BOOK); await p.keyboard.press('ArrowDown'); }],
  ['Esc 는 닫고 칸에 초점', press('Escape')],
  ['없는 날짜(2026-02-30)는 오류 문장과 흔들림', enter(BOOK, '2026-02-30'), { shot: true }],
  ['맞는 날짜를 치면 오류가 바로 사라진다', async p => p.fill(BOOK, await fromToday(p, 20))],
  ['Enter 로 확정', press('Enter')],
  ['범위 밖(2030-01-01)', enter(BOOK, '2030-01-01')],
  ['꼴이 틀린 글자', enter(BOOK, 'abc')],
  ['× 로 지우면 칸이 빈다', click('#di-book button[aria-label="날짜 지우기"]')],
  ['비운 채 칸을 떠나면 필수 오류', press('Tab')],
  ['열고 빠른 고르기 「내일」', async p => { await p.click(OPEN); await p.click('#di-book [data-pick="tomorrow"]'); }],
  ['열고 제목을 누르면 달 고르기 판', async p => { await p.click(OPEN); await p.click('#di-book button[data-i="0"]'); }, { shot: true }],
  ['달 고르기 판의 Esc 는 날 판으로(팝오버는 열린 채)', press('Escape')],
  ['날 판의 Esc 는 닫는다', press('Escape')],
  ['열고 다음 달로 넘긴 뒤 날을 누른다', async p => {
    await p.click(OPEN);
    await p.click('#di-book button[aria-label="다음 달"]');
    await p.waitForTimeout(700);
    await p.click('#di-book td:not([data-outside]) button[data-date$="-15"]');
  }],
  ['열고 바깥을 누르면 닫힌다', async p => { await p.click(OPEN); await p.mouse.click(2, 2); }],
  ['긴 꼴 칸: 달력은 값의 달(월요일 시작)', click('#di-long button[aria-label="달력 열기"]'), { shot: true }],
  ['긴 꼴 칸: 2026. 10. 24. 를 치면 긴 꼴로 바뀐다', async p => { await p.keyboard.press('Escape'); await p.fill('#di-long-in', '2026. 10. 24.'); await p.keyboard.press('Tab'); }],
  ['꺼진 칸의 단추는 꺼져 있다', p => p.click('#di-dis-in', { force: true })],
  ['읽기 전용 칸은 ↓ 로 열리지 않는다', async p => { await p.click('#di-ro-in'); await p.keyboard.press('ArrowDown'); }]
];

const ev = (fields = {}) => {
  const e = { prevented: false, stopped: false, ...fields };
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => { e.stopped = true; };
  return e;
};
const info = (fields = {}) => ({ self: false, relatedInside: false, targetParts: [], ...fields });
const make = (options = {}) => dateInput.create({ name: 'date-input', options: { today: '2026-10-05', ...options }, ids: {}, items: {} });
const findAll = (nodes, pred, out = []) => {
  (nodes || []).forEach(n => {
    if (!n || typeof n !== 'object') return;
    if (pred(n)) out.push(n);
    findAll(n.children, pred, out);
  });
  return out;
};
const dayBtn = (m, iso) => findAll(m.children('pop'), n => n.attrs && n.attrs['data-cherrie-part'] === 'day' && n.attrs['data-date'] === iso)[0];

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests({ test }) {
  test('DateInput: 처음 값·숨은 칸 이름, 단추 ARIA, 오류 칸은 처음 틀릴 때 만든다', () => {
    const m = make({ name: 'visit', value: '2026-10-17' });
    assert.equal(m.props('input').attrs.value, '2026-10-17');
    assert.equal(m.props('input').attrs.name, null, '폼 이름은 숨은 칸이 가진다');
    assert.deepEqual([m.props('hidden').attrs.name, m.props('hidden').attrs.value], ['visit', '2026-10-17']);
    const t = m.props('toggle').attrs;
    assert.equal(t['aria-haspopup'], 'dialog');
    assert.equal(t['aria-expanded'], 'false');
    assert.equal(t['aria-controls'], m.props('pop').attrs.id);
    assert.equal(m.props('pop').attrs.role, 'dialog');
    assert.equal(m.props('clear').attrs.hidden, false);
    assert.equal(m.props('error'), null);
  });

  test('DateInput: 붙은 뒤 오늘·min·max 가 기기 시간대의 날로 바뀌면 열 때 Tab 날·오늘 표시가 그 날을 따른다(한국 0시 30분)', () => {
    // 첫 그림은 오늘·min·max 가 UTC 날짜(12월 10일). 붙은 뒤 React 예시처럼 기기의 오늘(11일)로 바뀐다
    const m = make({ today: '2026-12-10', min: '2026-12-10', max: '2026-12-10' });
    m.connect();
    m.send({ type: '$options', options: { today: '2026-12-11', min: '2026-12-11', max: '2026-12-11' } });
    m.props('toggle').on.click(ev(), info());
    m.takeEffects();
    assert.equal(m.getState().cal.focus, '2026-12-11', 'Tab 날이 UTC 전날에 남지 않는다');
    assert.equal(dayBtn(m, '2026-12-11').attrs.tabindex, '0');
    assert.equal(dayBtn(m, '2026-12-11').attrs['aria-current'], 'date', '오늘 표시도 기기의 오늘');
  });

  test('DateInput: 붙은 뒤 max 만 오늘로 바뀌어도(오늘은 처음부터 기기의 날) 열 때 Tab 날이 오늘', () => {
    const m = make({ today: '2026-12-11', max: '2026-12-10' });
    m.connect();
    m.send({ type: '$options', options: { today: '2026-12-11', max: '2026-12-11' } });
    m.props('toggle').on.click(ev(), info());
    m.takeEffects();
    assert.equal(m.getState().cal.focus, '2026-12-11');
    assert.equal(dayBtn(m, '2026-12-11').attrs.tabindex, '0');
  });

  test('DateInput: 열면 달력을 값에 맞추고 날에 초점, 날을 고르면 값·change 를 내고 닫으며 칸에 초점', () => {
    const m = make({ value: '2026-10-17' });
    m.props('toggle').on.click(ev(), info());
    let fx = m.takeEffects();
    assert.deepEqual(fx.map(f => f.type), ['show-popover', 'position', 'focus']);
    assert.equal(dayBtn(m, '2026-10-17').attrs.tabindex, '0');
    dayBtn(m, '2026-10-20').on.click(ev());
    fx = m.takeEffects();
    assert.deepEqual(fx.map(f => f.type), ['emit', 'emit', 'hide-popover', 'focus']);
    assert.ok(!fx.some(f => f.name === 'date-input:change'), '접두 없는 옛 이름은 0.2 에서 뺐다');
    assert.equal(fx.find(f => f.name === 'cherrie-date-input:change').detail.value, '2026-10-20');
    assert.equal(fx.at(-1).target.$part, 'input');
    assert.equal(m.api.getValue(), '2026-10-20');
  });

  test('DateInput: 없는 날짜·꼴·범위 밖·꺼진 날의 오류 문장, 새로 틀리면 칸 틀을 흔든다', () => {
    const m = make({ min: '2026-10-08', max: '2026-10-28', weekends: true });
    const commit = text => { m.props('input').on.input(ev(), info({ value: text })); m.props('input').on.change(ev(), info()); return m.takeEffects(); };
    let fx = commit('2026-02-30');
    assert.equal(m.getState().error, '없는 날짜입니다. 월과 일을 확인해 주세요.');
    assert.ok(fx.some(f => f.type === 'replay' && f.attr === 'data-shake'));
    assert.equal(m.props('input').attrs['aria-invalid'], 'true');
    assert.ok(m.props('input').attrs['aria-describedby'].includes(m.props('error').attrs.id));
    commit('abc');
    assert.equal(m.getState().error, '날짜 형식이 맞지 않습니다. 2026-10-17 꼴로 입력해 주세요.');
    commit('2026-11-02');
    assert.equal(m.getState().error, '2026-10-08부터 2026-10-28까지 고를 수 있습니다.');
    commit('2026-10-10');
    assert.equal(m.getState().error, '이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.');
    m.props('input').on.input(ev(), info({ value: '2026-10-12' }));
    assert.equal(m.getState().error, '', '맞는 날짜를 치면 확정 전에도 오류를 푼다');
  });

  test('DateInput: 한글 조합 중 Enter 는 확정하지 않는다(isComposing, keyCode 229)', () => {
    const m = make();
    m.props('input').on.input(ev(), info({ value: '2026-02-30' }));
    for (const e of [ev({ key: 'Enter', isComposing: true }), ev({ key: 'Enter', keyCode: 229 })]) {
      m.props('input').on.keydown(e, info());
      assert.equal(e.prevented, false);
      assert.equal(m.getState().error, '');
    }
    const e = ev({ key: 'Enter' });
    m.props('input').on.keydown(e, info());
    assert.equal(e.prevented, true, '틀린 글자를 확정한 Enter 는 폼을 보내지 않는다');
  });

  test('DateInput: 달 고르기 판의 Esc 는 날 판으로, 날 판의 Esc 는 닫는다', () => {
    const m = make();
    m.api.open();
    findAll(m.children('pop'), n => n.attrs && n.attrs['data-cherrie-part'] === 'title')[0].on.click(ev());
    const cal = () => m.children('pop')[0];
    assert.equal(cal().attrs['data-view'], 'months');
    const e1 = ev({ key: 'Escape' });
    cal().on.keydown(e1);
    assert.equal(e1.stopped, true);
    assert.equal(cal().attrs['data-view'], 'days');
    assert.equal(m.getState().open, true);
    m.props('root').on.keydown(ev({ key: 'Escape' }), info());
    assert.equal(m.getState().open, false);
  });

  test('DateInput: 빠른 고르기는 범위 밖이면 꺼지고, 누르면 그 날로 닫는다', () => {
    const m = make({ quick: 'today,tomorrow,yesterday', min: '2026-10-05' });
    m.api.open();
    const btns = findAll(m.children('pop'), n => n.attrs && n.attrs['data-cherrie-part'] === 'quick-btn');
    assert.deepEqual(btns.map(b => [b.attrs['data-pick'], b.attrs.disabled]), [['today', false], ['tomorrow', false], ['yesterday', true]]);
    btns[1].on.click(ev());
    assert.equal(m.api.getValue(), '2026-10-06');
    assert.equal(m.getState().open, false);
  });

  test('DateInput: 제어 값 — 바깥이 제어하면 고르기는 요청만 하고 change 를 내지 않는다', () => {
    const m = make({ value: '2026-10-17' });
    m.send({ type: '$controlled', name: 'value', on: true });
    m.api.open();
    m.takeEffects();
    dayBtn(m, '2026-10-20').on.click(ev());
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: '2026-10-20' }]);
    assert.equal(m.api.getValue(), '2026-10-17');
    assert.ok(!m.takeEffects().some(f => f.type === 'emit' && /change$/.test(f.name)));
    m.send({ type: '$control', name: 'value', value: '2026-10-20' });
    assert.equal(m.props('input').attrs.value, '2026-10-20');
  });
}

/** React 쪽(tools/react/pages/input/DateInput.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
