/* 속성 묶음과 VNode 를 DOM 에 옮겨 적는다. 부품 이름을 모른다.
   - 한 요소를 여러 부품이 함께 맡을 수 있다(메뉴 항목이 대화상자를 여는 단추이기도 함). 요소마다 「맡은 쪽(owner, 붙은 부품 하나)」별로
     묶음을 따로 보관하고, 적을 때 합친다. 뗄 때는 자기 몫만 뺀다.
   - 속성: true 는 값 없이, false·null 은 지움, undefined 는 건드리지 않음. 맡은 쪽 여럿이 같은 속성을 적으면 나중에 붙은 쪽이 이긴다.
     다만 aria-invalid 는 한 쪽이라도 "true" 면 "true" 다(dom/attr-merge.js, 모든 연결 층이 같은 규칙). 계약 변경(0.2 7단계 input)
     처음 건드린 속성의 원래 값을 적어 두었다가, 그 속성을 적는 쪽이 하나도 남지 않으면 되돌린다.
   - value 는 속성이 아니라 요소의 값(property)으로 적는다.
   - 듣개: 요소·이벤트 이름마다 듣개 하나를 달고, 맡은 쪽마다의 처리기를 붙은 차례로 부른다. 처리기에 넘기는 info 도 맡은 쪽마다 따로다.
   - class 는 쓰지도 읽지도 않는다. 만든 요소의 클래스는 decorate 갈고리(디자인 묶음)가 단다.
   - 전역 document 를 쓰지 않는다. 새 노드는 부모 요소의 ownerDocument 로 만든다. */
import { asOwnWrite } from "../dom/own-write.js";

import { stackAttr } from "../dom/attr-merge.js";
import { SETTLE_EVENTS, settleValue } from "../dom/settle.js";

/** @typedef {import("../core/contract").PropBundle} PropBundle */
/** @typedef {import("../core/contract").VNode} VNode */
/** @typedef {import("../core/contract").EventInfo} EventInfo */
/** @typedef {(e: Event, el: Element) => EventInfo} InfoFn */
/** @typedef {import("../core/contract").EventName} EventName */
/** @typedef {import("../core/contract").NeutralEvent} NeutralEvent */

const SVG_NS = "http://www.w3.org/2000/svg";
const LIVE_PROPS = new Set(["value", "checked", "indeterminate"]);
/** 살아 있는 값 가운데 참·거짓인 것(체크 상자). 계약 변경(0.2 7단계 DataTable) */
const BOOL_LIVE = new Set(["checked", "indeterminate"]);

/**
 * 맡은 쪽 하나의 몫
 * @typedef {{ bundle: PropBundle, info: InfoFn, attrs: Set<string>, styles: Set<string> }} Share
 * 요소마다의 기록
 * @typedef {{ orig: Map<string, string | null>, owners: Map<unknown, Share> }} ElState
 */

/** @type {WeakMap<Element, ElState>} */
const states = new WeakMap();
/** 이미 단 듣개(요소 → 이벤트 이름). 기록을 지워도 남겨 두어 같은 듣개를 두 번 달지 않는다 */
/** @type {WeakMap<Element, Set<string>>} */
const hooked = new WeakMap();

/** 맡은 쪽을 주지 않은 호출(만들어 넣은 노드 등)의 몫 */
const ANON = Symbol("anon");

/** @param {Element} el @param {string} name 이벤트 이름 @param {Event} e */
function dispatch(el, name, e) {
  const st = states.get(el);
  if (!st) return;
  [...st.owners.values()].forEach(sh => {
    const h = sh.bundle.on && sh.bundle.on[/** @type {EventName} */ (name)];
    if (h) h(/** @type {NeutralEvent} */ (/** @type {unknown} */ (e)), sh.info(e, el));
  });
  // 칸 글자를 코어 상태로 맞춘다(거른 글자가 남지 않게, dom/settle.js). 처리기가 다시 그렸으면 새 묶음을 읽는다
  if (SETTLE_EVENTS.has(name)) settleValue(el, liveValue(el), e);
}

/**
 * 이 요소를 맡은 쪽들의 묶음이 정한 value(맡은 쪽이 없으면 undefined)
 * @param {Element} el
 * @returns {unknown}
 */
function liveValue(el) {
  const st = states.get(el);
  /** @type {unknown} */
  let v;
  if (st) st.owners.forEach(sh => { const a = sh.bundle.attrs; if (a && a.value !== undefined) v = a.value; });
  return v;
}

