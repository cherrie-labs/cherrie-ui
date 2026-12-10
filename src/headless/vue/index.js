/* Cherrie 헤드리스 Vue 연결 층(증명판). React 연결 층과 같이 부품 명세 하나로 공급자와 부위 컴포넌트를 만든다. 부품별 코드는 없다.
   부위 등록·문서 다시 읽기·제어 값·효과 실행은 React 와 같은 공통 인스턴스(../dom/instance.js)가 맡고, 여기서는 Vue 의 일만 한다.
   1. 구독: 상태를 shallowRef 에 담아 다시 그리고, 그린 뒤(flush: "post") 인스턴스를 맞춘다.
   2. 이름 바꾸기: 표준 이벤트 이름 → on<이름>(Vue 는 요소에 직접 단다), 참 → "" , 거짓·null → null(속성을 뺀다).
   3. 요소 참조: 부위 컴포넌트의 ref 함수로 요소를 등록한다.
   제어 값은 v-model:<이름>(update:<이름> 사건)으로 받는다. Vue 3.5 이상(useId). */

import { defineComponent, h, Teleport, inject, provide, shallowRef, ref, computed, watch, onMounted, onBeforeUnmount, onUpdated, useId } from "vue";
import { createInstance, infoOf, pascal } from "../dom/instance.js";
import { keepAuthorTrue } from "../dom/attr-merge.js";
import { attachNested } from "../dom/nested.js";
import { makeHolder, placeHolder, dropHolder } from "../dom/move.js";
import { privateShared } from "../core/machine.js";

/** @typedef {import("../core/contract").ComponentSpec} ComponentSpec */
/** @typedef {import("../core/contract").PropBundle} PropBundle */
/** @typedef {import("../core/contract").VNode} VNode */
/** @typedef {ReturnType<typeof createInstance>} Inst */

const SHARED = Symbol("cherrie-shared");
const defaultShared = { shared: privateShared(), idPrefix: "" };

/** 공유 저장소의 경계(React 의 CherrieRoot 와 같다). idPrefix 는 부위 id 앞에 붙는다(앱을 여럿 띄울 때 섬마다 다르게) */
export const CherrieRoot = defineComponent({
  name: "CherrieRoot",
  props: { idPrefix: { type: String, default: "" } },
  setup(props, { slots }) {
    provide(SHARED, { shared: privateShared(), idPrefix: props.idPrefix.replace(/[^A-Za-z0-9_-]/g, "") });
    return () => (slots.default ? slots.default() : null);
  }
});

/** 묶음의 속성 → Vue 속성. undefined 는 넣지 않는다(작성자 값을 둔다). 참은 "", 거짓·null 은 null(뺀다)
 * @param {Record<string, unknown> | undefined} attrs */
export function normalizeAttrs(attrs) {
  /** @type {Record<string, any>} */
  const out = {};
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v === undefined) return;
    out[k] = v === true ? "" : v === false || v === null ? null : typeof v === "number" ? String(v) : v;
  });
  return out;
}

