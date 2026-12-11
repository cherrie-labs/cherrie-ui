/* 생성물 — 고치지 않는다. 원천: src/headless/core/tabs.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
export const tabs = {
  name: "tabs",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    list: { find: [{ role: ["tablist"] }], tag: "div" },
    tab: {
      find: [{ role: ["tab"] }],
      within: "list",
      many: true,
      tag: "button",
      read: {
        id: { attr: "id" },
        controls: { attr: "aria-controls" },
        disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] },
        selected: { attr: "aria-selected", equals: "true" }
      }
    },
    panel: { find: [{ role: ["tabpanel"] }], many: true, tag: "div", read: { id: { attr: "id" } } },
    /** 미끄러지는 표시줄. 목록 맨 앞에 만들어 넣는다 */
    indicator: { generate: { tag: "span", near: "list", where: "prepend" } }
  },
  options: {
    // 분할 단추: 표시줄이 탭 끝에서 끝까지다. 클래스(cherrie-tabs--segmented)는 읽지 않는다
    variant: { attr: "data-variant", default: "line" }
  },
  controls: {
    value: {
      type: "string",
      get: (s) => {
        const t = s.tabs.find((x) => x.key === s.selected);
        return t ? t.id : "";
      },
      // 부모가 정한 값·기본값은 알리지 않는다(Pagination·Stepper 와 같은 규칙)
      set: (v) => ({ type: "select-id", id: v, silent: true }),
      normalize: (v) => v == null ? "" : String(v)
    }
  },
  create: (init) => createTabs(init)
};
const toTab = (raw) => ({
  key: raw.key,
  id: String(raw.id || ""),
  controls: String(raw.controls || ""),
  disabled: !!raw.disabled,
  selected: !!raw.selected
});
export function createTabs(init) {
  const list0 = (init.items.tab || []).map(toTab);
  const first = list0.find((t) => t.selected) || list0.find((t) => !t.disabled) || null;
  const initial = {
    tabs: list0,
    panels: (init.items.panel || []).map((p) => ({ key: (
      /** @type {string} */
      p.key
    ), id: (
      /** @type {string} */
      p.id || ""
    ) })),
    selected: first ? first.key : null,
    bar: null,
    ready: false,
    segmented: init.options.variant === "segmented",
    overflow: { start: false, end: false },
    /** 대기 값: 탭을 모를 때 받은 제어 값·기본값(탭 id). 그 탭이 들어오면 고른다. 들어오기 전에는 아무 탭도 고르지 않는다 */
    wanted: null
  };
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
        return withOverflow(
          s,
          /** @type {import("./contract").ScrollState} */
          e.scroll
        );
      case "list-measured":
        return withOverflow(
          s,
          /** @type {import("./contract").Measure[]} */
          e.boxes[0]
        );
      case "resized":
        measureBar(s, fx, false);
        fx.push({ type: "measure", target: ref("list"), then: { type: "list-measured" } });
        return s.ready ? { ...s, ready: false } : s;
      case "measured": {
        const box = (
          /** @type {import("./contract").Measure[]} */
          e.boxes[0]
        );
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
        return select(
          s,
          /** @type {string} */
          e.key,
          fx,
          false
        );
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
        const t = s.tabs.find((x) => x.id === e.id);
        return t ? select({ ...s, wanted: null }, t.key, fx, false, !!e.silent) : s;
      }
      case "select-index": {
        const t = s.tabs[
          /** @type {number} */
          e.index
        ];
        return t ? select(s, t.key, fx, false) : s;
      }
      case "$items": {
        if (e.part === "panel") return { ...s, panels: (
          /** @type {import("./contract").ItemData[]} */
          e.items.map((p) => ({ key: p.key, id: String(p.id || "") }))
        ) };
        if (e.part !== "tab") return s;
        const tabsNow = (
          /** @type {import("./contract").ItemData[]} */
          e.items.map(toTab)
        );
        if (s.wanted) {
          const w = tabsNow.find((t) => t.id === s.wanted);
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
        return { ...s, segmented: (
          /** @type {Record<string, unknown>} */
          e.options.variant === "segmented"
        ) };
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "list":
        return bundle({
          "data-ready": flag(s.ready),
          "data-overflow-start": flag(s.overflow.start),
          "data-overflow-end": flag(s.overflow.end)
        }, {}, s.bar ? {
          "--_x": `${s.bar.x}px`,
          "--_w": String(s.bar.w),
          "--_px": `${s.bar.w}px`
        } : void 0);
      case "tab": {
        const t = s.tabs.find((x) => x.key === key);
        if (!t) return bundle({ role: "tab" });
        const on = t.key === s.selected;
        return bundle({
          "aria-selected": ariaBool(on),
          "data-selected": flag(on),
          "data-disabled": flag(t.disabled),
          tabindex: on ? "0" : "-1"
        }, {
          click: () => send({ type: "click", key: t.key }),
          keydown: (ev) => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(
              /** @type {string} */
              ev.key
            )) return;
            ev.preventDefault();
            send({ type: "key", key: t.key, which: ev.key });
          }
        });
      }
      case "panel": {
        const p = s.panels.find((x) => x.key === key);
        const sel = s.tabs.find((x) => x.key === s.selected);
        if (!p || !p.id || !sel) return bundle();
        if (sel.controls === p.id) return bundle({ hidden: false, "aria-labelledby": sel.id || void 0 });
        return s.tabs.some((t) => t.controls === p.id) ? bundle({ hidden: true }) : bundle();
      }
      case "indicator":
        return bundle({ "aria-hidden": "true", "data-cherrie-part": "indicator" });
      default:
        return bundle();
    }
  }
  return createMachine({
    initial,
    transition,
    props,
    controls: tabs.controls,
    onConnect: (send) => {
      send({ type: "mount" });
      return () => {
      };
    },
    api: (send) => ({
      /** 탭 고르기: id(글자) 또는 순번(수) */
      select: (v) => send(typeof v === "number" ? { type: "select-index", index: v } : { type: "select-id", id: v })
    })
  });
}
