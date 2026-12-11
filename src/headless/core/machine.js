/* 상태 기계 틀 — 부품마다 상태(불변 객체)·전이 함수·속성 묶음 함수를 주면 계약의 Machine 을 만든다.
   DOM 을 모른다. 전이 함수는 새 상태를 돌려주고, DOM 이 필요한 일은 효과 목록(fx)에 요청으로 넣는다. */

import { sameValue } from "./values.js";

/** @typedef {import("./contract").Machine} Machine */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").AttrValue} AttrValue */

/**
 * @template S
 * @template {import("./contract").ApiShape} [A=import("./contract").ApiShape] 명령형 API 의 꼴(def.api 가 돌려주는 것)
 * @param {{
 *   initial: S,
 *   transition: (state: S, event: MachineEvent, fx: Effect[]) => S,
 *   props: (state: S, part: string, key: string | undefined, send: (e: MachineEvent) => void) => PropBundle | null,
 *   children?: (state: S, part: string, send: (e: MachineEvent) => void, key?: string) => Array<VNode | string> | undefined,
 *   api?: (send: (e: MachineEvent) => void, get: () => S) => A,
 *   onDestroy?: (state: S) => void,
 *   onConnect?: (send: (e: MachineEvent) => void, get: () => S) => (() => void),
 *   mount?: boolean,
 *   controls?: Record<string, import("./contract").ControlSpec>,
 *   facts?: string[],
 *   after?: (prev: S, next: S, send: (e: MachineEvent) => void) => void,
 * }} def
 *   controls 는 명세의 controls 와 같은 것. 연결 층이 제어한다고 알린 값($controlled)은 사용자 조작으로 바뀌지 않는다:
 *     그 값을 바꾸는 전이는 버리고(상태·효과 모두) 요청({ name, value })만 쌓는다(takeRequests). 부모가 승인하면 연결 층이 $control 로 보낸다.
 *     버린 전이의 효과(초점 옮기기·알림)는 요청과 함께 기억한다. 부모가 바로 그 값을 승인하면($control 뒤 값이 요청과 같으면)
 *     $control 전이의 효과 가운데 기억한 것과 다른 것을 먼저, 기억한 효과를 뒤에 실행한다(사용자가 누른 단추로 초점이 간다).
 *     부모가 다른 값을 주거나, 승인 없이 다음 사용자 조작이 오면 기억은 버린다(낡은 초점이 나중에 튀지 않는다).
 *     ControlSpec.keep 이 있으면 버리는 대신 그 값만 되돌린 상태와 고른 효과로 바꿔 넣는다(치는 글자는 남기고 고른 값만 두기).
 *   facts 는 브라우저가 이미 한 일을 알리는 사건(dialog 의 native-close 등)이다. $ 로 시작하는 사건과 함께 관문을 지나지 않는다.
 *   mount 가 참이면 connect() 가 onConnect 앞에서 { type: "$mount" } 를 한 번 보낸다. 붙은 뒤에야 할 일(처음 change 알림, 타이머 시작)의 자리다.
 *     만들고 버린 기계(React StrictMode)는 connect 하지 않으므로 받지 않는다
 *   after 는 상태를 바꾼 뒤마다 부른다. 전이 함수 밖의 기록(서랍 쌓임)을 맞추는 자리다. 전이 함수는 순수해야 버릴 수 있다
 * @returns {import("./contract").Machine<S, A> & { getState(): S }}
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

  const controls = def.controls || {};
  const facts = new Set(def.facts || []);
  /** 연결 층이 제어한다고 알린 값 */
  const controlled = new Set();
  /** @type {Array<{ name: string, value: unknown }>} 제어 값을 바꾸려던 사용자 조작(요청) */
  let requests = [];
  /** @type {Map<string, { value: unknown, fx: Effect[] }>} 요청과 함께 기억한, 버린 전이의 효과. 승인되면 실행한다 */
  const deferred = new Map();

  /**
   * 제어 값을 바꾸려는 전이를 요청으로 바꾼다. 돌려준 것이 null 이면 전이를 버린다
   * @param {S} prev @param {S} next @param {Effect[]} fx
   * @returns {[S, Effect[]] | null}
   */
  function gate(prev, next, fx) {
    const hit = [...controlled].filter(k => controls[k] && !sameValue(controls[k].get(next), controls[k].get(prev)));
    if (!hit.length) return [next, fx];
    hit.forEach(k => {
      const value = controls[k].get(next);
      requests = requests.filter(r => r.name !== k).concat([{ name: k, value }]);
    });
    if (!hit.every(k => controls[k].keep)) {
      hit.forEach(k => deferred.set(k, { value: controls[k].get(next), fx }));
      return null;
    }
    /** @type {[S, Effect[]]} */
    const start = [next, fx];
    // 위에서 hit 가 모두 keep 을 가졌음을 확인했다
    return hit.reduce(([st, f], k) => /** @type {(next: S, prev: S, effects: Effect[]) => [S, Effect[]]} */ (controls[k].keep)(st, prev, f), start);
  }

  /** @param {MachineEvent} event */
  function send(event) {
    if (destroyed) return;
    pending.push(event);
    if (busy) return;
    busy = true;
    let changed = false;
    const asked = requests.length;
    try {
      while (pending.length) {
        const e = /** @type {MachineEvent} */ (pending.shift());
        if (e.type === "$controlled") {
          if (e.on) controlled.add(/** @type {string} */ (e.name)); else controlled.delete(/** @type {string} */ (e.name));
          continue;
        }
        /** @type {Effect[]} */
        let fx = [];
        let next;
        if (e.type === "$control") {
          // 부모가 승인한(정한) 값. 관문을 지나지 않는다
          const c = controls[/** @type {string} */ (e.name)];
          if (!c) continue;
          next = def.transition(state, c.set(c.normalize ? c.normalize(e.value) : e.value), fx);
          const asked = deferred.get(/** @type {string} */ (e.name));
          deferred.delete(/** @type {string} */ (e.name));
          if (asked && sameValue(c.get(next), asked.value)) {
            const seen = new Set(asked.fx.map(f => JSON.stringify(f)));
            fx = fx.filter(f => !seen.has(JSON.stringify(f))).concat(asked.fx);
          }
        } else {
          // 사용자 조작이 새로 오면 승인을 기다리던 효과는 낡았다
          if (!e.type.startsWith("$") && !facts.has(e.type)) deferred.clear();
          next = def.transition(state, e, fx);
          if (!e.type.startsWith("$") && !facts.has(e.type)) {
            const passed = gate(state, next, fx);
            if (!passed) continue;
            [next, fx] = passed;
          }
        }
        // 값이 모두 같은 새 객체는 같은 상태로 본다(같은 값 사건은 다시 그리지 않는다)
        if (next !== state && shallowEqual(next, state)) next = state;
        if (next === state && !fx.length) continue;
        const prev = state;
        state = next;
        queue = queue.concat(fx);
        changed = true;
        if (def.after && next !== prev) def.after(prev, next, send);
      }
    } finally {
      busy = false;
      pending = [];
    }
    if (changed || requests.length !== asked) listeners.forEach(fn => fn());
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
    // key: 항목 열쇠. 항목마다 만들어 넣는 부위(generate.each)와 모음 부위(many)의 항목마다 자식을 채울 때 준다. 계약 변경(0.2 7단계 input·data 묶음)
    children: (part, key) => (def.children ? def.children(state, part, send, key) : undefined),
    takeEffects() {
      const out = queue;
      queue = [];
      return out;
    },
    takeRequests() {
      const out = requests;
      requests = [];
      return out;
    },
    api: /** @type {A} */ (def.api ? def.api(send, get) : {}),
    connect() {
      // 바깥(공유 저장소 등)을 구독하는 일은 만들 때가 아니라 연결 층이 붙일 때 한다.
      // 만들고 버린 기계(React StrictMode)는 아무것도 구독하지 않는다. 떼기는 여러 번 불러도 한 번만 돈다
      if (destroyed) return () => {};
      if (def.mount) send({ type: "$mount" });
      if (!def.onConnect) return () => {};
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

/** 겉 칸이 모두 같은가(===). 상태는 불변 객체라 겉만 보면 된다 @param {unknown} a @param {unknown} b */
function shallowEqual(a, b) {
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const ra = /** @type {Record<string, unknown>} */ (a), rb = /** @type {Record<string, unknown>} */ (b);
  const ka = Object.keys(ra), kb = Object.keys(rb);
  return ka.length === kb.length && ka.every(k => Object.is(ra[k], rb[k]));
}

/**
 * 한글 조합 중인가: isComposing, 그리고 Safari 는 조합을 끝내는 Enter 를 keyCode 229 로만 알린다
 * @param {{ isComposing?: boolean, keyCode?: number }} ev
 * @returns {boolean}
 */
export const composing = ev => !!ev.isComposing || ev.keyCode === 229;

/** 값 없는 상태 속성(data-open 등): 참이면 true(값 없이 적음), 거짓이면 false(지움) @param {unknown} on @returns {boolean} */
export const flag = on => !!on;

/** ARIA 참·거짓 값. 거짓도 "false" 로 적는다(미결 「false 표기」의 기본안) @param {unknown} on @returns {"true" | "false"} */
export const ariaBool = on => (on ? "true" : "false");

/** 부위 참조 @param {string} part @param {string} [key] @returns {import("./contract").Ref} */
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
 * @param {string} name @param {string | null} [weight] @param {string} [part]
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
/** @param {string} prefix */
export const uid = prefix => `${prefix}-${(++seq).toString(36)}`;

/**
 * 코어가 짓는 이름(id, anchor 이름). 연결 층이 init.idBase 를 주면 그것으로 짓는다.
 * 서버에서 그린 HTML 과 브라우저에서 다시 그린 것이 같은 이름을 가져야 할 때(React 수화) 연결 층이 idBase 를 준다.
 * 없으면 고유 번호로 짓는다(바닐라).
 * @param {import("./contract").MachineInit} init
 * @param {string} name
 */
export const idFor = (init, name) => (init.idBase ? `${init.idBase}-${name}` : uid(`cherrie-${name}`));
