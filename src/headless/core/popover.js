/* Popover — 단추 옆에 뜨는 작은 상자. DOM 을 모른다.
   뿌리는 여는 단추(data-cherrie="popover", aria-controls="상자 id")다. 상자는 popover 로 최상위 층에 뜬다.
   열고 닫기·바깥 누르기·Esc 는 popover(popovertarget)가, 자리는 CSS anchor positioning 이 맡는다(떠 있는 층 공용: float.js).
   코어는 초점만 정한다: 키보드로 열면 상자의 첫 조작 요소, 포인터·스크립트로 열면 상자 자체. 닫히면 초점이 상자 안(또는 body)에 있을 때만 단추로.
   상자 안의 data-cherrie-close 는 상자를 닫는다. */

import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */

/**
 * @typedef {{ open: boolean, byKeyboard: boolean, popover: string, tabindex: string | null }} PopoverState
 */

/**
 * 명령형 API
 * @typedef {{ open: () => void, close: () => void }} PopoverApi
 */

/** @type {import("./contract").ComponentSpec<PopoverApi, import("./contract").NoEvents>} */
export const popover = {
  name: "popover",
  parts: {
    /** 여는 단추 */
    root: { find: [{ self: true }], tag: "button" },
    /** 상자(뿌리의 aria-controls 가 가리키는 요소) */
    content: { find: [{ idref: "aria-controls" }], tag: "div" },
    /** 상자 안의 닫는 단추 */
    closer: { find: [{ attr: "data-cherrie-close" }], within: "content", many: true, tag: "button" }
  },
  options: {
    popover: { part: "content", attr: "popover" },
    // 작성자가 상자에 tabindex 를 적었으면 그대로 둔다(옛 스크립트는 없을 때만 -1 을 단다)
    tabindex: { part: "content", attr: "tabindex" }
  },
  controls: {
    open: {
      type: "boolean",
      get: (/** @type {PopoverState} */ s) => s.open,
      set: v => ({ type: v ? "open" : "close" }),
      normalize: v => !!v
    }
  },
  create: init => createPopover(init)
};

/** @param {MachineInit} init */
export function createPopover(init) {
  const anchor = createAnchor(init);
  const contentId = init.ids.content || idFor(init, "popover");
  const content = ref("content");

  /** @type {PopoverState} */
  const initial = {
    open: false,
    byKeyboard: false,
    popover: /** @type {string} */ (init.options.popover) || "auto",
    tabindex: /** @type {string | null} */ (init.options.tabindex) ?? null
  };

  /**
   * @param {PopoverState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {PopoverState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "open":
        if (s.open) return s;
        fx.push({ type: "show-popover", target: content });
        return s.byKeyboard ? { ...s, byKeyboard: false } : s;
      case "close":
        if (!s.open) return s;
        fx.push({ type: "hide-popover", target: content });
        return s;
      case "trigger-click":
        // Enter·Space 로 누른 단추의 click 은 detail 이 0 이다. toggle 은 click 뒤에 오므로 여기서 적어 둔다
        return { ...s, byKeyboard: e.detail === 0 };
      case "toggle": {
        const isOpen = e.newState === "open";
        if (isOpen) {
          fx.push(placeEffect("content", "root"));
          // 키보드로 열면 첫 조작 요소, 포인터·스크립트로 열면 상자 자체(윤곽 없음, Tab 한 번에 첫 요소)
          fx.push(s.byKeyboard
            ? { type: "focus-initial", strategies: [{ match: "tabbable", within: content }], fallback: content }
            : { type: "focus", target: content });
        } else {
          fx.push({ type: "focus", target: ref("root"), onlyIfFocusIn: [content], orBody: true });
        }
        return { ...s, open: isOpen, byKeyboard: false };
      }
      case "$options": {
        const o = /** @type {Record<string, string | null | undefined>} */ (e.options);
        return { ...s, popover: o.popover || "auto", tabindex: o.tabindex ?? null };
      }
      default:
        return s;
    }
  }

  /**
   * @param {PopoverState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({
          popovertarget: contentId,
          "aria-haspopup": "dialog",
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open)
        }, {
          click: ev => send({ type: "trigger-click", detail: ev.detail })
        }, anchor.anchorStyle);
      case "content":
        return bundle({
          id: contentId,
          role: "dialog",
          popover: s.popover,
          hidden: false,
          // 작성자가 적은 tabindex 가 있으면 건드리지 않는다(코어가 적은 -1 을 다시 읽어도 같은 값이다)
          tabindex: s.tabindex === null || s.tabindex === "-1" ? "-1" : undefined,
          "data-open": flag(s.open)
        }, {
          toggle: ev => send({ type: "toggle", newState: ev.newState })
        }, anchor.floatStyle);
      case "closer":
        return bundle({}, { click: () => send({ type: "close" }) });
      default:
        return bundle();
    }
  }

  return createMachine({
    initial,
    transition,
    props,
    controls: popover.controls,
    // 열림은 브라우저 popover 가 원천이다(popovertarget, 바깥 누르기, Esc)
    facts: ["toggle"],
    /** @type {(send: (e: import("./contract").MachineEvent) => void, get: () => PopoverState) => PopoverApi} */
    api: send => ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" })
    })
  });
}
