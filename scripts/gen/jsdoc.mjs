// 생성 JS 에 붙이는 JSDoc 타입 조각. React·Vue 틀과 코어 없는 부품 틀이 같이 쓴다.
// 생성물은 JavaScript 그대로 두고 타입은 JSDoc 으로만 적는다(tsc --allowJs --checkJs --strict 로 검사). 주석과 단언 괄호만 더하므로 압축 결과는 같다.

const q = s => JSON.stringify(s);

/**
 * 변형 prop 의 타입. 참·거짓 변형은 boolean, 그 밖은 표의 키. numeric 이면 숫자 꼴 키("8")에 숫자도 받는다(코어 없는 부품의 <Stack gap={8}>).
 * 공개 index.d.ts 와 생성 JS 의 JSDoc 이 같은 식을 쓴다
 * @param {{ boolean?: boolean, map: Record<string, string> }} v
 * @param {boolean} [numeric]
 */
export const variantType = (v, numeric = false) => (v.boolean
  ? 'boolean'
  : Object.keys(v.map).map(k => (numeric && /^\d+$/.test(k) ? `${q(k)} | ${k}` : q(k))).join(' | '));

/**
 * Vue prop 선언 하나. 실행 때 쓰는 생성자 목록(type)은 그대로 두고 JSDoc 으로 PropType 을 단다
 * @param {string} ctors 생성자 목록 식(「String, Boolean」)
 * @param {string} type 타입 식
 */
export const vueProp = (ctors, type) => `{ type: /** @type {import("vue").PropType<${type}>} */ ([${ctors}]), default: undefined }`;

/**
 * Vue 기본 슬롯을 부르는 식. 앞의 조건(slots.default ?)이 거짓 갈래에서 타입을 never 로 좁히는 자리가 있어 부르는 쪽에 Slot 단언을 단다
 */
export const VUE_SLOT_CALL = 'slots.default ? /** @type {import("vue").Slot} */ (slots.default)() : []';

/**
 * 변형 클래스 표에서 값 하나를 고르는 식. 값이 없으면(undefined) 표에서 undefined 가 나와 클래스가 빠진다.
 * 타입 검사기는 undefined 를 키로 쓰지 못하게 하므로 키 자리에만 NonNullable 단언을 단다
 * @param {Record<string, string>} map 변형 값 → 클래스
 * @param {string} key 키 식(prop 이름이나 props.이름)
 */
export const variantClass = (map, key) => `${q(map)}[/** @type {NonNullable<typeof ${key}>} */ (${key})]`;

/**
 * React forwardRef 그리기 함수의 JSDoc. props 는 부위 공통 prop(shared.js 의 PartProps)과 변형 prop, ref 는 부위 요소.
 * 공개 선언(<부품>.d.ts)의 부위 타입이 이 타입에 대입되는지 tools/types/check-dts.mjs 가 본다(변형 값이 어긋나면 잡힌다)
 * @param {string[]} fields 더하는 prop 타입(「이름?: 타입」)
 * @param {string} [el] ref 가 받는 요소 타입. 헤드리스 부위는 연결 층의 부위 컴포넌트에 넘기므로 Element, 코어 없는 부품은 as 로 무엇이든 그리므로 unknown
 */
export const renderDoc = (fields, el = 'Element') => `/**\n * @param {import("./shared.js").PartProps${fields.length ? ` & { ${fields.join(', ')} }` : ''}} props\n * @param {React.ForwardedRef<${el}>} ref\n */ `;
