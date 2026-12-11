/* 생성물 — 고치지 않는다. 원천: src/headless/vanilla/apply.js. 다시 만들기: node scripts/build_packages.mjs */
import { asOwnWrite } from "../dom/own-write.js";
import { stackAttr } from "../dom/attr-merge.js";
import { SETTLE_EVENTS, settleValue } from "../dom/settle.js";
const SVG_NS = "http://www.w3.org/2000/svg";
const LIVE_PROPS = /* @__PURE__ */ new Set(["value", "checked", "indeterminate"]);
const BOOL_LIVE = /* @__PURE__ */ new Set(["checked", "indeterminate"]);
const states = /* @__PURE__ */ new WeakMap();
const hooked = /* @__PURE__ */ new WeakMap();
const ANON = /* @__PURE__ */ Symbol("anon");
function dispatch(el, name, e) {
  const st = states.get(el);
  if (!st) return;
  [...st.owners.values()].forEach((sh) => {
    const h = sh.bundle.on && sh.bundle.on[
      /** @type {EventName} */
      name
    ];
    if (h) h(
      /** @type {NeutralEvent} */
      /** @type {unknown} */
      e,
      sh.info(e, el)
    );
  });
  if (SETTLE_EVENTS.has(name)) settleValue(el, liveValue(el), e);
}
function liveValue(el) {
  const st = states.get(el);
  let v;
  if (st) st.owners.forEach((sh) => {
    const a = sh.bundle.attrs;
    if (a && a.value !== void 0) v = a.value;
  });
  return v;
}
function write(el, st) {
  const attrs = /* @__PURE__ */ new Map();
  const style = /* @__PURE__ */ new Map();
  const events = /* @__PURE__ */ new Set();
  const capture = /* @__PURE__ */ new Set();
  st.owners.forEach((sh) => {
    (sh.bundle.capture || []).forEach((n) => capture.add(n));
    Object.entries(sh.bundle.attrs || {}).forEach(([k, v]) => {
      if (v !== void 0) attrs.set(k, stackAttr(k, attrs.get(k), v));
    });
    Object.entries(sh.bundle.style || {}).forEach(([k, v]) => {
      if (v !== void 0) style.set(k, v);
    });
    Object.entries(sh.bundle.on || {}).forEach(([n, fn]) => {
      if (
        /** @type {import("../core/contract").Handler | undefined} */
        fn
      ) events.add(n);
    });
  });
  attrs.forEach((v, k) => {
    if (BOOL_LIVE.has(k)) {
      const bv = v === true || v === "" || v === "true";
      if (
        /** @type {any} */
        el[k] !== bv
      ) el[k] = bv;
      return;
    }
    if (LIVE_PROPS.has(k)) {
      const sv2 = v === null || v === false ? "" : String(v);
      if (
        /** @type {any} */
        el[k] !== sv2
      ) asOwnWrite(() => {
        el[k] = sv2;
      });
      return;
    }
    if (!st.orig.has(k)) st.orig.set(k, el.getAttribute(k));
    if (v === false || v === null) {
      if (el.hasAttribute(k)) el.removeAttribute(k);
      return;
    }
    const sv = v === true ? "" : String(v);
    if (el.getAttribute(k) !== sv) el.setAttribute(k, sv);
  });
  const css = (
    /** @type {any} */
    el.style
  );
  style.forEach((v, k) => {
    if (v === null) {
      css.removeProperty(k);
      return;
    }
    if (css.getPropertyValue(k) !== v) css.setProperty(k, v);
  });
  let on = hooked.get(el);
  if (!on) {
    on = /* @__PURE__ */ new Set();
    hooked.set(el, on);
  }
  events.forEach((n) => {
    if (on.has(n)) return;
    on.add(n);
    el.addEventListener(n, (e) => dispatch(el, n, e), capture.has(n));
  });
}
export function applyBundle(el, b, info, owner = ANON) {
  let st = states.get(el);
  if (!st) {
    st = { orig: /* @__PURE__ */ new Map(), owners: /* @__PURE__ */ new Map() };
    states.set(el, st);
  }
  const prev = st.owners.get(owner);
  const sh = { bundle: (
    /** @type {PropBundle} */
    b
  ), info, attrs: prev ? prev.attrs : /* @__PURE__ */ new Set(), styles: prev ? prev.styles : /* @__PURE__ */ new Set() };
  Object.entries(b.attrs || {}).forEach(([k, v]) => {
    if (v !== void 0 && !LIVE_PROPS.has(k)) sh.attrs.add(k);
  });
  Object.keys(b.style || {}).forEach((k) => sh.styles.add(k));
  st.owners.set(owner, sh);
  write(el, st);
}
export function mergeBundles(list) {
  if (list.length === 1) return list[0];
  const attrs = {};
  const style = {};
  const on = {};
  const capture = [];
  list.forEach((b) => {
    (b.capture || []).forEach((n) => {
      if (!capture.includes(n)) capture.push(n);
    });
    Object.entries(b.attrs || {}).forEach(([k, v]) => {
      if (v !== void 0) attrs[k] = /** @type {import("../core/contract").AttrValue} */
      stackAttr(k, attrs[k], v);
    });
    Object.assign(style, b.style || {});
    Object.entries(b.on || {}).forEach(([name, fn]) => {
      if (!fn) return;
      const prev = on[
        /** @type {EventName} */
        name
      ];
      on[
        /** @type {EventName} */
        name
      ] = prev ? (e, i) => {
        prev(e, i);
        fn(e, i);
      } : fn;
    });
  });
  return capture.length ? { attrs, on, style, capture } : { attrs, on, style };
}
export function restore(el, owner = ANON) {
  const st = states.get(el);
  if (!st || !st.owners.has(owner)) return;
  const gone = (
    /** @type {Share} */
    st.owners.get(owner)
  );
  st.owners.delete(owner);
  const stillAttrs = /* @__PURE__ */ new Set(), stillStyles = /* @__PURE__ */ new Set();
  st.owners.forEach((sh) => {
    sh.attrs.forEach((k) => stillAttrs.add(k));
    sh.styles.forEach((k) => stillStyles.add(k));
  });
  gone.attrs.forEach((k) => {
    if (stillAttrs.has(k) || !st.orig.has(k)) return;
    const v = st.orig.get(k);
    if (v === null) el.removeAttribute(k);
    else el.setAttribute(
      k,
      /** @type {string} */
      v
    );
    st.orig.delete(k);
  });
  gone.styles.forEach((k) => {
    if (!stillStyles.has(k)) el.style.removeProperty(k);
  });
  if (st.owners.size) write(el, st);
  else states.delete(el);
}
const vkeys = /* @__PURE__ */ new WeakMap();
export function reconcile(parent, vchildren, ctx) {
  const doc = (
    /** @type {Document} */
    parent.ownerDocument
  );
  const old = /* @__PURE__ */ new Map();
  parent.childNodes.forEach((n) => {
    const k = vkeys.get(n);
    if (k !== void 0) old.set(k, n);
  });
  const svg = parent.namespaceURI === SVG_NS;
  const nodes = vchildren.map((vc, i) => {
    if (typeof vc === "string") {
      const key2 = `#t${i}`;
      let t = old.get(key2);
      if (!t || t.nodeType !== 3) {
        t = doc.createTextNode(vc);
        vkeys.set(t, key2);
      } else if (t.nodeValue !== vc) t.nodeValue = vc;
      old.delete(key2);
      return t;
    }
    const key = vc.key !== void 0 ? vc.key : `#${i}:${vc.tag}`;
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
    if (vc.children !== void 0) reconcile(el, vc.children, ctx);
    return el;
  });
  const keep = new Set(nodes);
  [...parent.childNodes].forEach((n) => {
    if (!keep.has(n)) n.remove();
  });
  nodes.forEach((n, i) => {
    const at = parent.childNodes[i];
    if (at !== n) parent.insertBefore(n, at || null);
  });
}
export function createElement(doc, tag) {
  return tag === "svg" ? doc.createElementNS(SVG_NS, tag) : doc.createElement(tag);
}
