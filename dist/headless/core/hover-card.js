/* 생성물 — 고치지 않는다. 원천: src/headless/core/hover-card.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";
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
    open: { type: "boolean", get: (s) => s.open, set: (v) => ({ type: v ? "show" : "hide" }), normalize: (v) => !!v }
  },
  create: (init) => createHoverCard(init)
};
export function createHoverCard(init) {
  const anchor = createAnchor(init);
  const card = ref("card");
  const num = (v, d) => typeof v === "number" && Number.isFinite(v) ? v : d;
  const initial = {
    open: false,
    touched: false,
    dismissed: false,
    focusInside: false,
    openDelay: num(init.options.openDelay, 500),
    closeDelay: num(init.options.closeDelay, 200),
    popover: (
      /** @type {string} */
      init.options.popover || "manual"
    ),
    role: (
      /** @type {string | null} */
      init.options.role || null
    )
  };
  function show(s, fx) {
    fx.push({ type: "cancel-timer", id: "close" });
    if (s.open || s.dismissed) return s;
    fx.push({ type: "show-popover", target: card });
    fx.push(placeEffect("card", "trigger"));
    fx.push({ type: "listen-key", id: "esc", target: ref("root"), keys: ["Escape"], capture: true, prevent: true, then: { type: "escape" } });
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:open` });
    return { ...s, open: true, touched: true };
  }
  function hide(s, fx) {
    fx.push({ type: "cancel-timer", id: "open" });
    if (!s.open) return s;
    fx.push({ type: "unlisten", id: "esc" });
    fx.push({ type: "hide-popover", target: card });
    return { ...s, open: false };
  }
  function scheduleClose(s, fx) {
    fx.push({ type: "cancel-timer", id: "open" });
    fx.push({ type: "timer", id: "close", ms: s.closeDelay, then: { type: "hide" } });
    return s;
  }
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
        const next = hide({ ...s, dismissed: true }, fx);
        fx.push({ type: "focus", target: ref("trigger"), onlyIfFocusIn: [card] });
        return next;
      }
      case "$options": {
        const o = (
          /** @type {Record<string, string | null | undefined>} */
          e.options
        );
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
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({}, {
          pointerenter: (ev) => send({ type: "enter", pointerType: ev.pointerType }),
          pointerleave: (ev) => send({ type: "leave", pointerType: ev.pointerType }),
          focusin: (ev, info) => send({ type: "focus-in", trigger: info.targetParts.includes("trigger"), visible: !!info.focusVisible }),
          focusout: (ev, info) => send({ type: "focus-out", inside: info.relatedInside })
        });
      case "trigger":
        return bundle({
          "aria-expanded": s.touched ? ariaBool(s.open) : void 0,
          "data-expanded": flag(s.open)
        }, {}, anchor.anchorStyle);
      case "card":
        return bundle({
          role: s.role ? void 0 : "dialog",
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
    api: (send) => ({
      open: () => send({ type: "show" }),
      close: () => send({ type: "hide" })
    })
  });
}
