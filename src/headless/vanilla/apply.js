/* 속성 묶음과 VNode 를 DOM 에 옮겨 적는다. 부품 이름을 모른다.
   - 속성: true 는 값 없이, false·null 은 지움, undefined 는 건드리지 않음. 처음 건드린 속성의 원래 값을 적어 두었다가 뗄 때 되돌린다.
   - value 는 속성이 아니라 요소의 값(property)으로 적는다.
   - 듣개: 이벤트 이름마다 듣개 하나를 달고, 부를 처리기만 바꾼다.
   - class 는 쓰지도 읽지도 않는다. 만든 요소의 클래스는 decorate 갈고리(디자인 묶음)가 단다. */

/** @typedef {import("../core/contract").PropBundle} PropBundle */
/** @typedef {import("../core/contract").VNode} VNode */
/** @typedef {import("../core/contract").EventInfo} EventInfo */

const SVG_NS = "http://www.w3.org/2000/svg";
const LIVE_PROPS = new Set(["value"]);

/**
 * 요소마다의 기록
 * @typedef {{ orig: Map<string, string | null>, styles: Set<string>, handlers: Map<string, Function | null>, info: (e: Event, el: Element) => EventInfo }} ElState
 */

/** @type {WeakMap<Element, ElState>} */
const states = new WeakMap();

/** @param {(e: Event, el: Element) => EventInfo} info */
function stateOf(el, info) {
  let st = states.get(el);
  if (!st) {
    st = { orig: new Map(), styles: new Set(), handlers: new Map(), info };
    states.set(el, st);
  }
  return st;
}

/**
 * @param {Element} el
 * @param {{ attrs?: PropBundle["attrs"], on?: PropBundle["on"], style?: PropBundle["style"] }} b
 * @param {(e: Event, el: Element) => EventInfo} info
 */
export function applyBundle(el, b, info) {
  const st = stateOf(el, info);
  Object.entries(b.attrs || {}).forEach(([k, v]) => {
    if (v === undefined) return;
    if (LIVE_PROPS.has(k)) {
      const s = v === null || v === false ? "" : String(v);
      if (/** @type {any} */ (el)[k] !== s) /** @type {any} */ (el)[k] = s;
      return;
    }
    if (!st.orig.has(k)) st.orig.set(k, el.getAttribute(k));
    if (v === false || v === null) { if (el.hasAttribute(k)) el.removeAttribute(k); return; }
    const s = v === true ? "" : String(v);
    if (el.getAttribute(k) !== s) el.setAttribute(k, s);
  });
  const style = /** @type {any} */ (el).style;
  Object.entries(b.style || {}).forEach(([k, v]) => {
    if (v === null || v === undefined) { style.removeProperty(k); return; }
    st.styles.add(k);
    if (style.getPropertyValue(k) !== v) style.setProperty(k, v);
  });
  const on = b.on || {};
  st.handlers.forEach((_, name) => { if (!(name in on)) st.handlers.set(name, null); });
  Object.entries(on).forEach(([name, fn]) => {
    if (!st.handlers.has(name)) {
      el.addEventListener(name, e => {
        const h = st.handlers.get(name);
        if (h) h(e, st.info(e, el));
      });
    }
    st.handlers.set(name, fn || null);
  });
}

/**
 * 한 요소에 모인 묶음 여럿을 하나로. 속성·style 은 뒤의 것이(undefined 가 아닐 때) 이기고, 같은 이벤트의 처리기는 차례로 모두 부른다
 * @param {PropBundle[]} list
 * @returns {PropBundle}
 */
export function mergeBundles(list) {
  if (list.length === 1) return list[0];
  const attrs = {}, style = {}, on = {};
  list.forEach(b => {
    Object.entries(b.attrs || {}).forEach(([k, v]) => { if (v !== undefined) attrs[k] = v; });
    Object.assign(style, b.style || {});
    Object.entries(b.on || {}).forEach(([name, fn]) => {
      if (!fn) return;
      const prev = on[name];
      on[name] = prev ? (e, i) => { prev(e, i); fn(e, i); } : fn;
    });
  });
  return { attrs, on, style };
}

/** 뗄 때:적었던 속성을 처음 값으로, 단 style 을 지우고, 처리기를 끈다 */
export function restore(el) {
  const st = states.get(el);
  if (!st) return;
  st.orig.forEach((v, k) => { if (v === null) el.removeAttribute(k); else el.setAttribute(k, v); });
  st.styles.forEach(k => /** @type {any} */ (el).style.removeProperty(k));
  st.handlers.forEach((_, name) => st.handlers.set(name, null));
  states.delete(el);
}

/** VNode 로 만든 노드의 열쇠 */
/** @type {WeakMap<Node, string>} */
const vkeys = new WeakMap();

/**
 * parent 의 자식을 vchildren 과 같게 맞춘다. 열쇠가 같은 요소는 다시 쓴다(가리키던 옵션이 바뀌지 않게).
 * @param {Element} parent
 * @param {Array<VNode | string>} vchildren
 * @param {{ info: (e: Event, el: Element) => EventInfo, created: (el: Element) => void }} ctx
 */
export function reconcile(parent, vchildren, ctx) {
  /** @type {Map<string, Node>} */
  const old = new Map();
  parent.childNodes.forEach(n => { const k = vkeys.get(n); if (k !== undefined) old.set(k, n); });
  const svg = parent.namespaceURI === SVG_NS;
  /** @type {Node[]} */
  const nodes = vchildren.map((vc, i) => {
    if (typeof vc === "string") {
      const key = `#t${i}`;
      let t = old.get(key);
      if (!t || t.nodeType !== 3) { t = document.createTextNode(vc); vkeys.set(t, key); }
      else if (t.nodeValue !== vc) t.nodeValue = vc;
      old.delete(key);
      return t;
    }
    const key = vc.key !== undefined ? vc.key : `#${i}:${vc.tag}`;
    /** @type {any} */
    let el = old.get(key);
    if (!el || el.nodeType !== 1 || el.localName !== vc.tag) {
      el = svg || vc.tag === "svg" ? document.createElementNS(SVG_NS, vc.tag) : document.createElement(vc.tag);
      vkeys.set(el, key);
      applyBundle(el, vc, ctx.info);
      ctx.created(el);
    } else {
      applyBundle(el, vc, ctx.info);
    }
    old.delete(key);
    if (vc.children !== undefined) reconcile(el, vc.children, ctx);
    return el;
  });
  nodes.forEach((n, i) => {
    const at = parent.childNodes[i];
    if (at !== n) parent.insertBefore(n, at || null);
  });
  // 열쇠가 있는(이 함수가 만든) 남은 노드와, 열쇠 없는 낯선 노드를 지운다. 이 부모의 자식은 연결 층이 다 맡는다
  [...parent.childNodes].slice(nodes.length).forEach(n => n.remove());
}

/** 만들어 넣는 요소 하나 */
export function createElement(tag) {
  return tag === "svg" ? document.createElementNS(SVG_NS, tag) : document.createElement(tag);
}
