/* Cherrie 헤드리스 React 연결 층.
   부품 명세(ComponentSpec) 하나를 받아 공급자 컴포넌트와 부위 컴포넌트를 만든다. 부품별 코드는 없다.
   하는 일은 셋뿐이다.
   1. 구독: 상태 기계를 useSyncExternalStore 로 구독해 다시 그리고, 그린 뒤 효과를 실행기에 넘긴다.
   2. 이름 바꾸기(normalizeProps 자리): 속성 묶음의 속성·style·표준 이벤트 이름을 React 꼴로 바꾼다.
   3. 요소 참조: 부위 컴포넌트가 ref 로 등록한 요소를 코어의 Ref 에 대어 효과 실행기에 넘긴다.
   부품마다 다른 것(태그, 제어 값, 옵션, 항목 필드)은 모두 명세의 자료에서 온다. 계약은 ../CONTRACT.md */

import * as React from "react";
import { flushSync, createPortal } from "react-dom";
import { createInstance, infoOf, pascal } from "../dom/instance.js";
import { keepAuthorTrue } from "../dom/attr-merge.js";
import { attachNested } from "../dom/nested.js";
import { makeHolder, placeHolder, dropHolder } from "../dom/move.js";
import { privateShared } from "../core/machine.js";

/** @typedef {import("../core/contract").ComponentSpec} ComponentSpec */
/** @typedef {import("../core/contract").PropBundle} PropBundle */
/** @typedef {import("../core/contract").VNode} VNode */
/** @typedef {import("../core/contract").Ref} Ref */
/** @typedef {ReturnType<typeof createInstance>} Inst */
/** @typedef {import("../core/contract").NeutralEvent} NeutralEvent */
/**
 * 이 층이 읽는 플랫폼 이벤트의 칸(키보드·가리킴·popover toggle). 이벤트마다 있는 칸만 있다
 * @typedef {Event & Partial<Pick<KeyboardEvent, "key" | "isComposing" | "altKey" | "ctrlKey" | "metaKey" | "shiftKey" | "keyCode">>
 *   & Partial<Pick<PointerEvent, "detail" | "button" | "clientX" | "clientY" | "pointerType" | "pointerId">> & { newState?: "open" | "closed" }} NativeLike
 */
/** React 합성 이벤트(nativeEvent 를 가진다)나 플랫폼 이벤트 그대로 @typedef {NativeLike & { nativeEvent?: NativeLike }} SynthLike */
/** 요소 참조를 받는 곳: React ref(함수·객체)나 연결 층의 등록 함수 @typedef {React.Ref<unknown> | ((el: Element | null) => void) | undefined} AnyRef */

const h = React.createElement;
const REACT_MAJOR = parseInt(React.version, 10) || 18;
/* 서버에서는 레이아웃 효과가 돌지 않는다. 경고 없이 넘기려고 서버에서는 useEffect 를 쓴다(어차피 돌지 않는다) */
const useIso = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

/* 그린 뒤 맞추기(레이아웃 효과 안)에서 효과를 실행하는 중인가. 그때 효과가 보낸 브라우저 사건(숨은 칸의 change 등)을
   받은 처리기는 flushSync 를 쓸 수 없다(React 가 그리는 중). 바로 부르고, 바뀐 상태는 React 가 이어서 그린다 */
let syncing = 0;

/* ── 이름 바꾸기 ─────────────────────────────────────────────── */

/** DOM 속성 이름 → React prop 이름. 여기 없는 이름(aria-*, data-*, role, id, type …)은 그대로다
 * @type {Record<string, string>} */
const PROP_NAME = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", autocomplete: "autoComplete", spellcheck: "spellCheck",
  readonly: "readOnly", maxlength: "maxLength", minlength: "minLength", autofocus: "autoFocus", enterkeyhint: "enterKeyHint",
  inputmode: "inputMode", contenteditable: "contentEditable",
  // 폼 검사(field-validate)의 뿌리. 입력 부품 묶음(0.2 7단계 input)
  novalidate: "noValidate",
  // React 19 는 popoverTarget 을 알고, 18 은 모르는 속성을 소문자 그대로 넘긴다
  popovertarget: REACT_MAJOR >= 19 ? "popoverTarget" : "popovertarget",
  popovertargetaction: REACT_MAJOR >= 19 ? "popoverTargetAction" : "popovertargetaction"
};
/** React 가 참·거짓으로 다루는 prop. true 를 그대로 넘긴다(""로 바꾸면 React 는 거짓으로 읽는다).
    inert 는 React 19 부터 참·거짓 prop 이다. React 18 은 모르는 속성이라 true 를 주면 경고하고, ""를 주면 inert="" 로 적는다 */
