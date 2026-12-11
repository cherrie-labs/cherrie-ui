/* 제어 값 도우미. DOM 을 모른다.
   제어 값 견주기는 이 파일의 sameValue 하나다. 연결 층(dom/instance.js syncControls)과 코어가 같이 쓴다.
   배열은 칸마다 견주므로 부모가 그릴 때마다 새 배열을 줘도, 코어가 새 배열을 돌려줘도 같은 값이다. */

/**
 * 제어 값이 같은가. 배열은 길이와 칸마다 Object.is, 그 밖은 Object.is
 * @param {unknown} a
 * @param {unknown} b
 * @returns {boolean}
 */
export function sameValue(a, b) {
  if (Object.is(a, b)) return true;
  return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => Object.is(x, b[i]));
}

/** 제어 값 normalize: null·undefined 는 빈 목록, 하나면 목록으로, 글자로 @param {unknown} v @returns {readonly string[]} */
export function normalizeList(v) {
  return v == null ? [] : /** @type {unknown[]} */ ([]).concat(v).map(String);
}

/**
 * 부모가 마지막으로 준 목록(asked)과 실제 상태(actual)가 뜻이 같으면 asked 를, 아니면 actual 을 돌려준다.
 * 뜻이 같다: asked 에서 지금 있는 값만 남겨 실제 차례로 늘어놓은 것(fit)이 actual 과 같다(차례가 다르거나 없는 값이 섞여도 같다).
 * 그래야 부모가 ["b","a"]·["zz"] 를 줘도 코어가 다른 목록을 돌려 on<값>Change 를 다시 부르지 않는다.
 * 뜻이 다르면 연결 층이 actual 을 바로잡은 값으로 한 번 요청한다(CONTRACT.md 「제어 값」)
 * @param {readonly string[]} actual 실제 목록
 * @param {readonly string[] | null} asked 부모 값(normalizeList 를 거친 것)
 * @param {(asked: readonly string[]) => readonly string[]} fit
 */
export function askedOr(actual, asked, fit) {
  return asked && sameValue(fit(asked), actual) ? asked : actual;
}
