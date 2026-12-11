/* OverflowList — 한 줄에 들어가는 만큼만 항목을 두고, 나머지는 「+N」 단추가 여는 상자에 둔다. DOM 을 모른다.
   - 몇 개가 한 줄에 들어가나(count)는 코어가 정한다. 연결 층이 재어(measure) 준다: 줄의 clientWidth·column-gap·좌우 안쪽 여백,
     「+N」 단추 자리의 폭, 항목마다의 폭. 줄·항목·측정 단추의 크기가 바뀌면(observe resize) 다시 잰다.
   - 「+N」 단추 자리는 옛 스크립트처럼 「+전체 개수」 글자의 폭으로 잡는다. 보이는 단추는 글자가 바뀌므로 재지 않고,
     숨은 측정 상자(measure, aria-hidden) 안의 측정 단추(gauge, 같은 단추 클래스, 글자 「+전체 개수」 고정)를 잰다.
     글자가 항목 수로만 바뀌어 크기 감시가 개수를 정할 때마다 되돌지 않는다.
   - 항목 폭은 항목이 보일 때(줄 안, 또는 열린 상자 안 — 둘 다 flex: none 이라 폭이 같다) 잰 값을 순서(번호)로 기억해 쓴다.
     키로 기억하지 않는 까닭: React 는 줄과 상자 사이로 옮긴 항목을 다시 붙여 키가 새로 생긴다(순서는 문서 순서라 그대로다).
     닫힌 상자 안의 항목은 폭을 잴 수 없다. 기억한 폭이 없는 항목은 들어간다고 보고 줄로 옮겨 재게 한 뒤 다시 정한다.
   - 정한 개수대로 원본 항목을 줄과 상자로 옮기는 일은 바닐라 연결 층만 한다(place 효과). React 는 노드를 옮기지 않는다:
     작성자가 제어 값 count(onCountChange)를 받아 앞 count 개를 Track 에, 나머지를 PanelList 에 그린다.
   - 「+N」 단추는 상자를 popover(popovertarget)로 연다. 바깥 누르기·Esc 는 브라우저가, 자리는 anchor positioning 이 맡는다.
     열리면 상자에 초점, 닫히면 초점이 상자 안(또는 body)에 있을 때만 단추로 돌린다. 초점이 부품 밖으로 나가면 닫는다.
   - data-max 는 줄에 두는 최대 개수다. */

import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").ControlSpec<OverflowState>} OverflowControl */
/** @typedef {import("./contract").Measure} Measure */
/** @typedef {import("./contract").ItemData} ItemData */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{
 *   keys: string[], widths: number[], gap: number, avail: number, moreW: number,
 *   max: number | null, count: number, open: boolean, measured: boolean,
 * }} OverflowState
 */

/**
 * 명령형 API
 * @typedef {{ refresh: () => void, open: () => void, close: () => void, count: () => number }} OverflowListApi
 */
/** 사건: 없음(줄에 둔 개수는 제어 값 count 로 받는다) */
/** @typedef {import("./contract").NoEvents} OverflowListEvents */

/** @type {Record<string, OverflowControl>} */
const CONTROLS = {
  /** 줄에 둔 항목 수. 사용자 조작으로 바뀌지 않고 폭을 잴 때마다 바뀐다. React 작성자는 onCountChange 로 받아 항목을 자리에 그린다 */
  count: {
    type: "number",
    get: s => s.count,
    set: v => ({ type: "set-count", count: v }),
    normalize: v => Math.max(0, Math.floor(Number(v) || 0)),
    // 부모가 count 를 쥐면 잰 폭은 남기고 개수만 되돌린다(옮기기 효과도 뺀다). 부모가 승인한 값이 $control 로 온다
    keep: (next, prev, fx) => [{ ...next, count: prev.count }, fx.filter(f => f.type !== "place")]
  }
};

/** @type {import("./contract").ComponentSpec<OverflowListApi, OverflowListEvents>} */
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
  create: init => createOverflowList(init)
};

/** @param {unknown} v @returns {number | null} */
const toMax = v => {
  if (v == null || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : null;
};

/**
 * 옛 스크립트와 같은 셈: 모두 들어가고 max 안이면 모두, 아니면 앞에서부터 「항목 + (뒤에 남으면) 간격 + 단추」가 들어가는 데까지
 * @param {OverflowState} s
 */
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
    if (next + reserve <= s.avail) { used = next; count++; }
  });
  return count;
}