const BOOL_PROPS = new Set(["hidden", "disabled", "readOnly", "open", "autoFocus", "checked", "multiple", "required", "selected", "noValidate", ...(REACT_MAJOR >= 19 ? ["inert"] : [])]);
/** 표준 이벤트 이름 → React prop. React 는 onFocus·onBlur 를 focusin·focusout 으로, onChange 를 input 으로 위임한다 */
/** @type {Record<string, string>} */
const EVENT_PROP = {
  click: "onClick", keydown: "onKeyDown", pointerdown: "onPointerDown", mousedown: "onMouseDown", mousemove: "onMouseMove",
  focusin: "onFocus", focusout: "onBlur", input: "onChange",
  // 입력 부품 묶음(0.2 7단계 input)에서 더함. change 는 React 의 onChange(input)와 겹치므로 아래 NATIVE_EVENTS 로 요소에 직접 단다
  paste: "onPaste", submit: "onSubmit", pointerup: "onPointerUp", pointermove: "onPointerMove", pointerover: "onPointerOver",
  pointerenter: "onPointerEnter", pointerleave: "onPointerLeave", pointercancel: "onPointerCancel", dragenter: "onDragEnter", dragover: "onDragOver",
  dragleave: "onDragLeave", drop: "onDrop", compositionstart: "onCompositionStart", compositionend: "onCompositionEnd",
  // 7단계 묶음 A(오른쪽 단추 메뉴)
  contextmenu: "onContextMenu"
};
/** React 18 이 모든 요소에 위임하지 않는 이벤트(popover 의 toggle, dialog 의 cancel·close). 연결 층이 요소에 직접 단다 */
const NATIVE_EVENTS = ["toggle", "cancel", "close", "beforetoggle", "change"];
/**
 * 거품이 없는 focus·blur. React 의 onFocus·onBlur 는 focusin·focusout 처럼 자손에서도 오므로 그 요소 자신의 것만 코어에 넘긴다.
 * 같은 부위가 focusin 과 focus 를 함께 내면 한 prop 에서 차례로 부른다. 계약 변경(0.2 7단계 input)
 */
/** @type {Record<string, string>} */
const SELF_ONLY = { focus: "onFocus", blur: "onBlur" };

const camel = (/** @type {string} */ k) => (k.startsWith("--") ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase()));

/**
 * 속성 묶음의 attrs 를 React prop 으로. undefined 는 넣지 않는다(작성자 prop 을 그대로 둔다).
 * false·null 은 undefined 로 넣어 작성자 prop 을 지운다. true 는 aria·data 에서 ""(값 없는 속성), React 참·거짓 prop 에서 true 다.
 * @param {Record<string, unknown> | undefined} attrs
 * @returns {Record<string, unknown>}
 */
export function normalizeAttrs(attrs) {
  /** @type {Record<string, unknown>} */
  const out = {};
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v === undefined) return;
    const name = PROP_NAME[k] || k;
    // 계약 변경(0.2 7단계 DataTable): 체크 상자의 checked 는 살아 있는 값이다. 거짓도 false 로 넘겨 제어되는 칸으로 둔다.
    // indeterminate 는 React prop 이 아니라서 부위 컴포넌트가 요소에 직접 적는다(여기서는 뺀다)
    if (k === "indeterminate") return;
    if (k === "checked") { out.checked = v === true || v === "" || v === "true"; return; }
    if (v === false || v === null) { out[name] = undefined; return; }
    // React 18 은 inert 를 모르는 속성으로 보고 true 를 버린다(경고). 빈 글자로 넘긴다(0.2 7단계 DataTable 의 도구 막대·일괄 막대)
    if (v === true && name === "inert" && REACT_MAJOR < 19) { out[name] = ""; return; }
    if (v === true) { out[name] = BOOL_PROPS.has(name) ? true : ""; return; }
    out[name] = typeof v === "number" ? String(v) : v;
  });
  return out;
}

/** style 키: 케밥 → 낙타. 사용자 정의 속성(--x)은 그대로. null 은 뺀다
 * @param {Record<string, string | null | undefined> | undefined} style */
export function normalizeStyle(style) {
  if (!style) return undefined;
  /** @type {Record<string, string>} */
  const out = {};
  Object.entries(style).forEach(([k, v]) => { if (v !== null && v !== undefined) out[camel(k)] = v; });
  return out;
}

/** React 합성 이벤트를 코어가 읽는 중립 이벤트로. 코어는 아래 이름만 읽는다
 * @param {SynthLike} e @returns {NeutralEvent} */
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
    get defaultPrevented() { return !!e.defaultPrevented; },
    preventDefault() { e.preventDefault(); },
    stopPropagation() { e.stopPropagation(); },
    // React 의 합성 이벤트에는 같은 요소의 다음 처리기만 막는 길이 없다. 전파를 막아 뒤 처리기(onSubmit)가 불리지 않게 한다
    stopImmediatePropagation() { e.stopPropagation(); }
  };
}

/* ── 이벤트 처리기와 VNode ─────────────────────────────────────── */

