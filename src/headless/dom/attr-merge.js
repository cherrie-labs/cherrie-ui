/* 한 요소의 같은 속성을 여러 쪽이 적을 때 합치는 규칙. 바닐라·React·Vue 연결 층이 모두 이 파일 하나를 쓴다.
   여러 쪽: 한 요소를 맡은 여러 부위(partBundle), 여러 부품(바닐라 apply 의 맡은 쪽), 작성자가 준 속성(React prop, Vue attrs).
   기본은 나중에 적은 쪽이 이긴다. ANY_TRUE 에 든 속성은 한 쪽이라도 "true" 면 "true" 다.
   틀렸다는 판정(aria-invalid)은 합친다. 묶음 부품(DateTimeInput)이 안쪽 부품의 칸을 탓하거나, 작성자가 칸을 틀렸다고 표시했는데
   코어는 "false" 로 볼 때 "true" 가 남아야 한다. 계약 변경(0.2 7단계 input) */

/** 한 쪽이라도 "true" 를 적으면 "true" 가 이기는 속성 */
export const ANY_TRUE = new Set(["aria-invalid"]);

/** @param {unknown} v */
const isTrue = v => v === "true" || v === true;

/**
 * 앞서 모은 값 prev 위에 v 를 얹는다
 * @param {string} name
 * @param {unknown} prev
 * @param {unknown} v
 */
export function stackAttr(name, prev, v) {
  return ANY_TRUE.has(name) && isTrue(prev) ? prev : v;
}

/**
 * 코어 묶음을 얹은 결과(out)에 작성자 속성(author)의 ANY_TRUE 값을 다시 합친 새 객체
 * @template {Record<string, any>} T
 * @param {T} out
 * @param {Record<string, any>} author
 * @returns {T}
 */
export function keepAuthorTrue(out, author) {
  /** @type {Record<string, any>} */
  const extra = {};
  ANY_TRUE.forEach(k => { if (isTrue(author[k])) extra[k] = "true"; });
  return Object.keys(extra).length ? { ...out, ...extra } : out;
}
