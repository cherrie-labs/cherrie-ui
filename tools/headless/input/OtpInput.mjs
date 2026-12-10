// OtpInput — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/otp-input.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { otpInput } from '../../../src/headless/core/otp-input.js';

export const script = 'otp-input.js';

/** 옛 전역 API 를 부르던 예시 스크립트를 헤드리스 API 로. 사건 이름은 cherrie-<부품>:<사건> 규칙으로 바뀌었다(cherrie-otp: → cherrie-otp-input:) */
export const edits = [
  { part: null, from: /Cherrie\.otpInput\.(setError|reset)\((six|four)(, |\))/g, to: (_, fn, el, tail) => `CherrieHeadless.get(${el}).${fn}(${tail === ')' ? ')' : ''}` },
  { part: null, from: /Cherrie\.otpInput\.startTimer\(six, /g, to: 'CherrieHeadless.get(six).startTimer(' },
  { part: null, from: /"cherrie-otp:/g, to: '"cherrie-otp-input:' },
  { part: null, from: /four\.getAttribute\("data-error"\)/g, to: 'four.getAttribute("data-invalid")' }
];

/** 두 쪽에서 남은 시간을 멈춘다(시계가 한 쪽씩 늦게 떠 캡처의 초가 어긋나지 않게) */
const stopTimer = p => p.evaluate(() => (window.CherrieHeadless
  ? window.CherrieHeadless.get('otp6').startTimer(0)
  : window.Cherrie.otpInput.startTimer(document.getElementById('otp6'), 0)));
const cell = (root, n) => `#${root} input:not([type=hidden]) >> nth=${n}`;

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
const ACTIVE_ID = '헤드리스가 그리는 칸은 초점 효과가 찾을 수 있게 id(<뿌리 id>-c<n>)를 단다. 옛 칸은 id 가 없다. 어느 칸에 초점이 있는지는 inputs 의 focus(자리)로 견준다';
const withIds = list => list.map(([label, act, opts = {}]) => [label, act, { ...opts, differs: { active: ACTIVE_ID, ...(opts.differs || {}) } }]);

export const steps = ({ click, press }) => withIds([
  ['남은 시간을 멈춘다(다시 보내기 단추가 켜진다)', stopTimer, { shot: true }],
  ['첫 칸을 누르면 초점', click(cell('otp6', 0))],
  ['12 를 치면 셋째 칸으로', p => p.keyboard.type('12')],
  ['← 로 둘째 칸, 글자를 고른다', press('ArrowLeft')],
  ['Backspace 는 그 칸을 비운다', press('Backspace')],
  ['빈 칸의 Backspace 는 앞 칸을 비우고 앞으로', press('Backspace')],
  ['숫자가 아닌 글자는 막는다', p => p.keyboard.type('a')],
  ['한글 입력기 글자(조합 중 글자)는 칸에 남지 않는다', p => p.keyboard.insertText('가')],
  ['End·Home', async p => { await p.keyboard.press('End'); await p.keyboard.press('Home'); }],
  ['987654 를 치면 다 채워져 확인 중', p => p.keyboard.type('987654')],
  ['틀리면 오류 문장·흔들림·첫 칸 초점', () => {}, { wait: 800, shot: true }],
  ['한 자리를 치면 오류가 지워지고, 다시 다 채워져 또 틀린다', p => p.keyboard.type('1'), { wait: 800 }],
  ['Delete 는 그 칸만 비운다', async p => { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('Delete'); }],
  ['붙여넣기 흉내: 처음부터 한 번에 채워진다', click('#otp-fake-paste'), { wait: 800, shot: true }],
  ['4자리: 둘째 칸에 붙여 넣기 대신 4821 을 친다', async p => { await p.click(cell('otp4', 0)); await p.keyboard.type('4821'); }],
  ['4자리가 틀렸다', () => {}, { wait: 100 }],
  ['다시 쳐서 맞힌다', async p => { await p.keyboard.type('4829'); }],
  ['꺼진 칸은 초점을 받지 않는다', p => p.click('[aria-labelledby="otp-dis-l"] input:not([type=hidden])', { force: true })],
  ['읽기 전용 칸은 글자가 바뀌지 않는다', async p => { await p.click('[aria-labelledby="otp-ro-l"] input:not([type=hidden])'); await p.keyboard.type('5'); await p.keyboard.press('Backspace'); }],
  ['다시 보내기: 칸을 비우고 첫 칸에 초점, 시간이 다시 간다', click('#otp6 [data-otp-resend]')]
]);

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests({ test, ev, info, types }) {
  const make = (over = {}) => {
    const m = otpInput.create({ name: 'otp-input', options: { length: 4, name: 'pin', cellLabel: '인증번호', timer: 0, ...over }, ids: { root: 'o' }, items: {}, label: '' });
    m.connect();
    m.takeEffects();
    return m;
  };
  const cells = m => m.children('cells');
  const on = (m, i, name, e = ev(), inf = info()) => { cells(m)[i].on[name](e, inf); return e; };
  const emits = fx => fx.filter(f => f.type === 'emit').map(f => `${f.name}${f.detail && f.detail.value !== undefined ? `=${f.detail.value}` : ''}`);

  test('OtpInput: 칸 속성(이름표·숫자 자판·한 번 쓰는 번호)과 숨은 값 칸', () => {
    const m = make();
    const c = cells(m);
    assert.equal(c.length, 4);
    assert.equal(c[0].attrs['aria-label'], '인증번호 4자리 중 1번째');
    assert.equal(c[0].attrs.autocomplete, 'one-time-code');
    assert.equal(c[1].attrs.autocomplete, 'off');
    assert.equal(c[0].attrs.inputmode, 'numeric');
    assert.equal(c[0].attrs['aria-describedby'], 'o-err');
    assert.equal(c[0].attrs['aria-invalid'], 'false');
    assert.deepEqual(m.props('hidden').attrs, { type: 'hidden', name: 'pin', value: '' });
    assert.equal(m.props('error').attrs.hidden, true);
  });

  test('OtpInput: 뿌리에 칸 수(data-length)를 단다. 디자인이 6자리를 3·3 으로 띄우는 데 읽는다', () => {
    assert.equal(make().props('root').attrs['data-length'], '4');
    assert.equal(make({ length: 6 }).props('root').attrs['data-length'], '6');
  });

  test('OtpInput: 한 자리를 치면 다음 칸으로 가고 글자를 고른다. 다 채우면 change·complete', () => {
    const m = make();
    on(m, 0, 'input', ev(), info({ value: '5' }));
    let fx = m.takeEffects();
    assert.deepEqual(types(fx), ['focus', 'select', 'emit']);
    assert.equal(fx[0].target.key, 'o-c1');
    on(m, 1, 'input', ev(), info({ value: '678' }));
    fx = m.takeEffects();
    assert.deepEqual(emits(fx), ['cherrie-otp-input:change=5678', 'cherrie-otp-input:complete=5678']);
    assert.equal(fx[0].target.key, 'o-c3', '마지막 칸에서 멈춘다');
    assert.equal(m.props('hidden').attrs.value, '5678');
  });

  test('OtpInput: 이미 든 칸에 치면 새 글자만 쓴다. 숫자가 아니면 칸을 비운다', () => {
    const m = make({ value: '1234' });
    on(m, 1, 'input', ev(), info({ value: '27' }));
    assert.equal(m.api.getValue(), '1734');
    on(m, 0, 'input', ev(), info({ value: '가' }));
    assert.equal(m.api.getValue(), '734', '첫 칸이 빈다');
    assert.equal(cells(m)[0].attrs.value, '');
  });

  test('OtpInput: Backspace·화살표·숫자 아닌 키는 기본 동작을 막는다. 조합 중 키(Process)는 막지 않는다', () => {
    const m = make({ value: '12' });
    const e1 = on(m, 2, 'keydown', ev({ key: 'Backspace' }));
    assert.equal(e1.prevented, true);
    const fx = m.takeEffects();
    assert.equal(fx.find(f => f.type === 'focus').target.key, 'o-c1', '빈 칸에서는 앞 칸으로');
    assert.equal(m.api.getValue(), '1');
    assert.equal(on(m, 0, 'keydown', ev({ key: 'a' })).prevented, true);
    assert.equal(on(m, 0, 'keydown', ev({ key: 'Process', isComposing: true, keyCode: 229 })).prevented, false);
    assert.equal(on(m, 0, 'keydown', ev({ key: 'v', metaKey: true })).prevented, false, '붙여 넣기 단축키는 막지 않는다');
  });

  test('OtpInput: 붙여 넣기는 EventInfo.text 로 받고, 전체 자리면 처음부터 채운다', () => {
    const m = make();
    const e = on(m, 2, 'paste', ev(), info({ text: '98-76' }));
    assert.equal(e.prevented, true);
    assert.equal(m.api.getValue(), '9876');
    const m2 = make();
    on(m2, 2, 'paste', ev(), info({ text: '1' }));
    assert.equal(m2.props('hidden').attrs.value, '1', '모자라면 그 칸부터(앞은 빈 칸)');
    assert.deepEqual(m2.getState().digits, ['', '', '1', '']);
  });

  test('OtpInput: setError 는 aria-invalid·data-invalid·오류 칸·흔들림(data-shake)·첫 칸 초점. 고치면 지워진다', () => {
    const m = make({ value: '1111' });
    m.api.setError('틀렸습니다');
    const fx = m.takeEffects();
    assert.deepEqual(fx.find(f => f.type === 'replay'), { type: 'replay', target: { $part: 'cells' }, attr: 'data-shake' });
    assert.equal(cells(m)[0].attrs['aria-invalid'], 'true');
    assert.equal(cells(m)[0].attrs['data-invalid'], true);
    assert.equal(m.props('root').attrs['data-invalid'], true);
    assert.equal(m.props('error').attrs.hidden, false);
    assert.equal(m.props('error').attrs.role, 'alert');
    assert.deepEqual(m.children('error')[1].children, ['틀렸습니다']);
    on(m, 0, 'input', ev(), info({ value: '12' }));
    assert.equal(cells(m)[0].attrs['aria-invalid'], 'false');
    assert.equal(m.props('error').attrs.hidden, true);
  });

  test('OtpInput: 마크업의 data-invalid 는 처음부터 오류, 꺼짐·읽기 전용은 칸에, 잠기면 키를 받지 않는다', () => {
    const m = make({ invalid: '처음 오류', disabled: true });
    assert.equal(m.props('error').attrs.hidden, false);
    assert.equal(cells(m)[0].attrs.disabled, true);
    assert.equal(on(m, 0, 'keydown', ev({ key: 'Backspace' })).prevented, false);
    m.send({ type: '$options', options: { disabled: false, readOnly: true } });
    assert.equal(cells(m)[0].attrs.disabled, false);
    assert.equal(cells(m)[0].attrs.readonly, true);
  });

  test('OtpInput: 남은 시간은 1초 타이머로 줄고, 단추·안내·data-expired 를 바꾸고, 0 이면 expire', () => {
    const m = otpInput.create({ name: 'otp-input', options: { length: 4, timer: 2, hasTimer: true }, ids: {}, items: {}, label: '' });
    m.connect();
    let fx = m.takeEffects();
    assert.deepEqual(types(fx), ['cancel-timer', 'timer']);
    assert.deepEqual(m.children('timer'), ['00:02']);
    assert.equal(m.props('resend').attrs.disabled, true);
    m.send({ type: 'tick' }); m.send({ type: 'tick' });
    fx = m.takeEffects();
    assert.deepEqual(emits(fx), ['cherrie-otp-input:expire']);
    assert.equal(m.props('resend').attrs.disabled, false);
    assert.equal(m.props('root').attrs['data-expired'], true);
    assert.equal(m.props('hint').attrs.hidden, true);
    m.props('resend').on.click(ev(), info());
    assert.deepEqual(emits(m.takeEffects()), ['cherrie-otp-input:resend']);
  });

  test('OtpInput: 타이머 부위가 없으면 data-timer 가 있어도 시작하지 않는다(옛 스크립트와 같다)', () => {
    const m = make({ timer: 180, hasTimer: undefined });
    assert.equal(m.getState().left, null);
    assert.equal(m.props('root').attrs['data-expired'], undefined);
  });

  test('OtpInput 제어 value: 치면 요청만 하고 칸 옮기기는 남긴다. $control 로 승인하면 값이 든다', () => {
    const m = make();
    m.send({ type: '$controlled', name: 'value', on: true });
    on(m, 0, 'input', ev(), info({ value: '7' }));
    const fx = m.takeEffects();
    assert.deepEqual(types(fx), ['focus', 'select']);
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: '7' }]);
    assert.equal(m.api.getValue(), '');
    m.send({ type: '$control', name: 'value', value: 7 });
    assert.equal(m.api.getValue(), '7');
    assert.equal(otpInput.controls.value.normalize(null), '');
  });
}
/** React 쪽(tools/react/pages/input/OtpInput.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