/**
 * 표준 이름의 처리기 묶음 → React prop. 작성자 처리기를 먼저 부르고, 작성자가 기본 동작을 막았으면 코어 처리기는 부르지 않는다
 * @param {Inst} inst
 * @param {PropBundle["on"] | undefined} on
 * @param {Record<string, unknown> | null | undefined} user
 * @param {Array<import("../core/contract").EventName> | undefined} [capture]
 */
function eventProps(inst, on, user, capture) {
  /** @type {Record<string, Function>} */
  const out = {};
  /** @type {Record<string, Array<(e: any) => void>>} */
  const core = {};
  Object.entries(on || {}).forEach(([name, fn]) => {
    const base = EVENT_PROP[name] || SELF_ONLY[name];
    // 잡기 단계(PropBundle.capture)는 onSubmitCapture 꼴. 계약 변경(0.2 7단계 input)
    const prop = base && capture && capture.includes(/** @type {import("../core/contract").EventName} */ (name)) ? `${base}Capture` : base;
    if (!prop || !fn) return;
    const self = !EVENT_PROP[name];
    (core[prop] = core[prop] || []).push(e => { if (!self || e.target === e.currentTarget) fn(neutral(e), infoOf(inst, e, e.currentTarget)); });
  });
  Object.entries(core).forEach(([prop, fns]) => {
    const mine = user && user[prop];
    out[prop] = (/** @type {SynthLike} */ e) => {
      if (typeof mine === "function") mine(e);
      if (e.defaultPrevented && mine) return;
      fns.forEach(f => f(e));
    };
  });
  return out;
}

const noop = () => {};
/* 수화가 끝났는가(서버 그리기·수화 중에는 거짓, 그 뒤와 클라이언트만의 그리기는 참). 바뀌지 않는 값이라 구독할 것이 없다 */
const noSubscribe = () => noop;
const isClient = () => true;
const isServer = () => false;
/** 같은 그림이면 같은 { __html } 객체. React 는 이 prop 의 객체가 바뀌면 글자가 같아도 innerHTML 을 다시 써서 아이콘을 다시 그린다 */
const HTML_PROPS = new Map();
/** @param {string} s */
function htmlProp(s) {
  if (!HTML_PROPS.has(s)) HTML_PROPS.set(s, { __html: s });
  return HTML_PROPS.get(s);
}

/** 코어가 낸 VNode 를 React 요소로. 디자인 묶음의 decorate 가 클래스와 아이콘 그림을 준다
 * @param {Inst} inst @param {VNode | string} vn @param {number} i @returns {React.ReactNode} */
function renderVNode(inst, vn, i) {
  if (typeof vn === "string") return vn;
  const attrs = vn.attrs || {};
  /** @type {Record<string, any>} */
  const props = { key: vn.key !== undefined ? vn.key : `#${i}:${vn.tag}`, ...normalizeAttrs(attrs), ...eventProps(inst, vn.on, null) };
  const style = normalizeStyle(vn.style);
  if (style) props.style = style;
  // 모음 부위 이름표를 단 VNode(목차가 만든 링크)는 그 부위의 항목이다. 열쇠는 VNode 열쇠(바닐라는 다시 찾기로 같은 일을 한다)
  const part = typeof attrs["data-cherrie-part"] === "string" ? attrs["data-cherrie-part"] : "";
  const ps = part ? inst.spec.parts[part] : null;
  if (ps && ps.many && vn.key !== undefined) {
    const k = `v:${vn.key}`;
    props.ref = /** @param {Element | null} el */ el => inst.register(part, k, el);
  }
  const d = inst.decorate ? inst.decorate({ component: inst.spec.name, part: attrs["data-cherrie-part"] || "", tag: vn.tag, attrs }) : null;
  if (d && d.className) props.className = d.className;
  if (d && d.attrs) Object.assign(props, normalizeAttrs(d.attrs));
  if (vn.children === undefined) {
    if (d && d.html) props.dangerouslySetInnerHTML = htmlProp(d.html);
    return h(vn.tag, props);
  }
  return h(vn.tag, props, ...vn.children.map((c, j) => renderVNode(inst, c, j)));
}

/* ── 공장 ──────────────────────────────────────────────────────── */

/** @param {...AnyRef} refs */
const mergeRefs = (...refs) => (/** @type {Element | null} */ el) => refs.forEach(r => {
  if (typeof r === "function") r(el);
  else if (r) r.current = el;
});

/* ── 공유 저장소 ───────────────────────────────────────────── */

/** 문서 하나에 공유 저장소 하나(MachineInit.shared). 서랍 쌓임처럼 부품끼리 나누는 기록이 여기 있다 */
const defaultShared = privateShared();
const SharedCtx = React.createContext(/** @type {{ shared: ReturnType<typeof privateShared>, idPrefix: string }} */ ({ shared: defaultShared, idPrefix: "" }));

