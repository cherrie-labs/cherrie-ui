/* 생성물 — 고치지 않는다. 원천: src/headless/core/list.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { navigate } from "./listbox.js";
const valueOf = (s) => {
  const it = s.items.find((x) => x.selected && !x.hidden && !x.disabled);
  return it ? it.value : null;
};
const CONTROLS = {
  value: {
    type: "string",
    nullable: true,
    get: valueOf,
    set: (v) => ({ type: "set-value", value: v }),
    normalize: (v) => v == null ? null : String(v),
    keep: (next, prev, fx) => [{ ...next, items: prev.items }, fx.filter((f) => !(f.type === "emit" && /:select$/.test(f.name)))]
  }
};
export const list = {
  name: "list",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    option: {
      find: [{ role: ["option"] }],
      tag: "div",
      many: true,
      read: {
        disabled: { attr: "aria-disabled", equals: "true" },
        hidden: { prop: "hidden" },
        selected: { attr: "aria-selected", equals: "true", initial: true },
        value: { attr: "data-value" }
      }
    }
  },
  controls: CONTROLS,
  create: (init) => createList(init)
};
const toItem = (raw) => ({ key: raw.key, disabled: !!raw.disabled, hidden: !!raw.hidden, selected: !!raw.selected, value: raw.value ?? null });
export function createList(init) {
  const usable = (s) => s.items.filter((it) => !it.hidden && !it.disabled);
  function entry(s) {
    const list2 = usable(s);
    const kept = list2.find((it) => it.key === s.tabKey);
    if (kept) return kept.key;
    const sel = list2.find((it) => it.selected);
    return (sel || list2[0] || { key: null }).key;
  }
  const initial = { items: (init.items.option || []).map(toItem), tabKey: null, focusedKey: null };
  function focusTo(s, key, fx) {
    fx.push({ type: "focus", target: ref("option", key) });
    return s.tabKey === key ? s : { ...s, tabKey: key };
  }
  function choose(s, key, fx) {
    const it = s.items.find((x) => x.key === key);
    if (!it || it.hidden || it.disabled) return s;
    const items = s.items.map((x) => x.hidden || x.disabled ? x : { ...x, selected: x.key === key });
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:select`, detail: { value: it.value, option: ref("option", key) } });
    return { ...s, items };
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        const next = focusTo(
          s,
          /** @type {string} */
          e.key,
          fx
        );
        return choose(
          next,
          /** @type {string} */
          e.key,
          fx
        );
      }
      case "key": {
        const list2 = usable(s);
        const i = list2.findIndex((it) => it.key === e.key);
        if (i < 0) return s;
        if (e.nav) {
          const n = navigate(
            /** @type {string} */
            e.nav,
            i,
            list2.length,
            { wrap: false }
          );
          return n === null ? s : focusTo(s, list2[n].key, fx);
        }
        return choose(
          s,
          /** @type {string} */
          e.key,
          fx
        );
      }
      case "focus":
        return s.focusedKey === e.key ? s : { ...s, focusedKey: (
          /** @type {string} */
          e.key
        ) };
      case "blur":
        return s.focusedKey === e.key ? { ...s, focusedKey: null } : s;
      case "select": {
        const it = s.items.find((x) => x.value === String(e.value));
        return it ? transition(s, { type: "click", key: it.key }, fx) : s;
      }
      case "set-value": {
        const v = e.value == null ? null : String(e.value);
        if (valueOf(s) === v) return s;
        return { ...s, items: s.items.map((x) => x.hidden || x.disabled ? x : { ...x, selected: v !== null && x.value === v }) };
      }
      case "$items":
        return e.part === "option" ? { ...s, items: (
          /** @type {any[]} */
          e.items.map(toItem)
        ) } : s;
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    if (part === "root") return bundle({ role: "listbox" });
    if (part !== "option") return bundle();
    const it = s.items.find((x) => x.key === key);
    if (!it) return bundle({ role: "option" });
    const on = !it.hidden && !it.disabled;
    return bundle({
      role: "option",
      // 꺼진·숨은 항목은 Tab 순서를 건드리지 않는다
      tabindex: on ? entry(s) === it.key ? "0" : "-1" : void 0,
      "aria-selected": ariaBool(it.selected),
      "data-selected": flag(it.selected),
      "data-disabled": flag(it.disabled),
      "data-highlighted": flag(s.focusedKey === it.key)
    }, on ? {
      click: () => send({ type: "click", key: it.key }),
      keydown: (ev) => {
        const k = (
          /** @type {string} */
          ev.key
        );
        if (["ArrowDown", "ArrowUp", "Home", "End"].includes(k)) {
          ev.preventDefault();
          send({ type: "key", key: it.key, nav: k });
        } else if (k === "Enter" || k === " ") {
          ev.preventDefault();
          send({ type: "key", key: it.key });
        }
      },
      focusin: () => send({ type: "focus", key: it.key }),
      focusout: () => send({ type: "blur", key: it.key })
    } : {});
  }
  return createMachine({
    initial,
    transition,
    controls: CONTROLS,
    props,
    api: (send) => ({
      /** data-value 가 value 인 항목을 고른다(누른 것과 같다: 초점도 옮긴다) */
      select: (value) => send({ type: "select", value })
    })
  });
}
