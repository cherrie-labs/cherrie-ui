/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/tabs.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
export const tabs = { name: "tabs", parts: { root: { find: [{ self: true }], tag: "div" }, list: { find: [{ role: ["tablist"] }], tag: "div" }, tab: { find: [{ role: ["tab"] }], within: "list", many: true, tag: "button", read: { id: { attr: "id" }, controls: { attr: "aria-controls" }, value: { any: [{ attr: "data-value" }, { attr: "value" }] }, disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] }, selected: { attr: "aria-selected", equals: "true" } } }, panel: { find: [{ idref: "aria-controls", from: "tab" }, { role: ["tabpanel"] }], many: true, tag: "div", read: { id: { attr: "id" }, value: { attr: "data-value" } } }, indicator: { generate: { tag: "span", near: "list", where: "prepend" } } }, options: { variant: { attr: "data-variant", default: "line", propType: '"line" | "segmented"' } }, controls: { value: { type: "string", get: (s) => {
  const t = s.tabs.find((x) => x.key === s.selected);
  return t ? nameOf(s, t) : "";
}, set: (v) => ({ type: "select-id", id: v, silent: true }), normalize: (v) => v == null ? "" : String(v) } }, create: (init) => createTabs(init) };
const toTab = (raw) => ({ key: raw.key, id: String(raw.id || ""), controls: String(raw.controls || ""), value: String(raw.value ?? ""), disabled: !!raw.disabled, selected: !!raw.selected });
const toPanel = (raw) => ({ key: raw.key, id: String(raw.id || ""), value: String(raw.value ?? "") });
const idSafe = (key) => String(key).replace(/[^A-Za-z0-9_-]/g, "");
const authored = (v, base) => v && !v.startsWith(`${base}-`) ? v : "";
const panelId = (s, p) => authored(p.id, s.ids.panel) || `${s.ids.panel}-${idSafe(p.key)}`;
const panelOf = (s, t) => {
  const controls = authored(t.controls, s.ids.panel);
  if (controls) return s.panels.find((p) => panelId(s, p) === controls) || null;
  if (t.value) return s.panels.find((p) => p.value === t.value) || null;
  return s.panels[s.tabs.indexOf(t)] || null;
};
const tabId = (s, t) => authored(t.id, s.ids.tab) || (panelOf(s, t) ? `${s.ids.tab}-${idSafe(t.key)}` : "");
const nameOf = (s, t) => t.value || tabId(s, t);
const tabNamed = (s, name) => name ? s.tabs.find((t) => t.value === name) || s.tabs.find((t) => tabId(s, t) === name) : void 0;
export function createTabs(init) {
  const list0 = (init.items.tab || []).map(toTab);
  const first = list0.find((t) => t.selected) || list0.find((t) => !t.disabled) || null;
  const initial = { tabs: list0, panels: (init.items.panel || []).map(toPanel), selected: first ? first.key : null, bar: null, ready: false, segmented: init.options.variant === "segmented", overflow: { start: false, end: false }, wanted: null, ids: { tab: idFor(init, "tab"), panel: idFor(init, "panel") } };
  const SLACK = 8;
  const overflowOf = (b) => {
    const max = b.scrollWidth - b.clientWidth;
    const x = Math.abs(b.scrollLeft);
    return { start: max > SLACK && x > 1, end: max > SLACK && x < max - 1 };
  };
  const withOverflow = (s, b) => {
    if (!b) return s;
    const o = overflowOf(b);
    return o.start === s.overflow.start && o.end === s.overflow.end ? s : { ...s, overflow: o };
  };
  const enabled = (s) => s.tabs.filter((t) => !t.disabled);
  const measureBar = (s, fx, animate) => {
    if (s.selected) fx.push({ type: "measure", target: ref("tab", s.selected), css: ["padding-left", "padding-right"], then: { type: "measured", animate } });
  };
  function select(s, key, fx, focus, silent) {
    const t = s.tabs.find((x) => x.key === key);
    if (!t || t.disabled) return s;
    const next = { ...s, selected: key, tabs: s.tabs.map((x) => x.selected === (x.key === key) ? x : { ...x, selected: x.key === key }) };
    measureBar(next, fx, true);
    if (focus) fx.push({ type: "focus", target: ref("tab", key) });
    if (!silent) fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { tab: ref("tab", key) } });
    return next;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "mount":
        measureBar(s, fx, false);
        fx.push({ type: "observe", id: "size", on: "resize", target: ref("tab"), then: { type: "resized" } });
        fx.push({ type: "observe", id: "overflow", on: "scroll", target: ref("list"), then: { type: "list-scroll" } });
        fx.push({ type: "observe", id: "list-size", on: "resize", target: ref("list"), then: { type: "resized" } });
        return s;
      case "list-scroll":
        return withOverflow(s, e.scroll);
      case "list-measured":
        return withOverflow(s, e.boxes[0]);
      case "resized":
        measureBar(s, fx, false);
        fx.push({ type: "measure", target: ref("list"), then: { type: "list-measured" } });
        return s.ready ? { ...s, ready: false } : s;
      case "measured": {
        const box = e.boxes[0];
        if (!box) return s;
        const pad = (n) => Math.max(0, (parseFloat(box.css[n]) || 0) - 4);
        const start = s.segmented ? 0 : pad("padding-left");
        const end = s.segmented ? 0 : pad("padding-right");
        const bar = { x: box.offsetLeft + start, w: box.offsetWidth - start - end };
        const same = s.bar && s.bar.x === bar.x && s.bar.w === bar.w;
        if (!e.animate) fx.push({ type: "timer", id: "ready", ms: 16, then: { type: "ready" } });
        return { ...s, bar: same ? s.bar : bar, ready: e.animate ? true : s.ready };
      }
      case "ready":
        return s.ready ? s : { ...s, ready: true };
      case "click":
        return select(s, e.key, fx, false);
      case "key": {
        const list = enabled(s);
        if (!list.length) return s;
        const i = list.findIndex((t) => t.key === e.key);
        let next = null;
        if (e.which === "ArrowRight") next = list[(i + 1) % list.length];
        else if (e.which === "ArrowLeft") next = list[(i - 1 + list.length) % list.length];
        else if (e.which === "Home") next = list[0];
        else if (e.which === "End") next = list[list.length - 1];
        return next ? select(s, next.key, fx, true) : s;
      }
      case "select-id": {
        if (!s.tabs.length) return { ...s, wanted: String(e.id || "") || null, selected: null };
        const t = tabNamed(s, String(e.id || ""));
        return t ? select({ ...s, wanted: null }, t.key, fx, false, !!e.silent) : s;
      }
      case "select-index": {
        const t = s.tabs[e.index];
        return t ? select(s, t.key, fx, false) : s;
      }
      case "$items": {
        if (e.part === "panel") return { ...s, panels: e.items.map(toPanel) };
        if (e.part !== "tab") return s;
        const tabsNow = e.items.map(toTab);
        if (s.wanted) {
          const w = tabNamed({ ...s, tabs: tabsNow }, s.wanted);
          const next2 = { ...s, tabs: tabsNow.map((t) => ({ ...t, selected: !!w && t.key === w.key })), selected: w ? w.key : null, wanted: w ? null : s.wanted };
          if (w) measureBar(next2, fx, false);
          return next2;
        }
        const marked = tabsNow.find((t) => t.selected);
        const keep = tabsNow.find((t) => t.key === s.selected);
        const sel = marked ? marked.key : keep ? keep.key : (tabsNow.find((t) => !t.disabled) || { key: null }).key;
        const next = { ...s, tabs: tabsNow.map((t) => ({ ...t, selected: t.key === sel })), selected: sel };
        if (sel !== s.selected) measureBar(next, fx, true);
        return next;
      }
      case "$options":
        return { ...s, segmented: e.options.variant === "segmented" };
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "list":
        return bundle({ "data-ready": flag(s.ready), "data-overflow-start": flag(s.overflow.start), "data-overflow-end": flag(s.overflow.end) }, {}, s.bar ? { "--_x": `${s.bar.x}px`, "--_w": String(s.bar.w), "--_px": `${s.bar.w}px` } : void 0);
      case "tab": {
        const t = s.tabs.find((x) => x.key === key);
        if (!t) return bundle({ role: "tab" });
        const on = t.key === s.selected;
        const mine = panelOf(s, t);
        return bundle({ id: !authored(t.id, s.ids.tab) && mine ? tabId(s, t) : void 0, "aria-controls": !authored(t.controls, s.ids.panel) && mine ? panelId(s, mine) : void 0, "aria-selected": ariaBool(on), "data-selected": flag(on), "data-disabled": flag(t.disabled), tabindex: on ? "0" : "-1" }, { click: () => send({ type: "click", key: t.key }), keydown: (ev) => {
          if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(ev.key)) return;
          ev.preventDefault();
          send({ type: "key", key: t.key, which: ev.key });
        } });
      }
      case "panel": {
        const p = s.panels.find((x) => x.key === key);
        const sel = s.tabs.find((x) => x.key === s.selected);
        if (!p) return bundle();
        if (!s.tabs.some((t) => panelOf(s, t) === p)) return bundle();
        const id = authored(p.id, s.ids.panel) ? void 0 : panelId(s, p);
        if (!sel) return bundle({ id });
        if (panelOf(s, sel) === p) return bundle({ id, hidden: false, "aria-labelledby": tabId(s, sel) || void 0 });
        return bundle({ id, hidden: true });
      }
      case "indicator":
        return bundle({ "aria-hidden": "true", "data-cherrie-part": "indicator" });
      default:
        return bundle();
    }
  }
  return createMachine({ initial, transition, props, controls: tabs.controls, onConnect: (send) => {
    send({ type: "mount" });
    return () => {
    };
  }, api: (send) => ({ select: (v) => send(typeof v === "number" ? { type: "select-index", index: v } : { type: "select-id", id: v }) }) });
}