/**
 * 공유 저장소의 경계. 감싼 안쪽의 부품끼리만 서랍 쌓임 등을 나눈다. 없으면 모든 부품이 기본 저장소 하나를 나눈다.
 * 한 페이지에 서로 모르는 앱(루트) 둘을 띄울 때, 시험에서 매번 깨끗한 저장소가 필요할 때 감싼다.
 * idPrefix 는 부위 id 앞에 붙는다. React 루트(섬)를 여럿 띄우면 useId 가 섬마다 같은 값을 내므로 id 가 겹친다.
 * 섬마다 다른 idPrefix 를 준다(서버 그리기는 renderToString 의 identifierPrefix 와 같은 값을 주면 된다).
 * @param {{ children?: React.ReactNode, idPrefix?: string }} props
 */
export function CherrieRoot({ children, idPrefix = "" }) {
  const [shared] = React.useState(privateShared);
  const value = React.useMemo(() => ({ shared, idPrefix: String(idPrefix).replace(/[^A-Za-z0-9_-]/g, "") }), [shared, idPrefix]);
  return h(SharedCtx.Provider, { value }, children);
}

/**
 * 작성자 prop 을 읽기 명세의 읽는 곳으로(속성 이름은 React prop 이름으로, 글자는 글자 자식만, 자식 요소 수)
 * @param {Record<string, any>} props
 * @returns {import("../dom/instance.js").PropSource}
 */
function propSource(props) {
  /** @param {unknown} c @returns {string} */
  const textOf = c => (typeof c === "string" || typeof c === "number" ? String(c) : Array.isArray(c) ? c.map(textOf).join("") : "");
  /** @param {unknown} c @returns {number} */
  const countOf = c => (Array.isArray(c) ? c.reduce((n, x) => n + countOf(x), 0) : c && typeof c === "object" ? 1 : 0);
  return {
    attr: name => props[/** @type {Record<string, string>} */ (PROP_NAME)[name] || name],
    // 요소의 값 속성(value·checked)은 처음에 default<이름> 을 따른다(비제어 칸). DOM 을 읽은 뒤와 같은 값이다
    prop: name => (props[name] !== undefined ? props[name] : props[`default${name[0].toUpperCase()}${name.slice(1)}`]),
    text: () => textOf(props.children).trim(),
    elements: () => countOf(props.children)
  };
}

/**
 * 부품 명세 하나로 React 컴포넌트를 만든다.
 * 돌려준 것은 공급자 컴포넌트이고, 부위마다 부위 이름을 낙타 대문자로 바꾼 부위 컴포넌트를 속성으로 단다(root → Root, sourceOption → SourceOption).
 * 타입 인자 다섯은 명세가 싣는 타입 전용 정보다(명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표). 코어가 내는 명세는 모두 적혀 있다
 * @template {import("../core/contract").ApiObjectNotPartNames} [A=import("../core/contract").ApiShape]
 * @template {object} [E=Record<string, unknown>]
 * @template {Record<string, string>} [PT=Record<string, string>]
 * @template {object} [O=Record<string, unknown>]
 * @template {object} [C=Record<string, unknown>]
 * @param {import("../core/contract").ComponentSpec<A, E, PT, O, C>} spec
 * @param {import("./types.js").CreateOptions} [opts]
 *   decorateElement: 중첩 부품(명세의 nested)이 만들어 넣는 요소에 디자인을 적는 바닐라 꼴 갈고리(디자인 묶음의 createDecorator())
 * @returns {import("./types.js").HeadlessComponent<A, E, PT, O, C>}
 */
