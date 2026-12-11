/* HoverCard — 링크·아바타에 가리킴을 올리거나 키보드로 초점을 옮기면 뜨는 미리보기 카드. DOM 을 모른다.
   뿌리는 트리거와 카드를 감싸는 요소(data-cherrie="hover-card")다. 카드는 role="dialog"(또는 popover 를 단 요소), 트리거는 카드가 아닌 첫 자식이다.
   카드는 popover="manual" 로 최상위 층에 뜨고(떠 있는 층 공용: float.js), 열고 닫기는 가리킴·초점을 따라 코어가 정한다.
   - 가리킴: 0.5초(data-open-delay) 뒤 열고, 떠나면 0.2초(data-close-delay) 뒤 닫는다. 손가락(pointerType touch)으로는 열지 않는다.
   - 초점: 키보드로 온 초점(:focus-visible)이 트리거에 오면 바로 연다. 초점이 뿌리 밖으로 나가면 닫는다.
   - Esc: 열린 동안 문서 전체에서 받는다. 닫고, 가리킴이 나갔다 들어오거나 초점이 나갔다 들어올 때까지 다시 열지 않는다. */

import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */

/**
 * @typedef {{
 *   open: boolean, touched: boolean, dismissed: boolean, focusInside: boolean,
 *   openDelay: number, closeDelay: number, popover: string, role: string | null,
 * }} HoverCardState
 */

/**
 * 명령형 API
 * @typedef {{ open: () => void, close: () => void }} HoverCardApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ open: {} }} HoverCardEvents
 */

/** @type {import("./contract").ComponentSpec<HoverCardApi, HoverCardEvents>} */
export const hoverCard = {
  name: "hover-card",
  parts: {
    root: { find: [{ self: true }], tag: "span" },
    /** 카드. 트리거 바로 뒤에 둔다(Tab 이 트리거에서 카드 안 링크로 이어진다) */
    card: { find: [{ role: ["dialog"] }, { native: ":scope > [popover]" }], tag: "span" },
    /** 트리거: 카드가 아닌 첫 자식 */
    trigger: { find: [{ native: ':scope > :not([role="dialog"]):not([popover])' }], tag: "a" }
  },
  options: {
    openDelay: { attr: "data-open-delay", number: true, default: 500 },
    closeDelay: { attr: "data-close-delay", number: true, default: 200 },
    popover: { part: "card", attr: "popover" },
    role: { part: "card", attr: "role" }
  },
  controls: {
    open: { type: "boolean", get: (/** @type {HoverCardState} */ s) => s.open, set: v => ({ type: v ? "show" : "hide" }), normalize: v => !!v }
  },
  create: init => createHoverCard(init)
};

