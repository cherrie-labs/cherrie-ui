/* Tooltip — 단추에 이름·단축키를 덧붙이는 말풍선. DOM 을 모른다.
   뿌리는 단추와 말풍선을 감싸는 요소(data-cherrie="tooltip")다. 말풍선은 role="tooltip" 으로, 단추는 첫 조작 요소로 찾는다.
   보이고 숨기는 모양은 디자인 CSS 가 :hover·:focus-within 으로 한다. 코어는 단추의 aria-describedby 를 잇고,
   가리킴이나 초점이 있는 동안 말풍선에 값 없는 data-open 을, Esc 로 닫으면 뿌리에 data-dismissed 를 낸다.
   놓인 쪽은 상태 사전대로 data-side(top|bottom)·data-align(center|start|end)이다. 작성자가 말풍선에 적은 값을 읽고(없으면 top·center) 그대로 다시 낸다.
   Esc 는 초점이 다른 곳에 있어도 가리키는 동안 받는다(문서 전체 키 듣기: listen-key). */

import { createMachine, flag, ref, bundle, idFor } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */

/**
 * @typedef {{ hover: boolean, focus: boolean, dismissed: boolean, side: string, align: string, describedby: string }} TooltipState
 */

/** 첫 조작 요소(옛 스크립트의 Cherrie.focus.selector 와 같다) */
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

const SIDES = ["top", "bottom"];
const ALIGNS = ["center", "start", "end"];

/** @type {import("./contract").ComponentSpec<import("./contract").NoApi, import("./contract").NoEvents>} */
export const tooltip = {
  name: "tooltip",
  parts: {
    root: { find: [{ self: true }], tag: "span" },
    /** 말풍선 */
    tip: { find: [{ role: ["tooltip"] }], tag: "span" },
    /** 말풍선이 설명하는 단추. 첫 조작 요소, 없으면 첫 자식 */
    trigger: { find: [{ native: FOCUSABLE }, { native: ":scope > :first-child" }], tag: "button" }
  },
  options: {
    side: { part: "tip", attr: "data-side", default: "top", propType: '"top" | "bottom"' },
    align: { part: "tip", attr: "data-align", default: "center", propType: '"center" | "start" | "end"' },
    describedby: { part: "trigger", attr: "aria-describedby", default: "" }
  },
  create: init => createTooltip(init)
};

/** @param {MachineInit} init */
export function createTooltip(init) {
  const tipId = init.ids.tip || idFor(init, "tip");
  const keyId = idFor(init, "tip-esc");
  /**
   * @param {unknown} v
   * @param {string[]} list
   * @returns {string}
   */
  const pick = (v, list) => (list.includes(/** @type {string} */ (v)) ? /** @type {string} */ (v) : list[0]);

  /** @type {TooltipState} */
  const initial = {
    hover: false,
    focus: false,
    dismissed: false,
    side: pick(init.options.side, SIDES),
    align: pick(init.options.align, ALIGNS),
    describedby: /** @type {string} */ (init.options.describedby) || ""
  };

  /** @param {TooltipState} s */
  const active = s => s.hover || s.focus;

  /** 가리킴·초점이 바뀐 뒤: 있는 동안만 문서의 Esc 를 듣는다 */
  /**
   * @param {TooltipState} prev
   * @param {TooltipState} next
   * @param {Effect[]} fx
   * @returns {TooltipState}
   */
  function track(prev, next, fx) {
    if (!active(prev) && active(next)) fx.push({ type: "listen-key", id: keyId, target: ref("root"), keys: ["Escape"], then: { type: "escape" } });
    else if (active(prev) && !active(next)) fx.push({ type: "unlisten", id: keyId });
    return next;
  }

  /**
   * @param {TooltipState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {TooltipState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "enter":
        // 다시 가리키면 Esc 로 닫은 것을 푼다(옛 스크립트의 mouseenter)
        return track(s, { ...s, hover: true, dismissed: false }, fx);
      case "leave":
        return track(s, { ...s, hover: false }, fx);
      case "focus-in":
        return track(s, { ...s, focus: true, dismissed: false }, fx);
      case "focus-out":
        return e.inside ? s : track(s, { ...s, focus: false }, fx);
      case "escape":
        return active(s) ? { ...s, dismissed: true } : s;
      case "$options": {
        const o = /** @type {Record<string, string | null | undefined>} */ (e.options);
        return { ...s, side: pick(o.side, SIDES), align: pick(o.align, ALIGNS), describedby: o.describedby || "" };
      }
      default:
        return s;
    }
  }

  /**
   * @param {TooltipState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-dismissed": flag(s.dismissed) }, {
          pointerenter: () => send({ type: "enter" }),
          pointerleave: () => send({ type: "leave" }),
          focusin: () => send({ type: "focus-in" }),
          focusout: (ev, info) => send({ type: "focus-out", inside: info.relatedInside })
        });
      case "tip":
        return bundle({
          id: tipId,
          role: "tooltip",
          "data-open": flag(active(s) && !s.dismissed),
          "data-side": s.side,
          "data-align": s.align
        });
      case "trigger": {
        // 작성자가 적은 설명 id 를 남기고 말풍선 id 를 더한다
        const ids = s.describedby.split(/\s+/).filter(Boolean);
        if (!ids.includes(tipId)) ids.push(tipId);
        return bundle({ "aria-describedby": ids.join(" ") });
      }
      default:
        return bundle();
    }
  }

  return createMachine({ initial, transition, props });
}
