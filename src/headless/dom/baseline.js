/* 폼 조작부의 처음 값 — 읽기 명세 changed(바뀐 조작부 세기)와 효과 restore-default(되돌리기)가 쓴다. 부품을 모른다.
   처음 값을 어디서 가져올지는 연결 층이 정한다(mode).
   - "default": 요소의 defaultSelected·defaultChecked·defaultValue. form.reset() 과 같은 값이고, 작성자가 기본값을 바꾸면 따라간다(바닐라).
   - "first": 연결 층이 그 요소를 처음 본 때의 값. React 는 제어 칸(value·checked prop)의 defaultValue 속성을 지금 값에 맞춰 적으므로
     기본값 속성으로는 바뀐 것을 알 수 없다(React·Vue). 묶음이 새로 들어오면 그 안의 조작부도 처음 볼 때 기억한다.
   계약 변경(0.2 7단계 FilterBar 반대 검토) */

/** @typedef {"default" | "first"} BaselineMode */
/** @typedef {{ value: string, checked: boolean, selected: boolean[] }} Baseline */

/** 처음 본 값 @type {WeakMap<Element, Baseline>} */
const firsts = new WeakMap();

/**
 * 지금 값
 * @param {Element} el
 * @returns {Baseline}
 */
function current(el) {
  const ctl = /** @type {HTMLInputElement & HTMLSelectElement} */ (el);
  return {
    value: "value" in el ? String(ctl.value) : "",
    checked: "checked" in el ? !!ctl.checked : false,
    selected: "selectedOptions" in el ? [...ctl.options].map(o => o.selected) : []
  };
}

/**
 * 요소를 처음 본 때의 값을 기억해 둔다(이미 기억했으면 그대로). React·Vue 연결 층이 조작부를 읽을 때마다 부른다
 * @param {Element} el
 */
export function noteFirst(el) {
  if (!firsts.has(el)) firsts.set(el, current(el));
}

/**
 * 처음 값
 * @param {Element} el
 * @param {BaselineMode} mode
 * @returns {Baseline}
 */
export function baselineOf(el, mode) {
  if (mode === "first") {
    noteFirst(el);
    return /** @type {Baseline} */ (firsts.get(el));
  }
  const ctl = /** @type {HTMLInputElement & HTMLSelectElement} */ (el);
  return {
    value: "defaultValue" in el ? String(ctl.defaultValue) : "",
    checked: "defaultChecked" in el ? !!ctl.defaultChecked : false,
    selected: "selectedOptions" in el ? [...ctl.options].map(o => o.defaultSelected) : []
  };
}

/**
 * 처음 값과 다른가. select 는 꺼지지 않았고 옵션 고름이 다를 때, 체크 칸·라디오는 처음에 꺼져 있던 것이 켜졌을 때,
 * 그 밖의 칸(슬라이더 등)은 꺼지지 않았고 값이 다를 때
 * @param {Element} el
 * @param {BaselineMode} mode
 */
export function isChanged(el, mode) {
  // 요소 종류는 살아 있는 값으로 가른다(선택 상자만 selectedOptions, 입력 칸·글 칸만 defaultValue 가 있다)
  if ("selectedOptions" in el) {
    const s = /** @type {HTMLSelectElement} */ (el);
    const base = baselineOf(el, mode).selected;
    return !s.disabled && [...s.options].some((o, i) => o.selected !== !!base[i]);
  }
  if (!("defaultValue" in el)) return false;
  const i = /** @type {HTMLInputElement} */ (el);
  const base = baselineOf(el, mode);
  if (i.type === "checkbox" || i.type === "radio") return i.checked && !base.checked;
  return !i.disabled && i.value !== base.value;
}
