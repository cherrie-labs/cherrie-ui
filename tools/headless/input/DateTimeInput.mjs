// DateTimeInput — 입력 부품 묶음(0.2 7단계 input)의 시험 자료. 옛 행동 스크립트: src/js/datetime-input.js
// steps: 미리보기(옛)와 헤드리스 쪽에서 같은 걸음을 돌려 견주는 장면(tools/headless/scenarios.mjs 의 꼴)
// edits: 헤드리스 쪽 미리보기 마크업에 더하는 것(tools/headless/serve.mjs MARKUP_EDITS 의 꼴)
// coreTests: 코어 단위 시험(tools/headless/test-core.mjs 가 부른다)
import assert from 'node:assert/strict';
import { datetimeInput } from '../../../src/headless/core/index.js';

export const script = 'datetime-input.js';

/**
 * 옛 스크립트가 지은 안쪽 칸(줄 > DateInput · TimeInput, 시간대 줄)을 마크업으로 쓴다. 헤드리스는 작성자의 마크업을 옮기지 않고,
 * 묶음 부품은 안쪽 부품을 부르지 않으므로 안쪽 두 부품이 마크업에 있어야 한다
 */
const row = ({ tz, n, date = '', time = '', dp = 'YYYY-MM-DD', tp = '14:30' }) =>
  '<div class="cherrie-datetime-input__row" data-cherrie-part="row">' +
    `<div class="cherrie-field cherrie-date-input" data-cherrie="date-input"${date}><div class="cherrie-input-wrap cherrie-date-input__box" data-cherrie-part="box">` +
      `<input class="cherrie-input" id="cherrie-date-${n}" aria-label="날짜" placeholder="${dp}" aria-describedby="${tz}"></div></div>` +
    `<div class="cherrie-field cherrie-time-input" data-cherrie="time-input"${time}><div class="cherrie-input-wrap cherrie-time-input__box" data-cherrie-part="box">` +
      `<input class="cherrie-input" id="cherrie-time-${n + 2}" aria-label="시각" placeholder="${tp}" aria-describedby="${tz}"></div></div>` +
  '</div>' +
  `<p class="cherrie-field__help cherrie-datetime-input__tz" data-cherrie-part="tz" id="${tz}"></p>`;
const after = (label, html) => ({ part: 'row', from: new RegExp(`(<span class="cherrie-field__label" data-cherrie-part="label">${label}</span>)`), to: `$1${html}` });
// 안쪽 칸의 id 는 옛 스크립트가 지은 이름(dateUtil.uid 의 차례)과 같게 적는다. 초점 이름(id)을 두 쪽에서 견주기 위해서다
const SAVED = ' data-value="2026-10-17"', AT = ' data-value="14:30"';

export const edits = [
  { part: 'label', from: /<span class="cherrie-field__label">/g, to: '<span class="cherrie-field__label" data-cherrie-part="label">' },
  { part: 'help', from: /<div class="cherrie-field__help">/g, to: '<div class="cherrie-field__help" data-cherrie-part="help">' },
  after('회의 시작', row({ tz: 'dt-meet-tz', n: 2, date: ' data-quick="today,tomorrow"', time: ' data-step="30"' })),
  after('12시간 표시 · 긴 날짜 꼴', row({ tz: 'dt-12-tz', n: 7, date: `${SAVED} data-format="long"`, time: `${AT} data-hour12="true"`, dp: '2026년 10월 17일', tp: '오후 2:30' })),
  after('꺼짐', row({ tz: 'dt-dis-tz', n: 12, date: SAVED, time: AT })),
  after('읽기 전용', row({ tz: 'dt-ro-tz', n: 17, date: SAVED, time: AT }))
];

const M = '#dt-meet';
const DATE = `${M} input[aria-label="날짜"]`;
const TIME = `${M} input[aria-label="시각"]`;
/** 이 시험이 도는 날에서 n 일 뒤의 ISO */
const fromToday = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

/** @param {{ click: Function, press: Function, focus: Function, type: Function, fill: Function, exitWait: object }} h */
export const steps = ({ click, press, exitWait }) => [
  ['날짜만 치고 칸을 떠나면 「시각을 입력해 주세요」', async p => { await p.fill(DATE, fromToday(3)); await p.keyboard.press('Enter'); await p.click('h1, .pv-cap'); }, { shot: true }],
  ['시각 목록을 열어 고르면 폼 값이 하나로 합쳐진다', async p => { await p.click(TIME); await p.click(`${M} [role="option"][data-value="10:00"]`); }],
  ['시각 지우기(×)는 시각만 비우고 폼 값을 비운다', click(`${M} button[aria-label="시각 지우기"]`), { shot: true }],
  ['시각을 쳐서 확정', async p => { await p.fill(TIME, '15:30'); await p.keyboard.press('Enter'); }],
  // 달력을 연 채 한 걸음 둔다(두 쪽 모두 열린 달력의 모양·클래스를 견준다)
  ['날짜 칸의 달력 단추로 달력을 연다', p => p.click(`${M} button[aria-label="달력 열기"]`), { wait: 300 }],
  ['빠른 고르기 「내일」', p => p.click(`${M} [data-pick="tomorrow"]`), exitWait],
  ['날짜 지우기는 폼 값을 비운다', click(`${M} button[aria-label="날짜 지우기"]`)],
  ['다시 「내일」을 고르면 필수 오류가 풀린다', async p => { await p.click(`${M} button[aria-label="달력 열기"]`); await p.click(`${M} [data-pick="tomorrow"]`); }],
  ['12시간 칸: 시각 목록', click('[data-example="12시간 표시 · 긴 날짜 꼴"] input[aria-label="시각"]'), { shot: true }],
  ['Esc 로 닫는다', press('Escape')],
  ['꺼진 칸은 두 칸 모두 꺼져 있다', p => p.click('[data-example="꺼짐"] input[aria-label="날짜"]', { force: true })],
  ['읽기 전용 칸은 ↓ 로 열리지 않는다', async p => { await p.click('[data-example="읽기 전용"] input[aria-label="날짜"]'); await p.keyboard.press('ArrowDown'); }]
];

