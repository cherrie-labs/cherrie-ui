// FormLayout — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/form-layout.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { formLayout, inDocumentOrder } from '../../../src/headless/core/form-layout.js';

export const script = 'form-layout.js';
export const edits = [
  // 예시 스크립트의 옛 전역 API
  { part: null, from: /Cherrie\.formLayout\.showSummary\(form, errs\)/g, to: 'CherrieHeadless.get("fl-form").showSummary(errs)' },
  { part: null, from: /Cherrie\.formLayout\.hideSummary\(form\)/g, to: 'CherrieHeadless.get("fl-form").hideSummary()' }
];

const save = p => p.click('#fl-form button[type=submit]');

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = h => [
  ['비워 두고 저장: 요약이 뜨고 초점이 요약으로', save, { wait: 300, shot: true }],
  ['요약의 둘째 링크(이메일)를 누르면 그 칸으로 가서 초점', p => p.click('#fl-form ul a[href="#fl-mail"]'), { wait: 600 }],
  ['이름만 채우고 다시 저장: 오류 1개', async p => { await p.fill('#fl-name', '김하늘'); await save(p); }, { wait: 300, shot: true }],
  ['Enter 로 링크 따라가기', async p => { await p.focus('#fl-form ul a'); await p.keyboard.press('Enter'); }, { wait: 600 }],
  ['다 채우면 요약이 숨고 저장 알림', async p => { await p.fill('#fl-mail', 'sky@example.com'); await save(p); }, { wait: 300 }],
  ['취소(reset)로 다시 비우기', async p => { await save(p); await p.click('#fl-form button[type=reset]'); }, { wait: 300, shot: true }]
];

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests(t) {
  const { test, ev, info, types } = t;
  const init = ids => ({ name: 'form-layout', options: {}, ids: {}, items: { control: ids.map((id, i) => ({ key: `k${i}`, id })) }, idBase: 'fl' });

  test('FormLayout: 오류는 칸이 놓인 순서로, 폼에 없는 칸은 맨 뒤', () => {
    const out = inDocumentOrder([{ id: 'x', message: '없음' }, { id: 'b', message: 'B' }, { id: 'a', message: 'A' }], ['a', 'b']);
    assert.deepEqual(out.map(e => e.id), ['a', 'b', 'x']);
  });

  test('FormLayout: showSummary 는 목록·제목을 채우고 상자를 보이고 초점을 옮긴다. 부르기 전에는 목록을 건드리지 않는다', () => {
    const m = formLayout.create(init(['fl-name', 'fl-mail']));
    assert.equal(m.children('list'), undefined);
    assert.equal(m.children('title'), undefined);
    assert.equal(m.props('summary').attrs.hidden, true);
    m.api.showSummary([{ id: 'fl-mail', message: '메일' }, { id: 'fl-name', message: '이름' }]);
    assert.equal(m.props('summary').attrs.hidden, false);
    assert.deepEqual(m.children('title'), ['입력을 확인해 주세요. 오류가 2개 있습니다']);
    const links = m.children('list').map(li => li.children[0]);
    assert.deepEqual(links.map(a => a.attrs.href), ['#fl-name', '#fl-mail']);
    assert.deepEqual(m.takeEffects(), [{ type: 'focus', target: { $part: 'summary' } }]);
    m.api.hideSummary();
    assert.equal(m.props('summary').attrs.hidden, true);
  });

  test('FormLayout: 링크를 누르면 칸을 가운데로 스크롤하고 초점(preventScroll). 폼에 없는 id 는 기본 이동', () => {
    const m = formLayout.create(init(['fl-name']));
    m.api.showSummary([{ id: 'fl-name', message: '이름' }, { id: 'elsewhere', message: '밖' }]);
    m.takeEffects();
    const [a1, a2] = m.children('list').map(li => li.children[0]);
    const e1 = ev();
    a1.on.click(e1, info());
    assert.equal(e1.prevented, true);
    const fx = m.takeEffects();
    assert.deepEqual(types(fx), ['scroll-into-view', 'focus']);
    assert.equal(fx[0].block, 'center');
    assert.deepEqual(fx[1], { type: 'focus', target: { $part: 'root', key: 'fl-name' }, preventScroll: true });
    const e2 = ev();
    a2.on.click(e2, info());
    assert.equal(e2.prevented, false);
    assert.deepEqual(m.takeEffects(), []);
  });
}
/** React 쪽(tools/react/pages/input/FormLayout.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = ['warning-circle', 'caret-down'];