/** 맡은 쪽들의 묶음을 합쳐 적는다 @param {Element} el @param {ElState} st */
function write(el, st) {
  /** @type {Map<string, any>} */
  const attrs = new Map();
  /** @type {Map<string, string | null>} */
  const style = new Map();
  const events = new Set();
  // 잡기 단계에서 들을 이벤트(PropBundle.capture). 계약 변경(0.2 7단계 input)
  const capture = new Set();
  st.owners.forEach(sh => {
    (sh.bundle.capture || []).forEach((/** @type {string} */ n) => capture.add(n));
    Object.entries(sh.bundle.attrs || {}).forEach(([k, v]) => { if (v !== undefined) attrs.set(k, stackAttr(k, attrs.get(k), v)); });
    Object.entries(sh.bundle.style || {}).forEach(([k, v]) => { if (v !== undefined) style.set(k, v); });
    // 빈 자리(undefined)로 준 처리기는 세지 않는다
    Object.entries(sh.bundle.on || {}).forEach(([n, fn]) => { if (/** @type {import("../core/contract").Handler | undefined} */ (fn)) events.add(n); });
  });
  attrs.forEach((v, k) => {
    if (BOOL_LIVE.has(k)) {
      const bv = v === true || v === "" || v === "true";
      if (/** @type {any} */ (el)[k] !== bv) /** @type {any} */ (el)[k] = bv;
      return;
    }
    if (LIVE_PROPS.has(k)) {
      const sv = v === null || v === false ? "" : String(v);
      if (/** @type {any} */ (el)[k] !== sv) asOwnWrite(() => { /** @type {any} */ (el)[k] = sv; });
      return;
    }
    if (!st.orig.has(k)) st.orig.set(k, el.getAttribute(k));
    if (v === false || v === null) { if (el.hasAttribute(k)) el.removeAttribute(k); return; }
    const sv = v === true ? "" : String(v);
    if (el.getAttribute(k) !== sv) el.setAttribute(k, sv);
  });
  const css = /** @type {any} */ (el).style;
  style.forEach((v, k) => {
    if (v === null) { css.removeProperty(k); return; }
    if (css.getPropertyValue(k) !== v) css.setProperty(k, v);
  });
  let on = hooked.get(el);
  if (!on) { on = new Set(); hooked.set(el, on); }
  events.forEach(n => {
    if (on.has(n)) return;
    on.add(n);
    el.addEventListener(n, (/** @type {Event} */ e) => dispatch(el, n, e), capture.has(n));
  });
}

/**
 * @param {Element} el
 * @param {{ attrs?: PropBundle["attrs"], on?: PropBundle["on"], style?: PropBundle["style"] }} b
 * @param {InfoFn} info
 * @param {unknown} [owner] 맡은 쪽(붙은 부품 하나). 같은 요소를 맡은 다른 쪽의 몫을 덮지 않는다
 */
export function applyBundle(el, b, info, owner = ANON) {
  let st = states.get(el);
  if (!st) { st = { orig: new Map(), owners: new Map() }; states.set(el, st); }
  const prev = st.owners.get(owner);
  /** @type {Share} */
  const sh = { bundle: /** @type {PropBundle} */ (b), info, attrs: prev ? prev.attrs : new Set(), styles: prev ? prev.styles : new Set() };
  Object.entries(b.attrs || {}).forEach(([k, v]) => { if (v !== undefined && !LIVE_PROPS.has(k)) sh.attrs.add(k); });
  Object.keys(b.style || {}).forEach(k => sh.styles.add(k));
  st.owners.set(owner, sh);
  write(el, st);
}

/**
 * 한 요소에 모인 묶음 여럿을 하나로. 속성·style 은 뒤의 것이(undefined 가 아닐 때) 이기고, 같은 이벤트의 처리기는 차례로 모두 부른다
 * @param {PropBundle[]} list
 * @returns {PropBundle}
 */
export function mergeBundles(list) {
  if (list.length === 1) return list[0];
  /** @type {Record<string, import("../core/contract").AttrValue>} */
  const attrs = {};
  /** @type {Record<string, string | null>} */
  const style = {};
  /** @type {NonNullable<PropBundle["on"]>} */
  const on = {};
  /** @type {any[]} */
  const capture = [];
  list.forEach(b => {
    (b.capture || []).forEach(n => { if (!capture.includes(n)) capture.push(n); });
    Object.entries(b.attrs || {}).forEach(([k, v]) => { if (v !== undefined) attrs[k] = /** @type {import("../core/contract").AttrValue} */ (stackAttr(k, attrs[k], v)); });
    Object.assign(style, b.style || {});
    Object.entries(b.on || {}).forEach(([name, fn]) => {
      if (!fn) return;
      const prev = on[/** @type {EventName} */ (name)];
      on[/** @type {EventName} */ (name)] = prev ? (e, i) => { prev(e, i); fn(e, i); } : fn;
    });
  });
  return capture.length ? { attrs, on, style, capture } : { attrs, on, style };
}

