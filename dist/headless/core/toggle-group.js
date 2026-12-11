/* 생성물 — 고치지 않는다. 원천: src/headless/core/toggle-group.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { navigate } from "./listbox.js";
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
    mode: { attr: "data-mode", default: "multiple" },
    orientation: { attr: "aria-orientation", default: "horizontal" },
    inToolbar: { ancestor: '[role="toolbar"]', attr: "role", present: true, default: false }
  },
  create: (init) => createToggleGroup(init)
};
const toCell = (raw) => ({ key: raw.key, on: !!raw.on, disabled: !!raw.disabled, value: String(raw.value ?? "") });
export function createToggleGroup(init) {
  const o = init.options;
  const initial = {
    single: o.mode === "single",
    inToolbar: !!o.inToolbar,
    vertical: o.orientation === "vertical",
    items: (init.items.item || []).map(toCell),
    current: null
  };
  const enabled = (s) => s.items.filter((c) => !c.disabled);
  const valueOf = (s) => {
    const v = s.items.filter((c) => c.on).map((c) => c.value);
    return s.single ? v[0] || null : v;
  };
  function rover(s) {
    const list = enabled(s);
    const cur = list.find((c) => c.key === s.current);
    return cur || (s.single ? list.find((c) => c.on) : null) || list[0] || null;
  }
  function emit(fx, s) {
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value: valueOf(s) } });
  }
  function pick(s, key, fx) {
    const cell = s.items.find((c) => c.key === key);
    if (!cell || cell.disabled) return s;
    if (s.single && cell.on) return s;
    const items = s.items.map((c) => s.single ? { ...c, on: c.key === key } : c.key === key ? { ...c, on: !c.on } : c);
    const next = { ...s, items };
    emit(fx, next);
    return next;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "item-click": {
        const cell = s.items.find((c) => c.key === e.key);
        if (!cell || cell.disabled) return s;
        return { ...pick(
          s,
          /** @type {string} */
          e.key,
          fx
        ), current: (
          /** @type {string} */
          e.key
        ) };
      }
      case "item-key": {
        if (s.inToolbar) return s;
        const list = enabled(s);
        const i = list.findIndex((c) => c.key === e.key);
        const n = navigate(
          /** @type {string} */
          e.key2,
          i,
          list.length,
          s.vertical ? { vertical: true } : { horizontal: true }
        );
        if (n === null) return s;
        const target = list[n];
        fx.push({ type: "focus", target: ref("item", target.key) });
        const moved = { ...s, current: target.key };
        return s.single ? pick(moved, target.key, fx) : moved;
      }
      case "set": {
        const vals = [].concat(e.value == null ? [] : (
          /** @type {any} */
          e.value
        )).map(String);
        const next = { ...s, items: s.items.map((c) => ({ ...c, on: vals.includes(c.value) })), current: null };
        emit(fx, next);
        return next;
      }
      case "$items":
        if (e.part !== "item") return s;
        return { ...s, items: (
          /** @type {any[]} */
          e.items.map(toCell)
        ) };
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        return { ...s, single: n.mode === "single", inToolbar: !!n.inToolbar, vertical: n.orientation === "vertical" };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    if (part === "root") return bundle({ role: s.single ? "radiogroup" : "group", "aria-orientation": s.vertical ? "vertical" : void 0 });
    if (part !== "item") return bundle();
    const c = s.items.find((x) => x.key === key);
    if (!c) return bundle({ role: s.single ? "radio" : null });
    const r = rover(s);
    return bundle({
      role: s.single ? "radio" : null,
      "aria-checked": s.single ? ariaBool(c.on) : null,
      "data-checked": s.single ? flag(c.on) : false,
      "aria-pressed": s.single ? null : ariaBool(c.on),
      "data-pressed": s.single ? false : flag(c.on),
      "data-disabled": flag(c.disabled),
      tabindex: s.inToolbar ? void 0 : r && r.key === c.key ? "0" : "-1"
    }, {
      click: () => send({ type: "item-click", key: c.key }),
      keydown: (ev) => {
        if (s.inToolbar) return;
        const k = (
          /** @type {string} */
          ev.key
        );
        const list = enabled(s);
        if (navigate(k, list.findIndex((x) => x.key === c.key), list.length, s.vertical ? { vertical: true } : { horizontal: true }) === null) return;
        ev.preventDefault();
        send({ type: "item-key", key: c.key, key2: k });
      }
    });
  }
  return createMachine({
    initial,
    transition,
    props,
    api: (send, get) => ({
      value: () => valueOf(get()),
      set: (
        /** @param {unknown} v */
        (v) => send({ type: "set", value: v })
      )
    })
  });
}
