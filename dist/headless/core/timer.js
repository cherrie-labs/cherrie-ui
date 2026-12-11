/* 생성물 — 고치지 않는다. 원천: src/headless/core/timer.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, bundle, VISUALLY_HIDDEN, ref } from "./machine.js";
import { clock } from "./format.js";
const TICK = 250;
export const timer = {
  name: "timer",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    display: { find: [{ attr: "data-timer-display" }], tag: "output", many: true, read: { format: { attr: "data-format" } } },
    action: { find: [{ attr: "data-timer-action" }], tag: "button", many: true, read: { action: { attr: "data-timer-action" } } },
    when: { find: [{ attr: "data-timer-when" }], tag: "span", many: true, read: { when: { attr: "data-timer-when" } } },
    live: { generate: { tag: "span", near: "root", where: "append" } }
  },
  options: {
    mode: { attr: "data-mode", default: "countdown" },
    duration: { attr: "data-duration", number: true, default: 0 },
    warnAt: { attr: "data-warn-at", number: true, default: 60 },
    autostart: { attr: "data-timer-autostart", present: true },
    endLabel: { attr: "data-end-label", default: "시간이 끝났습니다" }
  },
  create: (init) => createTimer(init)
};
export const clockSource = { now: () => Date.now() };
const elapsed = (s) => s.base + (s.state === "running" ? s.now - s.t0 : 0);
const remaining = (s) => s.mode === "countdown" ? Math.max(0, s.total - elapsed(s)) : null;
const shown = (s) => s.mode === "countdown" ? Math.ceil(
  /** @type {number} */
  remaining(s) / 1e3
) : Math.floor(elapsed(s) / 1e3);
function settings(o) {
  return {
    mode: (
      /** @type {"countdown" | "stopwatch"} */
      o.mode === "stopwatch" ? "stopwatch" : "countdown"
    ),
    total: Math.max(0, Number(o.duration) || 0) * 1e3,
    warnAt: Number.isFinite(Number(o.warnAt)) ? Number(o.warnAt) : 60,
    endLabel: String(o.endLabel || "시간이 끝났습니다"),
    autostart: !!o.autostart
  };
}
function createTimer(init) {
  const o = init.options;
  const items = (name, field) => (init.items[name] || []).map((i) => ({ key: i.key, [field]: (
    /** @type {any} */
    i[field] || ""
  ) }));
  const initial = {
    ...settings(o),
    state: "idle",
    base: 0,
    t0: 0,
    now: 0,
    live: "",
    connected: false,
    autoDone: false,
    displays: items("display", "format"),
    actions: items("action", "action"),
    whens: items("when", "when")
  };
  const useHours = (s) => s.total >= 36e5;
  function auto(s, fx, at) {
    if (!s.connected || !s.autostart || s.autoDone || s.state !== "idle") return s;
    const next = start(s, fx, at);
    return next.state === "running" ? { ...next, autoDone: true } : next;
  }
  const emit = (s, name, fx) => fx.push({
    type: "emit",
    target: ref("root"),
    name: `cherrie-${init.name}:${name}`,
    detail: { state: s.state, elapsed: elapsed(s), remaining: remaining(s) }
  });
  function start(s, fx, at) {
    if (s.state === "running") return s;
    let cur = s;
    if (cur.state === "ended") cur = reset(cur, fx);
    if (cur.mode === "countdown" && cur.total <= 0) return cur;
    const next = { ...cur, state: (
      /** @type {const} */
      "running"
    ), t0: at, now: at, live: "" };
    fx.push({ type: "timer", id: "tick", ms: TICK, then: { type: "tick" } });
    emit(next, "start", fx);
    return next;
  }
  function pause(s, fx, at) {
    if (s.state !== "running") return s;
    const base = elapsed({ ...s, now: at });
    fx.push({ type: "cancel-timer", id: "tick" });
    const next = { ...s, base, state: (
      /** @type {const} */
      "paused"
    ), now: at };
    emit(next, "pause", fx);
    return next;
  }
  function reset(s, fx) {
    fx.push({ type: "cancel-timer", id: "tick" });
    const next = { ...s, base: 0, state: (
      /** @type {const} */
      "idle"
    ), live: "" };
    emit(next, "reset", fx);
    return next;
  }
  function end(s, fx) {
    fx.push({ type: "cancel-timer", id: "tick" });
    const next = { ...s, base: s.total, state: (
      /** @type {const} */
      "ended"
    ), live: s.endLabel };
    emit(next, "end", fx);
    return next;
  }
  function transition(s, e, fx) {
    const at = typeof e.at === "number" ? e.at : clockSource.now();
    switch (e.type) {
      case "start":
        return start(s, fx, at);
      case "pause":
        return pause(s, fx, at);
      case "reset":
        return reset(s, fx);
      case "toggle":
        return s.state === "running" ? pause(s, fx, at) : start(s, fx, at);
      case "restart":
        return start(reset(s, fx), fx, at);
      case "action": {
        if (e.action === "toggle") return transition(s, { type: "toggle", at }, fx);
        if (e.action === "reset") return reset(s, fx);
        if (e.action === "restart") return transition(s, { type: "restart", at }, fx);
        return s;
      }
      case "tick": {
        if (s.state !== "running") return s;
        const next = { ...s, now: at };
        if (next.mode === "countdown" && /** @type {number} */
        remaining(next) <= 0) return end(next, fx);
        fx.push({ type: "timer", id: "tick", ms: TICK, then: { type: "tick" } });
        return shown(next) === shown(s) ? s : next;
      }
      case "connect":
        return auto({ ...s, connected: true }, fx, at);
      case "$options": {
        const set = settings(
          /** @type {any} */
          e.options
        );
        const next = { ...s, ...set, now: s.state === "running" ? at : s.now };
        if (next.state === "running" && next.mode === "countdown" && /** @type {number} */
        remaining(next) <= 0) return end(next, fx);
        return auto(next, fx, at);
      }
      case "$items": {
        const field = e.part === "display" ? "format" : e.part === "action" ? "action" : e.part === "when" ? "when" : null;
        if (!field) return s;
        const list = (
          /** @type {any[]} */
          e.items.map((i) => ({ key: i.key, [field]: i[field] || "" }))
        );
        return e.part === "display" ? { ...s, displays: list } : e.part === "action" ? { ...s, actions: list } : { ...s, whens: list };
      }
      default:
        return s;
    }
  }
  function tone(s) {
    if (s.mode !== "countdown") return null;
    if (s.state === "ended") return "danger";
    if (s.state === "running" && s.total > s.warnAt * 1e3 && shown(s) <= s.warnAt) return "warning";
    return null;
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-status": s.state, "data-tone": tone(s) });
      case "action": {
        const it = s.actions.find((x) => x.key === key);
        const running = s.state === "running";
        if (!it) return bundle();
        return bundle({
          "aria-pressed": it.action === "toggle" ? ariaBool(running) : void 0,
          "data-pressed": it.action === "toggle" ? flag(running) : void 0,
          disabled: it.action === "restart" ? running : void 0
        }, {
          click: () => send({ type: "action", action: it.action })
        });
      }
      case "when": {
        const it = s.whens.find((x) => x.key === key);
        return it ? bundle({ hidden: !String(it.when || "").split(/\s+/).includes(s.state) }) : bundle();
      }
      case "live":
        return bundle({ role: "status" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return bundle();
    }
  }
  function children(s, part, _send, key) {
    if (part === "live") return s.live ? [s.live] : [];
    if (part === "display" && key !== void 0) {
      const it = s.displays.find((x) => x.key === key);
      const sec = shown(s);
      return [it && it.format === "seconds" ? String(sec) : clock(sec, useHours(s))];
    }
    return void 0;
  }
  return createMachine({
    initial,
    transition,
    props,
    children,
    onConnect: (send) => {
      send({ type: "connect" });
      return () => {
      };
    },
    api: (send, get) => ({
      start: () => send({ type: "start" }),
      pause: () => send({ type: "pause" }),
      reset: () => send({ type: "reset" }),
      toggle: () => send({ type: "toggle" }),
      state: () => {
        const s = { ...get(), now: clockSource.now() };
        return { state: s.state, elapsed: elapsed(s), remaining: remaining(s) };
      }
    })
  });
}
