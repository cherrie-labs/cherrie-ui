// TagInput — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/tag-input.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { tagInput } from '../../../src/headless/core/tag-input.js';
import { composeAndCommit } from './ime.mjs';

export const script = 'tag-input.js';

export const edits = [
  // 칸 틀은 클래스로만 알 수 있다. 헤드리스는 부위 이름표로 찾는다
  { part: 'control', from: /(<div class="cherrie-tag-input__control")/g, to: '$1 data-cherrie-part="control"' },
  // 예시 스크립트의 옛 전역 API
  { part: null, from: /Cherrie\.tagInput\.add\(mail, /g, to: 'CherrieHeadless.get(mail).add(' }
];

const MAIL = '#ti-mail', KW = '#ti-kw';

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = ({ click, press }) => [
  ['처음: 태그 셋, 틀린 주소 하나는 붉고 오류 문장', () => {}, { shot: true }],
  ['메일 칸을 누른다', click(MAIL)],
  ['주소를 치고 Enter 로 더한다', async p => { await p.keyboard.type('choi@example.com'); await p.keyboard.press('Enter'); }],
  ['틀린 주소를 쉼표로 더한다(오류가 둘: 「외 1개」)', async p => { await p.keyboard.type('nope,'); }],
  ['같은 주소는 막고 안내·흔들림', async p => { await p.keyboard.type('kim@example.com'); await p.keyboard.press('Enter'); }, { wait: 500, shot: true }],
  ['다시 치면 안내가 지워진다', p => p.keyboard.type('x')],
  ['빈 칸이 아니면 Backspace 는 글자를 지운다', press('Backspace')],
  ['빈 칸의 Backspace 는 마지막 태그를 지운다', press('Backspace')],
  ['태그의 지우기 단추로 틀린 주소를 지운다', click('[aria-label="park@example 지우기"]')],
  ['다섯을 채우면 상한 안내', async p => { await p.keyboard.type('a@b.co,c@d.co,e@f.co'); await p.keyboard.press('Enter'); }, { wait: 500 }],
  ['붙여넣기 흉내 단추(API add): 상한에 걸린다', click('#ti-paste')],
  ['칸을 떠나면 친 글자가 태그가 된다', async p => { await p.click(MAIL); for (let i = 0; i < 3; i++) await p.keyboard.press('Backspace'); await p.keyboard.type('g@h.co'); await p.focus('#ti-paste'); }],
  ['키워드: 치면 제안 목록이 열린다(걸러 보기·강조)', async p => { await p.click(KW); await p.keyboard.type('디'); }, { shot: true }],
  ['↓ 로 첫 제안 강조', press('ArrowDown')],
  ['Enter 로 고르면 태그가 되고 목록은 열린 채', press('Enter')],
  ['↓↑ 와 End·Home', async p => { await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('End'); await p.keyboard.press('Home'); }],
  ['Esc 로 닫는다', press('Escape')],
  ['빈 칸에서 ↓ 로 열면 이미 고른 것은 빠진다', press('ArrowDown')],
  ['마우스로 제안을 고른다', async p => { await p.hover(`[role="listbox"]:popover-open [role="option"] >> nth=1`); await p.click(`[role="listbox"]:popover-open [role="option"] >> nth=1`); }],
  ['같은 키워드를 쳐서 Enter: 중복 안내', async p => { await p.keyboard.type('접근성'); await p.keyboard.press('Enter'); }, { wait: 500 }],
  ['맞는 것이 없으면 빈 결과 행', async p => { await p.keyboard.press('Escape'); await p.keyboard.type('없는말'); }],
  ['Tab 으로 떠나면 목록이 닫히고 친 글자가 태그가 된다', press('Tab')],
  ['한글 입력기 글자(조합 확정 글자)를 넣고 쉼표', async p => { await p.click(KW); await p.keyboard.insertText('모션'); await p.keyboard.type(','); }],
  // 실제 조합 사건(compositionstart·update·end): 조합 중 쉼표로는 나누지 않고, 확정하면 쉼표 앞이 태그가 된다
  ['한글 입력기로 「반응형,다」를 조합해 확정하면 쉼표 앞이 태그', async p => { await p.click(KW); await composeAndCommit('반응형,다')(p); }],
  ['칸 틀의 빈 곳을 누르면 입력 칸에 초점', async p => { await p.click('#ti-mail', { force: true }); const box = await p.locator('#ti-kw').evaluate(i => { const r = i.parentElement.getBoundingClientRect(); return { x: r.right - 4, y: r.top + r.height / 2 }; }); await p.mouse.click(box.x, box.y); }],
  // 붙여 넣기는 고른 구간을 바꾼다: 'abXYcd' 의 'XY' 를 골라 '1,2' → 태그 'ab1', 칸에 '2cd'(옛 스크립트와 같다)
  ['고른 구간에 나눔 글자가 든 글을 붙여 넣는다', async p => {
    await p.click(KW); await p.keyboard.type('abXYcd');
    await p.evaluate(sel => {
      const i = document.querySelector(sel);
      i.setSelectionRange(2, 4);
      const dt = new DataTransfer();
      dt.setData('text', '1,2');
      i.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    }, KW);
  }],
  // 꺼진 칸의 지우기 단추는 CSS 가 감춘다. 스크립트로 누른다
  ['꺼진 칸의 태그 지우기 단추는 아무것도 하지 않는다', p => p.evaluate(() => document.getElementById('ti-dis').parentElement.querySelector('button').click())],
  ['읽기 전용 칸은 Backspace 로 태그를 지우지 않는다', async p => { await p.click('#ti-ro'); await p.keyboard.press('Backspace'); }]
];

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests({ test, ev, info, types }) {
  const make = (over = {}, items = {}) => {
    const m = tagInput.create({ name: 'tag-input', options: { max: 0, name: 'tags', placeholder: '입력', describedBy: 'help', ...over }, ids: { input: 'ti' }, items, label: '' });
    m.connect();
    return m;
  };
  const input = m => m.props('input');
  const key = (m, k, extra = {}) => { const e = ev({ key: k, ...extra }); input(m).on.keydown(e, info()); return e; };
  const typeIn = (m, v) => input(m).on.input(ev(), info({ value: v }));
  const emits = fx => fx.filter(f => f.type === 'emit').map(f => f.detail);
  const KW = { sourceOption: ['디자인 시스템', '접근성', '성능', '다크 모드'].map((label, i) => ({ key: String(i), value: label, label })) };

  test('TagInput: data-initial 은 검사를 거쳐 들고, 붙을 때 change 를 한 번 낸다', () => {
    const m = make({ initial: 'a@b.co,bad', validate: 'email' });
    const fx = m.takeEffects();
    assert.deepEqual(emits(fx), [{ values: ['a@b.co'], invalid: ['bad'] }]);
    assert.equal(input(m).attrs['aria-invalid'], 'true');
    assert.equal(input(m).attrs['data-invalid'], true);
    assert.equal(input(m).attrs.placeholder, '');
    assert.equal(input(m).attrs['aria-describedby'], 'help ti-err');
    assert.equal(input(m).attrs.name, null, '폼 이름은 숨은 값 칸이 가진다');
    assert.deepEqual(m.children('values').map(n => n.attrs), [{ type: 'hidden', name: 'tags', value: 'a@b.co' }]);
    assert.deepEqual(m.children('error')[1].children, ['“bad”는 이메일 주소 형식이 아닙니다. name@example.com 처럼 입력해 주세요.']);
    const tags = m.children('tags');
    assert.equal(tags[1].attrs['aria-invalid'], 'true');
    assert.equal(tags[1].children[1].attrs['aria-label'], 'bad 지우기');
  });

  test('TagInput: Enter·쉼표로 더하고, 빈 칸 Enter 는 폼에 맡긴다(기본 동작을 막지 않는다)', () => {
    const m = make();
    assert.equal(key(m, 'Enter').prevented, false);
    typeIn(m, '하나');
    assert.equal(key(m, 'Enter').prevented, true);
    typeIn(m, '둘,셋');
    assert.deepEqual(m.api.getValue(), ['하나', '둘']);
    assert.equal(input(m).attrs.value, '셋');
    assert.equal(key(m, ',').prevented, true);
    assert.deepEqual(m.api.getValue(), ['하나', '둘', '셋']);
  });

  test('TagInput: 한글 조합 중에는 Enter(isComposing·keyCode 229)와 쉼표 나누기를 하지 않는다', () => {
    const m = make();
    input(m).on.compositionstart(ev(), info());
    typeIn(m, '가,나');
    assert.deepEqual(m.api.getValue(), [], '조합 중 쉼표는 나누지 않는다');
    const e1 = key(m, 'Enter', { isComposing: true });
    const e2 = key(m, 'Enter', { keyCode: 229 });
    assert.equal(e1.prevented || e2.prevented, false);
    assert.deepEqual(m.api.getValue(), []);
    input(m).on.compositionend(ev(), info({ value: '가,나' }));
    assert.deepEqual(m.api.getValue(), ['가'], '조합이 끝나면 쉼표 앞을 태그로');
    assert.equal(input(m).attrs.value, '나');
  });

  test('TagInput: 중복·상한은 건너뛰고 안내·흔들림(data-shake), 다음 입력에서 안내가 지워진다', () => {
    const m = make({ max: 2 });
    typeIn(m, 'a'); key(m, 'Enter');
    typeIn(m, 'A'); key(m, 'Enter');
    let fx = m.takeEffects();
    assert.deepEqual(fx.filter(f => f.type === 'replay'), [{ type: 'replay', target: { $part: 'control' }, attr: 'data-shake' }]);
    assert.deepEqual(m.children('error')[1].children, ['“A”는 이미 추가했습니다.']);
    assert.equal(input(m).attrs['aria-invalid'], 'false', '안내는 틀림이 아니다');
    typeIn(m, 'b'); key(m, 'Enter');
    m.api.add(['c', 'd']);
    assert.deepEqual(m.children('error')[1].children, ['최대 2개까지 추가할 수 있습니다.']);
    typeIn(m, 'x');
    assert.equal(m.props('error').attrs.hidden, true);
  });

  test('TagInput: 빈 칸 Backspace 는 마지막 태그를, 지우기 단추는 그 태그를 지우고 입력 칸에 초점', () => {
    const m = make({ initial: '하나,둘,셋' });
    m.takeEffects();
    assert.equal(key(m, 'Backspace').prevented, true);
    assert.deepEqual(m.api.getValue(), ['하나', '둘']);
    m.children('tags')[0].children[1].on.click(ev(), info());
    assert.deepEqual(m.api.getValue(), ['둘']);
    assert.ok(m.takeEffects().some(f => f.type === 'focus' && f.target.$part === 'input'));
  });

  test('TagInput: 붙여 넣기는 나눔 글자가 있을 때만 받아 나눈다(EventInfo.text)', () => {
    const m = make();
    const plain = ev();
    input(m).on.paste(plain, info({ text: '그냥 글' }));
    assert.equal(plain.prevented, false);
    const e = ev();
    input(m).on.paste(e, info({ text: 'a; b\nc, d' }));
    assert.equal(e.prevented, true);
    assert.deepEqual(m.api.getValue(), ['a', 'b', 'c']);
    assert.equal(input(m).attrs.value, ' d');
  });

  test('TagInput: 붙여 넣기는 칸 글자의 고른 구간을 바꾼다(EventInfo.selection, 옛 스크립트와 같다)', () => {
    const m = make();
    typeIn(m, 'abXYcd');
    const e = ev();
    // 'XY'(2~4)를 골라 '1,2' 를 붙인다 → 'ab1,2cd' → 태그 'ab1', 칸에 '2cd'
    input(m).on.paste(e, info({ text: '1,2', value: 'abXYcd', selection: [2, 4] }));
    assert.equal(e.prevented, true);
    assert.deepEqual(m.api.getValue(), ['ab1']);
    assert.equal(input(m).attrs.value, '2cd');
    // 양성 대조: 구간을 모르면 끝에 붙인다 → 'ab'+'2cd'… 와 달라야 한다
    const m2 = make();
    typeIn(m2, 'abXYcd');
    input(m2).on.paste(ev(), info({ text: '1,2', value: 'abXYcd' }));
    assert.deepEqual(m2.api.getValue(), ['abXYcd1']);
    assert.equal(input(m2).attrs.value, '2');
  });

  test('TagInput: 떠나면(뿌리 밖으로 focusout) 친 글자를 태그로, 꺼진 칸은 키를 받지 않는다', () => {
    const m = make();
    typeIn(m, '남은 글');
    m.props('root').on.focusout(ev(), info({ relatedInside: true }));
    assert.deepEqual(m.api.getValue(), []);
    m.props('root').on.focusout(ev(), info({ relatedInside: false }));
    assert.deepEqual(m.api.getValue(), ['남은 글']);
    const d = make({ disabled: true, initial: 'x' });
    assert.equal(key(d, 'Backspace').prevented, false);
    assert.deepEqual(d.api.getValue(), ['x']);
  });

  test('TagInput 제안 목록: 치면 열리고(이미 있는 것은 빠짐) ↓ 강조·Enter 로 고르면 검사 없이 태그가 되고 열린 채', () => {
    const m = make({ validate: 'email' }, KW);
    assert.equal(input(m).attrs.role, 'combobox');
    assert.equal(input(m).attrs['aria-controls'], 'ti-list');
    typeIn(m, '디');
    let fx = m.takeEffects();
    assert.ok(types(fx).includes('show-popover'));
    assert.deepEqual(fx.filter(f => f.type === 'announce').map(f => f.text), ['1개 결과']);
    key(m, 'ArrowDown');
    assert.equal(input(m).attrs['aria-activedescendant'], 'ti-list-o0');
    assert.equal(m.children('listbox')[0].attrs['data-highlighted'], true);
    key(m, 'Enter');
    assert.deepEqual(m.api.getValue(), ['디자인 시스템'], '목록에서 고른 것은 형식 검사를 하지 않는다');
    assert.equal(m.getState().open, true);
    assert.equal(input(m).attrs['aria-activedescendant'], null);
    assert.equal(m.children('listbox').length, 3, '고른 것은 목록에서 빠진다');
    assert.equal(key(m, 'Escape').prevented, true);
    assert.equal(m.getState().open, false);
    typeIn(m, '없는말');
    assert.deepEqual(m.children('listbox').map(n => n.attrs['data-cherrie-part']), ['status']);
  });

  test('TagInput: 제안이 없으면 목록 상자·알림 칸을 만들지 않고 입력 칸에 combobox 를 달지 않는다', () => {
    const m = make();
    assert.equal(m.props('listbox'), null);
    assert.equal(m.props('live'), null);
    assert.equal(input(m).attrs.role, undefined);
  });

  test('TagInput: 처음에 제안이 없어도 원천 항목($items)을 받으면 목록 상자·알림 칸·combobox 가 생긴다(React 는 그린 뒤 원천을 읽는다)', () => {
    const m = make();
    assert.equal(m.props('listbox'), null);
    m.send({ type: '$items', part: 'sourceOption', items: KW.sourceOption });
    assert.notEqual(m.props('listbox'), null);
    assert.notEqual(m.props('live'), null);
    assert.equal(input(m).attrs.role, 'combobox');
    m.send({ type: '$items', part: 'sourceOption', items: [] });
    assert.notEqual(m.props('listbox'), null, '한 번 생긴 목록 상자는 원천이 비어도 남는다(빈 결과 행을 보인다)');
  });

  test('TagInput 제어 value: 보이는 모든 태그(틀린 것 포함)의 글자 배열, 보이는 차례. 더하면 요청만, 승인하면 든다. 같은 값은 같은 상태', () => {
    const m = make({ validate: 'email' });
    m.send({ type: '$controlled', name: 'value', on: true });
    typeIn(m, 'a@b.co'); key(m, 'Enter');
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: ['a@b.co'] }]);
    assert.deepEqual(m.api.getValue(), []);
    assert.equal(input(m).attrs.value, '', '입력 칸은 비운다');
    // 틀린 태그도 값이다(값에서 빼면 부모 값과 늘 달라 무한 갱신). 폼 값·getValue 는 맞는 태그만
    typeIn(m, 'bad'); key(m, 'Enter');
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: ['bad'] }]);
    m.takeEffects();
    m.send({ type: '$control', name: 'value', value: ['nope', 'a@b.co'] });
    assert.deepEqual(m.getState().tags.map(t => `${t.text}${t.error ? '!' : ''}`), ['nope!', 'a@b.co']);
    assert.deepEqual(m.api.getValue(), ['a@b.co']);
    // 같은 값(새 배열이어도)은 같은 상태, 차례가 다르면 그 차례
    const st = m.getState();
    m.send({ type: '$control', name: 'value', value: ['nope', 'a@b.co'] });
    assert.equal(m.getState(), st, '같은 값의 $control 은 같은 상태');
    assert.deepEqual(m.takeEffects().filter(f => f.type === 'emit'), [{ type: 'emit', target: { $part: 'root' }, name: 'cherrie-tag-input:change', detail: { values: ['a@b.co'], invalid: ['nope'] } }], '바뀐 때 한 번만 알린다');
    m.send({ type: '$control', name: 'value', value: ['a@b.co', 'nope'] });
    assert.deepEqual(m.getState().tags.map(t => t.text), ['a@b.co', 'nope']);
    m.send({ type: '$control', name: 'value', value: ['A@b.co', 'a@b.co'] });
    assert.deepEqual(m.getState().tags.map(t => t.text), ['A@b.co'], '대소문자만 다른 중복은 앞의 것만');
    const v = m.getState().texts;
    assert.equal(tagInput.controls.value.get(m.getState()), v);
    assert.deepEqual(tagInput.controls.value.normalize([' x ', '', null]), ['x']);
  });
}
/** React 쪽(tools/react/pages/input/TagInput.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
