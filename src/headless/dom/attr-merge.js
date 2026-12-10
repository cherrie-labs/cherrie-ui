/* 한 요소의 같은 속성을 여러 쪽이 적을 때 합치는 규칙. 바닐라·React·Vue 연결 층이 모두 이 파일 하나를 쓴다.
   여러 쪽: 한 요소를 맡은 여러 부위(partBundle), 여러 부품(바닐라 apply 의 맡은 쪽), 작성자가 준 속성(React prop, Vue attrs).
   기본은 나중에 적은 쪽이 이긴다. ANY_TRUE 에 든 속성은 한 쪽이라도 켜면 켜진다.
   틀렸다는 판정(aria-invalid 와 짝 data-invalid)은 합친다. 묶음 부품(DateTimeInput)이 안쪽 부품의 칸을 탓하거나,
   작성자·폼 검사가 칸을 틀렸다고 표시했는데 코어는 맞다고 볼 때 켜진 쪽이 남아야 한다. 계약 변경(0.2 7단계 input) */

/** @typedef {(v: unknown) => boolean} IsOn */

/** aria 참 값: "true"(또는 true) 만 켜짐이다. "false"·빈 값은 꺼짐 */
/** @type {IsOn} */
const ariaOn = v => v === "true" || v === true;
/** 값 없는 data 상태 속성: 있으면 켜짐("" 이나 true). false·null·undefined 는 꺼짐(속성이 없다) */
/** @type {IsOn} */
const presentOn = v => v === true || v === "" || v === "true";

/** 한 쪽이라도 켜면 켜지는 속성과 그 켜짐 판정 */
/** @type {ReadonlyMap<string, IsOn>} */
export const ANY_TRUE = new Map([
  ["aria-invalid", ariaOn],
  ["data-invalid", presentOn]
]);

/**
 * 앞서 모은 값 prev 위에 v 를 얹는다
 * @param {string} name
 * @param {unknown} prev
 * @param {unknown} v
 * @returns {unknown}
 */
export function stackAttr(name, prev, v) {
  const on = ANY_TRUE.get(name);
  return on && on(prev) ? prev : v;
}

/**
 * 코어 묶음을 얹은 결과(out)에 작성자 속성(author)의 켜진 ANY_TRUE 값을 다시 합친 새 객체. 바꿀 것이 없으면 out 그대로
 * @template {Record<string, unknown>} T
 * @param {T} out
 * @param {Record<string, unknown>} author
 * @returns {T}
 */
export function keepAuthorTrue(out, author) {
  /** @type {Record<string, unknown>} */
  const extra = {};
  ANY_TRUE.forEach((on, k) => { if (on(author[k]) && !on(out[k])) extra[k] = author[k]; });
  return Object.keys(extra).length ? { ...out, ...extra } : out;
}
