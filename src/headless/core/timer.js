/* Timer — 거꾸로 세기(countdown)와 초시계(stopwatch). DOM 을 모른다.
   뿌리: data-cherrie="timer" [data-mode="stopwatch"] [data-duration="초"] [data-warn-at="초"] [data-timer-autostart] [data-end-label]
   부위(마크업의 Q9 자리 속성으로 찾는다):
     display  [data-timer-display] 시간 글자. data-format="seconds" 면 남은 초 수만
     action   [data-timer-action="toggle|reset|restart"] 단추. toggle 은 aria-pressed·data-pressed, restart 는 도는 동안 꺼짐
     when     [data-timer-when="idle running paused ended"] 그 상태일 때만 보이는 조각(hidden)
     live     연결 층이 뿌리 끝에 만드는 알림 칸. 끝나면 「시간이 끝났습니다」
   뿌리 상태: data-status="idle|running|paused|ended"(진행 단계), 거꾸로 세기의 data-tone="warning|danger".
   시간은 250ms 마다 타이머 효과로 다시 센다. 지난 시간은 시계(Date.now)에서 읽는다 — 탭이 잠들어 타이머가 늦어도 맞는 시간이다.
   보이는 초가 같은 동안의 째깍은 상태를 바꾸지 않는다(타이머 효과만 낸다). 구독자(React)는 초가 바뀔 때만 다시 그린다.
   옵션(data-duration·data-mode … 또는 React prop)이 바뀌면($options) 따른다. 지난 시간은 그대로 두고 전체 시간만 바꾼다.
   자동 시작은 붙은 뒤 처음으로 셀 수 있게 됐을 때 한 번 한다(React 는 길이를 붙은 뒤 문서에서 읽기도 한다).
   사건: cherrie-timer:start·pause·reset·end, detail { state, elapsed, remaining }.
   옛 스크립트와 다른 점: 문서에서 빠졌다 다시 붙은 타이머가 상태를 잇던 것(kept)은 하지 않는다. 연결 층이 새 기계를 만든다. */

import { createMachine, flag, ariaBool, bundle, VISUALLY_HIDDEN, ref } from "./machine.js";
import { clock } from "./format.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/**
 * @typedef {{ key: string, action?: string, format?: string, when?: string }} TimerItem
 * @typedef {{
 *   mode: "countdown" | "stopwatch", total: number, warnAt: number, endLabel: string, autostart: boolean,
 *   state: "idle" | "running" | "paused" | "ended", base: number, t0: number, now: number, live: string,
 *   connected: boolean, autoDone: boolean,
 *   displays: TimerItem[], actions: TimerItem[], whens: TimerItem[],
 * }} TimerState
 */

/**
 * 명령형 API
 * @typedef {{
 *   start: () => void, pause: () => void, reset: () => void, toggle: () => void,
 *   state: () => { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
 * }} TimerApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{
 *   start: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
 *   pause: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
 *   reset: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
 *   end: { state: "idle" | "running" | "paused" | "ended", elapsed: number, remaining: number | null },
 * }} TimerEvents
 */

const TICK = 250;

/** @type {import("./contract").ComponentSpec<TimerApi, TimerEvents>} */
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
    mode: { attr: "data-mode", default: "countdown", propType: '"countdown" | "stopwatch"' },
    duration: { attr: "data-duration", number: true, default: 0 },
    warnAt: { attr: "data-warn-at", number: true, default: 60 },
    autostart: { attr: "data-timer-autostart", present: true },
    endLabel: { attr: "data-end-label", default: "시간이 끝났습니다" }
  },
  create: init => createTimer(init)
};

/** 시계. 시험이 바꿔 끼울 수 있게 함수 하나로 둔다 */
export const clockSource = { now: () => Date.now() };

/** @param {TimerState} s */
const elapsed = s => s.base + (s.state === "running" ? s.now - s.t0 : 0);
/** @param {TimerState} s */
const remaining = s => (s.mode === "countdown" ? Math.max(0, s.total - elapsed(s)) : null);
/** @param {TimerState} s */
const shown = s => (s.mode === "countdown" ? Math.ceil(/** @type {number} */ (remaining(s)) / 1000) : Math.floor(elapsed(s) / 1000));