/** @param {MachineInit} init */
export function createHoverCard(init) {
  const anchor = createAnchor(init);
  const card = ref("card");
  /**
   * @param {unknown} v
   * @param {number} d
   * @returns {number}
   */
  const num = (v, d) => (typeof v === "number" && Number.isFinite(v) ? v : d);

  /** @type {HoverCardState} */
  const initial = {
    open: false,
    touched: false,
    dismissed: false,
    focusInside: false,
    openDelay: num(init.options.openDelay, 500),
    closeDelay: num(init.options.closeDelay, 200),
    popover: /** @type {string} */ (init.options.popover) || "manual",
    role: /** @type {string | null} */ (init.options.role) || null
  };

  /**
   * @param {HoverCardState} s
   * @param {Effect[]} fx
   * @returns {HoverCardState}
   */
  function show(s, fx) {
    fx.push({ type: "cancel-timer", id: "close" });
    if (s.open || s.dismissed) return s;
    fx.push({ type: "show-popover", target: card });
    fx.push(placeEffect("card", "trigger"));
    fx.push({ type: "listen-key", id: "esc", target: ref("root"), keys: ["Escape"], capture: true, prevent: true, then: { type: "escape" } });
    fx.push(/** @satisfies {import("./contract").Emit<HoverCardEvents, "open">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:open` }));
    return { ...s, open: true, touched: true };
  }

  /**
   * @param {HoverCardState} s
   * @param {Effect[]} fx
   * @returns {HoverCardState}
   */
  function hide(s, fx) {
    fx.push({ type: "cancel-timer", id: "open" });
    if (!s.open) return s;
    fx.push({ type: "unlisten", id: "esc" });
    fx.push({ type: "hide-popover", target: card });
    return { ...s, open: false };
  }

  /**
   * @param {HoverCardState} s
   * @param {Effect[]} fx
   * @returns {HoverCardState}
   */
  function scheduleClose(s, fx) {
    fx.push({ type: "cancel-timer", id: "open" });
    fx.push({ type: "timer", id: "close", ms: s.closeDelay, then: { type: "hide" } });
    return s;
  }

  /**
   * @param {HoverCardState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {HoverCardState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "show":
        return show(s, fx);
      case "hide":
        return hide(s, fx);
      case "enter":
        if (e.pointerType === "touch") return s;
        fx.push({ type: "cancel-timer", id: "close" });
        fx.push({ type: "timer", id: "open", ms: s.openDelay, then: { type: "show" } });
        return s;
      case "leave": {
        if (e.pointerType === "touch") return s;
        // 초점이 안에 남아 있으면 Esc 로 닫은 것을 그대로 둔다
        const next = s.focusInside ? s : { ...s, dismissed: false };
        return scheduleClose(next, fx);
      }
      case "focus-in": {
        fx.push({ type: "cancel-timer", id: "close" });
        const next = s.focusInside ? s : { ...s, focusInside: true };
        return e.trigger && e.visible ? show(next, fx) : next;
      }
      case "focus-out":
        if (e.inside) return s;
        return scheduleClose({ ...s, dismissed: false, focusInside: false }, fx);
      case "escape": {
        // 다시 가리키거나 초점이 나갔다 들어올 때까지 열지 않는다. 초점이 카드 안이면 트리거로 돌린다
        const next = hide({ ...s, dismissed: true }, fx);
        fx.push({ type: "focus", target: ref("trigger"), onlyIfFocusIn: [card] });
        return next;
      }
      case "$options": {
        const o = /** @type {Record<string, string | null | undefined>} */ (e.options);
        return {
          ...s,
          openDelay: num(o.openDelay, 500),
          closeDelay: num(o.closeDelay, 200),
          popover: o.popover || "manual",
          role: o.role || null
        };
      }
      default:
        return s;
    }
  }

  /**
   * @param {HoverCardState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({}, {
          pointerenter: ev => send({ type: "enter", pointerType: ev.pointerType }),
          pointerleave: ev => send({ type: "leave", pointerType: ev.pointerType }),
          focusin: (ev, info) => send({ type: "focus-in", trigger: info.targetParts.includes("trigger"), visible: !!info.focusVisible }),
          focusout: (ev, info) => send({ type: "focus-out", inside: info.relatedInside })
        });
      case "trigger":
        // 처음 열기 전에는 펼침 상태를 적지 않는다(옛 스크립트와 같다)
        return bundle({
          "aria-expanded": s.touched ? ariaBool(s.open) : undefined,
          "data-expanded": flag(s.open)
        }, {}, anchor.anchorStyle);
      case "card":
        return bundle({
          // 작성자가 다른 역할을 주지 않았으면 dialog 다. 코어가 적은 dialog 를 연결 층이 문서에서 다시 읽어 와도 계속 낸다
          // (요소를 그리는 연결 층은 코어가 내지 않은 속성을 지운다. 내다 말다 하면 읽기와 그리기가 끝없이 되풀이된다)
          role: s.role && s.role !== "dialog" ? undefined : "dialog",
          popover: s.popover,
          hidden: false,
          "data-open": flag(s.open)
        }, {}, anchor.floatStyle);
      default:
        return bundle();
    }
  }

  return createMachine({
    initial,
    transition,
    props,
    controls: hoverCard.controls,
    /** @param {(e: MachineEvent) => void} send */
    api: send => /** @satisfies {HoverCardApi} */ ({
      open: () => send({ type: "show" }),
      close: () => send({ type: "hide" })
    })
  });
}
