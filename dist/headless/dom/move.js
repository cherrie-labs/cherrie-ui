/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/dom/move.js. 다시 만들기: node scripts/build_packages.mjs */
const marks = /* @__PURE__ */ new WeakMap();
const holders = /* @__PURE__ */ new WeakMap();
export function isMoved(el) {
  const h = holders.get(el);
  return h ? h.away : marks.has(el);
}
export function makeHolder(doc) {
  const el = doc.createElement("div");
  el.setAttribute("data-cherrie-holder", "");
  el.style.display = "contents";
  holders.set(el, { anchor: null, away: false });
  return el;
}
export function placeHolder(holder, anchor) {
  const h = holders.get(holder);
  if (!h) return;
  h.anchor = anchor;
  if (!h.away && anchor && anchor.nextSibling !== holder) anchor.after(holder);
}
export function dropHolder(holder) {
  const h = holders.get(holder);
  if (h) {
    h.away = false;
    h.anchor = null;
  }
  holder.remove();
}
export function holderOf(el) {
  const p = el.parentElement;
  return p && holders.has(p) ? p : null;
}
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
export function moveBack(el) {
  const h = holders.get(el);
  if (h) {
    if (!h.away) return;
    h.away = false;
    if (h.anchor && h.anchor.isConnected) h.anchor.after(el);
    else el.remove();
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
