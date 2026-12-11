/* 생성물 — 고치지 않는다. 원천: src/headless/core/machine.js. 다시 만들기: node scripts/build_packages.mjs */
import { sameValue } from "./values.js";
export function createMachine(def) {
  let state = def.initial;
  let queue = [];
  const listeners = /* @__PURE__ */ new Set();
  let destroyed = false;
  const disconnects = /* @__PURE__ */ new Set();
  let pending = [];
  let busy = false;
  const controls = def.controls || {};
  const facts = new Set(def.facts || []);
  const controlled = /* @__PURE__ */ new Set();
  let requests = [];
  const deferred = /* @__PURE__ */ new Map();
  function gate(prev, next, fx) {
    const hit = [...controlled].filter((k) => controls[k] && !sameValue(controls[k].get(next), controls[k].get(prev)));
    if (!hit.length) return [next, fx];
    hit.forEach((k) => {
      const value = controls[k].get(next);
      requests = requests.filter((r) => r.name !== k).concat([{ name: k, value }]);
    });
    if (!hit.every((k) => controls[k].keep)) {
      hit.forEach((k) => deferred.set(k, { value: controls[k].get(next), fx }));
      return null;
    }
    const start = [next, fx];
    return hit.reduce(([st, f], k) => (
      /** @type {(next: S, prev: S, effects: Effect[]) => [S, Effect[]]} */
      controls[k].keep(st, prev, f)
    ), start);
  }
  function send(event) {
    if (destroyed) return;
    pending.push(event);
    if (busy) return;
    busy = true;
    let changed = false;
    const asked = requests.length;
    try {
      while (pending.length) {
        const e = (
          /** @type {MachineEvent} */
          pending.shift()
        );
        if (e.type === "$controlled") {
          if (e.on) controlled.add(
            /** @type {string} */
            e.name
          );
          else controlled.delete(
            /** @type {string} */
            e.name
          );
          continue;
        }
        let fx = [];
        let next;
        if (e.type === "$control") {
          const c = controls[
            /** @type {string} */
            e.name
          ];
          if (!c) continue;
          next = def.transition(state, c.set(c.normalize ? c.normalize(e.value) : e.value), fx);
          const asked2 = deferred.get(
            /** @type {string} */
            e.name
          );
          deferred.delete(
            /** @type {string} */
            e.name
          );
          if (asked2 && sameValue(c.get(next), asked2.value)) {
            const seen = new Set(asked2.fx.map((f) => JSON.stringify(f)));
            fx = fx.filter((f) => !seen.has(JSON.stringify(f))).concat(asked2.fx);
          }
        } else {
          if (!e.type.startsWith("$") && !facts.has(e.type)) deferred.clear();
          next = def.transition(state, e, fx);
          if (!e.type.startsWith("$") && !facts.has(e.type)) {
            const passed = gate(state, next, fx);
            if (!passed) continue;
            [next, fx] = passed;
          }
        }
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
    if (changed || requests.length !== asked) listeners.forEach((fn) => fn());
  }
  const get = () => state;
  return {
    getState: get,
    subscribe(fn) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    },
    send,
    props: (part, key) => def.props(state, part, key, send),
    // key: 항목 열쇠. 항목마다 만들어 넣는 부위(generate.each)와 모음 부위(many)의 항목마다 자식을 채울 때 준다. 계약 변경(0.2 7단계 input·data 묶음)
    children: (part, key) => def.children ? def.children(state, part, send, key) : void 0,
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
    api: def.api ? def.api(send, get) : {},
    connect() {
      if (destroyed) return () => {
      };
      if (def.mount) send({ type: "$mount" });
      if (!def.onConnect) return () => {
      };
      const off = def.onConnect(send, get);
      let done = false;
      const stop = () => {
        if (done) return;
        done = true;
        disconnects.delete(stop);
        off();
      };
      disconnects.add(stop);
      return stop;
    },
    destroy() {
      if (destroyed) return;
      [...disconnects].forEach((stop) => stop());
      destroyed = true;
      listeners.clear();
      queue = [];
      if (def.onDestroy) def.onDestroy(state);
    }
  };
}
function shallowEqual(a, b) {
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  const ra = (
    /** @type {Record<string, unknown>} */
    a
  ), rb = (
    /** @type {Record<string, unknown>} */
    b
  );
  const ka = Object.keys(ra), kb = Object.keys(rb);
  return ka.length === kb.length && ka.every((k) => Object.is(ra[k], rb[k]));
}
export const composing = (ev) => !!ev.isComposing || ev.keyCode === 229;
export const flag = (on) => !!on;
export const ariaBool = (on) => on ? "true" : "false";
export const ref = (part, key) => key === void 0 ? { $part: part } : { $part: part, key };
export const bundle = (attrs = {}, on = {}, style) => style ? { attrs, on, style } : { attrs, on };
export const VISUALLY_HIDDEN = Object.freeze({
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: "0",
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  "white-space": "nowrap",
  border: "0"
});
export function iconSlot(name, weight, part) {
  const attrs = { viewBox: "0 0 256 256", fill: "currentColor", "aria-hidden": "true", "data-icon": name };
  if (weight) attrs["data-weight"] = weight;
  if (part) attrs["data-cherrie-part"] = part;
  return { tag: "svg", key: `icon-${name}`, attrs };
}
export function privateShared() {
  const store = /* @__PURE__ */ new Map();
  return (key, make) => {
    if (!store.has(key)) store.set(key, make());
    return store.get(key);
  };
}
let seq = 0;
export const uid = (prefix) => `${prefix}-${(++seq).toString(36)}`;
export const idFor = (init, name) => init.idBase ? `${init.idBase}-${name}` : uid(`cherrie-${name}`);
