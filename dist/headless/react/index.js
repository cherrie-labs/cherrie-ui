/* 생성물 — 고치지 않는다. 원천: src/headless/react/index.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { flushSync, createPortal } from "react-dom";
import { createInstance, infoOf, pascal } from "../dom/instance.js";
import { keepAuthorTrue } from "../dom/attr-merge.js";
import { attachNested } from "../dom/nested.js";
import { makeHolder, placeHolder, dropHolder } from "../dom/move.js";
import { privateShared } from "../core/machine.js";
const h = React.createElement;
const REACT_MAJOR = parseInt(React.version, 10) || 18;
const useIso = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;
let syncing = 0;
const PROP_NAME = {
  class: "className",
  for: "htmlFor",
  tabindex: "tabIndex",
  autocomplete: "autoComplete",
  spellcheck: "spellCheck",
  readonly: "readOnly",
  maxlength: "maxLength",
  minlength: "minLength",
  autofocus: "autoFocus",
  enterkeyhint: "enterKeyHint",
  inputmode: "inputMode",
  contenteditable: "contentEditable",
  // 폼 검사(field-validate)의 뿌리. 입력 부품 묶음(0.2 7단계 input)
  novalidate: "noValidate",
  // React 19 는 popoverTarget 을 알고, 18 은 모르는 속성을 소문자 그대로 넘긴다
  popovertarget: REACT_MAJOR >= 19 ? "popoverTarget" : "popovertarget",
  popovertargetaction: REACT_MAJOR >= 19 ? "popoverTargetAction" : "popovertargetaction"
};
const BOOL_PROPS = /* @__PURE__ */ new Set(["hidden", "disabled", "readOnly", "open", "autoFocus", "checked", "multiple", "required", "selected", "noValidate", ...REACT_MAJOR >= 19 ? ["inert"] : []]);
const EVENT_PROP = {
  click: "onClick",
  keydown: "onKeyDown",
  pointerdown: "onPointerDown",
  mousedown: "onMouseDown",
  mousemove: "onMouseMove",
  focusin: "onFocus",
  focusout: "onBlur",
  input: "onChange",
  // 입력 부품 묶음(0.2 7단계 input)에서 더함. change 는 React 의 onChange(input)와 겹치므로 아래 NATIVE_EVENTS 로 요소에 직접 단다
  paste: "onPaste",
  submit: "onSubmit",
  pointerup: "onPointerUp",
  pointermove: "onPointerMove",
  pointerover: "onPointerOver",
  pointerenter: "onPointerEnter",
  pointerleave: "onPointerLeave",
  pointercancel: "onPointerCancel",
  dragenter: "onDragEnter",
  dragover: "onDragOver",
  dragleave: "onDragLeave",
  drop: "onDrop",
  compositionstart: "onCompositionStart",
  compositionend: "onCompositionEnd",
  // 7단계 묶음 A(오른쪽 단추 메뉴)
  contextmenu: "onContextMenu"
};
const NATIVE_EVENTS = ["toggle", "cancel", "close", "beforetoggle", "change"];
const SELF_ONLY = { focus: "onFocus", blur: "onBlur" };
const camel = (k) => k.startsWith("--") ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
export function normalizeAttrs(attrs) {
  const out = {};
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v === void 0) return;
    const name = PROP_NAME[k] || k;
    if (k === "indeterminate") return;
    if (k === "checked") {
      out.checked = v === true || v === "" || v === "true";
      return;
    }
    if (v === false || v === null) {
      out[name] = void 0;
      return;
    }
    if (v === true && name === "inert" && REACT_MAJOR < 19) {
      out[name] = "";
      return;
    }
    if (v === true) {
      out[name] = BOOL_PROPS.has(name) ? true : "";
      return;
    }
    out[name] = typeof v === "number" ? String(v) : v;
  });
  return out;
}
export function normalizeStyle(style) {
  if (!style) return void 0;
  const out = {};
  Object.entries(style).forEach(([k, v]) => {
    if (v !== null && v !== void 0) out[camel(k)] = v;
  });
  return out;
}
function neutral(e) {
  const n = e.nativeEvent || e;
  return {
    type: n.type,
    key: e.key,
    isComposing: !!n.isComposing,
    altKey: !!n.altKey,
    ctrlKey: !!n.ctrlKey,
    metaKey: !!n.metaKey,
    detail: n.detail,
    newState: n.newState,
    keyCode: n.keyCode,
    shiftKey: !!n.shiftKey,
    button: n.button,
    // 7단계 묶음 A(오른쪽 단추 메뉴): 누른 자리와 도구. 하단 시트 끌기(7단계 float)는 pointerId·timeStamp 도 읽는다
    clientX: n.clientX,
    clientY: n.clientY,
    pointerType: n.pointerType,
    pointerId: n.pointerId,
    timeStamp: n.timeStamp,
    get defaultPrevented() {
      return !!e.defaultPrevented;
    },
    preventDefault() {
      e.preventDefault();
    },
    stopPropagation() {
      e.stopPropagation();
    },
    // React 의 합성 이벤트에는 같은 요소의 다음 처리기만 막는 길이 없다. 전파를 막아 뒤 처리기(onSubmit)가 불리지 않게 한다
    stopImmediatePropagation() {
      e.stopPropagation();
    }
  };
}
function eventProps(inst, on, user, capture) {
  const out = {};
  const core = {};
  Object.entries(on || {}).forEach(([name, fn]) => {
    const base = EVENT_PROP[name] || SELF_ONLY[name];
    const prop = base && capture && capture.includes(
      /** @type {import("../core/contract").EventName} */
      name
    ) ? `${base}Capture` : base;
    if (!prop || !fn) return;
    const self = !EVENT_PROP[name];
    (core[prop] = core[prop] || []).push((e) => {
      if (!self || e.target === e.currentTarget) fn(neutral(e), infoOf(inst, e, e.currentTarget));
    });
  });
  Object.entries(core).forEach(([prop, fns]) => {
    const mine = user && user[prop];
    out[prop] = (e) => {
      if (typeof mine === "function") mine(e);
      if (e.defaultPrevented && mine) return;
      fns.forEach((f) => f(e));
    };
  });
  return out;
}
const noop = () => {
};
const noSubscribe = () => noop;
const isClient = () => true;
const isServer = () => false;
const HTML_PROPS = /* @__PURE__ */ new Map();
function htmlProp(s) {
  if (!HTML_PROPS.has(s)) HTML_PROPS.set(s, { __html: s });
  return HTML_PROPS.get(s);
}
function renderVNode(inst, vn, i) {
  if (typeof vn === "string") return vn;
  const attrs = vn.attrs || {};
  const props = { key: vn.key !== void 0 ? vn.key : `#${i}:${vn.tag}`, ...normalizeAttrs(attrs), ...eventProps(inst, vn.on, null) };
  const style = normalizeStyle(vn.style);
  if (style) props.style = style;
  const part = typeof attrs["data-cherrie-part"] === "string" ? attrs["data-cherrie-part"] : "";
  const ps = part ? inst.spec.parts[part] : null;
  if (ps && ps.many && vn.key !== void 0) {
    const k = `v:${vn.key}`;
    props.ref = /** @param {Element | null} el */
    (el) => inst.register(part, k, el);
  }
  const d = inst.decorate ? inst.decorate({ component: inst.spec.name, part: attrs["data-cherrie-part"] || "", tag: vn.tag, attrs }) : null;
  if (d && d.className) props.className = d.className;
  if (d && d.attrs) Object.assign(props, normalizeAttrs(d.attrs));
  if (vn.children === void 0) {
    if (d && d.html) props.dangerouslySetInnerHTML = htmlProp(d.html);
    return h(vn.tag, props);
  }
  return h(vn.tag, props, ...vn.children.map((c, j) => renderVNode(inst, c, j)));
}
const mergeRefs = (...refs) => (el) => refs.forEach((r) => {
  if (typeof r === "function") r(el);
  else if (r) r.current = el;
});
const defaultShared = privateShared();
const SharedCtx = React.createContext(
  /** @type {{ shared: ReturnType<typeof privateShared>, idPrefix: string }} */
  { shared: defaultShared, idPrefix: "" }
);
export function CherrieRoot({ children, idPrefix = "" }) {
  const [shared] = React.useState(privateShared);
  const value = React.useMemo(() => ({ shared, idPrefix: String(idPrefix).replace(/[^A-Za-z0-9_-]/g, "") }), [shared, idPrefix]);
  return h(SharedCtx.Provider, { value }, children);
}
function propSource(props) {
  const textOf = (c) => typeof c === "string" || typeof c === "number" ? String(c) : Array.isArray(c) ? c.map(textOf).join("") : "";
  const countOf = (c) => Array.isArray(c) ? c.reduce((n, x) => n + countOf(x), 0) : c && typeof c === "object" ? 1 : 0;
  return {
    attr: (name) => props[
      /** @type {Record<string, string>} */
      PROP_NAME[name] || name
    ],
    prop: (name) => props[name],
    text: () => textOf(props.children).trim(),
    elements: () => countOf(props.children)
  };
}
export function createComponent(spec, opts = {}) {
  const Ctx = React.createContext(
    /** @type {any} */
    null
  );
  const display = opts.displayName || pascal(spec.name);
  const EACH = {};
  Object.entries(spec.parts).forEach(([n, ps]) => {
    if (ps.generate && ps.generate.each) (EACH[ps.generate.each] = EACH[ps.generate.each] || []).push(n);
  });
  const eachNodes = (inst, part, key) => (EACH[part] || []).map((name) => {
    const b = inst.machine.props(name, key);
    if (!b) return null;
    const g = (
      /** @type {import("../core/contract").GenerateSpec} */
      spec.parts[name].generate
    );
    const vn = { tag: g.tag || "div", key: `${name}:${key}`, attrs: { "data-cherrie-part": name, ...b.attrs }, style: b.style, on: b.on, children: inst.machine.children(name, key) };
    return renderVNode(inst, vn, 0);
  }).filter(Boolean);
  function Provider(props) {
    const rawId = React.useId();
    const { shared, idPrefix } = React.useContext(SharedCtx);
    const idBase = `cherrie-${idPrefix ? `${idPrefix}-` : ""}${rawId.replace(/[^A-Za-z0-9_-]/g, "")}`;
    const ref = React.useRef(
      /** @type {any} */
      null
    );
    if (!ref.current) ref.current = createInstance(spec, { idBase, props, decorate: opts.decorate, shared });
    const inst = ref.current;
    inst.props = props;
    const [rev, force] = React.useReducer((x) => x + 1, 0);
    inst.relink = force;
    const state = React.useSyncExternalStore(inst.sub, inst.snap, inst.snap);
    useIso(() => {
      if (inst.dead) {
        inst.makeMachine();
        force();
      }
      const disconnect = inst.connect();
      return () => {
        disconnect();
        inst.kill();
      };
    }, []);
    useIso(() => {
      inst.committed = state;
      syncing++;
      try {
        inst.sync();
      } finally {
        syncing--;
      }
      if (!inst.dead && inst.machine.getState() !== state) force();
    });
    useIso(() => {
      const r = props.apiRef;
      if (!r) return void 0;
      if (typeof r === "function") r(inst.machine.api);
      else r.current = inst.machine.api;
      return () => {
        if (typeof r === "function") r(null);
        else r.current = null;
      };
    }, [props.apiRef, inst.machine]);
    const value = React.useMemo(() => ({ inst, state, machine: inst.machine, rev }), [inst, state, inst.machine, rev]);
    return h(Ctx.Provider, { value }, props.children);
  }
  Provider.displayName = display;
  function usePart(names, props, userRef) {
    const ctx = React.useContext(Ctx);
    if (!ctx) throw new Error(`Cherrie: <${display}.${pascal(names[0])}> 는 <${display}> 안에서 쓴다`);
    const { inst } = ctx;
    const m = inst.machine;
    const key = React.useId();
    const main = spec.parts[names[0]];
    const all = names.concat(main.also || []).filter((n, i, a) => a.indexOf(n) === i);
    const own = React.useCallback((el2) => {
      all.forEach((p) => inst.register(p, key, el2));
    }, [inst, key]);
    const nativeRef = React.useRef(
      /** @type {Record<string, Function>} */
      {}
    );
    const listen = React.useMemo(() => {
      let cur = null;
      const fns = (
        /** @type {Array<[string, (e: Event) => void]>} */
        NATIVE_EVENTS.map((name) => [name, (e) => {
          const f = nativeRef.current[name];
          if (f) f(e);
        }])
      );
      return (el2) => {
        if (cur) fns.forEach(([n, f]) => (
          /** @type {Element} */
          cur.removeEventListener(n, f)
        ));
        cur = el2;
        if (cur) fns.forEach(([n, f]) => (
          /** @type {Element} */
          cur.addEventListener(n, f)
        ));
      };
    }, []);
    useIso(() => {
      inst.markDirty();
    });
    const liveEl = React.useRef(
      /** @type {any} */
      null
    );
    const indeterminate = React.useRef(
      /** @type {boolean | undefined} */
      void 0
    );
    useIso(() => {
      const el2 = liveEl.current;
      if (el2 && indeterminate.current !== void 0 && el2.indeterminate !== indeterminate.current) el2.indeterminate = indeterminate.current;
    });
    const keepEl = React.useCallback((el2) => {
      liveEl.current = el2;
    }, []);
    const toBody = !!(main.generate && main.generate.where === "body");
    const [bodyEl, setBodyEl] = React.useState(
      /** @type {Element | null} */
      null
    );
    React.useEffect(() => {
      if (toBody && typeof document !== "undefined") setBodyEl(document.body);
    }, [toBody]);
    const movable = !!main.movable;
    const client = React.useSyncExternalStore(noSubscribe, isClient, isServer);
    const [holder] = React.useState(() => movable && typeof document !== "undefined" ? makeHolder(document) : null);
    const anchorRef = React.useRef(
      /** @type {Element | null} */
      null
    );
    useIso(() => {
      if (!holder || !client) return void 0;
      placeHolder(holder, anchorRef.current);
      return () => dropHolder(holder);
    }, [holder, client]);
    const { shared } = React.useContext(SharedCtx);
    const [hostEl, setHostEl] = React.useState(
      /** @type {Element | null} */
      null
    );
    const nestedRef = React.useCallback((el2) => {
      if (spec.nested && spec.nested.length) setHostEl(el2);
    }, []);
    useIso(() => hostEl && m.children(names[0]) !== void 0 ? attachNested(hostEl, spec.nested || [], { shared, decorate: opts.decorateElement }) : void 0, [hostEl, inst]);
    if (!inst.started) {
      const src = propSource(props);
      all.forEach((p) => {
        if (spec.parts[p] && spec.parts[p].many) inst.hint(p, key, src);
      });
    }
    const merged = inst.partBundle(all, key);
    if (!merged) return null;
    const { attrs, style, on: chained } = merged;
    indeterminate.current = attrs.indeterminate === void 0 ? void 0 : attrs.indeterminate === true || attrs.indeterminate === "" || attrs.indeterminate === "true";
    const { as, children, style: userStyle, ...rest } = props;
    nativeRef.current = {};
    NATIVE_EVENTS.forEach((n) => {
      const prop = n === "change" ? null : `on${n[0].toUpperCase()}${n.slice(1)}`;
      const mine = prop ? rest[prop] : void 0;
      if (!chained[n]) return;
      if (prop) delete rest[prop];
      nativeRef.current[n] = (e) => {
        if (typeof mine === "function") mine(e);
        if (mine && e.defaultPrevented) return;
        const run = () => chained[n](e, infoOf(
          inst,
          e,
          /** @type {Element} */
          e.currentTarget
        ));
        if (syncing) run();
        else flushSync(run);
      };
    });
    let out = {
      // 연결 속성(제목 id, 뿌리의 aria-labelledby)은 작성자 prop 보다 약하다
      ...normalizeAttrs(inst.links(all)),
      ...rest,
      ...normalizeAttrs(attrs),
      ...eventProps(inst, chained, rest, merged.capture),
      ref: mergeRefs(userRef, own, listen, nestedRef, keepEl)
    };
    inst.inputs(all).forEach((a) => {
      const name = PROP_NAME[a] || a;
      const given = rest[name] !== void 0;
      if (given && inst.noteAuthored(names[0], a)) queueMicrotask(() => {
        if (!inst.dead) inst.relink();
      });
      if (!given && !inst.isAuthored(names[0], a)) return;
      out[name] = given ? rest[name] : void 0;
      const pair = a.startsWith("aria-") ? `data-${a.slice(5)}` : "";
      if (pair && Object.prototype.hasOwnProperty.call(out, pair)) {
        const v = given ? rest[name] : void 0;
        out[pair] = v !== void 0 && v !== null && v !== false && v !== "false" ? "" : void 0;
      }
    });
    if (out.value !== void 0 && !out.onChange && !out.readOnly) out.onChange = noop;
    out = keepAuthorTrue(out, rest);
    const s = normalizeStyle(style);
    if (s || userStyle) out.style = { ...userStyle || {}, ...s || {} };
    const kids = inst.view().children(names[0], main.many ? key : void 0);
    const Tag = as || main.tag || main.generate && main.generate.tag || "div";
    const el = kids !== void 0 ? h(Tag, out, ...kids.map((c, i) => renderVNode(inst, c, i))) : h(Tag, out, children);
    const extra = main.many ? eachNodes(inst, names[0], key) : [];
    if (toBody) return bodyEl ? createPortal(el, bodyEl) : null;
    if (movable) {
      const anchor = h("span", { key: "anchor", ref: anchorRef, hidden: true, "data-cherrie-anchor": "", style: { display: "none" } });
      const placed = holder && client ? createPortal(extra.length ? h(React.Fragment, null, el, ...extra) : el, holder, "placed") : h(React.Fragment, { key: "placed" }, el, ...extra);
      return h(React.Fragment, null, anchor, placed);
    }
    return extra.length ? h(React.Fragment, null, el, ...extra) : el;
  }
  const Comp = Provider;
  Object.keys(spec.parts).forEach((name) => {
    const P = React.forwardRef((props, ref) => usePart([name], props, ref));
    P.displayName = `${display}.${pascal(name)}`;
    Comp[pascal(name)] = P;
  });
  const Part = React.forwardRef((props, ref) => {
    const { part, ...rest } = props;
    return usePart(
      /** @type {string[]} */
      Array.isArray(part) ? part : [part],
      rest,
      ref
    );
  });
  Part.displayName = `${display}.Part`;
  Comp.Part = Part;
  const ScopeCtx = React.createContext(
    /** @type {Record<string, number>} */
    {}
  );
  function Scope({ ranks, children }) {
    const up = React.useContext(ScopeCtx);
    const key = JSON.stringify(ranks);
    const value = React.useMemo(() => {
      const out = { ...up };
      Object.entries(ranks).forEach(([p, r]) => {
        out[p] = out[p] === void 0 ? r : Math.min(out[p], r);
      });
      return out;
    }, [up, key]);
    return h(ScopeCtx.Provider, { value }, children);
  }
  Comp.Scope = Scope;
  function Slot({ part, rank, render }) {
    const ctx = React.useContext(Ctx);
    const up = React.useContext(ScopeCtx);
    const id = React.useId();
    const [, force] = React.useReducer((x) => x + 1, 0);
    const inst = ctx && ctx.inst;
    useIso(() => inst ? inst.claim(part, id, rank, force) : void 0, [inst, part, id, rank]);
    if (!inst) return null;
    if (up[part] !== void 0 && up[part] < rank) return null;
    const best = inst.bestClaim(part);
    if (best !== void 0 && best < rank) return null;
    return h(render);
  }
  Comp.Slot = Slot;
  Comp.useApi = () => {
    const ctx = React.useContext(Ctx);
    return ctx ? ctx.machine.api : null;
  };
  Comp.spec = spec;
  return Comp;
}