const ev = (fields = {}) => {
  const e = { prevented: false, stopped: false, ...fields };
  e.preventDefault = () => { e.prevented = true; };
  e.stopPropagation = () => { e.stopped = true; };
  return e;
};
const info = (fields = {}) => ({ self: false, relatedInside: false, targetParts: [], ...fields });
const make = (options = {}) => datetimeInput.create({ name: 'datetime-input', options, ids: {}, items: {} });
/** 안쪽 칸의 숨은 값 칸이 낸 change(대상에서 처음 만난 부위가 안쪽 뿌리) */
const inner = (m, side, value) => m.props('root').on.change(ev(), info({ targetParts: [side === 'date' ? 'dateHost' : 'timeHost', 'row'], value }));

/** @param {{ test: Function, ev: Function, info: Function, fire: Function, types: Function, sharedScope: Function }} t */
export function coreTests({ test }) {
  test('DateTimeInput: 처음 값을 나누고, 안쪽 두 칸의 값이 모두 차면 YYYY-MM-DDTHH:MM 로 합쳐 change', () => {
    const m = make({ value: '2026-10-17T14:30', name: 'starts_at' });
    assert.equal(m.props('hidden').attrs.value, '2026-10-17T14:30');
    assert.equal(m.props('hidden').attrs.name, 'starts_at');
    inner(m, 'time', '');
    let fx = m.takeEffects();
    assert.equal(m.api.getValue(), '');
    assert.deepEqual(fx.find(f => f.name === 'cherrie-datetime-input:change').detail, { value: '' });
    inner(m, 'time', '09:00');
    fx = m.takeEffects();
    assert.equal(fx.find(f => f.name === 'cherrie-datetime-input:change').detail.value, '2026-10-17T09:00');
    // 보이는 칸의 change(처음 만난 부위가 그 칸)는 무시한다
    m.props('root').on.change(ev(), info({ targetParts: ['dateField', 'box', 'dateHost'], value: 'x' }));
    assert.equal(m.api.getValue(), '2026-10-17T09:00');
  });

  test('DateTimeInput: 날짜·시각 범위(min·max 에 시각)를 넘으면 값을 비우고 오류, 경계일이면 시각 탓', () => {
    const m = make({ value: '2026-10-17T14:30', min: '2026-10-17T09:00', max: '2026-10-20T18:00' });
    inner(m, 'time', '08:00');
    assert.equal(m.api.getValue(), '');
    assert.equal(m.getState().error, '2026-10-17 09:00 이후로 고를 수 있습니다.');
    assert.ok(m.props('error'), '오류 칸을 만든다');
    inner(m, 'time', '10:00');
    assert.equal(m.getState().error, '');
    assert.equal(m.api.getValue(), '2026-10-17T10:00');
  });

  test('DateTimeInput: 필수 칸에서 한쪽만 차고 떠나면 빈 쪽을 알려 준다', () => {
    const m = make({ required: true });
    inner(m, 'date', '2026-10-17');
    m.props('root').on.focusout(ev(), info({ relatedInside: true }));
    assert.equal(m.getState().error, '');
    m.props('root').on.focusout(ev(), info());
    assert.equal(m.getState().error, '시각을 입력해 주세요.');
  });

  test('DateTimeInput: 시각 지우기와 setValue 는 안쪽 칸에 글자를 넣는다(fill), 꺼짐은 안쪽 칸에 건다', () => {
    const m = make({ value: '2026-10-17T14:30' });
    assert.equal(m.props('timeClear').attrs.hidden, false);
    m.props('timeClear').on.click(ev(), info());
    const fx = m.takeEffects();
    assert.deepEqual(fx.map(f => [f.type, f.target.$part, f.value]), [['fill', 'timeField', ''], ['focus', 'timeField', undefined]]);
    assert.equal(m.props('timeClear').attrs.hidden, true);
    m.api.setValue('2026-11-01T08:30');
    assert.deepEqual(m.takeEffects().map(f => [f.target.$part, f.value]), [['dateField', '2026-11-01'], ['timeField', '08:30']]);
    const d = make({ disabled: true });
    assert.equal(d.props('dateField').attrs.disabled, true);
    assert.equal(d.props('timeField').attrs.disabled, true);
  });
}

/** React 쪽(tools/react/pages/input/DateTimeInput.jsx)이 있으면 true. 아이콘: React 쪽이 쓰는 대응표 밖 아이콘 */
export const react = true;
export const icons = [];