const kebab = (/** @type {string} */ k) => k.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`);

/**
 * 공급자가 받은 속성(선언하지 않은 속성이라 Vue 가 이름을 바꾸지 않는다)을 명세의 이름과 값으로 읽는 보기.
 * - 이름: 낙타(defaultOpen)로 물으면 템플릿의 케밥(default-open)도 찾는다
 * - 값: 참·거짓인 이름(제어 값 type "boolean" 과 그 default, 참·거짓 옵션)의 값 없는 속성("")은 참
 * - 처리기: 같은 이름의 처리기 배열(v-model 과 @update 를 함께 쓴 경우)은 모두 부르는 함수 하나로
 * 명세 자료에서 정하므로 부품 이름으로 갈라지지 않는다
 * @param {ComponentSpec} spec @param {Record<string, any>} attrs
 */
export function specProps(spec, attrs) {
  /** @type {Set<string>} */
  const bools = new Set();
  Object.entries(spec.controls || {}).forEach(([k, c]) => {
    if (c.type === "boolean") { bools.add(k); bools.add(`default${pascal(k)}`); }
  });
  Object.entries(spec.options || {}).forEach(([k, rs]) => {
    if (rs.present || rs.equals !== undefined || rs.any || ["disabled", "readOnly"].includes(/** @type {string} */ (rs.prop))) bools.add(k);
  });
  const read = (/** @type {string} */ k) => (k in attrs ? attrs[k] : attrs[kebab(k)]);
  return new Proxy({}, {
    get(_, k) {
      if (typeof k !== "string") return undefined;
      const v = read(k);
      // 같은 사건에 처리기가 여럿이면(v-model:open 과 @update:open) Vue 는 배열로 준다. 차례로 모두 부른다
      if (Array.isArray(v) && /^on[A-Z]/.test(k)) return (/** @type {unknown[]} */ ...args) => v.forEach(fn => typeof fn === "function" && fn(...args));
      return v === "" && bools.has(k) ? true : v;
    },
    has(_, k) { return typeof k === "string" && read(k) !== undefined; }
  });
}

/**
 * 표준 이벤트 이름의 처리기 → Vue on<이름>. 작성자 처리기를 먼저 부르고, 작성자가 기본 동작을 막았으면 코어 처리기는 건너뛴다
 * @param {Inst} inst
 * @param {PropBundle["on"] | undefined} on
 * @param {Record<string, unknown> | null | undefined} user
 * @param {Array<import("../core/contract").EventName> | undefined} [capture]
 */
function eventProps(inst, on, user, capture) {
  /** @type {Record<string, Function>} */
  const out = {};
  Object.entries(on || {}).forEach(([name, fn]) => {
    // 잡기 단계(PropBundle.capture)는 Vue 의 onSubmitCapture 꼴(React 연결 층과 같다). 계약 변경(0.2 7단계 input)
    const base = `on${name[0].toUpperCase()}${name.slice(1)}`;
    const prop = capture && capture.includes(/** @type {import("../core/contract").EventName} */ (name)) ? `${base}Capture` : base;
    const mine = user && user[prop];
    out[prop] = (/** @type {Event} */ e) => {
      if (typeof mine === "function") mine(e);
      if (e.defaultPrevented && mine) return;
      fn(e, infoOf(inst, e, /** @type {Element} */ (e.currentTarget)));
    };
  });
  return out;
}

/** 코어가 낸 VNode 를 Vue 요소로(React 연결 층과 같다)
 * @param {Inst} inst @param {VNode | string} vn @param {number} i @returns {import("vue").VNode | string} */
function renderVNode(inst, vn, i) {
  if (typeof vn === "string") return vn;
  const attrs = vn.attrs || {};
  /** @type {Record<string, any>} */
  const props = { key: vn.key !== undefined ? vn.key : `#${i}:${vn.tag}`, ...normalizeAttrs(attrs), ...eventProps(inst, vn.on, null) };
  if (vn.style) props.style = vn.style;
  const d = inst.decorate ? inst.decorate({ component: inst.spec.name, part: attrs["data-cherrie-part"] || "", tag: vn.tag, attrs }) : null;
  if (d && d.className) props.class = d.className;
  if (d && d.attrs) Object.assign(props, normalizeAttrs(d.attrs));
  if (vn.children === undefined) {
    if (d && d.html) props.innerHTML = d.html;
    return h(vn.tag, props);
  }
  return h(vn.tag, props, vn.children.map((c, j) => renderVNode(inst, c, j)));
}

/**
 * @param {ComponentSpec} spec
 * @param {{ decorate?: (args: any) => any, decorateElement?: (args: { component: string, part: string, element: Element }) => void, displayName?: string }} [opts]
 *   decorateElement: 중첩 부품(명세의 nested)이 만들어 넣는 요소에 디자인을 적는 바닐라 꼴 갈고리(디자인 묶음의 createDecorator())
 */
