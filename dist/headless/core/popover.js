/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/popover.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";
export const popover = { name: "popover", parts: { root: { find: [{ self: true }], tag: "button" }, content: { find: [{ idref: "aria-controls" }], tag: "div" }, closer: { find: [{ attr: "data-cherrie-close" }], within: "content", many: true, tag: "button" } }, options: { popover: { part: "content", attr: "popover" }, tabindex: { part: "content", attr: "tabindex" } }, controls: { open: { type: "boolean", get: (s) => s.open, set: (v) => ({ type: v ? "open" : "close" }), normalize: (v) => !!v } }, create: (init) => createPopover(init) };
export function createPopover(init) {
  const anchor = createAnchor(init);
  const contentId = init.ids.content || idFor(init, "popover");
  const content = ref("content");
  const initial = { open: false, byKeyboard: false, popover: init.options.popover || "auto", tabindex: init.options.tabindex ?? null };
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
        return { ...s, byKeyboard: e.detail === 0 };
      case "toggle": {
        const isOpen = e.newState === "open";
        if (isOpen) {
          fx.push(placeEffect("content", "root"));
          fx.push(s.byKeyboard ? { type: "focus-initial", strategies: [{ match: "tabbable", within: content }], fallback: content } : { type: "focus", target: content });
        } else {
          fx.push({ type: "focus", target: ref("root"), onlyIfFocusIn: [content], orBody: true });
        }
        return { ...s, open: isOpen, byKeyboard: false };
      }
      case "$options": {
        const o = e.options;
        return { ...s, popover: o.popover || "auto", tabindex: o.tabindex ?? null };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ popovertarget: contentId, "aria-haspopup": "dialog", "aria-expanded": ariaBool(s.open), "data-expanded": flag(s.open) }, { click: (ev) => send({ type: "trigger-click", detail: ev.detail }) }, anchor.anchorStyle);
      case "content":
        return bundle({ id: contentId, role: "dialog", popover: s.popover, hidden: false, tabindex: s.tabindex === null || s.tabindex === "-1" ? "-1" : void 0, "data-open": flag(s.open) }, { toggle: (ev) => send({ type: "toggle", newState: ev.newState }) }, anchor.floatStyle);
      case "closer":
        return bundle({}, { click: () => send({ type: "close" }) });
      default:
        return bundle();
    }
  }
  return createMachine({ initial, transition, props, controls: popover.controls, facts: ["toggle"], api: (send) => ({ open: () => send({ type: "open" }), close: () => send({ type: "close" }) }) });
}