/** 옵션 → 상태의 설정 칸 @param {Record<string, unknown>} o */
function settings(o) {
  return {
    mode: /** @type {"countdown" | "stopwatch"} */ (o.mode === "stopwatch" ? "stopwatch" : "countdown"),
    total: Math.max(0, Number(o.duration) || 0) * 1000,
    warnAt: Number.isFinite(Number(o.warnAt)) ? Number(o.warnAt) : 60,
    endLabel: String(o.endLabel || "시간이 끝났습니다"),
    autostart: !!o.autostart
  };
}

/** @param {import("./contract").MachineInit} init */
function createTimer(init) {
  const o = init.options;
  /** @param {string} name @param {"format" | "action" | "when"} field @returns {TimerItem[]} */
  const items = (name, field) => (init.items[name] || []).map(i => ({ key: i.key, [field]: /** @type {any} */ (i)[field] || "" }));
  /** @type {TimerState} */
  const initial = {
    ...settings(o),
    state: "idle", base: 0, t0: 0, now: 0, live: "", connected: false, autoDone: false,
    displays: items("display", "format"),
    actions: items("action", "action"),
    whens: items("when", "when")
  };
  /** @param {TimerState} s */
  const useHours = s => s.total >= 3600000;

  /** 자동 시작: 붙었고, 아직 안 했고, 셀 수 있으면(거꾸로 세기는 길이가 있으면) 한 번 @param {TimerState} s @param {import("./contract").Effect[]} fx @param {number} at @returns {TimerState} */
  function auto(s, fx, at) {
    if (!s.connected || !s.autostart || s.autoDone || s.state !== "idle") return s;
    const next = start(s, fx, at);
    return next.state === "running" ? { ...next, autoDone: true } : next;
  }

  /** 네 사건의 detail 은 같은 꼴이다. 표시는 사건 이름 전체에 건다(어느 사건의 detail 과도 안 맞으면 오류) @typedef {keyof TimerEvents} TimerEventName */
  /**
   * @template {TimerEventName} K
   * @param {TimerState} s @param {K} name @param {import("./contract").Effect[]} fx
   */
  const emit = (s, name, fx) => fx.push(/** @satisfies {import("./contract").Emit<TimerEvents, TimerEventName>} */ ({
    type: "emit", target: ref("root"), name: `cherrie-${init.name}:${name}`,
    detail: { state: s.state, elapsed: elapsed(s), remaining: remaining(s) }
  }));

  /** @param {TimerState} s @param {import("./contract").Effect[]} fx @param {number} at @returns {TimerState} */
  function start(s, fx, at) {
    if (s.state === "running") return s;
    let cur = s;
    if (cur.state === "ended") cur = reset(cur, fx);
    if (cur.mode === "countdown" && cur.total <= 0) return cur;
    const next = { ...cur, state: /** @type {const} */ ("running"), t0: at, now: at, live: "" };
    fx.push({ type: "timer", id: "tick", ms: TICK, then: { type: "tick" } });
    emit(next, "start", fx);
    return next;
  }
  /** @param {TimerState} s @param {import("./contract").Effect[]} fx @param {number} at @returns {TimerState} */
  function pause(s, fx, at) {
    if (s.state !== "running") return s;
    const base = elapsed({ ...s, now: at });
    fx.push({ type: "cancel-timer", id: "tick" });
    const next = { ...s, base, state: /** @type {const} */ ("paused"), now: at };
    emit(next, "pause", fx);
    return next;
  }
  /** @param {TimerState} s @param {import("./contract").Effect[]} fx @returns {TimerState} */
  function reset(s, fx) {
    fx.push({ type: "cancel-timer", id: "tick" });
    const next = { ...s, base: 0, state: /** @type {const} */ ("idle"), live: "" };
    emit(next, "reset", fx);
    return next;
  }
  /** @param {TimerState} s @param {import("./contract").Effect[]} fx @returns {TimerState} */
  function end(s, fx) {
    fx.push({ type: "cancel-timer", id: "tick" });
    const next = { ...s, base: s.total, state: /** @type {const} */ ("ended"), live: s.endLabel };
    emit(next, "end", fx);
    return next;
  }

  /** @param {TimerState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {TimerState} */
  function transition(s, e, fx) {
    const at = typeof e.at === "number" ? e.at : clockSource.now();
    switch (e.type) {
      case "start": return start(s, fx, at);
      case "pause": return pause(s, fx, at);
      case "reset": return reset(s, fx);
      case "toggle": return s.state === "running" ? pause(s, fx, at) : start(s, fx, at);
      case "restart": return start(reset(s, fx), fx, at);
      case "action": {
        if (e.action === "toggle") return transition(s, { type: "toggle", at }, fx);
        if (e.action === "reset") return reset(s, fx);
        if (e.action === "restart") return transition(s, { type: "restart", at }, fx);
        return s;
      }
      case "tick": {
        if (s.state !== "running") return s;
        const next = { ...s, now: at };
        if (next.mode === "countdown" && /** @type {number} */ (remaining(next)) <= 0) return end(next, fx);
        fx.push({ type: "timer", id: "tick", ms: TICK, then: { type: "tick" } });
        // 보이는 초가 같으면 상태를 바꾸지 않는다(같은 상태 + 타이머 효과: 구독자가 다시 그리지 않는다). 초가 바뀔 때만 now 를 옮긴다
        return shown(next) === shown(s) ? s : next;
      }
      case "connect":
        return auto({ ...s, connected: true }, fx, at);
      case "$options": {
        // 길이·방식·경고 시점·끝 알림·자동 시작이 바뀌었다. 지난 시간(base·t0)은 그대로 두고 남은 시간을 다시 센다
        const set = settings(/** @type {any} */ (e.options));
        const next = { ...s, ...set, now: s.state === "running" ? at : s.now };
        if (next.state === "running" && next.mode === "countdown" && /** @type {number} */ (remaining(next)) <= 0) return end(next, fx);
        return auto(next, fx, at);
      }
      case "$items": {
        const field = e.part === "display" ? "format" : e.part === "action" ? "action" : e.part === "when" ? "when" : null;
        if (!field) return s;
        const list = /** @type {any[]} */ (e.items).map(i => ({ key: i.key, [field]: i[field] || "" }));
        return e.part === "display" ? { ...s, displays: list } : e.part === "action" ? { ...s, actions: list } : { ...s, whens: list };
      }
      default:
        return s;
    }
  }

  /** @param {TimerState} s */
  function tone(s) {
    if (s.mode !== "countdown") return null;
    if (s.state === "ended") return "danger";
    if (s.state === "running" && s.total > s.warnAt * 1000 && shown(s) <= s.warnAt) return "warning";
    return null;
  }

  /** @param {TimerState} s @param {string} part @param {string | undefined} key @param {(e: import("./contract").MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-status": s.state, "data-tone": tone(s) });
      case "action": {
        const it = s.actions.find(x => x.key === key);
        const running = s.state === "running";
        if (!it) return bundle();
        return bundle({
          "aria-pressed": it.action === "toggle" ? ariaBool(running) : undefined,
          "data-pressed": it.action === "toggle" ? flag(running) : undefined,
          disabled: it.action === "restart" ? running : undefined
        }, {
          click: () => send({ type: "action", action: it.action })
        });
      }
      case "when": {
        const it = s.whens.find(x => x.key === key);
        return it ? bundle({ hidden: !String(it.when || "").split(/\s+/).includes(s.state) }) : bundle();
      }
      case "live":
        return bundle({ role: "status" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return bundle();
    }
  }

  /** @param {TimerState} s @param {string} part @param {unknown} _send @param {string} [key] */
  function children(s, part, _send, key) {
    if (part === "live") return s.live ? [s.live] : [];
    if (part === "display" && key !== undefined) {
      const it = s.displays.find(x => x.key === key);
      const sec = shown(s);
      return [it && it.format === "seconds" ? String(sec) : clock(sec, useHours(s))];
    }
    return undefined;
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    onConnect: send => { send({ type: "connect" }); return () => {}; },
    /** @param {(e: import("./contract").MachineEvent) => void} send @param {() => TimerState} get */
    api: (send, get) => /** @satisfies {TimerApi} */ ({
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
