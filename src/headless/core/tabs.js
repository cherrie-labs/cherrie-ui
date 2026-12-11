/* Tabs — 탭 목록과 패널. DOM 을 모른다.
   뿌리(data-cherrie="tabs") 안의 role=tablist·tab·tabpanel 로 부위를 찾는다. 고른 탭은 마크업의 aria-selected 가 원천이다.
   고르기: 누르기, ←·→(감아 돈다)·Home·End(꺼진 탭은 건너뜀). 고르면 aria-selected·data-selected·tabindex 를 맞추고,
   고른 탭이 가리키는 패널만 보인다. 패널 하나를 여러 탭이 나눠 쓰면 이름표(aria-labelledby)만 바꾼다.
   탭과 패널의 짝: 탭의 aria-controls 가 가리키는 id 의 패널 → 없으면 값(data-value, 탭은 value 속성도)이 같은 패널 → 그것도 없으면 같은 순번의 패널.
   짝지은 탭·패널에 id 가 없으면 코어가 지어 적고, 탭의 aria-controls 와 패널의 aria-labelledby 도 적는다. 마크업이 이미 가진 것은 건드리지 않는다.
   제어 값(value)·select() 가 부르는 탭의 이름은 값이 있으면 값, 없으면 id 다.
   표시줄: 목록 맨 앞에 만들어 넣는 indicator 부위를 고른 탭 자리로 옮긴다. 자리는 measure 효과로 재고,
   목록 부위에 --_x(위치)·--_w(폭 배율)·--_px(폭)를 준다. 움직임은 목록의 data-ready 가 켜진 뒤에만 돈다(처음 자리와 크기 바뀜은 움직이지 않는다).
   밑줄 표시줄은 탭 좌우 여백 − 4px 만큼 안쪽에서, 분할 단추(variant "segmented")는 탭 끝에서 끝까지다. */

import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").ItemData} ItemData */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").ScrollState} ScrollState */

/**
 * @typedef {{ key: string, id: string, controls: string, value: string, disabled: boolean, selected: boolean }} Tab
 * @typedef {{ key: string, id: string, value: string }} Panel
 * @typedef {{
 *   tabs: Tab[], panels: Panel[], selected: string | null,
 *   bar: { x: number, w: number } | null, ready: boolean, segmented: boolean,
 *   overflow: { start: boolean, end: boolean },
 *   wanted: string | null,
 *   ids: IdBases,
 * }} TabsState
 */

/**
 * 명령형 API
 * @typedef {{ select: (target: string | number) => void }} TabsApi
 */
/**
 * 사건(cherrie-tabs:<사건>)과 detail
 * @typedef {{ change: { tab: Element | null } }} TabsEvents
 */

/** @type {import("./contract").ComponentSpec<TabsApi, TabsEvents>} */
export const tabs = {
  name: "tabs",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    list: { find: [{ role: ["tablist"] }], tag: "div" },
    tab: {
      find: [{ role: ["tab"] }], within: "list", many: true, tag: "button",
      read: {
        id: { attr: "id" },
        controls: { attr: "aria-controls" },
        // 패널과 짝짓는 값이자 제어 값(value)이 부르는 이름. 단추의 value 속성도 받는다
        value: { any: [{ attr: "data-value" }, { attr: "value" }] },
        disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] },
        selected: { attr: "aria-selected", equals: "true" }
      }
    },
    panel: { find: [{ idref: "aria-controls", from: "tab" }, { role: ["tabpanel"] }], many: true, tag: "div", read: { id: { attr: "id" }, value: { attr: "data-value" } } },
    /** 미끄러지는 표시줄. 목록 맨 앞에 만들어 넣는다 */
    indicator: { generate: { tag: "span", near: "list", where: "prepend" } }
  },
  options: {
    // 분할 단추: 표시줄이 탭 끝에서 끝까지다. 클래스(cherrie-tabs--segmented)는 읽지 않는다
    variant: { attr: "data-variant", default: "line", propType: '"line" | "segmented"' }
  },
  controls: {
    value: {
      type: "string",
      get: (/** @type {TabsState} */ s) => {
        const t = s.tabs.find(x => x.key === s.selected);
        return t ? nameOf(s, t) : "";
      },
      // 부모가 정한 값·기본값은 알리지 않는다(Pagination·Stepper 와 같은 규칙)
      set: v => ({ type: "select-id", id: v, silent: true }),
      normalize: v => (v == null ? "" : String(v))
    }
  },
  create: init => createTabs(init)
};

