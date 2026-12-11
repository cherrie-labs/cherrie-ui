/* List — 단일 선택 목록(role=listbox 의 바로 고르지 않는 꼴). DOM 을 모른다.
   뿌리(data-cherrie="list" role="listbox") 안의 role=option 이 항목이다. 초점 이동과 고르기를 나눈다:
   ↑↓·Home·End 는 초점만 옮기고(끝에서 멈춘다), Enter·Space·누르기가 고른다. Tab 진입점은 항목 하나(roving tabindex).
   항목의 고름(aria-selected)·꺼짐(aria-disabled)·숨김(hidden)은 마크업이 원천이다. 앱이 바꾸면($items) 따른다. */

import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { navigate } from "./listbox.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, disabled: boolean, hidden: boolean, selected: boolean, value: string | null }} ListItem
 * @typedef {{ items: ListItem[], tabKey: string | null, focusedKey: string | null }} ListState
 */

/** 고른 항목의 값(없으면 null) @param {ListState} s */
const valueOf = s => {
  const it = s.items.find(x => x.selected && !x.hidden && !x.disabled);
  return it ? it.value : null;
};

/**
 * 제어 값. value 는 고른 항목의 data-value(없으면 null). 숫자는 문자열로 견준다.
 * 바깥이 제어하는 동안 누르기·Enter 는 요청만 하고(고름과 :select 사건은 남기지 않는다) 초점 이동은 남긴다(keep)
 * @type {Record<string, import("./contract").ControlSpec>}
 */
const CONTROLS = {
  value: {
    type: "string",
    nullable: true,
    get: valueOf,
    set: v => ({ type: "set-value", value: v }),
    normalize: v => (v == null ? null : String(v)),
    keep: (next, prev, fx) => [{ ...next, items: prev.items }, fx.filter(f => !(f.type === "emit" && /:select$/.test(f.name)))]
  }
};

/**
 * 명령형 API
 * @typedef {{ select: (value: string) => void }} ListApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ select: { value: string | null, option: Element | null } }} ListEvents
 */

/** @type {import("./contract").ComponentSpec<ListApi, ListEvents>} */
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
  create: init => createList(init)
};

/** @param {any} raw @returns {ListItem} */
const toItem = raw => ({ key: raw.key, disabled: !!raw.disabled, hidden: !!raw.hidden, selected: !!raw.selected, value: raw.value ?? null });

/** @param {MachineInit} init */
export function createList(init) {
  /** 고를 수 있는 항목(숨지 않고 꺼지지 않은 것) @param {ListState} s */
  const usable = s => s.items.filter(it => !it.hidden && !it.disabled);

  /** Tab 진입점: 정해 둔 항목이 아직 쓸 수 있으면 그것, 아니면 고른 항목, 없으면 첫 항목 @param {ListState} s */
  function entry(s) {
    const list = usable(s);
    const kept = list.find(it => it.key === s.tabKey);
    if (kept) return kept.key;
    const sel = list.find(it => it.selected);
    return (sel || list[0] || { key: null }).key;
  }

  /** @type {ListState} */
  const initial = { items: (init.items.option || []).map(toItem), tabKey: null, focusedKey: null };

  /** @param {ListState} s @param {string} key @param {Effect[]} fx @returns {ListState} */
  function focusTo(s, key, fx) {
    fx.push({ type: "focus", target: ref("option", key) });
    return s.tabKey === key ? s : { ...s, tabKey: key };
  }

  /** @param {ListState} s @param {string} key @param {Effect[]} fx @returns {ListState} */
  function choose(s, key, fx) {
    const it = s.items.find(x => x.key === key);
    if (!it || it.hidden || it.disabled) return s;
    // 고를 수 있는 항목만 aria-selected 를 바꾼다(꺼진·숨은 항목의 값은 마크업 그대로 둔다)
    const items = s.items.map(x => (x.hidden || x.disabled ? x : { ...x, selected: x.key === key }));
    fx.push(/** @satisfies {import("./contract").Emit<ListEvents, "select">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:select`, detail: { value: it.value, option: ref("option", key) } }));
    return { ...s, items };
  }

  /** @param {ListState} s @param {MachineEvent} e @param {Effect[]} fx @returns {ListState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        const next = focusTo(s, /** @type {string} */ (e.key), fx);
        return choose(next, /** @type {string} */ (e.key), fx);
      }
      case "key": {
        const list = usable(s);
        const i = list.findIndex(it => it.key === e.key);
        if (i < 0) return s;
        if (e.nav) {
          const n = navigate(/** @type {string} */ (e.nav), i, list.length, { wrap: false });
          return n === null ? s : focusTo(s, list[n].key, fx);
        }
        return choose(s, /** @type {string} */ (e.key), fx);
      }
      case "focus":
        return s.focusedKey === e.key ? s : { ...s, focusedKey: /** @type {string} */ (e.key) };
      case "blur":
        return s.focusedKey === e.key ? { ...s, focusedKey: null } : s;
      case "select": {
        const it = s.items.find(x => x.value === String(e.value));
        return it ? transition(s, { type: "click", key: it.key }, fx) : s;
      }
      case "set-value": {
        // 바깥이 정한 값: 초점을 옮기지 않고 사건도 내지 않는다. 맞는 항목이 없으면 모두 푼다
        const v = e.value == null ? null : String(e.value);
        if (valueOf(s) === v) return s;
        return { ...s, items: s.items.map(x => (x.hidden || x.disabled ? x : { ...x, selected: v !== null && x.value === v })) };
      }
      case "$items":
        return e.part === "option" ? { ...s, items: /** @type {any[]} */ (e.items).map(toItem) } : s;
      default:
        return s;
    }
  }

  /** @param {ListState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    if (part === "root") return bundle({ role: "listbox" });
    if (part !== "option") return bundle();
    const it = s.items.find(x => x.key === key);
    if (!it) return bundle({ role: "option" });
    const on = !it.hidden && !it.disabled;
    return bundle({
      role: "option",
      // 꺼진·숨은 항목은 Tab 순서를 건드리지 않는다
      tabindex: on ? (entry(s) === it.key ? "0" : "-1") : undefined,
      "aria-selected": ariaBool(it.selected),
      "data-selected": flag(it.selected),
      "data-disabled": flag(it.disabled),
      "data-highlighted": flag(s.focusedKey === it.key)
    }, on ? {
      click: () => send({ type: "click", key: it.key }),
      keydown: ev => {
        const k = /** @type {string} */ (ev.key);
        if (["ArrowDown", "ArrowUp", "Home", "End"].includes(k)) { ev.preventDefault(); send({ type: "key", key: it.key, nav: k }); }
        else if (k === "Enter" || k === " ") { ev.preventDefault(); send({ type: "key", key: it.key }); }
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
    /** @param {Send} send */
    api: send => /** @satisfies {ListApi} */ ({
      /** data-value 가 value 인 항목을 고른다(누른 것과 같다: 초점도 옮긴다) */
      select: (/** @type {string} */ value) => send({ type: "select", value })
    })
  });
}
