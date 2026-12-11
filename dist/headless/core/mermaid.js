/* 생성물 — 고치지 않는다. 원천: src/headless/core/mermaid.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, iconSlot } from "./machine.js";
const MIN = 0.25, MAX = 3, STEP = 0.25;
const RESTORE_MS = 1500;
const MSG = { ok: "원문을 복사했습니다.", fail: "복사하지 못했습니다. 선택된 원문을 직접 복사해 주세요." };
export const mermaid = {
  name: "mermaid",
  parts: {
    root: { find: [{ self: true }], tag: "figure" },
    tablist: { find: [{ part: true }], tag: "div" },
    tab: { find: [{ part: true }], tag: "button", many: true, read: { view: { attr: "data-mermaid-view" } } },
    "zoom-out": { find: [{ part: true }], tag: "button" },
    "zoom-in": { find: [{ part: true }], tag: "button" },
    fit: { find: [{ part: true }], tag: "button" },
    "zoom-label": { find: [{ part: true }], tag: "span" },
    viewport: { find: [{ part: true }], tag: "div" },
    source: { find: [{ part: true }], tag: "pre" },
    copy: { find: [{ part: true }], tag: "button" },
    status: { find: [{ part: true }], tag: "span" }
  },
  options: {
    view: { attr: "data-view", default: "diagram" },
    zoom: { attr: "data-zoom", default: "1" }
  },
  create: (init) => createMermaid(init)
};
function createMermaid(init) {
  const o = (
    /** @type {any} */
    init.options
  );
  const viewOf = (v) => v === "source" ? "source" : "diagram";
  const zoomOf = (v) => {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : 1;
  };
  const tabs = (list) => (list || []).map((i) => ({ key: i.key, view: viewOf(i.view) }));
  const initial = { view: viewOf(o.view), zoom: zoomOf(o.zoom), copied: false, status: "", tabs: tabs(init.items.tab) };
  const root = { $part: "root" };
  function show(s, view, fx, focus) {
    if (focus) {
      const t = s.tabs.find(
        /** @param {MermaidTab} x */
        (x) => x.view === view
      );
      if (t) fx.push({ type: "focus", target: { $part: "tab", key: t.key } });
    }
    if (view === s.view) return s;
    fx.push({ type: "emit", target: root, name: "cherrie-mermaid:view", detail: { view } });
    return { ...s, view };
  }
  function zoomBy(s, d, fx) {
    const zoom = Math.min(MAX, Math.max(MIN, Math.round((s.zoom + d) * 100) / 100));
    fx.push({ type: "emit", target: root, name: "cherrie-mermaid:zoom", detail: { zoom } });
    return { ...s, zoom };
  }
  const restore = (fx) => fx.push({ type: "timer", id: "copied", ms: RESTORE_MS, then: { type: "restore" } });
  function transition(s, e, fx) {
    switch (e.type) {
      case "tab": {
        const t = s.tabs.find(
          /** @param {MermaidTab} x */
          (x) => x.key === e.key
        );
        return t ? show(s, t.view, fx, false) : s;
      }
      case "tab-key":
        return show(s, e.key === "ArrowLeft" || e.key === "Home" ? "diagram" : "source", fx, true);
      case "zoom":
        return zoomBy(s, e.by, fx);
      case "fit":
        fx.push({ type: "emit", target: root, name: "cherrie-mermaid:fit" });
        return s;
      case "copy":
        fx.push({ type: "clipboard", from: { $part: "source" }, timeout: 1e3, then: { type: "copied" }, otherwise: { type: "copy-failed" } });
        return s;
      case "copied":
        restore(fx);
        return { ...s, copied: true, status: MSG.ok };
      case "copy-failed": {
        const next = show(s, "source", fx, false);
        fx.push({ type: "select-text", target: { $part: "source" } });
        restore(fx);
        return { ...next, copied: false, status: MSG.fail };
      }
      case "restore":
        return { ...s, copied: false, status: "" };
      case "$items":
        return e.part === "tab" ? { ...s, tabs: tabs(e.items) } : s;
      case "$options": {
        const opt = (
          /** @type {any} */
          e.options
        );
        const zoom = zoomOf(opt.zoom), view = viewOf(opt.view);
        return zoom === s.zoom && view === s.view ? s : { ...s, zoom, view };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "data-view": s.view, "data-zoom": String(s.zoom) });
      case "tablist":
        return bundle({}, {
          keydown: (ev) => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(
              /** @type {string} */
              ev.key
            )) return;
            ev.preventDefault();
            send({ type: "tab-key", key: ev.key });
          }
        });
      case "tab": {
        const t = s.tabs.find(
          /** @param {MermaidTab} x */
          (x) => x.key === key
        );
        const on = !!t && t.view === s.view;
        return bundle({ "aria-selected": on ? "true" : "false", tabIndex: on ? 0 : -1 }, { click: () => send({ type: "tab", key }) });
      }
      case "zoom-out":
        return bundle({ disabled: s.zoom <= MIN }, { click: () => send({ type: "zoom", by: -STEP }) });
      case "zoom-in":
        return bundle({ disabled: s.zoom >= MAX }, { click: () => send({ type: "zoom", by: STEP }) });
      case "fit":
        return bundle({}, { click: () => send({ type: "fit" }) });
      case "viewport":
        return bundle({}, {
          keydown: (ev) => {
            if (ev.key === "+" || ev.key === "=") send({ type: "zoom", by: STEP });
            else if (ev.key === "-") send({ type: "zoom", by: -STEP });
            else if (ev.key === "0") send({ type: "fit" });
          }
        });
      case "copy":
        return bundle({}, { click: () => send({ type: "copy" }) });
      default:
        return bundle();
    }
  }
  function children(s, part) {
    if (part === "zoom-label") return [`${Math.round(s.zoom * 100)}%`];
    if (part === "copy") return [iconSlot(s.copied ? "check" : "copy")];
    if (part === "status") return s.status ? [s.status] : [];
    return void 0;
  }
  return createMachine({ initial, transition, props, children });
}