/** @param {ItemData} raw @returns {Tab} */
const toTab = raw => ({
  key: raw.key, id: String(raw.id || ""), controls: String(raw.controls || ""), value: String(raw.value ?? ""), disabled: !!raw.disabled, selected: !!raw.selected
});
/** @param {ItemData} raw @returns {Panel} */
const toPanel = raw => ({ key: raw.key, id: String(raw.id || ""), value: String(raw.value ?? "") });

/** 항목 열쇠에서 id 에 쓸 수 있는 글자만 남긴다(React 의 useId 는 「:r1:」 꼴이다) @param {string} key */
const idSafe = key => String(key).replace(/[^A-Za-z0-9_-]/g, "");

/**
 * 탭·패널에 id 가 없을 때 코어가 짓는 id 의 앞머리. 기계 하나에 하나씩이고, 상태에 담아 둔다(명세의 제어 값 get 이 읽는다)
 * @typedef {{ tab: string, panel: string }} IdBases
 */

/**
 * 작성자가 준 값만 남긴다. 코어가 지어 적은 id 는 연결 층이 문서에서 다시 읽어 항목에 담아 오므로(앞머리로 알아본다) 준 것으로 치지 않는다.
 * 요소를 그리는 연결 층(React)은 코어가 속성을 내지 않으면 그 속성을 지우기 때문에, 지은 값은 읽어 온 뒤에도 계속 낸다
 * @param {string} v @param {string} base
 */
const authored = (v, base) => (v && !v.startsWith(`${base}-`) ? v : "");

/** 패널의 id: 마크업의 것, 없으면 지은 것 @param {TabsState} s @param {Panel} p */
const panelId = (s, p) => authored(p.id, s.ids.panel) || `${s.ids.panel}-${idSafe(p.key)}`;

/**
 * 탭의 패널. aria-controls → 값 → 순번 차례로 찾는다
 * @param {TabsState} s @param {Tab} t @returns {Panel | null}
 */
const panelOf = (s, t) => {
  const controls = authored(t.controls, s.ids.panel);
  if (controls) return s.panels.find(p => panelId(s, p) === controls) || null;
  if (t.value) return s.panels.find(p => p.value === t.value) || null;
  return s.panels[s.tabs.indexOf(t)] || null;
};

/** 탭의 id: 마크업의 것, 없으면 패널과 짝지은 탭에만 지어 준다(짝 없는 탭의 DOM 은 건드리지 않는다) @param {TabsState} s @param {Tab} t */
const tabId = (s, t) => authored(t.id, s.ids.tab) || (panelOf(s, t) ? `${s.ids.tab}-${idSafe(t.key)}` : "");

/** 제어 값·select() 가 부르는 탭의 이름: 값, 없으면 id @param {TabsState} s @param {Tab} t */
const nameOf = (s, t) => t.value || tabId(s, t);

/** 이름으로 탭 찾기. 값이 먼저다 @param {TabsState} s @param {string} name */
const tabNamed = (s, name) => (name ? s.tabs.find(t => t.value === name) || s.tabs.find(t => tabId(s, t) === name) : undefined);

