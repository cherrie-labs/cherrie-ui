/* 연결 층 공통 인스턴스 — 상태 기계 하나와 그 부위 요소 등록부, 효과 실행기를 묶는다. 프레임워크를 모르고 부품도 모른다.
   요소를 직접 그리는 연결 층(React, Vue …)이 같이 쓴다. 연결 층은 그리기·이름 바꾸기만 하고, 아래 일은 여기서 한다.
   - 부위 요소 등록과 Ref → 요소 바꾸기(효과 실행기에 넘긴다)
   - 그린 뒤 문서에서 항목·옵션·뿌리 이름을 다시 읽어 달라졌으면 코어에 알리기($items, $options, $label)
   - 제어 값(명세의 controls) 맞추기와 바뀜 알리기
   - 효과 실행. cherrie-<부품>:<사건> 을 공급자의 on<사건> prop 으로도 부르기 */

import { createEffectRunner } from "./effects.js";
import { readValue, labelOf } from "../vanilla/find.js";

/** @typedef {import("../core/contract").ComponentSpec} ComponentSpec */
/** @typedef {import("../core/contract").Ref} Ref */

export const pascal = s => s.replace(/(^|[-_:])([a-z])/g, (_, __, c) => c.toUpperCase());


/**
 * 연결 층 하나(React, Vue …)가 공급자마다 하나씩 만든다. 프레임워크를 모른다.
 * @param {ComponentSpec} spec
 * @param {{
 *   idBase: string,
 *   props: Record<string, any>,
 *   decorate?: (args: any) => any,
 *   shared?: <T>(key: string, make: () => T) => T,
 *   changeProp?: (control: string) => string,
 * }} o  props 는 공급자가 받은 값(옵션·제어 값·on<사건>). 연결 층이 그릴 때마다 inst.props 를 바꿔 넣는다.
 *        shared 는 연결 층 하나가 나눠 주는 공유 저장소(MachineInit.shared, 서랍 쌓임).
 *        changeProp 은 제어 값이 바뀌었을 때 부를 prop 이름(React onOpenChange, Vue onUpdate:open)
 */
