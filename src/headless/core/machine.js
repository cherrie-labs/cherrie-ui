/* 상태 기계 틀 — 부품마다 상태(불변 객체)·전이 함수·속성 묶음 함수를 주면 계약의 Machine 을 만든다.
   DOM 을 모른다. 전이 함수는 새 상태를 돌려주고, DOM 이 필요한 일은 효과 목록(fx)에 요청으로 넣는다. */

/** @typedef {import("./contract").Machine} Machine */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").AttrValue} AttrValue */

/**
 * @template S
 * @param {{
 *   initial: S,
 *   transition: (state: S, event: MachineEvent, fx: Effect[]) => S,
 *   props: (state: S, part: string, key: string | undefined, send: (e: MachineEvent) => void) => PropBundle | null,
 *   children?: (state: S, part: string, send: (e: MachineEvent) => void) => Array<VNode | string> | undefined,
 *   api?: (send: (e: MachineEvent) => void, get: () => S) => Record<string, (...args: any[]) => unknown>,
 *   onDestroy?: (state: S) => void,
 *   onConnect?: (send: (e: MachineEvent) => void, get: () => S) => (() => void),
 * }} def
 * @returns {Machine & { getState(): S }}
 */
export function createMachine(def) {
  let state = def.initial;
  /** @type {Effect[]} */
  let queue = [];
  const listeners = new Set();
  let destroyed = false;
  /** @type {Set<() => void>} */
  const disconnects = new Set();

  /** 전이 도중에 들어온 사건(다른 기계·쌓임 기록이 되부른 것)은 지금 전이가 끝난 뒤 차례로 처리한다 */
  /** @type {MachineEvent[]} */
  let pending = [];
  let busy = false;

  /** @param {MachineEvent} event */
  function send(event) {
    if (destroyed) return;
    pending.push(event);
    if (busy) return;
    busy = true;
    let changed = false;
    try {
      while (pending.length) {
        const e = pending.shift();
        /** @type {Effect[]} */
        const fx = [];
        const next = def.transition(state, e, fx);
        if (next === state && !fx.length) continue;
        state = next;
        queue = queue.concat(fx);
        changed = true;
      }
    } finally {
      busy = false;
      pending = [];
    }
    if (changed) listeners.forEach(fn => fn());
  }

  const get = () => state;

  return {
    getState: get,
    subscribe(fn) {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    },
    send,
    props: (part, key) => def.props(state, part, key, send),
    children: part => (def.children ? def.children(state, part, send) : undefined),
    takeEffects() {
      const out = queue;
      queue = [];
      return out;
    },
    api: def.api ? def.api(send, get) : {},
    connect() {
      // 바깥(공유 저장소 등)을 구독하는 일은 만들 때가 아니라 연결 층이 붙일 때 한다.
      // 만들고 버린 기계(React StrictMode)는 아무것도 구독하지 않는다. 떼기는 여러 번 불러도 한 번만 돈다
      if (destroyed || !def.onConnect) return () => {};
      const off = def.onConnect(send, get);
      let done = false;
      const stop = () => { if (done) return; done = true; disconnects.delete(stop); off(); };
      disconnects.add(stop);
      return stop;
    },
    destroy() {
      if (destroyed) return;
      [...disconnects].forEach(stop => stop());
      destroyed = true;
      listeners.clear();
      queue = [];
      if (def.onDestroy) def.onDestroy(state);
    }
  };
}

/** 값 없는 상태 속성(data-open 등): 참이면 true(값 없이 적음), 거짓이면 false(지움) */
export const flag = on => !!on;

/** ARIA 참·거짓 값. 거짓도 "false" 로 적는다(미결 「false 표기」의 기본안) */
export const ariaBool = on => (on ? "true" : "false");

/** 부위 참조 */
export const ref = (part, key) => (key === undefined ? { $part: part } : { $part: part, key });

/**
 * 속성 묶음 하나
 * @param {Record<string, AttrValue>} [attrs]
 * @param {import("./contract").PropBundle["on"]} [on]
 * @param {Record<string, string | null>} [style]
 * @returns {PropBundle}
 */
export const bundle = (attrs = {}, on = {}, style) => (style ? { attrs, on, style } : { attrs, on });

/** 화면에서 숨기고 화면 낭독기에만 읽히게 하는 모양. 동작에 필요한 모양이라 코어가 낸다 */
export const VISUALLY_HIDDEN = Object.freeze({
  position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px",
  overflow: "hidden", clip: "rect(0, 0, 0, 0)", "white-space": "nowrap", border: "0"
});

/**
 * 연결 층이 아이콘 자리로 만드는 빈 SVG. 안의 그림은 디자인 묶음이 채운다(children 이 없어 연결 층이 안을 건드리지 않는다)
 * @returns {VNode}
 */
export function iconSlot(name, weight, part) {
  /** @type {Record<string, AttrValue>} */
  const attrs = { viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", "data-icon": name };
  if (weight) attrs["data-weight"] = weight;
  if (part) attrs["data-cherrie-part"] = part;
  return { tag: "svg", key: `icon-${name}`, attrs };
}

/**
 * 연결 층이 공유 저장소를 주지 않았을 때 쓰는 기계 하나만의 저장소. 다른 기계와 나누지 않는다
 * @returns {<T>(key: string, make: () => T) => T}
 */
export function privateShared() {
  const store = new Map();
  return (key, make) => { if (!store.has(key)) store.set(key, make()); return store.get(key); };
}

/** 고유 번호. 코어가 id·anchor 이름을 지을 때 쓴다 */
let seq = 0;
export const uid = prefix => `${prefix}-${(++seq).toString(36)}`;

/**
 * 코어가 짓는 이름(id, anchor 이름). 연결 층이 init.idBase 를 주면 그것으로 짓는다.
 * 서버에서 그린 HTML 과 브라우저에서 다시 그린 것이 같은 이름을 가져야 할 때(React 수화) 연결 층이 idBase 를 준다.
 * 없으면 고유 번호로 짓는다(바닐라).
 * @param {import("./contract").MachineInit} init
 * @param {string} name
 */
export const idFor = (init, name) => (init.idBase ? `${init.idBase}-${name}` : uid(`cherrie-${name}`));
