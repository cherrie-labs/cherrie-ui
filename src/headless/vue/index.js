/* Cherrie 헤드리스 Vue 연결 층(증명판). React 연결 층과 같이 부품 명세 하나로 공급자와 부위 컴포넌트를 만든다. 부품별 코드는 없다.
   부위 등록·문서 다시 읽기·제어 값·효과 실행은 React 와 같은 공통 인스턴스(../dom/instance.js)가 맡고, 여기서는 Vue 의 일만 한다.
   1. 구독: 상태를 shallowRef 에 담아 다시 그리고, 그린 뒤(flush: "post") 인스턴스를 맞춘다.
   2. 이름 바꾸기: 표준 이벤트 이름 → on<이름>(Vue 는 요소에 직접 단다), 참 → "" , 거짓·null → null(속성을 뺀다).
   3. 요소 참조: 부위 컴포넌트의 ref 함수로 요소를 등록한다.
   제어 값은 v-model:<이름>(update:<이름> 사건)으로 받는다. Vue 3.5 이상(useId). */

import { defineComponent, h, inject, provide, shallowRef, watch, onMounted, onBeforeUnmount, onUpdated, useId } from "vue";
import { createInstance, infoOf, pascal } from "../dom/instance.js";
import { privateShared } from "../core/machine.js";

/** @typedef {import("../core/contract").ComponentSpec} ComponentSpec */

const SHARED = Symbol("cherrie-shared");
const defaultShared = privateShared();

/** 공유 저장소의 경계(React 의 CherrieRoot 와 같다) */
export const CherrieRoot = defineComponent({
  name: "CherrieRoot",
  setup(_, { slots }) {
    provide(SHARED, privateShared());
    return () => (slots.default ? slots.default() : null);
  }
});

/** 묶음의 속성 → Vue 속성. undefined 는 넣지 않는다(작성자 값을 둔다). 참은 "", 거짓·null 은 null(뺀다) */
export function normalizeAttrs(attrs) {
  /** @type {Record<string, any>} */
  const out = {};
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v === undefined) return;
    out[k] = v === true ? "" : v === false || v === null ? null : typeof v === "number" ? String(v) : v;
  });
  return out;
}

/** 표준 이벤트 이름의 처리기 → Vue on<이름>. 작성자 처리기를 먼저 부르고, 작성자가 기본 동작을 막았으면 코어 처리기는 건너뛴다 */
function eventProps(inst, on, user) {
  /** @type {Record<string, Function>} */
  const out = {};
  Object.entries(on || {}).forEach(([name, fn]) => {
    const prop = `on${name[0].toUpperCase()}${name.slice(1)}`;
    const mine = user && user[prop];
    out[prop] = e => {
      if (typeof mine === "function") mine(e);
      if (e.defaultPrevented && mine) return;
      fn(e, infoOf(inst, e, e.currentTarget));
    };
  });
  return out;
}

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
 * @param {{ decorate?: (args: any) => any, displayName?: string }} [opts]
 */
export function createComponent(spec, opts = {}) {
  const CTX = Symbol(`cherrie-${spec.name}`);
  const display = opts.displayName || pascal(spec.name);

  const Provider = defineComponent({
    name: display,
    inheritAttrs: false,
    setup(_, { attrs, slots }) {
      const idBase = `cherrie-${useId().replace(/[^A-Za-z0-9_-]/g, "")}`;
      const inst = createInstance(spec, {
        idBase, props: attrs, decorate: opts.decorate, shared: inject(SHARED, defaultShared),
        changeProp: k => `onUpdate:${k}`
      });
      const state = shallowRef(inst.machine.getState());
      let stop = inst.sub(() => { state.value = inst.snap(); });
      let disconnect = () => {};
      onMounted(() => {
        disconnect = inst.machine.connect();
        inst.committed = state.value;
        inst.sync();
      });
      // 다시 그린 뒤: 그린 상태를 적고 문서와 맞춘 뒤 효과를 실행한다
      watch(state, v => { inst.committed = v; inst.sync(); }, { flush: "post" });
      onBeforeUnmount(() => { stop(); disconnect(); inst.kill(); });
      provide(CTX, { inst, state });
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
      const { inst, state } = ctx;
      const key = useId();
      const main = spec.parts[names[0]];
      const all = names.concat(main.also || []).filter((n, i, a) => a.indexOf(n) === i);
      const own = el => all.forEach(p => inst.register(p, key, el));
      onMounted(() => inst.markDirty());
      onUpdated(() => inst.markDirty());
      onBeforeUnmount(() => { own(null); inst.markDirty(); });
      return () => {
        void state.value; // 상태가 바뀌면 다시 그린다
        const merged = inst.partBundle(all, key);
        if (!merged) return null;
        const { style: userStyle, ...rest } = attrs;
        /** @type {Record<string, any>} */
        const out = { ...rest, ...normalizeAttrs(merged.attrs), ...eventProps(inst, merged.on, rest), ref: own };
        if (Object.keys(merged.style).length || userStyle) out.style = [userStyle, merged.style];
        const tag = props.as || main.tag || (main.generate && main.generate.tag) || "div";
        const kids = inst.machine.children(names[0]);
        if (kids !== undefined) return h(tag, out, kids.map((c, i) => renderVNode(inst, c, i)));
        return h(tag, out, slots.default ? slots.default() : undefined);
      };
    }
  });

  /** @type {any} */
  const Comp = Provider;
  Object.keys(spec.parts).forEach(name => { Comp[pascal(name)] = makePart([name]); });
  Comp.spec = spec;
  return Comp;
}