export function createInstance(spec, { idBase, props, decorate, shared, changeProp = k => `on${pascal(k)}Change` }) {
  const parts = spec.parts;
  /** @type {Map<string, Element>} */
  const els = new Map();
  /** @type {Map<string, Map<string, Element>>} */
  const many = new Map();
  /** @type {WeakMap<Element, string[]>} */
  const partOf = new WeakMap();

  const inst = {
    spec, idBase, decorate,
    props,
    els, many, partOf,
    /** @type {any} */ machine: null,
    /** @type {any} */ runner: null,
    dead: false,
    dirty: false,
    scheduled: false,
    started: false,
    lastItems: new Map(),
    lastOptions: "",
    lastLabel: "",
    /** @type {Record<string, unknown>} 마지막으로 알린 제어 값 */
    reported: {},
    committed: /** @type {unknown} */ (undefined),
    /** @type {(cb: () => void) => () => void} */ sub: () => () => {},
    /** @type {() => unknown} */ snap: () => undefined
  };

  const rootEl = () => els.get("root") || null;

  /** 모음 부위의 요소: 문서 순서대로(등록 순서가 아니다. 나중에 끼어든 항목도 제자리에 선다) */
  function manyEls(part) {
    const list = [...(many.get(part) || new Map()).values()];
    return list.sort((a, b) => (a === b ? 0 : a.compareDocumentPosition(b) & 4 ? -1 : 1));
  }
  function keyOfEl(part, el) {
    for (const [k, v] of many.get(part) || []) if (v === el) return k;
    return undefined;
  }

  /** @param {Ref} r */
  function resolve(r) {
    const ps = parts[r.$part];
    if (ps && ps.many) {
      if (r.key === undefined) return manyEls(r.$part);
      return (many.get(r.$part) || new Map()).get(r.key) || null;
    }
    let el = els.get(r.$part) || null;
    // 그리지 않은 부위가 찾기 목록에 「뿌리 자신」을 두면 뿌리로 본다(상자가 없는 대화상자는 뿌리가 상자)
    if (!el && ps && (ps.find || []).some(f => "self" in f)) el = rootEl();
    if (r.key === undefined) return el;
    const host = el || rootEl();
    return host ? host.ownerDocument.getElementById(r.key) : null;
  }

  /** 옵션: 공급자 prop 이 먼저, 없으면 문서에서 명세의 읽기로(바닐라와 같은 규칙) */
  function readOptions(fromDom) {
    /** @type {Record<string, unknown>} */
    const out = {};
    Object.entries(spec.options || {}).forEach(([k, rs]) => {
      // 제어 값과 이름이 같은 옵션(Dialog 의 open)은 prop 이 아니라 문서(브라우저의 실제 열림)에서만 읽는다. prop 은 제어 값이다
      if (!(spec.controls && k in spec.controls) && inst.props[k] !== undefined) { out[k] = inst.props[k]; return; }
      out[k] = fromDom && rootEl()
        ? readValue(rs, rootEl(), p => (parts[p] && parts[p].many ? manyEls(p)[0] || null : resolve({ $part: p })))
        : rs.default;
    });
    return out;
  }

  function readItems(part) {
    const ps = parts[part];
    return manyEls(part).map(el => {
      /** @type {Record<string, unknown>} */
      const item = { key: keyOfEl(part, el) };
      Object.entries(ps.read || {}).forEach(([field, rs]) => { item[field] = readValue(rs, el, () => el); });
      return item;
    });
  }

  function ids() {
    /** @type {Record<string, string>} */
    const out = {};
    Object.keys(parts).forEach(p => { out[p] = `${idBase}-${p}`; });
    return { ...out, ...(inst.props.ids || {}) };
  }

  function makeMachine() {
    const options = readOptions(false);
    inst.lastOptions = JSON.stringify(options);
    inst.lastItems = new Map();
    inst.lastLabel = inst.props["aria-label"] || "";
    inst.machine = spec.create({ name: spec.name, options, ids: ids(), items: {}, label: inst.lastLabel, idBase, shared });
    inst.runner = null;
    inst.reported = {};
    Object.entries(spec.controls || {}).forEach(([k, c]) => { inst.reported[k] = c.get(inst.machine.getState()); });
    inst.started = false;
    inst.dead = false;
    // 기계가 바뀌면 구독 함수도 새로 만든다(useSyncExternalStore 가 다시 구독하게)
    const m = inst.machine;
    inst.sub = cb => m.subscribe(() => {
      cb();
      // 상태는 그대로고 효과만 쌓였으면 다시 그려지지 않는다. 그 효과는 지금 실행한다
      if (m.getState() === inst.committed) flush();
    });
    inst.snap = () => m.getState();
  }

  function runner() {
    if (!inst.runner) inst.runner = createEffectRunner({ resolve, send: e => inst.machine.send(e) });
    return inst.runner;
  }

  /** 효과 실행. emit 의 cherrie-<이름>:<사건> 은 공급자의 on<사건> prop 으로도 부른다(이름에서 기계적으로) */
  function flush() {
    if (inst.dead || typeof document === "undefined") return;
    const fx = inst.machine.takeEffects();
    if (!fx.length) return;
    const prefix = `cherrie-${spec.name}:`;
    /** @type {Array<() => void>} */
    const offs = [];
    fx.forEach(f => {
      if (f.type !== "emit" || !f.name.startsWith(prefix)) return;
      const handler = inst.props[`on${pascal(f.name.slice(prefix.length))}`];
      if (typeof handler !== "function") return;
      const t = resolve(f.target);
      const el = Array.isArray(t) ? t[0] : t;
      if (!el) return;
      const fn = e => handler(e.detail, e);
      el.addEventListener(f.name, fn);
      offs.push(() => el.removeEventListener(f.name, fn));
    });
    try { runner().run(fx); } finally { offs.forEach(off => off()); }
  }

  /** 그린 뒤: 항목·옵션·이름을 문서에서 다시 읽어 달라졌으면 코어에 알리고, 제어 값을 맞추고, 효과를 실행한다 */
  function sync() {
    inst.dirty = false;
    if (inst.dead || !rootEl()) { flush(); return; }
    const m = inst.machine;
    Object.entries(parts).forEach(([name, ps]) => {
      if (!ps.many) return;
      const items = readItems(name);
      const sig = JSON.stringify(items);
      if (sig === (inst.lastItems.get(name) ?? "[]")) return;
      inst.lastItems.set(name, sig);
      m.send({ type: "$items", part: name, items });
    });
    const label = labelOf(rootEl()) || "";
    if (label !== inst.lastLabel) { inst.lastLabel = label; m.send({ type: "$label", label }); }
    syncControls();
    flush();
    // 옵션은 효과를 다 실행한 뒤에 읽는다. 브라우저 상태가 원천인 옵션(<dialog> 의 open)은 효과(showModal·close)가 바꾸므로,
    // 효과 전에 읽으면 닫는 중의 옛 열림을 「앱이 다시 열었다」로 잘못 읽는다. 여기서 낸 효과는 상태가 바뀌어 다시 그릴 때 실행된다
    const options = readOptions(true);
    const osig = JSON.stringify(options);
    if (osig !== inst.lastOptions) { inst.lastOptions = osig; m.send({ type: "$options", options }); }
  }

  function syncControls() {
    const m = inst.machine;
    Object.entries(spec.controls || {}).forEach(([k, c]) => {
      const cur = c.get(m.getState());
      const wanted = inst.props[k];
      if (!inst.started) {
        // 처음 붙을 때: 제어 값이나 기본값(default<이름>)이 지금과 다르면 맞춘다
        const first = wanted !== undefined ? wanted : inst.props[`default${pascal(k)}`];
        if (first !== undefined && first !== cur) m.send(c.set(first));
        inst.reported[k] = c.get(m.getState());
        return;
      }
      if (cur !== inst.reported[k]) {
        inst.reported[k] = cur;
        const onChange = inst.props[changeProp(k)];
        if (typeof onChange === "function") onChange(cur);
        // 제어하는 쪽이 받아들이지 않으면(prop 을 안 바꾸면) 제어 값으로 되돌린다. 받아들였으면 그사이 다시 그려져 같다
        queueMicrotask(() => {
          if (inst.dead || inst.machine !== m) return;
          const w = inst.props[k];
          if (w !== undefined && w !== c.get(m.getState())) m.send(c.set(w));
        });
        return;
      }
      if (wanted !== undefined && wanted !== cur) m.send(c.set(wanted));
    });
    inst.started = true;
  }

  /**
   * 한 요소가 맡는 부위들(names, 첫째가 주인)의 묶음을 하나로 합친다. 속성은 뒤의 부위가(undefined 가 아니면) 이기고,
   * 같은 이벤트의 처리기는 차례로 모두 부른다. 만들어 넣는 부위의 묶음이 null 이면(지금 없어야 하면) null.
   * @param {string[]} names
   * @param {string} key  모음 부위(many)일 때 이 요소의 항목 key
   */
  function partBundle(names, key) {
    const m = inst.machine;
    const main = parts[names[0]];
    const bundles = names.map(p => m.props(p, parts[p].many ? key : undefined));
    if (main.generate && bundles[0] === null) return null;
    /** @type {Record<string, any>} */
    const attrs = {};
    /** @type {Record<string, string | null>} */
    const style = {};
    /** @type {Record<string, Function[]>} */
    const lists = {};
    bundles.forEach(b => {
      if (!b) return;
      Object.entries(b.attrs || {}).forEach(([k, v]) => { if (v !== undefined) attrs[k] = v; });
      Object.assign(style, b.style || {});
      Object.entries(b.on || {}).forEach(([n, fn]) => { if (fn) (lists[n] = lists[n] || []).push(fn); });
    });
    /** @type {Record<string, (e: any, info: any) => void>} */
    const on = {};
    Object.entries(lists).forEach(([n, fns]) => { on[n] = (e, i) => fns.forEach(fn => fn(e, i)); });
    return { attrs, style, on };
  }

  Object.assign(inst, {
    resolve, sync, flush, makeMachine, partBundle,
    /** 부위 컴포넌트가 그려졌다: 이번 그리기가 끝난 뒤 한 번 맞춘다 */
    markDirty() {
      inst.dirty = true;
      if (inst.scheduled) return;
      inst.scheduled = true;
      queueMicrotask(() => { inst.scheduled = false; if (inst.dirty) sync(); });
    },
    register(part, key, el) {
      const ps = parts[part];
      if (ps && ps.many) {
        if (!many.has(part)) many.set(part, new Map());
        if (el) many.get(part).set(key, el); else many.get(part).delete(key);
      } else if (el) els.set(part, el);
      else els.delete(part);
      if (el) partOf.set(el, (partOf.get(el) || []).filter(p => p !== part).concat([part]));
      inst.markDirty();
    },
    /** @returns {Element | null} */
    root: rootEl,
    kill() {
      if (inst.dead) return;
      inst.dead = true;
      if (inst.runner) inst.runner.destroy();
      inst.machine.destroy();
    }
  });
  makeMachine();
  return inst;
}

/** 요소를 보고 계산하는 사실. 부품 이름과 상관없이 모든 이벤트에 같은 방법으로 채운다 */
export function infoOf(inst, e, el) {
  const target = e.target;
  const related = e.relatedTarget;
  /** @type {string[]} */
  const targetParts = [];
  for (let n = target; n && n.nodeType === 1; n = n.parentElement) {
    const ps = inst.partOf.get(n);
    if (ps) targetParts.push(...ps);
    else if (n.getAttribute("data-cherrie-part")) targetParts.push(n.getAttribute("data-cherrie-part"));
    if (n === el) break;
  }
  const root = inst.root();
  return {
    self: target === el,
    relatedInside: !!related && !!root && root.contains(related),
    targetParts,
    value: target && "value" in target ? String(target.value) : undefined
  };
}

