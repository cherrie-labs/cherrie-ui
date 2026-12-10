/* 요소 옮기기 — 효과 move·move-back 이 쓴다. 부품을 모른다.
   요소를 듣개·상태째 다른 요소 끝으로 옮기고, 원래 자리에 표식(주석 노드)을 남긴다. 되돌리면 표식 자리로 돌아가고 표식은 빠진다.
   옮긴 요소는 연결 층이 「이 부품의 것」으로 계속 본다(바닐라의 부위 찾기·문서 감시. vanilla/index.js). 계약 변경(0.2 7단계 FilterBar) */

/** 옮긴 요소 → 원래 자리 표식 @type {WeakMap<Element, Comment>} */
const marks = new WeakMap();

/** 지금 옮겨 가 있는 요소인가 @param {Element} el */
export function isMoved(el) {
  return marks.has(el);
}

/**
 * el 을 into 끝으로 옮긴다. 이미 옮겨 가 있으면 자리만 바꾸고 처음 표식을 지킨다
 * @param {Element} el
 * @param {Element} into
 * @returns {boolean} 옮겼나
 */
export function moveInto(el, into) {
  if (el === into || el.contains(into)) return false;
  if (!marks.has(el)) {
    const parent = el.parentNode;
    if (!parent) return false;
    const mark = (el.ownerDocument || document).createComment("cherrie moved");
    parent.insertBefore(mark, el);
    marks.set(el, mark);
  }
  into.appendChild(el);
  return true;
}

/**
 * 옮긴 el 을 원래 자리로 되돌린다. 표식이 문서에서 빠졌으면(원래 부모가 지워짐) 표식만 잊는다
 * @param {Element} el
 */
export function moveBack(el) {
  const mark = marks.get(el);
  if (!mark) return;
  marks.delete(el);
  if (mark.parentNode) {
    mark.parentNode.insertBefore(el, mark);
    mark.remove();
  }
}
