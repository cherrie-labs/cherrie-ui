// 입력 부품 묶음(0.2 7단계 input)의 시험 자료 모음. 부품마다 tools/headless/input/<부품>.mjs 하나다.
// 공통 시험 파일(scenarios.mjs, serve.mjs, test-core.mjs, tools/react/*)은 이 모음만 한 줄로 가져다 쓴다(다른 묶음과의 병합 충돌을 줄인다).
import * as Calendar from './Calendar.mjs';
import * as DateInput from './DateInput.mjs';
import * as DateRangeInput from './DateRangeInput.mjs';
import * as DateTimeInput from './DateTimeInput.mjs';
import * as TimeInput from './TimeInput.mjs';
import * as NumberInput from './NumberInput.mjs';
import * as OtpInput from './OtpInput.mjs';
import * as TagInput from './TagInput.mjs';
import * as Slider from './Slider.mjs';
import * as TextField from './TextField.mjs';
import * as FormLayout from './FormLayout.mjs';
import * as FileUpload from './FileUpload.mjs';

const ALL = { Calendar, DateInput, DateRangeInput, DateTimeInput, TimeInput, NumberInput, OtpInput, TagInput, Slider, TextField, FormLayout, FileUpload };

/**
 * 클래스 자국 견주기(scenarios.mjs compare)에서 떼고 보는 클래스. 옛 스크립트가 클래스로 달던 것을 헤드리스는 속성으로 달고
 * CSS 가 둘 다 받는 것(흔들림 cherrie-shake ↔ data-shake, 달력 넘김 cherrie-calendar__enter ↔ data-enter), 그리고 CSS 가 읽지 않아 대응표에서 뺀 표시 클래스
 */
const STRIP = ['cherrie-shake', 'cherrie-calendar__enter'];
export const INPUT_CLASS_STRIP = Object.fromEntries(Object.keys(ALL).map(n => [n, n === 'TagInput' ? [...STRIP, 'cherrie-tag-input__tag'] : STRIP]));

/** 헤드리스가 맡아 헤드리스 쪽에 싣지 않는 옛 행동 스크립트 */
export const INPUT_SCRIPTS = Object.values(ALL).map(m => m.script);

/** 헤드리스 쪽 미리보기 마크업에 더하는 것(부품 폴더 이름 → 바꾸기 목록) */
// 입력 부품의 고침은 그 부품 쪽에서만 한다(page: true). 표지·구조를 넣는 정규식(「꺼짐」 이름표 뒤에 칸 묶음 넣기 등)이
// 다른 부품 쪽의 같은 글자에도 맞아 엉뚱한 칸을 만들기 때문이다(serve.mjs demoPage 는 page 가 없는 고침을 모든 쪽에 건다)
export const INPUT_MARKUP_EDITS = Object.fromEntries(Object.entries(ALL).map(([n, m]) => [n, m.edits.map(e => ({ ...e, page: true }))]));

/** 장면(걸음이 하나라도 있는 부품만) */
export function inputScenarios(h) {
  return Object.fromEntries(Object.entries(ALL).map(([n, m]) => [n, m.steps(h)]).filter(([, s]) => s.length));
}

/** 코어 단위 시험 */
export function inputCoreTests(t) {
  Object.values(ALL).forEach(m => m.coreTests(t));
}

/** React 판 견주기가 있는 부품 */
export const INPUT_REACT = Object.entries(ALL).filter(([, m]) => m.react).map(([n]) => n);

/** React 쪽이 쓰는 아이콘(대응표 밖의 것) */
export const INPUT_DEMO_ICONS = [...new Set(Object.values(ALL).flatMap(m => m.icons))];
