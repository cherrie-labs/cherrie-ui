/* live 모음 부위(PartSpec.live)를 이벤트 하나에서 얼마나 다시 읽을지. 바닐라·React·Vue 연결 층이 모두 이 파일을 쓴다.
   - live: true 거나 사건이 live.full 에 들면 항목 전부를 읽는다(폼 검사의 submit).
   - 그 밖의 사건은 대상이 든 항목 하나와, live.group 필드 값이 그 항목과 같은 항목(같은 name 의 라디오 묶음)만 읽는다.
     입력할 때마다 모든 칸의 validity 를 읽지 않으려는 것이다. 대상이 항목 안에 없으면 아무것도 읽지 않는다.
   계약 변경(0.2 7단계 input) */

/** @typedef {import("../core/contract").PartSpec} PartSpec */

/**
 * @param {PartSpec} ps
 * @param {string} type 이벤트 이름
 */
export function readsAll(ps, type) {
  const live = ps.live;
  if (live === true) return true;
  return !!live && Array.isArray(live.full) && live.full.includes(/** @type {import("../core/contract").EventName} */ (type));
}

/**
 * @param {PartSpec} ps
 * @param {string} type 이벤트 이름
 * @param {Element[]} els 이 부위의 항목 요소(문서 차례)
 * @param {Node | null} target 이벤트 대상
 * @param {(el: Element) => Record<string, unknown>} read 항목 하나를 모두 읽는다
 * @param {(el: Element, field: string) => unknown} readField 항목의 필드 하나만 읽는다(묶음 가리기)
 * @returns {Array<Record<string, unknown>>}
 */
export function liveItems(ps, type, els, target, read, readField) {
  if (readsAll(ps, type)) return els.map(read);
  const hit = target ? els.find(el => el === target || el.contains(target)) : undefined;
  if (!hit) return [];
  const first = read(hit);
  const group = ps.live && ps.live !== true ? ps.live.group : undefined;
  const g = group ? first[group] : undefined;
  if (!group || g === undefined || g === null || g === "") return [first];
  return /** @type {Array<Record<string, unknown>>} */ (els.map(el => (el === hit ? first : readField(el, group) === g ? read(el) : null)).filter(Boolean));
}

