/* 생성물 — 고치지 않는다. 원천: src/headless/core/tooltip.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, idFor } from "./machine.js";
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
const SIDES = ["top", "bottom"];
const ALIGNS = ["center", "start", "end"];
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
    side: { part: "tip", attr: "data-side", default: "top" },
    align: { part: "tip", attr: "data-align", default: "center" },
    describedby: { part: "trigger", attr: "aria-describedby", default: "" }
  },
  create: (init) => createTooltip(init)
};
export function createTooltip(init) {
  const tipId = init.ids.tip || idFor(init, "tip");
  const keyId = idFor(init, "tip-esc");
  const pick = (v, list) => list.includes(
    /** @type {string} */
    v
  ) ? (
    /** @type {string} */
    v
  ) : list[0];
  const initial = {
    hover: false,
    focus: false,
    dismissed: false,
    side: pick(init.options.side, SIDES),
    align: pick(init.options.align, ALIGNS),
    describedby: (
      /** @type {string} */
      init.options.describedby || ""
    )
  };
  const active = (s) => s.hover || s.focus;
  function track(prev, next, fx) {
    if (!active(prev) && active(next)) fx.push({ type: "listen-key", id: keyId, target: ref("root"), keys: ["Escape"], then: { type: "escape" } });
    else if (active(prev) && !active(next)) fx.push({ type: "unlisten", id: keyId });
    return next;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "enter":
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
        const o = (
          /** @type {Record<string, string | null | undefined>} */
          e.options
        );
        return { ...s, side: pick(o.side, SIDES), align: pick(o.align, ALIGNS), describedby: o.describedby || "" };
      }
      default:
        return s;
    }
  }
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
