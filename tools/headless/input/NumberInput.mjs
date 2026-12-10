// NumberInput — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/number-input.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { numberInput } from '../../../src/headless/core/index.js';
import { composeAndCommit } from './ime.mjs';

export const script = 'number-input.js';
export const edits = [];

const QTY_PLUS = '[data-name="qty"] [aria-label="값 늘리기"]';
const QTY_MINUS = '[data-name="qty"] [aria-label="값 줄이기"]';
const PRICE = '#ni-price';
const replace = (sel, text) => async p => { await p.fill(sel, text); };

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = ({ click, press }) => [
  ['처음 모습(범위 밖 값 200 은 처음부터 오류)', async () => {}, { shot: true }],
  ['＋ 단추', click(QTY_PLUS)],
  ['－ 단추', click(QTY_MINUS)],
  ['칸에 초점을 주면 원값', click(PRICE), { shot: true }],
  ['↑ 한 단계(1,000)', press('ArrowUp')],
  ['Shift+↑ 열 단계', press('Shift+ArrowUp')],
  ['PageDown 은 쪽 단계(10,000)', press('PageDown')],
  ['Home 은 최솟값', press('Home')],
  ['End 는 최댓값', press('End')],
  ['글자는 숫자만 남는다', replace(PRICE, '12a,3b4')],
  ['Enter 로 확정', press('Enter')],
  ['범위 밖(500)을 치고 떠나면 오류 문장', async p => { await p.fill(PRICE, '500'); await p.keyboard.press('Tab'); }, { shot: true }],
  ['범위 안을 치면 오류가 바로 사라진다', async p => { await p.click(PRICE); await p.fill(PRICE, '5000'); }],
  ['떠나면 쉼표', press('Tab')],
  ['소수 단계(0.5): ↓', async p => { await p.click('#ni-rate'); await p.keyboard.press('ArrowDown'); }],
  ['소수점은 하나만', replace('#ni-rate', '1.2.5')],
  ['떠나면 확정', press('Tab')],
  ['음수는 최솟값이 0 이상이면 빠진다', async p => { await p.fill('#ni-sm', '-3'); await p.keyboard.press('Tab'); }],
  ['비우고 ↑ 는 0 에서 시작해 범위로 당긴다', async p => { await p.fill('#ni-sm', ''); await p.keyboard.press('ArrowUp'); }],
  ['오류 칸에 범위 안 값을 넣으면 오류가 풀린다', async p => { await p.fill('#ni-err', '3000'); await p.keyboard.press('Tab'); }],
  ['＋ 를 누르고 있으면 되풀이하다 끝에서 멈춘다', async p => {
    const b = p.locator(QTY_PLUS);
    await b.hover();
    await p.mouse.down();
    await p.waitForTimeout(2200);
    await p.mouse.up();
  }, { shot: true }],
  ['꺼진 칸의 단추는 꺼져 있다', p => p.click('#ni-dis', { force: true })],
  ['읽기 전용 칸은 화살표로 바뀌지 않는다', async p => { await p.click('#ni-ro'); await p.keyboard.press('ArrowUp'); }],
  // 거른 글자로 값이 그대로여도 칸 글자는 걸러진다(연결 층의 사건 뒤 맞추기, dom/settle.js)
  ['값이 그대로인 글자(a·b)를 더 쳐도 칸에 남지 않는다', async p => { await p.click('#ni-qty'); await p.keyboard.press('End'); await p.keyboard.type('ab'); }],
  ['한글 입력기로 조합해 확정한 글자(ㅇ)도 걸러진다', async p => { await p.keyboard.press('End'); await composeAndCommit('ㅇ')(p); }]
];

const ev = (fields = {}) => {
  const e = { prevented: false, ...fields };
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => {};
  return e;
};
const info = (fields = {}) => ({ self: false, relatedInside: false, targetParts: [], ...fields });
const make = (options = {}) => numberInput.create({ name: 'number-input', options: { min: '1000', max: '1000000', step: '1000', unit: '원', inputValue: '25000', ...options }, ids: {}, items: {} });