export function createComponent(spec, opts = {}) {
  /** 공급자가 부위에 나눠 주는 것 */
  const CTX = /** @type {import("vue").InjectionKey<{ inst: Inst, state: import("vue").ShallowRef<unknown>, rev: import("vue").Ref<number> }>} */ (Symbol(`cherrie-${spec.name}`));
  const display = opts.displayName || pascal(spec.name);
  // 모음 부위 → 그 항목마다 만들어 넣는 부위들(generate.each). 항목 요소 바로 뒤에 그린다(React 연결 층과 같다). 계약 변경(0.2 7단계 input)
  /** @type {Record<string, string[]>} */
  /** @type {Record<string, string[]>} */
  const EACH = {};
  Object.entries(spec.parts).forEach(([n, ps]) => { if (ps.generate && ps.generate.each) (EACH[ps.generate.each] = EACH[ps.generate.each] || []).push(n); });
  const eachNodes = (/** @type {Inst} */ inst, /** @type {string} */ part, /** @type {string} */ key) => (EACH[part] || []).map(name => {
    const b = inst.machine.props(name, key);
    if (!b) return null;
    const g = /** @type {import("../core/contract").GenerateSpec} */ (spec.parts[name].generate);
    return renderVNode(inst, { tag: g.tag || "div", key: `${name}:${key}`, attrs: { "data-cherrie-part": name, ...b.attrs }, style: b.style, on: b.on, children: inst.machine.children(name, key) }, 0);
  }).filter(Boolean);

  const Provider = defineComponent({
    name: display,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      const { shared, idPrefix } = inject(SHARED, defaultShared);
      const idBase = `cherrie-${idPrefix ? `${idPrefix}-` : ""}${useId().replace(/[^A-Za-z0-9_-]/g, "")}`;
      const inst = createInstance(spec, {
        idBase, props: specProps(spec, attrs), decorate: opts.decorate, shared,
        changeProp: k => `onUpdate:${k}`
      });
      const state = shallowRef(inst.machine.getState());
      // 제목처럼 뿌리가 id 로 가리키는 부위가 붙거나 떨어지면 부위를 다시 그린다
      const rev = ref(0);
      inst.relink = () => { rev.value++; };
      let stop = inst.sub(() => { state.value = inst.snap(); });
      let disconnect = () => {};
      onMounted(() => {
        // 붙기 전에 제어 값을 맞추고 붙을 때의 알림을 한 번으로 거르는 dom/instance.js 의 connect(React 와 같다)
        disconnect = inst.connect();
        inst.committed = state.value;
        inst.sync();
      });
      // 다시 그린 뒤: 그린 상태를 적고 문서와 맞춘 뒤 효과를 실행한다
      watch(state, v => { inst.committed = v; inst.sync(); }, { flush: "post" });
      onBeforeUnmount(() => { stop(); disconnect(); inst.kill(); });
      provide(CTX, { inst, state, rev });
      const api = attrs.apiRef;
      if (typeof api === "function") onMounted(() => api(inst.machine.api));
      return () => (slots.default ? slots.default() : null);
    }
  });

  /** @param {string[]} names */
  const makePart = names => defineComponent({
    name: `${display}${names.map(pascal).join("")}`,
    inheritAttrs: false,
    props: { as: { type: String, default: undefined } },
    setup(props, { attrs, slots }) {
      const ctx = inject(CTX, null);
      if (!ctx) throw new Error(`Cherrie: <${display}.${pascal(names[0])}> 는 <${display}> 안에서 쓴다`);
      const { inst, state, rev } = ctx;
      const key = useId();
      const main = spec.parts[names[0]];
      const all = names.concat(main.also || []).filter((n, i, a) => a.indexOf(n) === i);
      // 중첩 부품: VNode 내용을 그리는 부위 요소 안의 data-cherrie="<이름>"(명세의 nested)을 바닐라와 같은 규칙으로 붙인다. 계약 「중첩 부품」
      const { shared } = inject(SHARED, defaultShared);
      /** @type {Element | null} */
      let host = null;
      let detach = () => {};
      const own = (/** @type {Element | null} */ el) => {
        all.forEach(p => inst.register(p, key, el));
        if (el === host || !(spec.nested && spec.nested.length)) return;
        detach(); detach = () => {};
        host = el;
        if (el && inst.machine.children(names[0]) !== undefined) detach = attachNested(el, spec.nested, { shared, decorate: opts.decorateElement });
      };
      // 옮길 수 있는 부위(PartSpec.movable): 연결 층이 가진 그릇(holder)에 Teleport 로 그리고, 제자리에는 숨은 표시(anchor)만 둔다.
      // 효과 move 는 요소 대신 그릇을 옮기므로 Vue 가 쥔 요소의 자리는 바뀌지 않는다. Teleport 대상이 늘 같은 그릇이라 옮겨도 다시 붙지 않는다.
      // 계약 변경(0.2 7단계 FilterBar 반대 검토)
      const holder = main.movable && typeof document !== "undefined" ? makeHolder(document) : null;
      const anchor = ref(/** @type {Element | null} */ (null));
      onMounted(() => { if (holder) placeHolder(holder, anchor.value); inst.markDirty(); });
      onUpdated(() => inst.markDirty());
      onBeforeUnmount(() => { detach(); own(null); if (holder) dropHolder(holder); inst.markDirty(); });
      return () => {
        void state.value; // 상태가 바뀌면 다시 그린다
        void rev.value;
        const merged = inst.partBundle(all, key);
        if (!merged) return null;
        const { style: userStyle, ...rest } = attrs;
        /** @type {Record<string, any>} */
        let out = {
          // 연결 속성(제목 id, 뿌리의 aria-labelledby)은 작성자 속성보다 약하다
          ...normalizeAttrs(inst.links(all)),
          ...rest, ...normalizeAttrs(merged.attrs), ...eventProps(inst, merged.on, rest, merged.capture), ref: own
        };
        // 코어가 읽는 속성(항목의 role·aria-checked 등)을 작성자가 주면 그것이 원천이다
        inst.inputs(all).forEach((/** @type {string} */ a) => { if (rest[a] !== undefined) out[a] = rest[a]; });
        // aria-invalid 는 작성자·코어 어느 쪽이라도 "true" 면 "true" 다(dom/attr-merge.js, 모든 연결 층이 같은 규칙)
        out = keepAuthorTrue(out, rest);
        if (Object.keys(merged.style).length || userStyle) out.style = [userStyle, merged.style];
        const tag = props.as || main.tag || (main.generate && main.generate.tag) || "div";
        const kids = inst.view().children(names[0], main.many ? key : undefined);
        const el = kids !== undefined ? h(tag, out, kids.map((/** @type {VNode | string} */ c, /** @type {number} */ i) => renderVNode(inst, c, i))) : h(tag, out, slots.default ? slots.default() : undefined);
        const extra = main.many ? eachNodes(inst, names[0], key) : [];
        // body 에 만드는 부위(generate.where = "body", 뿌리의 CSS 를 물려받지 않는 시트)는 body 로 옮겨 그린다. 계약 변경(0.2 7단계 FilterBar)
        if (main.generate && main.generate.where === "body") return h(Teleport, { to: "body" }, [el]);
        if (holder) return [h("span", { ref: anchor, hidden: "", "data-cherrie-anchor": "", style: { display: "none" } }), h(Teleport, { to: holder }, [el, ...extra])];
        return extra.length ? [el, ...extra] : el;
      };
    }
  });

  /** @type {any} */
  const Comp = Provider;
  Object.keys(spec.parts).forEach(name => { Comp[pascal(name)] = makePart([name]); });

  /** 만들어 넣는 부위의 자리 후보 순위를 아래로 알린다(React 의 Scope 와 같다) */
  const SCOPE = /** @type {import("vue").InjectionKey<import("vue").ComputedRef<Record<string, number>>>} */ (Symbol(`cherrie-${spec.name}-scope`));
  Comp.Scope = defineComponent({
    name: `${display}Scope`,
    props: { ranks: { type: Object, required: true } },
    setup(props, { slots }) {
      const up = inject(SCOPE, computed(() => ({})));
      provide(SCOPE, computed(() => {
        /** @type {Record<string, number>} */
        const out = { ...up.value };
        Object.entries(props.ranks).forEach(([p, r]) => { out[p] = out[p] === undefined ? r : Math.min(out[p], r); });
        return out;
      }));
      return () => (slots.default ? slots.default() : null);
    }
  });
  /** 만들어 넣는 부위의 자리 후보 하나. 가장 앞선 후보 하나만 그린다(React 의 Slot 과 같다) */
  Comp.Slot = defineComponent({
    name: `${display}Slot`,
    props: { part: { type: String, required: true }, rank: { type: Number, required: true }, render: { type: Object, required: true } },
    setup(props) {
      const ctx = inject(CTX, null);
      const up = inject(SCOPE, computed(() => /** @type {Record<string, number>} */ ({})));
      const tick = ref(0);
      const id = useId();
      let off = () => {};
      onMounted(() => { if (ctx) off = ctx.inst.claim(props.part, id, props.rank, () => { tick.value++; }); });
      onBeforeUnmount(() => off());
      return () => {
        void tick.value;
        if (!ctx) return null;
        const above = up.value[props.part];
        if (above !== undefined && above < props.rank) return null;
        const best = ctx.inst.bestClaim(props.part);
        if (best !== undefined && best < props.rank) return null;
        return h(props.render);
      };
    }
  });
  Comp.spec = spec;
  return Comp;
}