/** @param {MachineInit} init */
export function createTabs(init) {
  const list0 = (init.items.tab || []).map(toTab);
  const first = list0.find(t => t.selected) || list0.find(t => !t.disabled) || null;

  /** @type {TabsState} */
  const initial = {
    tabs: list0,
    panels: (init.items.panel || []).map(toPanel),
    selected: first ? first.key : null,
    bar: null,
    ready: false,
    segmented: init.options.variant === "segmented",
    overflow: { start: false, end: false },
    /** 대기 값: 탭을 모를 때 받은 제어 값·기본값(탭의 이름). 그 탭이 들어오면 고른다. 들어오기 전에는 아무 탭도 고르지 않는다 */
    wanted: null,
    ids: { tab: idFor(init, "tab"), panel: idFor(init, "panel") }
  };

  /** 탭 목록이 가로로 넘치면 앞·뒤로 더 있음을 알린다(옛 00-core 의 가로 넘침 표시). 몇 px 넘침은 넘침으로 보지 않는다 */
  const SLACK = 8;
  /** @param {Pick<ScrollState, "scrollWidth" | "clientWidth" | "scrollLeft">} b */
  const overflowOf = b => {
    const max = b.scrollWidth - b.clientWidth;
    const x = Math.abs(b.scrollLeft);
    return { start: max > SLACK && x > 1, end: max > SLACK && x < max - 1 };
  };
  /** @param {TabsState} s @param {Pick<ScrollState, "scrollWidth" | "clientWidth" | "scrollLeft"> | undefined} b @returns {TabsState} */
  const withOverflow = (s, b) => {
    if (!b) return s;
    const o = overflowOf(b);
    return o.start === s.overflow.start && o.end === s.overflow.end ? s : { ...s, overflow: o };
  };

  /** @param {TabsState} s */
  const enabled = s => s.tabs.filter(t => !t.disabled);
  /** @param {TabsState} s @param {Effect[]} fx @param {boolean} animate */
  const measureBar = (s, fx, animate) => {
    if (s.selected) fx.push({ type: "measure", target: ref("tab", s.selected), css: ["padding-left", "padding-right"], then: { type: "measured", animate } });
  };

  /** 고르기. focus 면 그 탭으로 초점
   * silent 면 change 를 내지 않는다(부모가 정한 값)
   * @param {TabsState} s @param {string} key @param {Effect[]} fx @param {boolean} focus @param {boolean} [silent] @returns {TabsState} */
  function select(s, key, fx, focus, silent) {
    const t = s.tabs.find(x => x.key === key);
    if (!t || t.disabled) return s;
    const next = { ...s, selected: key, tabs: s.tabs.map(x => (x.selected === (x.key === key) ? x : { ...x, selected: x.key === key })) };
    measureBar(next, fx, true);
    if (focus) fx.push({ type: "focus", target: ref("tab", key) });
    if (!silent) fx.push(/** @satisfies {import("./contract").Emit<TabsEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { tab: ref("tab", key) } }));
    return next;
  }

  /** @param {TabsState} s @param {MachineEvent} e @param {Effect[]} fx @returns {TabsState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "mount":
        measureBar(s, fx, false);
        // 크기가 바뀌면(글꼴이 늦게 와 탭 폭이 바뀜 등) 움직임 없이 다시 둔다
        fx.push({ type: "observe", id: "size", on: "resize", target: ref("tab"), then: { type: "resized" } });
        fx.push({ type: "observe", id: "overflow", on: "scroll", target: ref("list"), then: { type: "list-scroll" } });
        fx.push({ type: "observe", id: "list-size", on: "resize", target: ref("list"), then: { type: "resized" } });
        return s;
      case "list-scroll":
        return withOverflow(s, /** @type {import("./contract").ScrollState} */ (e.scroll));
      case "list-measured":
        return withOverflow(s, /** @type {import("./contract").Measure[]} */ (e.boxes)[0]);
      case "resized":
        measureBar(s, fx, false);
        fx.push({ type: "measure", target: ref("list"), then: { type: "list-measured" } });
        return s.ready ? { ...s, ready: false } : s;
      case "measured": {
        const box = /** @type {import("./contract").Measure[]} */ (e.boxes)[0];
        if (!box) return s;
        const pad = (/** @type {string} */ n) => Math.max(0, (parseFloat(box.css[n]) || 0) - 4);
        const start = s.segmented ? 0 : pad("padding-left");
        const end = s.segmented ? 0 : pad("padding-right");
        const bar = { x: box.offsetLeft + start, w: box.offsetWidth - start - end };
        const same = s.bar && s.bar.x === bar.x && s.bar.w === bar.w;
        // 움직이지 않는 자리 잡기는 다음 틀에서 움직임을 켠다(처음 자리, 크기 바뀜)
        if (!e.animate) fx.push({ type: "timer", id: "ready", ms: 16, then: { type: "ready" } });
        return { ...s, bar: same ? s.bar : bar, ready: e.animate ? true : s.ready };
      }
      case "ready":
        return s.ready ? s : { ...s, ready: true };
      case "click":
        return select(s, /** @type {string} */ (e.key), fx, false);
      case "key": {
        const list = enabled(s);
        if (!list.length) return s;
        const i = list.findIndex(t => t.key === e.key);
        let next = null;
        if (e.which === "ArrowRight") next = list[(i + 1) % list.length];
        else if (e.which === "ArrowLeft") next = list[(i - 1 + list.length) % list.length];
        else if (e.which === "Home") next = list[0];
        else if (e.which === "End") next = list[list.length - 1];
        return next ? select(s, next.key, fx, true) : s;
      }
      case "select-id": {
        // 탭을 아직 모르면(붙기 전·서버 그리기) 대기 값으로 둔다
        if (!s.tabs.length) return { ...s, wanted: String(e.id || "") || null, selected: null };
        const t = tabNamed(s, String(e.id || ""));
        return t ? select({ ...s, wanted: null }, t.key, fx, false, !!e.silent) : s;
      }
      case "select-index": {
        const t = s.tabs[/** @type {number} */ (e.index)];
        return t ? select(s, t.key, fx, false) : s;
      }
      case "$items": {
        if (e.part === "panel") return { ...s, panels: /** @type {import("./contract").ItemData[]} */ (e.items).map(toPanel) };
        if (e.part !== "tab") return s;
        // 마크업이 원천이다: 앱이 aria-selected 를 바꾸면 그 탭을 고른 것으로 받는다
        const tabsNow = /** @type {import("./contract").ItemData[]} */ (e.items).map(toTab);
        // 대기 값이 있으면 그 탭을 고른다. 아직 들어오지 않았으면(서버 그리기에서 앞 탭만 그린 때) 아무 탭도 고르지 않고 기다린다
        if (s.wanted) {
          const w = tabNamed({ ...s, tabs: tabsNow }, s.wanted);
          const next = { ...s, tabs: tabsNow.map(t => ({ ...t, selected: !!w && t.key === w.key })), selected: w ? w.key : null, wanted: w ? null : s.wanted };
          if (w) measureBar(next, fx, false);
          return next;
        }
        const marked = tabsNow.find(t => t.selected);
        const keep = tabsNow.find(t => t.key === s.selected);
        const sel = marked ? marked.key : keep ? keep.key : (tabsNow.find(t => !t.disabled) || { key: null }).key;
        const next = { ...s, tabs: tabsNow.map(t => ({ ...t, selected: t.key === sel })), selected: sel };
        if (sel !== s.selected) measureBar(next, fx, true);
        return next;
      }
      case "$options":
        return { ...s, segmented: /** @type {Record<string, unknown>} */ (e.options).variant === "segmented" };
      default:
        return s;
    }
  }

  /** @param {TabsState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "list":
        return bundle({
          "data-ready": flag(s.ready),
          "data-overflow-start": flag(s.overflow.start),
          "data-overflow-end": flag(s.overflow.end)
        }, {}, s.bar ? {
          "--_x": `${s.bar.x}px`, "--_w": String(s.bar.w), "--_px": `${s.bar.w}px`
        } : undefined);
      case "tab": {
        const t = s.tabs.find(x => x.key === key);
        if (!t) return bundle({ role: "tab" });
        const on = t.key === s.selected;
        const mine = panelOf(s, t);
        return bundle({
          // 짝지은 패널이 있는데 마크업에 id·aria-controls 가 없으면 지어 적는다. 마크업이 가진 것은 건드리지 않는다(undefined)
          id: !authored(t.id, s.ids.tab) && mine ? tabId(s, t) : undefined,
          "aria-controls": !authored(t.controls, s.ids.panel) && mine ? panelId(s, mine) : undefined,
          "aria-selected": ariaBool(on),
          "data-selected": flag(on),
          "data-disabled": flag(t.disabled),
          tabindex: on ? "0" : "-1"
        }, {
          click: () => send({ type: "click", key: t.key }),
          keydown: ev => {
            if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(/** @type {string} */ (ev.key))) return;
            ev.preventDefault();
            send({ type: "key", key: t.key, which: ev.key });
          }
        });
      }
      case "panel": {
        const p = s.panels.find(x => x.key === key);
        const sel = s.tabs.find(x => x.key === s.selected);
        if (!p) return bundle();
        // 아무 탭도 가리키지 않는 패널은 건드리지 않는다
        if (!s.tabs.some(t => panelOf(s, t) === p)) return bundle();
        const id = authored(p.id, s.ids.panel) ? undefined : panelId(s, p);
        // 고른 탭이 없으면(대기 값의 탭이 아직 들어오지 않았다) 보임·숨김은 두고 id 만 적는다
        if (!sel) return bundle({ id });
        if (panelOf(s, sel) === p) return bundle({ id, hidden: false, "aria-labelledby": tabId(s, sel) || undefined });
        // 다른 탭이 가리키는 패널은 숨긴다
        return bundle({ id, hidden: true });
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
    onConnect: send => { send({ type: "mount" }); return () => {}; },
    /** @param {(e: MachineEvent) => void} send */
    api: send => /** @satisfies {TabsApi} */ ({
      /** 탭 고르기: id(글자) 또는 순번(수) */
      select: (/** @type {string | number} */ v) => send(typeof v === "number" ? { type: "select-index", index: v } : { type: "select-id", id: v })
    })
  });
}
