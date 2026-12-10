/* 요소 옮기기 — 효과 move·move-back 이 쓴다. 부품을 모른다.
   요소를 듣개·상태째 다른 요소 끝으로 옮기고, 원래 자리에 표식(주석 노드)을 남긴다. 되돌리면 표식 자리로 돌아가고 표식은 빠진다.
   옮긴 요소는 연결 층이 「이 부품의 것」으로 계속 본다(바닐라의 부위 찾기·문서 감시. vanilla/index.js). 계약 변경(0.2 7단계 FilterBar)

   그릇(holder): 프레임워크(React·Vue)가 그린 요소는 그 프레임워크가 자리를 쥔다. 연결 층은 옮길 수 있는 부위(PartSpec.movable)를
   자기가 만든 그릇 안에 포털로 그리고, 제자리 표시(anchor, 프레임워크가 그린 숨은 요소) 바로 뒤에 그릇을 둔다. 옮길 때는 요소 대신
   그릇을 옮기고, 되돌릴 때는 제자리 표시 뒤로 돌린다. 프레임워크가 쥔 부모 안에 주석 표식을 남기지 않는다. 계약 변경(0.2 7단계 FilterBar 반대 검토) */

/** 옮긴 요소 → 원래 자리 표식 @type {WeakMap<Element, Comment>} */
const marks = new WeakMap();
/** 그릇 → 제자리 표시 @type {WeakMap<Element, { anchor: Element | null, away: boolean }>} */
const holders = new WeakMap();

/** 지금 옮겨 가 있는 요소인가 @param {Element} el */
export function isMoved(el) {
  const h = holders.get(el);
  return h ? h.away : marks.has(el);
}

/**
 * 연결 층이 쓰는 그릇을 만든다. 자리를 차지하지 않는다(display: contents)
 * @param {Document} doc
 * @returns {HTMLElement}
 */
export function makeHolder(doc) {
  const el = doc.createElement("div");
  el.setAttribute("data-cherrie-holder", "");
  el.style.display = "contents";
  holders.set(el, { anchor: null, away: false });
  return el;
}

/**
 * 그릇을 제자리 표시 뒤에 둔다(옮겨 가 있으면 표시만 기억한다)
 * @param {Element} holder
 * @param {Element | null} anchor
 */
export function placeHolder(holder, anchor) {
  const h = holders.get(holder);
  if (!h) return;
  h.anchor = anchor;
  if (!h.away && anchor && anchor.nextSibling !== holder) anchor.after(holder);
}

/**
 * 그릇을 뺀다(부위가 사라짐)
 * @param {Element} holder
 */
export function dropHolder(holder) {
  const h = holders.get(holder);
  if (h) { h.away = false; h.anchor = null; }
  holder.remove();
}

/**
 * 요소를 옮길 때 실제로 옮길 노드: 그릇 안에 그려진 요소면 그 그릇. 아니면 null
 * @param {Element} el
 * @returns {Element | null}
 */
export function holderOf(el) {
  const p = el.parentElement;
  return p && holders.has(p) ? p : null;
}

/**
 * el 을 into 끝으로 옮긴다. 이미 옮겨 가 있으면 자리만 바꾸고 처음 표식을 지킨다
 * @param {Element} el
 * @param {Element} into
 * @returns {boolean} 옮겼나
 */
export function moveInto(el, into) {
  if (el === into || el.contains(into)) return false;
  const h = holders.get(el);
  if (h) {
    h.away = true;
    into.appendChild(el);
    return true;
  }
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
 * 옮긴 el 을 원래 자리로 되돌린다. 표식이 문서에서 빠졌으면(원래 부모가 지워짐) 표식만 잊는다.
 * 그릇은 제자리 표시 뒤로 돌린다. 표시가 문서에 없으면(부위가 사라지는 중) 그릇을 뺀다
 * @param {Element} el
 */
export function moveBack(el) {
  const h = holders.get(el);
  if (h) {
    if (!h.away) return;
    h.away = false;
    if (h.anchor && h.anchor.isConnected) h.anchor.after(el); else el.remove();
    return;
  }
  const mark = marks.get(el);
  if (!mark) return;
  marks.delete(el);
  if (mark.parentNode) {
    mark.parentNode.insertBefore(el, mark);
    mark.remove();
  }
}
