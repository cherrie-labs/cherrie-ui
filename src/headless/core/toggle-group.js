/* ToggleGroup — 여러 개 켜기(role=group, 단추는 aria-pressed) 또는 하나만(role=radiogroup, 단추는 role=radio·aria-checked). DOM 을 모른다.
   뿌리(data-cherrie="toggle-group") 안의 단추(button)가 칸이다. 켜짐의 원천은 마크업의 aria-pressed·aria-checked 다.
   이동할 칸 하나만 tabindex 0(roving). 화살표(가로·세로)·Home·End 로 옮기고, 하나만이면 옮기면서 고른다.
   도구 막대(role=toolbar) 안이면 이동과 tabindex 는 Toolbar 가 맡는다. 이 부품은 그때 tabindex 를 적지 않고 화살표를 받지 않는다. */

import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { navigate } from "./listbox.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, on: boolean, disabled: boolean, value: string }} Cell
 * @typedef {{ single: boolean, inToolbar: boolean, vertical: boolean, items: Cell[], current: string | null }} GroupState
 */

/**
 * 명령형 API. 하나만(single)이면 값은 문자열이나 null, 여러 개면 문자열 배열이다
 * @typedef {{
 *   value: () => string | string[] | null,
 *   set: (v: string | readonly string[] | null) => void,
 * }} ToggleGroupApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ change: { value: string | string[] | null } }} ToggleGroupEvents
 */

/** @type {import("./contract").ComponentSpec<ToggleGroupApi, ToggleGroupEvents>} */
export const toggleGroup = {
  name: "toggle-group",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    item: {
      find: [{ native: "button" }],
      tag: "button",
      many: true,
      read: {
        on: { any: [{ attr: "aria-pressed", equals: "true" }, { attr: "aria-checked", equals: "true" }] },
        disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] },
        value: { any: [{ attr: "data-value" }, { text: true }] }
      }
    }
  },
  options: {
    mode: { attr: "data-mode", default: "multiple", propType: '"single" | "multiple"' },
    orientation: { attr: "aria-orientation", default: "horizontal", propType: '"horizontal" | "vertical"' },
    inToolbar: { ancestor: '[role="toolbar"]', attr: "role", present: true, default: false }
  },
  create: init => createToggleGroup(init)
};

/** @param {any} raw @returns {Cell} */
const toCell = raw => ({ key: raw.key, on: !!raw.on, disabled: !!raw.disabled, value: String(raw.value ?? "") });

/** @param {MachineInit} init */
export function createToggleGroup(init) {
  const o = init.options;
  /** @type {GroupState} */
  const initial = {
    single: o.mode === "single",
    inToolbar: !!o.inToolbar,
    vertical: o.orientation === "vertical",
    items: (init.items.item || []).map(toCell),
    current: null
  };

  /** @param {GroupState} s */
  const enabled = s => s.items.filter(c => !c.disabled);
  /** @param {GroupState} s */
  const valueOf = s => {
    const v = s.items.filter(c => c.on).map(c => c.value);
    return s.single ? (v[0] || null) : v;
  };
  /** tabindex 0 을 받을 칸: 고른 칸(하나만), 마지막으로 옮긴 칸, 첫 칸 */
  /** @param {GroupState} s */
  function rover(s) {
    const list = enabled(s);
    const cur = list.find(c => c.key === s.current);
    return cur || (s.single ? list.find(c => c.on) : null) || list[0] || null;
  }
  /** @param {Effect[]} fx @param {GroupState} s */
  function emit(fx, s) {
    fx.push(/** @satisfies {import("./contract").Emit<ToggleGroupEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value: valueOf(s) } }));
  }
  /** 칸 하나를 고른다(하나만: 그 칸만 켬, 여러 개: 뒤집기). 바뀌면 알린다 @param {GroupState} s @param {string} key @param {Effect[]} fx */
  function pick(s, key, fx) {
    const cell = s.items.find(c => c.key === key);
    if (!cell || cell.disabled) return s;
    if (s.single && cell.on) return s;
    const items = s.items.map(c => (s.single ? { ...c, on: c.key === key } : c.key === key ? { ...c, on: !c.on } : c));
    const next = { ...s, items };
    emit(fx, next);
    return next;
  }

  /** @param {GroupState} s @param {MachineEvent} e @param {Effect[]} fx */
  function transition(s, e, fx) {
    switch (e.type) {
      case "item-click": {
        const cell = s.items.find(c => c.key === e.key);
        if (!cell || cell.disabled) return s;
        return { ...pick(s, /** @type {string} */ (e.key), fx), current: /** @type {string} */ (e.key) };
      }
      case "item-key": {
        if (s.inToolbar) return s;
        const list = enabled(s);
        const i = list.findIndex(c => c.key === e.key);
        const n = navigate(/** @type {string} */ (e.key2), i, list.length, s.vertical ? { vertical: true } : { horizontal: true });
        if (n === null) return s;
        const target = list[n];
        fx.push({ type: "focus", target: ref("item", target.key) });
        const moved = { ...s, current: target.key };
        // 라디오는 옮기면서 고른다
        return s.single ? pick(moved, target.key, fx) : moved;
      }
      case "set": {
        const vals = [].concat(e.value == null ? [] : /** @type {any} */ (e.value)).map(String);
        const next = { ...s, items: s.items.map(c => ({ ...c, on: vals.includes(c.value) })), current: null };
        emit(fx, next);
        return next;
      }
      case "$items":
        if (e.part !== "item") return s;
        return { ...s, items: /** @type {any[]} */ (e.items).map(toCell) };
      case "$options": {
        const n = /** @type {any} */ (e.options);
        return { ...s, single: n.mode === "single", inToolbar: !!n.inToolbar, vertical: n.orientation === "vertical" };
      }
      default:
        return s;
    }
  }

  /** @param {GroupState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    if (part === "root") return bundle({ role: s.single ? "radiogroup" : "group", "aria-orientation": s.vertical ? "vertical" : undefined });
    if (part !== "item") return bundle();
    const c = s.items.find(x => x.key === key);
    if (!c) return bundle({ role: s.single ? "radio" : null });
    const r = rover(s);
    return bundle({
      role: s.single ? "radio" : null,
      "aria-checked": s.single ? ariaBool(c.on) : null,
      "data-checked": s.single ? flag(c.on) : false,
      "aria-pressed": s.single ? null : ariaBool(c.on),
      "data-pressed": s.single ? false : flag(c.on),
      "data-disabled": flag(c.disabled),
      tabindex: s.inToolbar ? undefined : (r && r.key === c.key ? "0" : "-1")
    }, {
      click: () => send({ type: "item-click", key: c.key }),
      keydown: ev => {
        if (s.inToolbar) return;
        const k = /** @type {string} */ (ev.key);
        const list = enabled(s);
        if (navigate(k, list.findIndex(x => x.key === c.key), list.length, s.vertical ? { vertical: true } : { horizontal: true }) === null) return;
        ev.preventDefault();
        send({ type: "item-key", key: c.key, key2: k });
      }
    });
  }

  return createMachine({
    initial,
    transition,
    props,
    /** @param {Send} send @param {() => GroupState} get */
    api: (send, get) => /** @satisfies {ToggleGroupApi} */ ({
      value: () => valueOf(get()),
      set: (/** @type {string | readonly string[] | null} */ v) => send({ type: "set", value: v })
    })
  });
}