/** @param {{ test: Function }} t */
export function coreTests({ test }) {
  test('NumberInput: 처음 모습(spinbutton·쉼표·aria-valuetext·숨은 칸), 단위가 있으면 data-has-unit', () => {
    const m = make({ name: 'price' });
    const a = m.props('input').attrs;
    assert.equal(a.role, 'spinbutton');
    assert.equal(a.value, '25,000');
    assert.equal(a['aria-valuenow'], '25000');
    assert.equal(a['aria-valuetext'], '25,000원');
    assert.equal(a['aria-invalid'], 'false');
    assert.deepEqual([m.props('hidden').attrs.name, m.props('hidden').attrs.value], ['price', '25000']);
    assert.equal(m.props('root').attrs['data-has-unit'], true);
    assert.equal(m.props('error'), null);
    assert.equal(make({ unit: '' }).props('unit'), null);
  });

  test('NumberInput: 키(↑·Shift+↑·PageDown·Home·End)는 단계만큼, 끝에 닿은 단추는 꺼지고 change 를 낸다', () => {
    const m = make();
    const key = (k, extra) => { const e = ev({ key: k, ...extra }); m.props('input').on.keydown(e, info()); return e; };
    assert.equal(key('ArrowUp').prevented, true);
    assert.equal(m.getState().value, 26000);
    key('ArrowUp', { shiftKey: true });
    assert.equal(m.getState().value, 36000);
    key('PageDown');
    assert.equal(m.getState().value, 26000);
    key('Home');
    assert.equal(m.props('minus').attrs.disabled, true);
    key('End');
    assert.equal(m.props('plus').attrs.disabled, true);
    const fx = m.takeEffects().filter(f => f.type === 'emit');
    assert.equal(fx.length, 5);
    assert.deepEqual(fx[4].detail, { value: 1000000, valid: true });
  });

  test('NumberInput: 범위 밖 확정은 aria-invalid·data-invalid·오류 칸·setCustomValidity, 범위 안을 치면 바로 지운다', () => {
    const m = make();
    m.props('input').on.focus(ev(), info());
    assert.equal(m.props('input').attrs.value, '25000');
    m.props('input').on.input(ev(), info({ value: '5a00' }));
    assert.equal(m.props('input').attrs.value, '500');
    m.props('input').on.blur(ev(), info());
    const fx = m.takeEffects();
    assert.deepEqual(fx.map(f => f.type), ['validity', 'emit']);
    assert.equal(fx[0].message, '1,000원 이상 1,000,000원 이하로 입력해 주세요.');
    assert.deepEqual(fx[1].detail, { value: 500, valid: false });
    const a = m.props('input').attrs;
    assert.equal(a['aria-invalid'], 'true');
    assert.equal(a['data-invalid'], true);
    assert.match(a['aria-describedby'], /num-err/);
    assert.equal(m.props('error').attrs.hidden, false);
    m.props('input').on.input(ev(), info({ value: '5000' }));
    assert.equal(m.props('input').attrs['aria-invalid'], 'false');
    assert.equal(m.props('error').attrs.hidden, true);
  });

  test('NumberInput: 단추를 누르고 있으면 400ms 뒤 80ms 마다, 끝에 닿으면 멈춘다. 주 단추가 아니면 무시', () => {
    const m = make({ min: '0', max: '3', step: '1', inputValue: '0' });
    m.props('plus').on.pointerdown(ev({ button: 2 }), info());
    assert.equal(m.getState().value, 0);
    const down = ev({ button: 0 });
    m.props('plus').on.pointerdown(down, info());
    assert.equal(down.prevented, true);
    let fx = m.takeEffects();
    assert.deepEqual(fx.find(f => f.type === 'timer'), { type: 'timer', id: 'hold', ms: 400, then: { type: 'hold-tick', dir: 1 } });
    m.send({ type: 'hold-tick', dir: 1 });
    fx = m.takeEffects();
    assert.equal(fx.find(f => f.type === 'timer').ms, 80);
    m.send({ type: 'hold-tick', dir: 1 });
    assert.equal(m.getState().value, 3);
    assert.ok(m.takeEffects().some(f => f.type === 'cancel-timer'));
    m.props('plus').on.pointerup(ev(), info());
    assert.ok(m.takeEffects().some(f => f.type === 'cancel-timer'));
  });

  test('NumberInput: 키보드로 누른 단추(click detail 0)는 한 단계, 마우스 click 은 무시. 꺼진 칸은 움직이지 않는다', () => {
    const m = make();
    m.props('minus').on.click(ev({ detail: 1 }), info());
    assert.equal(m.getState().value, 25000);
    m.props('minus').on.click(ev({ detail: 0 }), info());
    assert.equal(m.getState().value, 24000);
    const d = make({ disabled: true });
    d.props('input').on.keydown(ev({ key: 'ArrowUp' }), info());
    assert.equal(d.getState().value, 25000);
    assert.equal(d.props('plus').attrs.disabled, true);
  });

  test('NumberInput 제어 value(number|null): 단추는 요청만 하고 값과 change 는 그대로', () => {
    const m = make();
    m.send({ type: '$controlled', name: 'value', on: true });
    m.props('input').on.keydown(ev({ key: 'ArrowUp' }), info());
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 26000 }]);
    assert.equal(m.getState().value, 25000);
    assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 0);
    m.send({ type: '$control', name: 'value', value: 26000 });
    assert.equal(m.props('input').attrs.value, '26,000');
    assert.equal(numberInput.controls.value.normalize(''), null);
    assert.equal(numberInput.controls.value.normalize('12.5'), 12.5);
  });
}
/** React 쪽(tools/react/pages/input/NumberInput.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
