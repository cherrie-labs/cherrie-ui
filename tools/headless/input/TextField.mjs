// TextField — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/field.js(폼 검사 field-validate)
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { fieldValidate, bad, messageOf, checkable } from '../../../src/headless/core/field-validate.js';
import { stackAttr, keepAuthorTrue } from '../../../src/headless/dom/attr-merge.js';
import { liveItems, readsAll } from '../../../src/headless/dom/live.js';
import { mergeBundles } from '../../../src/headless/vanilla/apply.js';

export const script = 'field.js';
// 오류 칸의 자리: 옛 스크립트는 .cherrie-field 끝에 둔다. 헤드리스는 클래스를 읽지 않으므로 묶음에 부위 표시를 단다
export const edits = [
  { part: null, from: /<div class="cherrie-field">(\s*<label class="cherrie-field__label" for="su-)/g, to: '<div class="cherrie-field" data-cherrie-part="field">$1' }
];

const submit = p => p.click('#pv-form button[type=submit]');

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = h => [
  ['비워 두고 가입하기: 두 칸에 오류, 첫 칸에 초점', submit, { wait: 400, shot: true }],
  ['이름을 쓰면 그 칸의 오류가 사라진다', p => p.fill('#su-name', '김하늘'), { wait: 50 }],
  ['꼴이 틀린 이메일로 다시 제출', async p => { await p.fill('#su-mail', 'abc'); await submit(p); }, { wait: 400, shot: true }],
  ['다른 부품이 setCustomValidity 로 건 오류도 틀림으로 본다', async p => {
    await p.evaluate(() => document.getElementById('su-name').setCustomValidity('이미 쓰는 이름입니다.'));
    await submit(p);
  }, { wait: 400 }],
  ['오류를 풀고 이메일을 고치면 제출된다', async p => {
    await p.evaluate(() => document.getElementById('su-name').setCustomValidity(''));
    await p.fill('#su-name', '김하늘');
    await p.fill('#su-mail', 'sky@example.com');
    await submit(p);
  }, { wait: 400, shot: true }]
];

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests(t) {
  const { test, ev, info, fire, types } = t;
  const text = (o = {}) => ({ type: 'text', required: true, willValidate: true, valid: true, value: '', ...o });
  const init = controls => ({ name: 'field-validate', options: {}, ids: {}, items: { control: controls }, idBase: 'f' });
  const submitWith = (m, controls) => {
    const e = ev();
    let immediate = false;
    e.stopImmediatePropagation = () => { immediate = true; };
    fire(m, 'root', 'submit', e, info({ self: true, items: { control: controls } }));
    return { e, immediate };
  };

  test('Field: 칸 고르기·틀림·문장(옛 field.js 와 같은 규칙)', () => {
    assert.equal(checkable({ type: 'checkbox', required: false }), false);
    assert.equal(checkable({ type: 'text', willValidate: true }), true);
    assert.equal(checkable({ type: 'text', disabled: true, required: true }), false);
    assert.equal(bad(text()), true);
    assert.equal(bad(text({ required: false })), false);
    assert.equal(bad(text({ value: 'abc', valid: false })), true);
    assert.equal(messageOf(text()), '필수 항목입니다. 값을 입력해 주세요.');
    assert.equal(messageOf(text({ value: 'x', valid: false, errorInvalid: '메일 꼴' })), '메일 꼴');
    assert.equal(messageOf(text({ value: 'x', valid: false, error: '공통' })), '공통');
  });

  test('Field: 틀린 칸이 있으면 submit 을 멈추고 첫 칸에 초점, invalid 에 칸들, 흔들림', () => {
    const controls = [text({ key: 'a', id: 'su-name' }), text({ key: 'b', id: 'su-mail', value: 'ok@x.y' })];
    const m = fieldValidate.create(init(controls));
    assert.equal(m.props('root').attrs.novalidate, true);
    assert.deepEqual(m.props('root').capture, ['submit']);
    const { e, immediate } = submitWith(m, controls);
    assert.equal(e.prevented, true);
    assert.equal(immediate, true);
    const fx = m.takeEffects();
    assert.deepEqual(types(fx), ['focus', 'emit', 'replay']);
    assert.deepEqual(fx[0].target, { $part: 'control', key: 'a' });
    assert.deepEqual(fx[1].detail.fields, [{ $part: 'control', key: 'a' }]);
    assert.equal(fx[2].attr, 'data-shake');
    const a = m.props('control', 'a').attrs;
    assert.equal(a['aria-invalid'], 'true');
    assert.equal(a['data-invalid'], true);
    assert.equal(a['aria-describedby'], 'su-name-err');
    assert.deepEqual(m.props('control', 'b').attrs, {}, '건드린 적 없는 칸은 손대지 않는다');
    assert.equal(m.props('error', 'a').attrs.hidden, false);
    assert.equal(m.props('error', 'b'), null);
    assert.equal(m.children('error', 'a')[1].children[0], '필수 항목입니다. 값을 입력해 주세요.');
  });

  test('Field: 다른 부품이 setCustomValidity 로 건 오류(customError)도 틀림이고 그 문장을 쓴다', () => {
    const controls = [text({ key: 'u', type: 'file', required: false, value: '', customError: true, valid: false, message: '파일을 하나 이상 올려 주세요.' })];
    const m = fieldValidate.create(init(controls));
    const { e } = submitWith(m, controls);
    assert.equal(e.prevented, true);
    assert.equal(m.children('error', 'u')[1].children[0], '파일을 하나 이상 올려 주세요.');
  });

  test('Field: 고쳐서 맞아지면 오류를 지운다(aria-invalid="false", 오류 칸 숨김, describedby 에서 뺌). 모두 맞으면 valid', () => {
    const controls = [text({ key: 'a', id: 'n', describedby: 'n-help' })];
    const m = fieldValidate.create(init(controls));
    submitWith(m, controls);
    assert.equal(m.props('control', 'a').attrs['aria-describedby'], 'n-help n-err');
    m.takeEffects();
    const fixed = [{ ...controls[0], value: '김하늘', describedby: 'n-help n-err' }];
    fire(m, 'root', 'input', ev(), info({ targetItems: { control: 'a' }, items: { control: fixed } }));
    const a = m.props('control', 'a').attrs;
    assert.equal(a['aria-invalid'], 'false');
    assert.equal(a['data-invalid'], false);
    assert.equal(a['aria-describedby'], 'n-help');
    assert.equal(m.props('error', 'a').attrs.hidden, true);
    const { e } = submitWith(m, fixed);
    assert.equal(e.prevented, false);
    assert.deepEqual(m.takeEffects().map(f => f.name), ['cherrie-field-validate:valid']);
  });

  test('Field: formnovalidate 단추로 낸 제출과 폼 밖에서 올라온 submit 은 보지 않는다', () => {
    const controls = [text({ key: 'a' })];
    const m = fieldValidate.create(init(controls));
    const e1 = fire(m, 'root', 'submit', ev(), info({ self: true, noValidate: true, items: { control: controls } }));
    const e2 = fire(m, 'root', 'submit', ev(), info({ self: false, items: { control: controls } }));
    assert.equal(e1.prevented || e2.prevented, false);
    assert.deepEqual(m.takeEffects(), []);
  });

  test('Field: 라디오 묶음은 첫 칸에만 오류 칸을 두고, 하나를 고르면 묶음 전체가 풀린다(옛 결함: 고른 묶음의 다른 칸도 틀렸다)', () => {
    const r = (key, o = {}) => ({ key, id: key, name: 'plan', type: 'radio', required: true, valueMissing: true, checked: false, ...o });
    const controls = [r('r1'), r('r2')];
    const m = fieldValidate.create(init(controls));
    submitWith(m, controls);
    assert.notEqual(m.props('error', 'r1'), null);
    assert.equal(m.props('error', 'r2'), null);
    assert.equal(m.props('control', 'r2').attrs['aria-describedby'], 'r1-err');
    const picked = [r('r1', { valueMissing: false }), r('r2', { valueMissing: false, checked: true })];
    fire(m, 'root', 'change', ev(), info({ targetItems: { control: 'r2' }, items: { control: picked } }));
    assert.equal(m.props('control', 'r1').attrs['aria-invalid'], 'false');
    assert.equal(m.props('error', 'r1').attrs.hidden, true);
  });
  test('Field: 입력은 바뀐 칸과 그 묶음만 다시 읽고(live), 코어는 나머지 칸을 그대로 둔다', () => {
    const ps = fieldValidate.parts.control;
    assert.equal(readsAll(ps, 'submit'), true);
    assert.equal(readsAll(ps, 'input'), false);
    // 가짜 요소: contains 와 name 만 있다. 읽은 요소를 센다
    const el = (key, name) => ({ key, name, contains: x => x === el.cache[key] });
    el.cache = {};
    const els = [['a', 'who'], ['r1', 'pick'], ['r2', 'pick'], ['b', 'mail']].map(([k, n]) => (el.cache[k] = el(k, n)));
    const read = [];
    const readOne = x => { read.push(x.key); return { key: x.key, name: x.name }; };
    const field = (x, f) => x[f];
    assert.deepEqual(liveItems(ps, 'input', els, el.cache.a, readOne, field).map(x => x.key), ['a']);
    assert.deepEqual(read, ['a']);
    read.length = 0;
    assert.deepEqual(liveItems(ps, 'change', els, el.cache.r2, readOne, field).map(x => x.key), ['r1', 'r2']);
    assert.deepEqual(read.sort(), ['r1', 'r2']);
    assert.deepEqual(liveItems(ps, 'input', els, { nope: 1 }, readOne, field), []);
    read.length = 0;
    assert.equal(liveItems(ps, 'submit', els, null, readOne, field).length, 4);
    assert.equal(read.length, 4);
    // 코어: 일부만 받은 edit 은 받은 칸만 바꾸고 나머지 칸은 남긴다
    const controls = [text({ key: 'a', id: 'pa' }), text({ key: 'b', id: 'pb' })];
    const m = fieldValidate.create(init(controls));
    submitWith(m, controls);
    m.takeEffects();
    fire(m, 'root', 'input', ev(), info({ targetItems: { control: 'a' }, items: { control: [text({ key: 'a', id: 'pa', value: 'x' })] } }));
    assert.equal(m.props('control', 'a').attrs['aria-invalid'], 'false');
    assert.equal(m.props('control', 'b').attrs['aria-invalid'], 'true', '다시 읽지 않은 b 는 그대로 틀림');
    assert.equal(m.props('error', 'b').attrs.hidden, false);
  });

  test('Field: 오류 칸을 스스로 그리는 부품(뿌리 표지) 안의 칸은 그 부품이 건 오류에 오류 칸을 만들지 않는다', () => {
    const owned = o => text({ ownError: true, ...o });
    // 부품이 건 오류(customError): 틀림·초점·흔들림은 하고, 오류 칸과 describedby 는 없다
    const c1 = [owned({ key: 'd', id: 'od', value: '2026-02-30', customError: true, valid: false, message: '없는 날짜입니다.' })];
    const m1 = fieldValidate.create(init(c1));
    submitWith(m1, c1);
    assert.deepEqual(types(m1.takeEffects()), ['focus', 'emit', 'replay']);
    assert.equal(m1.props('control', 'd').attrs['aria-invalid'], 'true');
    assert.equal(m1.props('error', 'd'), null);
    assert.equal(m1.props('control', 'd').attrs['aria-describedby'], null);
    // 비어서 틀림(부품은 문장을 내지 않는다): 이 검사가 오류 칸을 만든다
    const c2 = [owned({ key: 'e', id: 'oe' })];
    const m2 = fieldValidate.create(init(c2));
    submitWith(m2, c2);
    assert.equal(m2.props('error', 'e').attrs.hidden, false);
    assert.equal(m2.props('control', 'e').attrs['aria-describedby'], 'oe-err');
    // 양성 대조: 표지가 없으면 같은 customError 에도 오류 칸을 만든다
    const c3 = [text({ key: 'f', id: 'of', value: 'x', customError: true, valid: false, message: '다른 부품 오류' })];
    const m3 = fieldValidate.create(init(c3));
    submitWith(m3, c3);
    assert.equal(m3.props('error', 'f').attrs.hidden, false);
  });

  test('aria-invalid·data-invalid 합치기(dom/attr-merge.js): 한 쪽이라도 켜면 켜지고, 다른 속성은 나중 쪽이 이긴다', () => {
    assert.equal(stackAttr('aria-invalid', 'true', 'false'), 'true');
    assert.equal(stackAttr('aria-invalid', 'false', 'true'), 'true');
    assert.equal(stackAttr('aria-invalid', 'false', 'false'), 'false');
    assert.equal(stackAttr('aria-describedby', 'a', 'b'), 'b');
    // 바닐라: 두 부품이 한 칸을 맡을 때(묶음 부품이 안쪽 칸을 탓함)
    const merged = mergeBundles([{ attrs: { 'aria-invalid': 'true', title: 'a' } }, { attrs: { 'aria-invalid': 'false', title: 'b' } }]);
    assert.deepEqual(merged.attrs, { 'aria-invalid': 'true', title: 'b' });
    // React·Vue: 작성자 속성의 "true" 를 코어의 "false" 위에 다시 얹는다. 새 객체를 돌려준다
    const out = { 'aria-invalid': 'false', id: 'x' };
    const kept = keepAuthorTrue(out, { 'aria-invalid': 'true' });
    assert.deepEqual(kept, { 'aria-invalid': 'true', id: 'x' });
    assert.equal(out['aria-invalid'], 'false');
    assert.equal(keepAuthorTrue(out, { 'aria-invalid': 'false' }), out);
    // 짝 data-invalid(값 없는 속성): 있으면 켜짐. 폼 검사가 켠 것을 부품의 「없음」(false)이 지우지 않는다
    assert.equal(stackAttr('data-invalid', '', false), '');
    assert.equal(stackAttr('data-invalid', true, false), true);
    assert.equal(stackAttr('data-invalid', false, true), true);
    assert.equal(stackAttr('data-invalid', undefined, false), false);
    assert.deepEqual(mergeBundles([{ attrs: { 'data-invalid': true } }, { attrs: { 'data-invalid': false } }]).attrs, { 'data-invalid': true });
    assert.deepEqual(keepAuthorTrue({ 'data-invalid': false }, { 'data-invalid': '' }), { 'data-invalid': '' });
    const plain = { 'data-invalid': false };
    assert.equal(keepAuthorTrue(plain, { 'data-invalid': false }), plain);
  });
}
/** React 쪽(tools/react/pages/input/TextField.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = ['magnifying-glass'];
/** React 견주기 검사(tools/react/audit-input.mjs)의 양성 대조: 뿌리에 대응표 클래스가 없으므로 제출해 오류 칸(cherrie-field__error)을 보인 뒤 지워 본다 */
export const auditProbe = p => p.click('#pv-form button[type=submit]');
