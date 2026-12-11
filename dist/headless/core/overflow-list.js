/* 생성물 — 고치지 않는다. 원천: src/headless/core/overflow-list.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";
const CONTROLS = {
  /** 줄에 둔 항목 수. 사용자 조작으로 바뀌지 않고 폭을 잴 때마다 바뀐다. React 작성자는 onCountChange 로 받아 항목을 자리에 그린다 */
  count: {
    type: "number",
    get: (s) => s.count,
    set: (v) => ({ type: "set-count", count: v }),
    normalize: (v) => Math.max(0, Math.floor(Number(v) || 0)),
    // 부모가 count 를 쥐면 잰 폭은 남기고 개수만 되돌린다(옮기기 효과도 뺀다). 부모가 승인한 값이 $control 로 온다
    keep: (next, prev, fx) => [{ ...next, count: prev.count }, fx.filter((f) => f.type !== "place")]
  }
};
export const overflowList = {
  name: "overflow-list",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    /** 한 줄. 줄에 든 항목과 「+N」 단추가 여기 있다 */
    track: { find: [{ part: true }], tag: "div" },
    /** 항목. 줄과 상자 어디에 있어도 순서대로 하나의 목록이다 */
    item: { find: [{ part: true }], many: true, tag: "span" },
    /** 「+N」 단추. 남은 항목이 없으면 숨는다 */
    more: { find: [{ part: true }], tag: "button" },
    /** 나머지 항목을 담는 상자(popover) */
    panel: { find: [{ part: true }], tag: "div" },
    /** 상자 안의 목록 */
    list: { find: [{ part: true }], tag: "div" },
    /** 숨은 측정 상자(aria-hidden). 화면 밖에 두고 측정 단추만 담는다. 연결 층이 뿌리 끝에 만들어 넣는다 */
    measure: { generate: { tag: "div", near: "root", where: "append" } },
    /** 측정 단추. 「+N」 단추와 같은 모양에 글자 「+전체 개수」를 고정해 「+N」 자리 폭을 잰다 */
    gauge: { generate: { tag: "button", near: "measure", where: "append" } }
  },
  options: {
    max: { attr: "data-max" }
  },
  controls: CONTROLS,
  create: (init) => createOverflowList(init)
};
const toMax = (v) => {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : null;
};
export function fitCount(s) {
  const widths = s.keys.map((k, i) => s.widths[i] || 0);
  const n = widths.length;
  const max = s.max == null ? n : s.max;
  const total = widths.reduce((a, w) => a + w, 0) + Math.max(0, n - 1) * s.gap;
  if (n <= max && total <= s.avail) return n;
  let count = 0, used = 0;
  widths.forEach((w, i) => {
    if (i !== count || count >= max) return;
    const next = used + (count ? s.gap : 0) + w;
    const reserve = i < n - 1 ? s.gap + s.moreW : 0;
    if (next + reserve <= s.avail) {
      used = next;
      count++;
    }
  });
  return count;
}
export function createOverflowList(init) {
  const anchor = createAnchor(init);
  const panelId = init.ids.panel || idFor(init, "overflow-panel");
  const keysOf = (items) => (items || []).map((it) => it.key);
  const initial = {
    keys: keysOf(init.items.item),
    widths: [],
    gap: 0,
    avail: 0,
    moreW: 0,
    max: toMax(init.options.max),
    count: keysOf(init.items.item).length,
    open: false,
    measured: false
  };
  function remeasure(fx) {
    fx.push({ type: "measure", target: ref("track"), css: ["column-gap", "padding-left", "padding-right"], then: { type: "ol-track" } });
    fx.push({ type: "measure", target: ref("gauge"), then: { type: "ol-more" } });
    fx.push({ type: "measure", target: ref("item"), then: { type: "ol-items" } });
  }
  function watch(fx) {
    fx.push({ type: "observe", id: "ol-size", on: "resize", target: ref("track"), then: { type: "ol-resize" } });
    fx.push({ type: "observe", id: "ol-items", on: "resize", target: ref("item"), then: { type: "ol-resize" } });
    fx.push({ type: "observe", id: "ol-more", on: "resize", target: ref("gauge"), then: { type: "ol-resize" } });
  }
  function settle(s, fx) {
    if (!s.measured) return s;
    const count = fitCount(s);
    if (count === s.count) return s;
    for (let i = s.keys.length - 1; i >= 0; i--) {
      const inTrack = i < count;
      const next = i + 1 < s.keys.length && i + 1 < count === inTrack ? ref("item", s.keys[i + 1]) : null;
      fx.push(inTrack ? { type: "place", target: ref("item", s.keys[i]), container: ref("track"), before: next || ref("more") } : { type: "place", target: ref("item", s.keys[i]), container: ref("list"), ...next ? { before: next } : {} });
    }
    if (count >= s.keys.length && s.open) fx.push({ type: "hide-popover", target: ref("panel") });
    return { ...s, count };
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "ol-start":
        watch(fx);
        remeasure(fx);
        return s;
      case "ol-resize":
        fx.push({ type: "timer", id: "ol-frame", ms: 0, then: { type: "ol-measure" } });
        return s;
      case "ol-measure":
        remeasure(fx);
        return s;
      case "ol-track": {
        const b = (
          /** @type {Measure[]} */
          e.boxes[0]
        );
        if (!b) return s;
        const px = (v) => parseFloat(v || "") || 0;
        return { ...s, gap: px(b.css["column-gap"]), avail: b.clientWidth - px(b.css["padding-left"]) - px(b.css["padding-right"]) };
      }
      case "ol-more": {
        const b = (
          /** @type {Measure[]} */
          e.boxes[0]
        );
        return b && b.rect.width > 0 ? { ...s, moreW: b.rect.width } : s;
      }
      case "ol-items": {
        const boxes = (
          /** @type {Measure[]} */
          e.boxes
        );
        const widths = s.keys.map((k, i) => {
          const b = boxes[i];
          return b && b.rect.width > 0 ? b.rect.width : s.widths[i] || 0;
        });
        return settle({ ...s, widths, measured: true }, fx);
      }
      case "set-count":
        return { ...s, count: (
          /** @type {number} */
          e.count
        ) };
      case "toggle": {
        const isOpen = e.newState === "open";
        if (isOpen) {
          fx.push(placeEffect("panel", "more"));
          fx.push({ type: "focus", target: ref("panel") });
        } else {
          fx.push({ type: "focus", target: ref("more"), onlyIfFocusIn: [ref("panel")], orBody: true });
        }
        return { ...s, open: isOpen };
      }
      case "focusout":
        if (e.outside && s.open) fx.push({ type: "hide-popover", target: ref("panel") });
        return s;
      case "close":
        if (s.open) {
          fx.push({ type: "hide-popover", target: ref("panel") });
          fx.push({ type: "focus", target: ref("more") });
        }
        return s;
      case "open":
        if (!s.open && s.count < s.keys.length) fx.push({ type: "show-popover", target: ref("panel") });
        return s;
      case "$items": {
        if (e.part !== "item") return s;
        const keys = keysOf(
          /** @type {ItemData[]} */
          e.items
        );
        if (keys.join() === s.keys.join()) return s;
        watch(fx);
        remeasure(fx);
        return { ...s, keys };
      }
      case "$options": {
        const max = toMax(
          /** @type {Record<string, unknown>} */
          e.options.max
        );
        return max === s.max ? s : settle({ ...s, max }, fx);
      }
      default:
        return s;
    }
  }
  const rest = (s) => Math.max(0, s.keys.length - s.count);
  function props(s, part, key, send) {
    const remaining = rest(s);
    switch (part) {
      case "root":
        return bundle({}, {
          focusout: (ev, info) => send({ type: "focusout", outside: !info.relatedInside && !info.relatedNone })
        });
      case "more":
        return bundle({
          hidden: remaining === 0,
          popovertarget: panelId,
          "aria-controls": panelId,
          "aria-expanded": ariaBool(s.open),
          "aria-haspopup": "dialog",
          "aria-label": `항목 ${remaining}개 더 보기`,
          "data-expanded": flag(s.open)
        }, {}, anchor.anchorStyle);
      case "panel":
        return bundle({ id: panelId, role: "dialog", "aria-label": "나머지 항목", tabindex: "-1" }, {
          toggle: (ev) => send({ type: "toggle", newState: ev.newState })
        }, anchor.floatStyle);
      case "measure":
        return bundle({ "aria-hidden": "true", inert: true });
      case "gauge":
        return bundle({ type: "button" });
      default:
        return bundle();
    }
  }
  function children(s, part) {
    if (part === "more") return [`+${rest(s)}`];
    if (part === "gauge") return [`+${s.keys.length}`];
    return void 0;
  }
  return createMachine({
    initial,
    transition,
    props,
    children,
    controls: CONTROLS,
    facts: ["toggle"],
    api: (send, get) => ({
      refresh: () => send({ type: "ol-measure" }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      count: () => get().count
    }),
    onConnect: (send) => {
      send({ type: "ol-start" });
      return () => {
      };
    }
  });
}
