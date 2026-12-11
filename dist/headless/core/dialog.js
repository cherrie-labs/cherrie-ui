/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/dialog.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, idFor, privateShared } from "./machine.js";
import { createStack } from "./stack.js";
import { particle } from "./text.js";
export const DIALOG_PARTS = { root: { find: [{ self: true }], tag: "dialog" }, opener: { find: [{ opener: "data-cherrie-open" }], many: true, read: { haspopup: { attr: "aria-haspopup" } }, tag: "button" }, closer: { find: [{ attr: "data-cherrie-close" }], many: true, tag: "button" }, panel: { find: [{ role: ["dialog", "alertdialog", "document"] }, { part: true }, { self: true }], tag: "div" }, title: { find: [{ idref: "aria-labelledby" }], tag: "h2" }, cancel: { find: [{ part: true }], tag: "button" }, close: { find: [{ part: true }], tag: "button", also: ["closer"] }, body: { find: [{ part: true }], tag: "div" }, footer: { find: [{ part: true }], tag: "div" }, head: { find: [{ part: true }], tag: "div" }, back: { generate: { tag: "button", near: "title", up: 1, where: "prepend", fallback: [{ near: "head", where: "prepend" }, { near: "panel", where: "prepend" }] } } };
export const DIALOG_CONTROLS = { open: { type: "boolean", get: (s) => s.status === "open", set: (v) => ({ type: v ? "open" : "close" }), normalize: (v) => !!v } };
function makeSpec(name, variant) {
  return { name, parts: DIALOG_PARTS, options: { alert: { any: [{ attr: "role", equals: "alertdialog" }, { part: "panel", attr: "role", equals: "alertdialog" }] }, alertPanel: { part: "panel", attr: "role", equals: "alertdialog", internal: true }, variant: { attr: "data-variant", default: variant, propType: '"dialog" | "drawer"' }, sheet: { attr: "data-sheet-form", present: true }, open: { attr: "open", present: true } }, controls: DIALOG_CONTROLS, create: (init) => createDialog(init) };
}
export const dialog = makeSpec("dialog", "dialog");
export const drawer = makeSpec("drawer", "drawer");
export function createDialog(init, tweak = {}) {
  const holder = { machine: null };
  const def = dialogDef(init, holder, tweak);
  holder.machine = createMachine(def);
  return holder.machine;
}
export function dialogDef(init, holder, tweak = {}) {
  const eventBase = `cherrie-${init.name}`;
  const variant = init.options.variant === "drawer" ? "drawer" : "dialog";
  const stackId = idFor(init, "layer");
  const isDrawer = variant === "drawer";
  const shared = init.shared || privateShared();
  const stack = isDrawer ? shared("cherrie:drawer-stack", () => createStack(3)) : null;
  const ext = tweak.extend || {};
  const initial = { status: init.options.open ? "open" : "closed", variant, alert: !!init.options.alert, alertPanel: !!init.options.alertPanel, sheet: !!init.options.sheet, label: init.label || "", openers: Object.fromEntries((init.items.opener || []).map((it) => [it.key, { haspopup: it.haspopup }])), backdropDown: false, pos: null, ...ext.state || {} };
  const entry = (s) => ({ id: stackId, label: s.label, close: () => holder.machine.send({ type: "close" }) });
  const position = () => {
    const p = stack ? stack.position(stackId) : null;
    return p && { level: p.level, depth: p.depth, below: p.below && { label: p.below.label } };
  };
  const panel = ref("panel"), closer = ref("closer"), close = ref("close");
  function initialFocus(state) {
    if (ext.focus) return ext.focus(state);
    if (isDrawer) {
      return { type: "focus-initial", strategies: [{ match: "autofocus", within: panel }], fallback: panel, preventScroll: true };
    }
    const strategies = [{ match: "autofocus", within: panel }];
    if (tweak.first) strategies.push({ match: "ref", ref: tweak.first, within: panel });
    if (state.alert) {
      strategies.push({ match: "ref", ref: ref("cancel"), within: panel });
      return { type: "focus-initial", strategies, fallback: panel };
    }
    strategies.push({ match: "tabbable", within: ref("body") });
    strategies.push({ match: "tabbable", within: ref("footer") });
    strategies.push({ match: "tabbable", within: panel, exclude: [close] });
    return { type: "focus-initial", strategies, fallback: panel };
  }
  function openIt(s, fx, external) {
    if (!external) fx.push({ type: "show-modal", target: ref("root") });
    if (isDrawer) fx.push({ type: "scroll-top", target: ref("body") });
    fx.push(initialFocus(s));
    fx.push({ type: "emit", target: ref("root"), name: `${eventBase}:open` });
    return { ...s, status: "open", backdropDown: false, pos: null };
  }
  function transition(s, e, fx) {
    return ext.transition ? ext.transition(s, e, fx, (ev, st) => baseTransition(st || s, ev || e, fx)) : baseTransition(s, e, fx);
  }
  function baseTransition(s, e, fx) {
    switch (e.type) {
      case "open": {
        if (s.status !== "closed") return s;
        if (isDrawer && stack && (stack.full() || stack.has(stackId))) return s;
        return openIt(s, fx, false);
      }
      case "close": {
        if (s.status !== "open") return s;
        fx.push({ type: "exit", target: ref("root"), then: { type: "exit-done" } });
        return { ...s, status: "closing", backdropDown: false, pos: null };
      }
      case "exit-done": {
        if (s.status !== "closing") return s;
        fx.push({ type: "close-modal", target: ref("root") });
        return { ...s, status: "closed" };
      }
      case "native-close": {
        fx.push({ type: "emit", target: ref("root"), name: `${eventBase}:close` });
        return s.status === "closed" ? s : { ...s, status: "closed", pos: null };
      }
      case "backdrop-down":
        return s.backdropDown === e.self ? s : { ...s, backdropDown: !!e.self };
      case "backdrop-click": {
        const hit = s.backdropDown && e.self;
        const next = s.backdropDown ? { ...s, backdropDown: false } : s;
        return hit ? transition(next, { type: "close", via: "backdrop" }, fx) : next;
      }
      case "stack": {
        if (s.status !== "open") return s;
        const pos = position();
        return JSON.stringify(pos) === JSON.stringify(s.pos) ? s : { ...s, pos };
      }
      case "$items": {
        if (e.part !== "opener") return s;
        const items = e.items;
        return { ...s, openers: Object.fromEntries(items.map((it) => [it.key, { haspopup: it.haspopup }])) };
      }
      case "$options": {
        const o = e.options;
        const next = { ...s, alert: !!o.alert, alertPanel: !!o.alertPanel, sheet: !!o.sheet };
        if (o.open === true && s.status === "closed") return openIt(next, fx, true);
        if (o.open === false && s.status !== "closed") {
          return { ...next, status: "closed", pos: null, backdropDown: false };
        }
        return next;
      }
      case "$label":
        return e.label === s.label ? s : { ...s, label: String(e.label || "") };
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    const base = baseProps(s, part, key, send);
    return ext.props ? ext.props(s, part, key, send, base) : base;
  }
  function baseProps(s, part, key, send) {
    switch (part) {
      case "root": {
        const pos = s.pos;
        const attrs = { role: s.alert && !s.alertPanel ? "alertdialog" : void 0, "data-open": flag(s.status !== "closed"), "data-closing": flag(s.status === "closing"), "data-sheet-form": flag(!!s.sheet) };
        let style;
        if (isDrawer) {
          attrs["data-level"] = pos ? String(pos.level) : s.status === "closing" ? void 0 : null;
          attrs["data-under"] = flag(pos && pos.depth > 0);
          style = { "--_depth": pos ? String(pos.depth) : null };
        }
        return bundle(attrs, { cancel: (ev) => {
          if (s.status === "closed") return;
          ev.preventDefault();
          send({ type: "close", via: "esc" });
        }, keydown: (ev, info) => {
          if (ev.key !== "Escape" || s.status !== "open" || info.popoverInside) return;
          if (transition(s, { type: "close", via: "esc" }, []) === s) ev.preventDefault();
        }, close: () => send({ type: "native-close" }), pointerdown: (ev, info) => send({ type: "backdrop-down", self: info.self }), click: (ev, info) => send({ type: "backdrop-click", self: info.self }) }, style);
      }
      case "opener": {
        const o = key && s.openers[key] || {};
        const exp = tweak.expanded ? { "aria-expanded": s.status === "open" ? "true" : "false", "data-expanded": flag(s.status === "open") } : {};
        return bundle({ "aria-haspopup": o.haspopup || "dialog", ...exp }, { click: (ev) => {
          ev.preventDefault();
          send({ type: "open" });
        } });
      }
      case "closer":
      case "cancel":
        return bundle({}, { click: () => send({ type: "close" }) });
      case "back": {
        const pos = s.pos;
        if (!pos || !pos.below) return null;
        const below = pos.below.label || "이전";
        return bundle({ type: "button", "data-cherrie-part": "back", "aria-label": `${particle(below, "으로/로")} 돌아가기` }, { click: () => send({ type: "close" }) });
      }
      default:
        if (tweak.closeOn && tweak.closeOn.includes(part)) return bundle({}, { click: () => send({ type: "close" }) });
        return bundle();
    }
  }
  function children(s, part) {
    if (part !== "back") return void 0;
    const pos = s.pos;
    if (!pos || !pos.below) return void 0;
    return [iconSlot("arrow-left"), { tag: "span", children: [pos.below.label || "이전"] }];
  }
  function after(prev, next, send) {
    if (!stack) return;
    const was = prev.status === "open", now = next.status === "open";
    if (!was && now) {
      if (!stack.has(stackId)) stack.push(entry(next));
      send({ type: "stack" });
    } else if (was && !now) {
      if (next.status === "closing") stack.above(stackId).forEach((x) => x.close());
      stack.remove(stackId);
    }
  }
  return { initial, transition, props, children, after, controls: { ...DIALOG_CONTROLS, ...ext.controls || {} }, facts: ["native-close"], api: (send, get) => ({ open: () => send({ type: "open" }), close: () => send({ type: "close" }), ...ext.api ? ext.api(send, get) : {} }), onDestroy: () => {
    if (stack) stack.remove(stackId);
  }, onConnect: (send, get) => {
    if (!stack) return () => {
    };
    const off = stack.subscribe(() => send({ type: "stack" }));
    if (get().status === "open" && !stack.has(stackId)) stack.push(entry(get()));
    send({ type: "stack" });
    return () => {
      off();
      stack.remove(stackId);
    };
  } };
}
