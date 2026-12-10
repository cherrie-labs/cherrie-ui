// Slider — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/slider.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { slider } from '../../../src/headless/core/index.js';
import { snapRange } from '../../../src/headless/core/slider.js';

export const script = 'slider.js';
export const edits = [];

/** @param {{ click: Function, press: Function }} h */
export const steps = ({ click, press }) => [
  ['처음 모습(채운 비율·값 글자)', async () => {}, { shot: true }],
  ['볼륨: → 한 칸', async p => { await p.focus('#vol'); await p.keyboard.press('ArrowRight'); }],
  ['End 는 끝', press('End')],
  // 캡처 전에 손대지 않은 가격 막대를 두 쪽 모두 다시 그린다. 이 막대 손잡이 가장자리 화소 8개는 load 뒤 처음 그림과
  // 다시 그린 그림이 다르고, 옛 쪽은 앞 걸음에서 다시 그려질 때와 아닐 때가 반반이라 캡처가 흔들렸다(같은 코드 여러 번 찍기로 확인)
  ['Home 은 처음', async p => {
    await p.keyboard.press('Home');
    await p.evaluate(() => new Promise(r => {
      const i = document.getElementById('price');
      i.style.visibility = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => { i.style.visibility = ''; requestAnimationFrame(() => r()); }));
    }));
  }, { shot: true }],
  ['가격: PageUp(쉼표 붙은 글자)', async p => { await p.focus('#price'); await p.keyboard.press('PageUp'); }],
  ['가격: ← 두 번', async p => { await p.keyboard.press('ArrowLeft'); await p.keyboard.press('ArrowLeft'); }],
  ['막대 가운데를 누르면 그 값', async p => {
    const b = await p.locator('#vol').boundingBox();
    await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  }, { shot: true }],
  ['꺼진 막대는 움직이지 않는다', async p => { await p.click('#off', { force: true }); await p.keyboard.press('ArrowRight'); }]
];

const make = (options = {}) => slider.create({ name: 'slider', options: { unit: '원', format: 'comma', value: '20000', min: '1000', max: '50000', ...options }, ids: {}, items: {} });
const info = (fields = {}) => ({ self: false, relatedInside: false, targetParts: [], ...fields });

/** @param {{ test: Function }} t */
export function coreTests({ test }) {
  test('Slider: 채운 비율(--_p)·값 글자(쉼표·단위)·aria-valuetext, 움직이면 따라간다', () => {
    const m = make();
    const b = m.props('input');
    assert.equal(b.attrs['aria-valuetext'], '20,000원');
    assert.equal(Number(b.style['--_p']).toFixed(4), (19000 / 49000).toFixed(4));
    assert.deepEqual(m.children('output'), ['20,000원']);
    b.on.input({}, info({ value: '50000' }));
    assert.equal(m.props('input').style['--_p'], '1');
    assert.deepEqual(m.children('output'), ['50,000원']);
    const plain = slider.create({ name: 'slider', options: { unit: '%', value: '40' }, ids: {}, items: {} });
    assert.deepEqual(plain.children('output'), ['40%']);
  });

  test('Slider: set 은 범위 안으로 당긴다. 제어 value 는 끌기를 요청으로 바꾸고 범위 칸을 되돌린다', () => {
    const m = make();
    m.api.set(999999);
    assert.equal(m.getState().value, 50000);
    m.send({ type: '$controlled', name: 'value', on: true });
    m.props('input').on.input({}, info({ value: '3000' }));
    assert.deepEqual(m.takeRequests(), [{ name: 'value', value: 3000 }]);
    assert.equal(m.props('input').attrs.value, '50000');
  });

  test('Slider: set·제어 값은 브라우저 범위 칸처럼 step 에 맞춘다(옛 set 은 input.value 에 넣어 브라우저가 맞췄다)', () => {
    // #price: min 1000, step 1000. 21500 은 두 값의 한가운데라 큰 쪽 22000
    const m = make({ step: '1000' });
    m.api.set(21500);
    assert.equal(m.getState().value, 22000);
    assert.deepEqual(m.children('output'), ['22,000원']);
    assert.equal(Number(m.props('input').style['--_p']).toFixed(4), (21000 / 49000).toFixed(4));
    m.api.set(21400);
    assert.equal(m.getState().value, 21000);
    m.send({ type: '$control', name: 'value', value: 21500 });
    assert.equal(m.getState().value, 22000);
    // 규칙 자체: step 에 맞는 끝(max 가 step 에 안 맞으면 그 아래), 소수 step, any, max < min
    assert.equal(snapRange(99, { min: 0, max: 100, step: 7 }), 98);
    assert.equal(snapRange(0.35, { min: 0, max: 1, step: 0.1 }), 0.4);
    assert.equal(snapRange(0.33, { min: 0, max: 1, step: null }), 0.33);
    assert.equal(snapRange(5, { min: 10, max: 0, step: 1 }), 10);
    assert.equal(snapRange(-3, { min: 0, max: 100, step: 1 }), 0);
  });
}
/** React 쪽(tools/react/pages/input/Slider.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
