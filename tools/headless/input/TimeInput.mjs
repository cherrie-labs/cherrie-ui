// TimeInput — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/time-input.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { timeInput } from '../../../src/headless/core/index.js';

export const script = 'time-input.js';
export const edits = [
  // 칸 틀: 옛 스크립트는 입력 칸을 스스로 감쌌다. 헤드리스는 작성자의 요소를 옮기지 않으므로 마크업에 쓴다(목록 상자의 기준이자 흔들리는 자리)
  { part: 'box', from: /(<input class="cherrie-input" id="ti-[^"]*"[^>]*>)/g, to: '<div class="cherrie-input-wrap cherrie-time-input__box" data-cherrie-part="box">$1</div>' },
  { part: null, from: /Cherrie\.timeInput\.get\(/g, to: 'CherrieHeadless.get(' }
];

const MEET = '#ti-meet-in';
const BTN = '#ti-meet button[aria-label="시각 목록 열기"]';
const replace = (sel, text) => async p => { await p.fill(sel, text); };

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = ({ click, press }) => [
  ['칸을 누르면 목록이 열리고 지금 값(14:00)이 강조', click(MEET), { shot: true }],
  ['↓', press('ArrowDown')],
  ['↓', press('ArrowDown')],
  ['PageUp 은 네 칸 위', press('PageUp')],
  ['PageDown', press('PageDown')],
  ['Enter 로 고르면 닫히고 값·폼 값이 바뀐다', press('Enter')],
  ['▾ 단추로 열기', click(BTN), { shot: true }],
  ['▾ 다시 누르면 닫힘', click(BTN)],
  ['직접 입력(오후 3:15)하고 Enter', async p => { await replace(MEET, '오후 3:15')(p); await p.keyboard.press('Enter'); }],
  ['범위 밖(20:00)은 오류 문장과 흔들림', async p => { await replace(MEET, '20:00')(p); await p.keyboard.press('Enter'); }, { shot: true }],
  ['맞는 시각을 치면 오류가 바로 사라진다', replace(MEET, '1030')],
  ['Enter 로 확정하면 10:30', press('Enter')],
  ['없는 시각(25:00)', async p => { await replace(MEET, '25:00')(p); await p.keyboard.press('Enter'); }],
  ['꼴이 틀린 글자', async p => { await replace(MEET, 'abc')(p); await p.keyboard.press('Enter'); }],
  ['비우고 Tab(필수 아님)', async p => { await replace(MEET, '')(p); await p.keyboard.press('Tab'); }],
  ['다시 열고 Esc 는 닫고 칸에 초점', async p => { await p.click(MEET); await p.keyboard.press('Escape'); }],
  ['열고 행을 마우스로 고르기', async p => { await p.keyboard.press('ArrowDown'); await p.click('#ti-meet [role="option"][data-value="10:00"]'); }],
  ['열린 채 Shift+Tab 으로 떠나면 닫힌다', async p => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('Shift+Tab'); }, { differs: {
    popovers: '옛 스크립트는 바깥 누르기로만 목록을 닫아, 키보드로 칸을 떠나도 목록이 떠 있다. 헤드리스는 초점이 뿌리 밖으로 나가면 닫는다(콤보박스 규칙)',
    expanded: '위와 같은 까닭', inputs: '위와 같은 까닭(닫힌 목록의 고른 행은 세지 않는다)', picked: '위와 같은 까닭(닫힌 목록의 고른 행은 세지 않는다)'
  } }],
  ['빈 곳을 누른다(옛은 여기서 닫힌다)', p => p.mouse.click(2, 2)],
  ['12시간 칸: 15분 간격 목록', click('#ti-12-in'), { shot: true }],
  ['↑ 다음 Enter', async p => { await p.keyboard.press('ArrowUp'); await p.keyboard.press('Enter'); }],
  ['12시간 칸에 14:05 를 치면 오후 2:05', async p => { await replace('#ti-12-in', '14:05')(p); await p.keyboard.press('Tab'); }],
  ['꺼진 칸은 열리지 않는다', p => p.click('#ti-dis-in', { force: true })],
  ['읽기 전용 칸은 열리지 않는다', async p => { await p.click('#ti-ro-in'); await p.keyboard.press('ArrowDown'); }]
];

const ev = (fields = {}) => {
  const e = { prevented: false, stopped: false, ...fields };
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => { e.stopped = true; };
  return e;
};
const info = (fields = {}) => ({ self: false, relatedInside: false, targetParts: [], ...fields });
const make = (options = {}) => timeInput.create({ name: 'time-input', options: { step: '30', min: '09:00', max: '18:00', value: '14:00', ...options }, ids: {}, items: {} });

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests({ test }) {
  test('TimeInput: 처음 값과 입력 칸 ARIA(combobox), 숨은 칸 이름', () => {
    const m = make({ name: 'start' });
    const a = m.props('input').attrs;
    assert.equal(a.role, 'combobox');
    assert.equal(a.value, '14:00');
    assert.equal(a['aria-expanded'], 'false');
    assert.equal(a['aria-invalid'], 'false');
    assert.equal(a['data-invalid'], false);
    assert.deepEqual([m.props('hidden').attrs.name, m.props('hidden').attrs.value], ['start', '14:00']);
    assert.equal(m.props('error'), null, '오류 칸은 처음 틀릴 때 만든다');
  });

  test('TimeInput: 열면 지금 값 칸이 강조되고 가운데로, ↓·PageUp, Enter 로 고르면 change', () => {
    const m = make();
    m.props('input').on.click(ev(), info());
    let fx = m.takeEffects();
    assert.deepEqual(fx.map(f => f.type), ['show-popover', 'position', 'scroll-into-view']);
    assert.equal(fx[2].block, 'center');
    const list = () => m.children('pop')[0].children;
    assert.equal(list().length, 19);
    assert.equal(list().find(o => o.attrs['data-highlighted']).attrs['data-value'], '14:00');
    assert.equal(list().find(o => o.attrs['aria-selected'] === 'true').attrs['data-value'], '14:00');
    m.props('input').on.keydown(ev({ key: 'ArrowDown' }), info());
    m.props('input').on.keydown(ev({ key: 'PageUp' }), info());
    assert.equal(list().find(o => o.attrs['data-highlighted']).attrs['data-value'], '12:30');
    m.takeEffects();
    const e = ev({ key: 'Enter' });
    m.props('input').on.keydown(e, info());
    assert.equal(e.prevented, true);
    fx = m.takeEffects();
    assert.deepEqual(fx.filter(f => f.type === 'emit').map(f => f.name), ['change', 'cherrie-time-input:change']);
    assert.deepEqual(fx.slice(-2).map(f => f.type), ['hide-popover', 'focus']);
    assert.equal(m.getState().value, '12:30');
    assert.equal(m.props('input').attrs.value, '12:30');
  });

  test('TimeInput: 범위 밖은 aria-invalid·data-invalid·오류 칸·setCustomValidity·흔들림, 맞게 치면 바로 지운다', () => {
    const m = make();
    m.props('input').on.input(ev(), info({ value: '20:00' }));
    m.props('input').on.change(ev(), info());
    const fx = m.takeEffects();
    assert.deepEqual(fx.filter(f => f.type !== 'emit').map(f => f.type), ['validity', 'replay']);
    assert.equal(fx.find(f => f.type === 'replay').attr, 'data-shake');
    const a = m.props('input').attrs;
    assert.equal(a['aria-invalid'], 'true');
    assert.equal(a['data-invalid'], true);
    assert.match(a['aria-describedby'], /time-err/);
    assert.equal(m.props('error').attrs.hidden, false);
    assert.equal(m.children('error')[1].children[0], '09:00부터 18:00까지 고를 수 있습니다.');
    assert.equal(m.getState().value, '');
    m.props('input').on.input(ev(), info({ value: '10:30' }));
    assert.equal(m.props('input').attrs['aria-invalid'], 'false');
    assert.equal(m.props('input').attrs['aria-describedby'], null);
    assert.equal(m.props('error').attrs.hidden, true);
  });

  test('TimeInput: 한글 조합 중인 Enter(isComposing·keyCode 229)는 확정하지 않는다', () => {
    const m = make();
    m.props('input').on.input(ev(), info({ value: '오후 3시' }));
    m.takeEffects();
    m.props('input').on.keydown(ev({ key: 'Enter', isComposing: true }), info());
    m.props('input').on.keydown(ev({ key: 'Enter', keyCode: 229 }), info());
    assert.equal(m.getState().value, '14:00');
    m.props('input').on.keydown(ev({ key: 'Enter' }), info());
    assert.equal(m.getState().value, '15:00');
  });

  test('TimeInput: 필수 칸을 비운 채 떠나면 오류. 꺼진 칸은 열리지 않는다', () => {
    const m = make({ value: '', required: true });
    m.props('root').on.focusin(ev(), info());
    m.props('root').on.focusout(ev(), info());
    assert.equal(m.children('error')[1].children[0], '시각을 입력해 주세요.');
    const d = make({ disabled: true });
    d.props('input').on.click(ev(), info());
    assert.equal(d.getState().open, false);
    assert.equal(d.props('toggle').attrs.disabled, true);
  });

  test('TimeInput 제어 value: 고르기는 요청만 하고 값과 change 는 그대로, 목록은 닫는다', () => {
    const m = make();
    m.send({ type: '$controlled', name: 'value', on: true });
    m.props('input').on.click(ev(), info());
    m.takeEffects();
    m.props('input').on.keydown(ev({ key: 'ArrowDown' }), info());
    m.props('input').on.keydown(ev({ key: 'Enter' }), info());
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: '14:30' }]);
    assert.equal(m.getState().value, '14:00');
    assert.equal(m.getState().open, false);
    assert.equal(m.takeEffects().filter(f => f.type === 'emit').length, 0);
    m.send({ type: '$control', name: 'value', value: '14:30' });
    assert.equal(m.props('input').attrs.value, '14:30');
    assert.equal(timeInput.controls.value.normalize('25:99'), '');
  });
}
/** React 쪽(tools/react/pages/input/TimeInput.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