/** @param {MachineInit} init */
export function createOverflowList(init) {
  const anchor = createAnchor(init);
  const panelId = init.ids.panel || idFor(init, "overflow-panel");
  /** @param {ItemData[] | undefined} items @returns {string[]} */
  const keysOf = items => (items || []).map(it => it.key);

  /** @type {OverflowState} */
  const initial = {
    keys: keysOf(init.items.item),
    widths: [],
    gap: 0, avail: 0, moreW: 0,
    max: toMax(init.options.max),
    count: keysOf(init.items.item).length,
    open: false,
    measured: false
  };

  /** @param {Effect[]} fx */
  function remeasure(fx) {
    fx.push({ type: "measure", target: ref("track"), css: ["column-gap", "padding-left", "padding-right"], then: { type: "ol-track" } });
    fx.push({ type: "measure", target: ref("gauge"), then: { type: "ol-more" } });
    fx.push({ type: "measure", target: ref("item"), then: { type: "ol-items" } });
  }
  /** @param {Effect[]} fx */
  function watch(fx) {
    // 크기 알림은 ResizeObserver 안에서 오므로 다음 차례로 미룬다(같은 차례에 옮기면 알림이 되돌아 돈다)
    fx.push({ type: "observe", id: "ol-size", on: "resize", target: ref("track"), then: { type: "ol-resize" } });
    fx.push({ type: "observe", id: "ol-items", on: "resize", target: ref("item"), then: { type: "ol-resize" } });
    fx.push({ type: "observe", id: "ol-more", on: "resize", target: ref("gauge"), then: { type: "ol-resize" } });
  }
  /**
   * 개수를 다시 정하고, 바뀌었으면 원본 항목을 옮긴다(바닐라). 남은 것이 없으면 상자를 닫는다
   * @param {OverflowState} s @param {Effect[]} fx @returns {OverflowState}
   */
  function settle(s, fx) {
    if (!s.measured) return s;
    const count = fitCount(s);
    if (count === s.count) return s;
    // 뒤에서부터 「다음 항목 앞」(줄의 마지막은 +N 단추 앞, 상자의 마지막은 끝)에 놓는다. 그래야 몇 번에 걸쳐 옮겨도 순서가 원본과 같다
    for (let i = s.keys.length - 1; i >= 0; i--) {
      const inTrack = i < count;
      const next = i + 1 < s.keys.length && (i + 1 < count) === inTrack ? ref("item", s.keys[i + 1]) : null;
      fx.push(inTrack
        ? { type: "place", target: ref("item", s.keys[i]), container: ref("track"), before: next || ref("more") }
        : { type: "place", target: ref("item", s.keys[i]), container: ref("list"), ...(next ? { before: next } : {}) });
    }
    if (count >= s.keys.length && s.open) fx.push({ type: "hide-popover", target: ref("panel") });
    return { ...s, count };
  }

  /** @param {OverflowState} s @param {MachineEvent} e @param {Effect[]} fx @returns {OverflowState} */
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
        const b = /** @type {Measure[]} */ (e.boxes)[0];
        if (!b) return s;
        /** @param {string | undefined} v */
        const px = v => parseFloat(v || "") || 0;
        return { ...s, gap: px(b.css["column-gap"]), avail: b.clientWidth - px(b.css["padding-left"]) - px(b.css["padding-right"]) };
      }
      case "ol-more": {
        const b = /** @type {Measure[]} */ (e.boxes)[0];
        // 아직 그려지지 않은 측정 단추는 0 이다. 0 이 아닌 마지막 값을 기억한다
        return b && b.rect.width > 0 ? { ...s, moreW: b.rect.width } : s;
      }
      case "ol-items": {
        const boxes = /** @type {Measure[]} */ (e.boxes);
        const widths = s.keys.map((k, i) => { const b = boxes[i]; return b && b.rect.width > 0 ? b.rect.width : s.widths[i] || 0; });
        return settle({ ...s, widths, measured: true }, fx);
      }
      case "set-count":
        return { ...s, count: /** @type {number} */ (e.count) };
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
        // 초점이 부품 안의 다른 곳이 아닌 요소로 옮겨 가면 상자를 닫는다(상자 안은 뿌리 안이다). relatedTarget 이 없으면(창 전환, 초점 없는 곳 누르기)
        // 옛 스크립트처럼 둔다: 창 전환 뒤 돌아와도 열려 있고, 바깥 누르기는 popover 가 스스로 닫는다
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
        const keys = keysOf(/** @type {ItemData[]} */ (e.items));
        if (keys.join() === s.keys.join()) return s;
        // 항목이 바뀌었다: 새 항목도 지켜보고 다시 잰다
        watch(fx);
        remeasure(fx);
        return { ...s, keys };
      }
      case "$options": {
        const max = toMax(/** @type {Record<string, unknown>} */ (e.options).max);
        return max === s.max ? s : settle({ ...s, max }, fx);
      }
      default:
        return s;
    }
  }

  // 상자로 간 항목 수. 항목이 아직 등록되지 않았는데(SSR·첫 그림) 제어 count 가 더 크면 0 으로 본다
  /** @param {OverflowState} s @returns {number} */
  const rest = s => Math.max(0, s.keys.length - s.count);

  /** @param {OverflowState} s @param {string} part @param {string | undefined} key @param {Send} send */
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
          toggle: ev => send({ type: "toggle", newState: ev.newState })
        }, anchor.floatStyle);
      case "measure":
        // 재기만 하는 상자: 읽히지도(aria-hidden) 초점을 받지도(inert) 않는다. 안의 단추에 tabindex 를 따로 달지 않는다
        return bundle({ "aria-hidden": "true", inert: true });
      case "gauge":
        return bundle({ type: "button" });
      default:
        return bundle();
    }
  }

  /** @param {OverflowState} s @param {string} part @returns {string[] | undefined} */
  function children(s, part) {
    if (part === "more") return [`+${rest(s)}`];
    if (part === "gauge") return [`+${s.keys.length}`];
    return undefined;
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    controls: CONTROLS,
    facts: ["toggle"],
    /** @param {Send} send @param {() => OverflowState} get */
    api: (send, get) => /** @satisfies {OverflowListApi} */ ({
      refresh: () => send({ type: "ol-measure" }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      count: () => get().count
    }),
    onConnect: send => {
      send({ type: "ol-start" });
      return () => {};
    }
  });
}