export function createComponent(spec, opts = {}) {
  const Ctx = React.createContext(/** @type {{ inst: Inst, state: unknown, machine: Inst["machine"], rev: number } | null} */ (null));
  const display = opts.displayName || pascal(spec.name);
  // 모음 부위 → 그 항목마다 만들어 넣는 부위들(generate.each). 계약 변경(0.2 7단계 input)
  /** @type {Record<string, string[]>} */
  /** @type {Record<string, string[]>} */
  const EACH = {};
  Object.entries(spec.parts).forEach(([n, ps]) => { if (ps.generate && ps.generate.each) (EACH[ps.generate.each] = EACH[ps.generate.each] || []).push(n); });
  /**
   * 항목 하나(key)의 만들어 넣는 부위들을 그 항목 요소 바로 뒤에 그린다. React 는 조상(closest)에 끼워 넣지 못하므로
   * 바닐라의 자리(항목을 감싼 묶음 끝)가 아니라 항목 뒤다. 묶음 안에서 항목이 마지막이면 같은 자리다
   */
  const eachNodes = (/** @type {Inst} */ inst, /** @type {string} */ part, /** @type {string} */ key) => (EACH[part] || []).map(name => {
    const b = inst.machine.props(name, key);
    if (!b) return null;
    const g = /** @type {import("../core/contract").GenerateSpec} */ (spec.parts[name].generate);
    const vn = { tag: g.tag || "div", key: `${name}:${key}`, attrs: { "data-cherrie-part": name, ...b.attrs }, style: b.style, on: b.on, children: inst.machine.children(name, key) };
    return renderVNode(inst, vn, 0);
  }).filter(Boolean);

  /** 미리 훑을 부위(명세의 ahead) */
  const AHEAD = Object.keys(spec.parts).filter(n => spec.parts[n].many && spec.parts[n].ahead);
  /** 미리 훑을 부위를 그리는 컴포넌트(부위 컴포넌트와 그것을 감싼 생성 부품) → 부위 이름 @type {WeakMap<object, string>} */
  const aheadTypes = new WeakMap();
  /**
   * 공급자의 자식에서 미리 훑을 부위의 요소를 찾아 그 prop 을 읽는 곳으로 모은다(문서 차례). 요소의 children 만 따라 내려간다:
   * 작성자 컴포넌트가 안에서 그리는 항목은 보이지 않고, 그때는 그리는 차례대로 읽는다(전과 같다)
   * @param {unknown} node @param {Record<string, import("../dom/instance.js").PropSource[]>} out
   */
  const scanAhead = (node, out) => {
    if (Array.isArray(node)) { node.forEach(n => scanAhead(n, out)); return; }
    if (!React.isValidElement(node) || node.type === Provider) return;
    const props = /** @type {Record<string, unknown>} */ (node.props);
    const part = typeof node.type === "object" && node.type ? aheadTypes.get(node.type) : undefined;
    if (part) { out[part].push(propSource(props)); return; }
    scanAhead(props.children, out);
  };

  /** 공급자: DOM 을 그리지 않는다. 옵션·제어 값·on<사건> 을 prop 으로 받는다
   * @param {{ apiRef?: ((api: unknown) => void) | { current: unknown } | null, children?: React.ReactNode } & Record<string, unknown>} props */
  function Provider(props) {
    const rawId = React.useId();
    const { shared, idPrefix } = React.useContext(SharedCtx);
    const idBase = `cherrie-${idPrefix ? `${idPrefix}-` : ""}${rawId.replace(/[^A-Za-z0-9_-]/g, "")}`;
    const ref = React.useRef(/** @type {Inst | null} */ (null));
    const inst = ref.current || (ref.current = createInstance(spec, { idBase, props, decorate: opts.decorate, shared }));
    inst.props = props;
    // 붙기 전(서버 그리기·첫 그림): 항목보다 먼저 그려지는 부위가 항목을 알게 자식에서 미리 훑는다
    if (AHEAD.length && !inst.started) {
      /** @type {Record<string, import("../dom/instance.js").PropSource[]>} */
      const found = Object.fromEntries(AHEAD.map(n => [n, []]));
      scanAhead(props.children, found);
      inst.scan(found);
    }
    const [rev, force] = React.useReducer(x => x + 1, 0);
    inst.relink = force;
    const state = React.useSyncExternalStore(inst.sub, inst.snap, inst.snap);

    // 붙기·떼기. StrictMode 는 붙였다 떼었다 다시 붙인다: 뗄 때 기계를 없애고, 다시 붙으면 새 기계를 만든다
    useIso(() => {
      if (inst.dead) { inst.makeMachine(); force(); }
      // 공유 저장소 구독 등 바깥에 거는 일은 붙을 때만 한다(만들기는 부작용이 없다)
      const disconnect = inst.connect();
      return () => { disconnect(); inst.kill(); };
    }, []);
    // 그릴 때마다: 그린 상태를 적고 문서와 맞춘 뒤 효과를 실행한다(속성이 먼저, 효과가 나중)
    useIso(() => {
      inst.committed = state;
      syncing++;
      try { inst.sync(); } finally { syncing--; }
      // 맞추는 동안 상태가 바뀌었으면(처음 붙어 항목을 읽음 등) 칠하기 전에 다시 그린다.
      // 구독(useSyncExternalStore)은 칠한 뒤에 붙으므로 기다리면 첫 화면이 한 번 칠해진 뒤 바뀌어 CSS 전환이 돈다
      if (!inst.dead && inst.machine.getState() !== state) force();
    });
    useIso(() => {
      const r = props.apiRef;
      if (!r) return undefined;
      if (typeof r === "function") r(inst.machine.api); else r.current = inst.machine.api;
      return () => { if (typeof r === "function") r(null); else r.current = null; };
    }, [props.apiRef, inst.machine]);

    const value = React.useMemo(() => ({ inst, state, machine: inst.machine, rev }), [inst, state, inst.machine, rev]);
    return h(Ctx.Provider, { value }, props.children);
  }
  Provider.displayName = display;

  /** 부위 하나(또는 같은 요소가 맡는 여럿)를 그린다
   * @param {string[]} names
   * @param {{ as?: string, children?: React.ReactNode, style?: Record<string, string> } & Record<string, unknown>} props
   * @param {AnyRef} userRef */
  function usePart(names, props, userRef) {
    const ctx = React.useContext(Ctx);
    if (!ctx) throw new Error(`Cherrie: <${display}.${pascal(names[0])}> 는 <${display}> 안에서 쓴다`);
    const { inst } = ctx;
    const m = inst.machine;
    const key = React.useId();
    const main = spec.parts[names[0]];
    const all = names.concat(main.also || []).filter((n, i, a) => a.indexOf(n) === i);

    // 부위 등록(ref). 이름 목록은 그리는 동안 바뀌지 않는다
    const own = React.useCallback((/** @type {Element | null} */ el) => { all.forEach(p => inst.register(p, key, el)); }, [inst, key]);
    // popover 의 toggle, dialog 의 cancel·close 는 요소에 직접 단다
    const nativeRef = React.useRef(/** @type {Record<string, Function>} */ ({}));
    const listen = React.useMemo(() => {
      /** @type {Element | null} */
      let cur = null;
      const fns = /** @type {Array<[string, (e: Event) => void]>} */ (NATIVE_EVENTS.map(name => [name, (/** @type {Event} */ e) => { const f = nativeRef.current[name]; if (f) f(e); }]));
      return (/** @type {Element | null} */ el) => {
        if (cur) fns.forEach(([n, f]) => /** @type {Element} */ (cur).removeEventListener(n, f));
        cur = el;
        if (cur) fns.forEach(([n, f]) => /** @type {Element} */ (cur).addEventListener(n, f));
      };
    }, []);
    useIso(() => { inst.markDirty(); });
    // 계약 변경(0.2 7단계 DataTable): indeterminate 는 속성이 없는 살아 있는 값이라 그린 뒤 요소에 적는다
    const liveEl = React.useRef(/** @type {(Element & { indeterminate?: boolean }) | null} */ (null));
    const indeterminate = React.useRef(/** @type {boolean | undefined} */ (undefined));
    useIso(() => {
      const el = liveEl.current;
      if (el && indeterminate.current !== undefined && el.indeterminate !== indeterminate.current) el.indeterminate = indeterminate.current;
    });
    const keepEl = React.useCallback((/** @type {Element | null} */ el) => { liveEl.current = el; }, []);
    // body 에 만드는 부위(generate.where = "body", 뿌리의 CSS 를 물려받지 않는 시트)는 문서 body 로 포털한다. 서버 그리기와 첫 그림에는 없다(붙은 뒤 그린다).
    // React 포털 안의 사건은 React 나무를 따라 올라오므로 처리기가 산다. 그 안으로 옮겨 오는 묶음도 React 가 그린 포털 내용이다(아래 movable). 계약 변경(0.2 7단계 FilterBar)
    const toBody = !!(main.generate && main.generate.where === "body");
    const [bodyEl, setBodyEl] = React.useState(/** @type {Element | null} */ (null));
    React.useEffect(() => {
      if (toBody && typeof document !== "undefined") setBodyEl(document.body);
    }, [toBody]);
    // 옮길 수 있는 부위(PartSpec.movable): 연결 층이 가진 그릇(holder)에 포털로 그리고, 제자리에는 숨은 표시(anchor)만 둔다.
    // 효과 move 는 요소 대신 그릇을 옮기므로 React 가 쥔 요소의 자리는 바뀌지 않는다(앱이 묶음을 넣고 빼도 React 의 DOM 조작과 부딪히지 않는다).
    // 포털 대상이 늘 같은 그릇이라 옮겨도 다시 붙지 않는다(안쪽 비제어 칸·부품 상태가 남는다). 서버 그리기·수화 중에는 제자리에 그리고
    // 수화가 끝나면 그릇으로 옮겨 그린다(이때 한 번 다시 붙는다). 계약 변경(0.2 7단계 FilterBar 반대 검토)
    const movable = !!main.movable;
    const client = React.useSyncExternalStore(noSubscribe, isClient, isServer);
    const [holder] = React.useState(() => (movable && typeof document !== "undefined" ? makeHolder(document) : null));
    const anchorRef = React.useRef(/** @type {Element | null} */ (null));
    useIso(() => {
      if (!holder || !client) return undefined;
      placeHolder(holder, anchorRef.current);
      return () => dropHolder(holder);
    }, [holder, client]);
    // 중첩 부품: VNode 내용을 그리는 부위 요소 안의 data-cherrie="<이름>"(명세의 nested)을 바닐라와 같은 규칙으로 붙인다. 계약 「중첩 부품」
    const { shared } = React.useContext(SharedCtx);
    const [hostEl, setHostEl] = React.useState(/** @type {Element | null} */ (null));
    const nestedRef = React.useCallback((/** @type {Element | null} */ el) => { if (spec.nested && spec.nested.length) setHostEl(el); }, []);
    useIso(() => (hostEl && m.children(names[0]) !== undefined ? attachNested(hostEl, spec.nested || [], { shared, decorate: opts.decorateElement }) : undefined), [hostEl, inst]);

    // 붙기 전(서버 그리기·첫 그림): 모음 항목을 작성자 prop 으로 읽어 둔다. 코어는 그 항목으로 첫 그림을 정한다(DOM 을 읽은 뒤와 같은 값)
    if (!inst.started) {
      const src = propSource(props);
      all.forEach((/** @type {string} */ p) => { if (spec.parts[p]) inst.hint(p, key, src); });
    }
    const merged = inst.partBundle(all, key);
    // 만들어 넣는 부위가 지금 없어야 하면 그리지 않는다
    if (!merged) return null;
    const { attrs, style, on: chained } = merged;
    indeterminate.current = attrs.indeterminate === undefined ? undefined : attrs.indeterminate === true || attrs.indeterminate === "" || attrs.indeterminate === "true";

    const { as, children, style: userStyle, ...rest } = props;
    nativeRef.current = {};
    NATIVE_EVENTS.forEach(n => {
      // change 는 작성자 처리기를 가로채지 않는다. React 의 onChange 는 input 이라 작성자 것은 React 가 그대로 부른다
      const prop = n === "change" ? null : `on${n[0].toUpperCase()}${n.slice(1)}`;
      const mine = prop ? rest[prop] : undefined;
      if (!chained[n]) return;
      // 작성자 처리기(onCancel 등)는 연결 층이 직접 단 처리기 안에서 먼저 부른다. 기본 동작을 막았으면 코어 처리기는 부르지 않는다
      if (prop) delete rest[prop];
      // React 밖에서 온 사건(popover 의 toggle 등)으로 바뀐 상태는 React 가 다음 작업에서야 그린다. 그사이 다음 키가 오면
      // 초점 효과(열린 메뉴의 첫 항목)보다 키가 먼저 닿는다. 바로 그리고 효과까지 실행한다
      nativeRef.current[n] = (/** @type {Event} */ e) => {
        if (typeof mine === "function") mine(e);
        if (mine && e.defaultPrevented) return;
        const run = () => chained[n](e, infoOf(inst, e, /** @type {Element} */ (e.currentTarget)));
        if (syncing) run(); else flushSync(run);
      };
    });
    /** @type {Record<string, any>} */
    let out = {
      // 연결 속성(제목 id, 뿌리의 aria-labelledby)은 작성자 prop 보다 약하다
      ...normalizeAttrs(inst.links(all)),
      ...rest,
      ...normalizeAttrs(attrs),
      ...eventProps(inst, chained, rest, merged.capture),
      ref: mergeRefs(userRef, own, listen, nestedRef, keepEl)
    };
    // 코어가 읽는 속성(항목의 role·aria-checked, 꺼짐 …)을 작성자가 주면 그것이 원천이다. 코어 묶음이 덮지 않는다.
    // 모음에서 한 항목만 갖는 값(exclusive: 지금 쪽의 aria-current)은 한 항목에라도 주면 모음 전체를 작성자가 맡는다.
    // 라우터는 지금 항목에만 값을 주고(나머지 undefined) 코어의 고르기·맞추기가 다른 항목에 표시를 더하면 두 곳에 남기 때문이다
    inst.inputs(all).forEach((/** @type {string} */ a) => {
      const name = PROP_NAME[a] || a;
      const given = rest[name] !== undefined;
      if (given && inst.noteAuthored(names[0], a)) queueMicrotask(() => { if (!inst.dead) inst.relink(); });
      if (!given && !inst.isAuthored(names[0], a)) return;
      out[name] = given ? rest[name] : undefined;
      // 같은 뜻의 상태 data-*(aria-current ↔ data-current)도 작성자 값을 따른다(상태 사전: 둘은 늘 함께 바뀐다)
      const pair = a.startsWith("aria-") ? `data-${a.slice(5)}` : "";
      if (pair && Object.prototype.hasOwnProperty.call(out, pair)) {
        const v = given ? rest[name] : undefined;
        out[pair] = v !== undefined && v !== null && v !== false && v !== "false" ? "" : undefined;
      }
    });
    // 코어가 value 를 주는 칸(파일 칸은 늘 "")에 작성자 onChange 가 없으면 React 가 「읽기 전용 칸」으로 경고한다.
    // 코어의 change 는 요소에 직접 달고(NATIVE_EVENTS), 값은 코어가 다시 그리므로 빈 처리기를 둔다. 입력 부품 묶음(0.2 7단계 input)
    if (out.value !== undefined && !out.onChange && !out.readOnly) out.onChange = noop;
    // aria-invalid 는 작성자·코어 어느 쪽이라도 "true" 면 "true" 다(dom/attr-merge.js, 모든 연결 층이 같은 규칙)
    out = keepAuthorTrue(out, rest);
    const s = normalizeStyle(style);
    if (s || userStyle) out.style = { ...(userStyle || {}), ...(s || {}) };
    // 모음 부위는 항목 열쇠로 자식을 받는다(계약 변경 0.2 7단계 nav)
    const kids = inst.view().children(names[0], main.many ? key : undefined);
    const Tag = as || main.tag || (main.generate && main.generate.tag) || "div";
    const el = kids !== undefined ? h(Tag, out, ...kids.map((/** @type {VNode | string} */ c, /** @type {number} */ i) => renderVNode(inst, c, i))) : h(Tag, out, children);
    const extra = main.many ? eachNodes(inst, names[0], key) : [];
    if (toBody) return bodyEl ? createPortal(el, bodyEl) : null;
    if (movable) {
      const anchor = h("span", { key: "anchor", ref: anchorRef, hidden: true, "data-cherrie-anchor": "", style: { display: "none" } });
      const placed = holder && client ? createPortal(extra.length ? h(React.Fragment, null, el, ...extra) : el, holder, "placed") : h(React.Fragment, { key: "placed" }, el, ...extra);
      return h(React.Fragment, null, anchor, placed);
    }
    return extra.length ? h(React.Fragment, null, el, ...extra) : el;
  }

  /** 부위 컴포넌트: 부위 이름의 낙타 대문자 → forwardRef 컴포넌트 */
  const partComponents = Object.fromEntries(Object.keys(spec.parts).map(name => {
    const P = React.forwardRef((/** @type {Record<string, unknown>} */ props, ref) => usePart([name], props, ref));
    P.displayName = `${display}.${pascal(name)}`;
    if (AHEAD.includes(name)) aheadTypes.set(P, name);
    return [pascal(name), P];
  }));
  /** 부위 이름을 직접 주는 부위 컴포넌트. part 에 여럿을 주면 한 요소가 그 부위를 모두 맡는다 */
  const Part = React.forwardRef((/** @type {Record<string, unknown>} */ props, ref) => {
    const { part, ...rest } = props;
    // part: 부위 이름 하나나 그 목록
    return usePart(/** @type {string[]} */ (Array.isArray(part) ? part : [part]), rest, ref);
  });
  Part.displayName = `${display}.Part`;

  /** 만들어 넣는 부위의 자리 후보가 위에 있음을 아래 후보에게 알린다(부위 → 위 후보의 가장 앞선 순위) */
  const ScopeCtx = React.createContext(/** @type {Record<string, number>} */ ({}));
  /**
   * 생성 부품용: 이 부위가 맡는 자리 후보의 순위를 아래로 알린다. 아래에 더 뒤 순위의 후보(입력 칸 옆의 숨은 칸)가 있으면 그리지 않는다
   * @param {{ ranks: Record<string, number>, children?: React.ReactNode }} props
   */
  function Scope({ ranks, children }) {
    const up = React.useContext(ScopeCtx);
    const key = JSON.stringify(ranks);
    const value = React.useMemo(() => {
      /** @type {Record<string, number>} */
      const out = { ...up };
      Object.entries(ranks).forEach(([p, r]) => { out[p] = out[p] === undefined ? r : Math.min(out[p], r); });
      return out;
    }, [up, key]);
    return h(ScopeCtx.Provider, { value }, children);
  }
  /**
   * 생성 부품용: 만들어 넣는 부위(숨은 칸, 돌아가기 단추)의 자리 후보 하나. 코어 generate 의 자리(near·up)와 fallback 을 차례로 순위로 받는다.
   * 순위가 가장 앞선 후보 하나만 그린다. 위에 앞선 후보가 있으면 처음 그리기(서버 포함)부터 그리지 않고,
   * 아래에서 나중에 붙은 앞선 후보(머리 안의 자리)가 있으면 붙은 뒤 비킨다
   * @param {{ part: string, rank: number, render: React.ElementType }} props
   */
  function Slot({ part, rank, render }) {
    const ctx = React.useContext(Ctx);
    const up = React.useContext(ScopeCtx);
    const id = React.useId();
    const [, force] = React.useReducer(x => x + 1, 0);
    const inst = ctx && ctx.inst;
    useIso(() => (inst ? inst.claim(part, id, rank, force) : undefined), [inst, part, id, rank]);
    if (!inst) return null;
    if (up[part] !== undefined && up[part] < rank) return null;
    const best = inst.bestClaim(part);
    if (best !== undefined && best < rank) return null;
    return h(render);
  }
  /** 명령형 API(open, close, setOptions…) */
  const useApi = () => {
    const ctx = React.useContext(Ctx);
    return ctx ? ctx.machine.api : null;
  };
  /**
   * 생성 부품용: 부위 컴포넌트를 감싼 컴포넌트를 그 부위로 알린다. 미리 훑을 때(명세의 ahead) 감싼 컴포넌트의 prop 을 그 부위의 것으로 읽는다
   * @param {object} wrapper @param {string} part
   */
  function alias(wrapper, part) { if (AHEAD.includes(part)) aheadTypes.set(wrapper, part); }
  // 붙는 순서: 부위 컴포넌트, Part, Scope, Slot, useApi, alias, spec. 타입은 명세의 타입 인자에서 나온다(types.d.ts 의 HeadlessComponent)
  return /** @type {import("./types.js").HeadlessComponent<A, E, PT, O, C>} */ (Object.assign(Provider, partComponents, { Part, Scope, Slot, useApi, alias, spec }));
}