/**
 * 뗄 때: 이 쪽의 몫만 뺀다. 이 쪽이 적은 속성 가운데 남은 쪽이 아무도 적지 않는 것은 처음 값으로 되돌리고, style 도 지운다.
 * 남은 쪽이 있으면 그 묶음을 다시 적고 처리기는 남은 쪽의 것만 부른다
 * @param {Element} el
 * @param {unknown} [owner]
 */
export function restore(el, owner = ANON) {
  const st = states.get(el);
  if (!st || !st.owners.has(owner)) return;
  const gone = /** @type {Share} */ (st.owners.get(owner));
  st.owners.delete(owner);
  const stillAttrs = new Set(), stillStyles = new Set();
  st.owners.forEach(sh => { sh.attrs.forEach(k => stillAttrs.add(k)); sh.styles.forEach(k => stillStyles.add(k)); });
  gone.attrs.forEach(k => {
    if (stillAttrs.has(k) || !st.orig.has(k)) return;
    const v = st.orig.get(k);
    if (v === null) el.removeAttribute(k); else el.setAttribute(k, /** @type {string} */ (v));
    st.orig.delete(k);
  });
  gone.styles.forEach(k => { if (!stillStyles.has(k)) /** @type {any} */ (el).style.removeProperty(k); });
  if (st.owners.size) write(el, st);
  else states.delete(el);
}

/** VNode 로 만든 노드의 열쇠 */
/** @type {WeakMap<Node, string>} */
const vkeys = new WeakMap();

/**
 * reconcile 이 parent 안에 만든 노드를 뺀다(뗄 때. 연결 층이 그린 칸은 남기지 않는다)
 * @param {Element} parent
 */
export function clearChildren(parent) {
  [...parent.childNodes].forEach(n => { if (vkeys.has(n)) n.remove(); });
}

/**
 * parent 의 자식을 vchildren 과 같게 맞춘다. 열쇠가 같은 요소는 다시 쓴다(가리키던 옵션이 바뀌지 않게).
 * @param {Element} parent
 * @param {Array<VNode | string>} vchildren
 * @param {{ info: InfoFn, created: (el: Element) => void, owner?: unknown }} ctx
 */
export function reconcile(parent, vchildren, ctx) {
  const doc = /** @type {Document} */ (parent.ownerDocument);
  /** @type {Map<string, Node>} */
  const old = new Map();
  parent.childNodes.forEach(n => { const k = vkeys.get(n); if (k !== undefined) old.set(k, n); });
  const svg = parent.namespaceURI === SVG_NS;
  /** @type {Node[]} */
  const nodes = vchildren.map((vc, i) => {
    if (typeof vc === "string") {
      const key = `#t${i}`;
      let t = old.get(key);
      if (!t || t.nodeType !== 3) { t = doc.createTextNode(vc); vkeys.set(t, key); }
      else if (t.nodeValue !== vc) t.nodeValue = vc;
      old.delete(key);
      return t;
    }
    const key = vc.key !== undefined ? vc.key : `#${i}:${vc.tag}`;
    /** @type {any} */
    let el = old.get(key);
    if (!el || el.nodeType !== 1 || el.localName !== vc.tag) {
      el = svg || vc.tag === "svg" ? doc.createElementNS(SVG_NS, vc.tag) : doc.createElement(vc.tag);
      vkeys.set(el, key);
      applyBundle(el, vc, ctx.info, ctx.owner);
      ctx.created(el);
    } else {
      applyBundle(el, vc, ctx.info, ctx.owner);
    }
    old.delete(key);
    if (vc.children !== undefined) reconcile(el, vc.children, ctx);
    return el;
  });
  // 열쇠가 있는(이 함수가 만든) 남은 노드와, 열쇠 없는 낯선 노드를 먼저 지운다. 이 부모의 자식은 연결 층이 다 맡는다.
  // 먼저 지워야 앞의 것이 빠질 때 뒤의 노드를 옮기지 않는다(옮기면 그 안의 초점이 풀린다: 앞 토스트가 닫힐 때 초점 있는 토스트)
  const keep = new Set(nodes);
  [...parent.childNodes].forEach(n => { if (!keep.has(n)) n.remove(); });
  nodes.forEach((n, i) => {
    const at = parent.childNodes[i];
    if (at !== n) parent.insertBefore(n, at || null);
  });
}

/**
 * 만들어 넣는 요소 하나
 * @param {Document} doc 넣을 문서
 * @param {string} tag
 */
export function createElement(doc, tag) {
  return tag === "svg" ? doc.createElementNS(SVG_NS, tag) : doc.createElement(tag);
}
