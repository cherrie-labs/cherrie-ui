/* 제어 값 도우미. DOM 을 모른다.
   제어 값을 견주는 규칙은 sameValue 하나다. 연결 층(dom/instance.js syncControls)과 코어 관문(machine.js 승인 뒤 효과)이 같이 쓴다.
   배열 제어 값은 코어가 intern 해 같은 내용이면 같은 객체로 돌려주므로, 코어끼리의 값은 === 로도 같다.
   부모가 그릴 때마다 새 배열을 주는 경우는 sameValue 가 칸마다 견줘 같은 값으로 본다. */

const LISTS = new Map();

/** 같은 내용(차례 포함)의 글자 목록은 같은 얼린 배열로 @param {string[]} list @returns {readonly string[]} */
export function intern(list) {
  const key = list.join("\u0000");
  let v = LISTS.get(key);
  if (!v) { v = Object.freeze(list.slice()); LISTS.set(key, v); }
  return v;
}

/** 제어 값 normalize: null·undefined 는 빈 목록, 하나면 목록으로, 글자로 @param {unknown} v */
export function normalizeList(v) {
  return intern(v == null ? [] : /** @type {unknown[]} */ ([]).concat(v).map(String));
}

/**
 * 부모가 마지막으로 준 목록(asked)과 실제 상태(actual)가 뜻이 같으면 asked 를, 아니면 actual 을 돌려준다.
 * 뜻이 같다: asked 에서 지금 있는 값만 남겨 실제 차례로 늘어놓은 것(fit)이 actual 이다(차례가 다르거나 없는 값이 섞여도 같다).
 * 그래야 부모가 ["b","a"]·["zz"] 를 줘도 코어가 다른 목록을 돌려 on<값>Change 를 다시 부르지 않는다
 * @param {readonly string[]} actual intern 한 실제 목록
 * @param {readonly string[] | null} asked intern 한 부모 값
 * @param {(asked: readonly string[]) => readonly string[]} fit
 */
export function askedOr(actual, asked, fit) {
  return asked && fit(asked) === actual ? asked : actual;
}

/**
 * 제어 값이 같은가. 배열(MultiSelect 값, TreeList 펼침, TagInput 태그)은 칸마다 Object.is 로 견준다. 그 밖은 Object.is.
 * 부모가 그릴 때마다 새 배열(value={['a']})을 줘도 같은 값으로 본다
 * @param {unknown} a
 * @param {unknown} b
 * @returns {boolean}
 */
export function sameValue(a, b) {
  if (Object.is(a, b)) return true;
  return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => Object.is(x, b[i]));
}
