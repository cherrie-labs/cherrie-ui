/* Combobox — 검색되는 선택 상자(WAI-ARIA combobox + listbox, 목록 자동 완성). DOM 을 모른다.
   뿌리(data-cherrie="combobox") 안에 입력 칸(input)과 옵션 원천 <select hidden> 이 있다.
   연결 층이 지우기·열기 단추, 숨은 값 칸, 목록 상자, 알림 칸을 만들어 넣는다. 목록 상자의 옵션은 children("listbox") 로 그린다.
   목록 상자는 popover(manual)로 최상위 층에 뜨고 뿌리에 anchor 로 붙는다. 초점은 늘 입력 칸에 있고, 강조는 aria-activedescendant 다. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, VISUALLY_HIDDEN, composing } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";
import { filterOptions } from "./text.js";
import { navigate, toOption, listboxNodes, statusRow } from "./listbox.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {(e: import("./contract").MachineEvent) => void} Send */

/**
 * @typedef {{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean, created?: boolean }} Option
 * @typedef {{ opt: Option, create: boolean, index: number }} Row
 * @typedef {{
 *   disabled: boolean, readOnly: boolean, invalid: boolean,
 *   async: boolean, creatable: boolean, debounce: number,
 *   name: string, emptyText: string, loadingText: string,
 *   options: Option[],
 *   sel: Option | null,
 *   inputValue: string,
 *   dirty: boolean,
 *   loading: boolean,
 *   stale: boolean,
 *   reqId: number,
 *   reqQ: string | null,
 *   marked: string | null,
 *   open: boolean,
 *   active: number,
 * }} ComboState
 */

const INNER = ["input", "clear", "toggle"];

/** 목록 상자를 여닫는 효과. 바깥이 open 을 제어하면 사용자 조작의 이 효과는 버린다 */
const LIST_FX = ["show-popover", "hide-popover", "position"];

/**
 * 제어 값. value 는 고른 옵션의 값(문자열). null·undefined 는 「값 없음」(""), 숫자는 문자열로 받는다.
 * 바깥이 제어하는 동안 사용자 조작은 요청만 하고, 함께 바뀐 다른 상태(치는 글자, 목록 여닫기)는 남긴다(keep).
 */
/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  open: {
    type: "boolean",
    get: s => s.open,
    set: v => ({ type: v ? "open" : "close" }),
    normalize: v => !!v,
    keep: (next, prev, fx) => [{ ...next, open: prev.open, active: prev.open ? next.active : -1 }, fx.filter(f => !LIST_FX.includes(f.type))]
  },
  value: {
    type: "string",
    get: s => (s.sel ? String(s.sel.value) : ""),
    set: v => ({ type: "set-value", value: v }),
    normalize: v => (v == null ? "" : String(v)),
    // 고른 값은 그대로 둔다. 치는 중이 아니면 칸의 글자도 고른 값의 이름으로 둔다
    keep: (next, prev, fx) => [{ ...next, sel: prev.sel, inputValue: next.dirty ? next.inputValue : (prev.sel ? prev.sel.label : "") }, fx]
  }
};

/** 입력 칸의 틀(입력 칸의 부모)이 없을 때의 자리: 입력 칸 바로 뒤. 요소를 직접 그리는 연결 층에서 틀 없이 입력 칸만 둔 경우다 */
/** @type {import("./contract").Placement[]} */
const INPUT_SIDE = [{ near: "input", where: "after" }];

/**
 * 명령형 API
 * @typedef {{
 *   setOptions: (list: ReadonlyArray<{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean }>, meta?: { id?: number, q?: string }) => void,
 *   setLoading: (on: boolean) => void,
 *   setValue: (value: string | number | null, label?: string) => void,
 *   getValue: () => string,
 *   open: () => void,
 *   close: () => void,
 *   clear: () => void,
 * }} ComboboxApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{
 *   query: { q: string, id: number },
 *   select: { value: string, label: string, option: { value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean, created?: boolean } | null, created: boolean },
 *   create: { value: string, label: string },
 * }} ComboboxEvents
 */

/** @type {import("./contract").ComponentSpec<ComboboxApi, ComboboxEvents>} */
export const combobox = {
  name: "combobox",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    input: { find: [{ role: ["combobox"] }, { native: "input:not([type=hidden])" }], tag: "input" },
    source: { find: [{ native: "select" }], tag: "select" },
    sourceOption: {
      find: [{ native: "option" }],
      tag: "option",
      within: "source",
      many: true,
      ahead: true,
      read: {
        value: { prop: "value" },
        label: { text: true },
        icon: { attr: "data-icon" },
        meta: { attr: "data-meta" },
        group: { ancestor: "optgroup", attr: "label" },
        disabled: { prop: "disabled" },
        selected: { attr: "selected", present: true }
      }
    },
    hidden: { find: [{ native: "input[type=hidden]" }], generate: { tag: "input", near: "input", up: 1, where: "after", fallback: INPUT_SIDE } },
    clear: { generate: { tag: "button", near: "input", up: 1, where: "append", fallback: INPUT_SIDE } },
    toggle: { generate: { tag: "button", near: "input", up: 1, where: "append", fallback: INPUT_SIDE } },
    listbox: { generate: { tag: "div", near: "root", where: "append" } },
    live: { generate: { tag: "div", near: "root", where: "append" } }
  },
  options: {
    disabled: { part: "input", prop: "disabled" },
    readOnly: { part: "input", prop: "readOnly" },
    invalid: { part: "input", attr: "aria-invalid", equals: "true" },
    async: { attr: "data-async", present: true },
    creatable: { attr: "data-creatable", present: true },
    debounce: { attr: "data-debounce", number: true, default: 150 },
    name: { any: [{ attr: "data-name" }, { part: "input", attr: "name" }] },
    emptyText: { attr: "data-empty", default: "결과가 없습니다" },
    loadingText: { attr: "data-loading-text", default: "검색하는 중" },
    inputValue: { part: "input", prop: "value" },
    hiddenValue: { part: "hidden", prop: "value" }
  },
  controls: CONTROLS,
  create: init => createCombobox(init)
};


/** @param {MachineInit} init */
export function createCombobox(init) {
  const o = init.options;
  const anchor = createAnchor(init);
  const listId = init.ids.input ? `${init.ids.input}-list` : `${idFor(init, "cb")}-list`;
  /** @type {Option[]} */
  const options = (init.items.sourceOption || []).map(toOption);

  // 처음 고른 값: <option selected>, 없으면 숨은 칸에 이미 있는 값(서버가 채운 값)
  let sel = options.find(x => x.selected) || null;
  const hiddenValue = /** @type {string} */ (o.hiddenValue || "");
  const typed = /** @type {string} */ (o.inputValue || "");
  if (!sel && hiddenValue) {
    sel = options.find(x => x.value === hiddenValue) || (typed ? { value: hiddenValue, label: typed } : null);
  }

  /** @type {ComboState} */
  const initial = {
    disabled: !!o.disabled, readOnly: !!o.readOnly, invalid: !!o.invalid,
    async: !!o.async, creatable: !!o.creatable, debounce: Number(o.debounce) || 150,
    name: /** @type {string} */ (o.name || ""),
    emptyText: /** @type {string} */ (o.emptyText), loadingText: /** @type {string} */ (o.loadingText),
    options,
    sel,
    inputValue: sel ? sel.label : typed,
    dirty: false,
    loading: false,
    // 기다리던 요청을 칸을 떠나며 버렸다. 다시 열면 다시 요청한다
    stale: false,
    // 마지막 요청의 번호와 검색어. 응답(setOptions 의 meta)과 짝지어 늦게 온 옛 응답을 버린다
    reqId: 0,
    reqQ: null,
    // 마크업 <option selected> 의 값. 앱이 바꾸면 고른 값을 따라 바꾼다
    marked: (options.find(x => x.selected) || { value: null }).value,
    open: false,
    active: -1
  };

  /** @param {ComboState} s */
  const inactive = s => s.disabled || s.readOnly;
  /** @param {ComboState} s */
  const query = s => (s.dirty ? s.inputValue : "");

  /** @param {ComboState} s */
  function createText(s) {
    const q = query(s).trim();
    if (!s.creatable || !q) return "";
    return s.options.some(x => x.label.toLowerCase() === q.toLowerCase()) ? "" : q;
  }

  /** 보이는 옵션과 고를 수 있는 행 @param {ComboState} s */
  function view(s) {
    const q = query(s);
    // 불러오는 중에는 상태 행 하나만 보이고 고를 행이 없다
    if (s.loading) return { q, items: [], create: "", rows: [] };
    /** @type {Option[]} */
    const items = s.async ? s.options : filterOptions(s.options, q);
    const create = s.loading ? "" : createText(s);
    /** @type {Row[]} */
    const rows = [];
    items.forEach(opt => { if (!opt.disabled) rows.push({ opt, create: false, index: s.options.indexOf(opt) }); });
    if (create) rows.push({ opt: { value: create, label: create, created: true }, create: true, index: -1 });
    return { q, items, create, rows };
  }

  /** @param {ComboState} s @param {Option} opt */
  const isSel = (s, opt) => !!s.sel && String(s.sel.value) === String(opt.value);
  /** @param {Row} row */
  const optionId = row => (row.create ? `${listId}-create` : `${listId}-o${row.index}`);

  /** 목록을 다시 그린 것으로 친다: 강조를 지우고, 치는 중이면 첫 행을 강조하고, 결과 수를 알린다
   * @param {ComboState} s @param {Effect[]} fx */
  function rerender(s, fx) {
    if (!s.open) return { ...s, active: -1 };
    const v = view(s);
    const auto = s.dirty && v.q.trim() && !s.loading && v.rows.length ? 0 : -1;
    const text = s.loading ? s.loadingText : (!v.items.length && !v.create ? s.emptyText : `${v.items.length}개 결과`);
    fx.push({ type: "announce", target: ref("live"), text });
    return { ...s, active: auto };
  }

  /** @param {ComboState} s @param {number} i @param {Effect[]} fx @param {boolean} [scroll] */
  function setActive(s, i, fx, scroll) {
    const rows = view(s).rows;
    const next = i < 0 || !rows[i] ? -1 : i;
    if (next >= 0 && scroll !== false) {
      fx.push({ type: "scroll-into-view", target: ref("option", optionId(rows[next])), container: ref("listbox"), margin: 4 });
    }
    return next === s.active ? s : { ...s, active: next };
  }

  /** @param {ComboState} s @param {Effect[]} fx */
  function request(s, fx) {
    const q = query(s), id = s.reqId + 1;
    const next = { ...s, loading: true, stale: false, reqId: id, reqQ: q };
    fx.push(/** @satisfies {import("./contract").Emit<ComboboxEvents, "query">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:query`, detail: { q, id } }));
    return next.open ? rerender(next, fx) : next;
  }

  /** @param {ComboState} s @param {Effect[]} fx */
  function openList(s, fx) {
    if (s.open) return s;
    let next = { ...s, open: true };
    if (next.async && !next.loading && (!next.options.length || next.stale)) next = request(next, fx);
    next = rerender(next, fx);
    fx.push({ type: "show-popover", target: ref("listbox") });
    fx.push(placeEffect("listbox", "root"));
    return next;
  }

  /** @param {ComboState} s @param {Effect[]} fx */
  function closeList(s, fx) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("listbox") });
    return { ...s, open: false, active: -1 };
  }

  /** 고른 값이 바뀌었음을 알린다: 숨은 칸의 change, 그리고 cherrie-<이름>:select
   * @param {Effect[]} fx @param {Option | null} opt */
  function announceSelect(fx, opt) {
    fx.push({ type: "emit", target: ref("hidden"), name: "change", native: true });
    fx.push(/** @satisfies {import("./contract").Emit<ComboboxEvents, "select">} */ ({
      type: "emit", target: ref("root"), name: `cherrie-${init.name}:select`,
      detail: opt
        ? { value: opt.value, label: opt.label, option: opt, created: !!opt.created }
        : { value: "", label: "", option: null, created: false }
    }));
  }

  /** @param {ComboState} s @param {Option} opt @param {Effect[]} fx */
  function select(s, opt, fx) {
    /** @type {ComboState} */
    let next = { ...s, sel: opt, dirty: false, inputValue: opt.label };
    next = closeList(next, fx);
    announceSelect(fx, opt);
    return next;
  }

  /** @param {ComboState} s @param {number} i @param {Effect[]} fx */
  function choose(s, i, fx) {
    const row = view(s).rows[i];
    if (!row) return s;
    if (row.create) {
      fx.push(/** @satisfies {import("./contract").Emit<ComboboxEvents, "create">} */ ({
        type: "emit", target: ref("root"), name: `cherrie-${init.name}:create`, cancelable: true,
        detail: { value: row.opt.value, label: row.opt.label },
        then: { type: "create-ok", value: row.opt.value, label: row.opt.label },
        otherwise: { type: "create-cancel" }
      }));
      return s;
    }
    return select(s, row.opt, fx);
  }

  /** @param {ComboState} s */
  function revert(s) {
    return { ...s, dirty: false, inputValue: s.sel ? s.sel.label : "" };
  }

  /** @param {ComboState} s @param {Effect[]} fx */
  function clearAll(s, fx) {
    const had = !!s.sel;
    /** @type {ComboState} */
    let next = { ...s, sel: null, dirty: false, inputValue: "" };
    if (had) announceSelect(fx, null);
    if (next.open) next = next.async ? request(next, fx) : rerender(next, fx);
    return next;
  }

  /** @param {ComboState} s @param {import("./contract").MachineEvent} e @param {Effect[]} fx */
  function transition(s, e, fx) {
    switch (e.type) {
      case "input": {
        if (inactive(s)) return s;
        let next = { ...s, dirty: true, inputValue: /** @type {string} */ (e.value ?? "") };
        if (next.inputValue === "" && next.sel) {
          next = { ...next, sel: null };
          announceSelect(fx, null);
        }
        if (next.async) {
          fx.push({ type: "cancel-timer", id: "query" });
          next = { ...next, loading: true };
          next = next.open ? rerender(next, fx) : openList(next, fx);
          fx.push({ type: "timer", id: "query", ms: next.debounce, then: { type: "request" } });
          return next;
        }
        return next.open ? rerender(next, fx) : openList(next, fx);
      }
      case "request":
        return request(s, fx);
      case "key": {
        if (inactive(s) || e.composing) return s;
        const k = e.key;
        const rows = view(s).rows;
        if (k === "ArrowDown" || k === "ArrowUp") {
          if (!s.open) {
            const opened = openList(s, fx);
            const firstSel = view(opened).rows.findIndex(r => !r.create && isSel(opened, r.opt));
            return setActive(opened, k === "ArrowDown" ? (firstSel >= 0 ? firstSel : 0) : view(opened).rows.length - 1, fx);
          }
          const next = navigate(k, s.active, rows.length);
          return next === null ? s : setActive(s, next, fx);
        }
        if (k === "Enter" && s.open && s.active >= 0) return choose(s, s.active, fx);
        if (k === "Escape") return s.open ? closeList(s, fx) : (s.dirty ? revert(s) : s);
        if ((k === "Home" || k === "End") && s.open && s.active >= 0) return setActive(s, /** @type {number} */ (navigate(k, s.active, rows.length)), fx);
        if (k === "Tab" && s.open) return closeList(s, fx);
        return s;
      }
      case "input-click":
        return inactive(s) || s.open ? s : openList(s, fx);
      case "root-down":
        if (inactive(s)) return s;
        fx.push({ type: "focus", target: ref("input") });
        return s;
      case "focusout": {
        if (e.inside) return s;
        fx.push({ type: "cancel-timer", id: "query" });
        // 기다리던 요청은 버린다: 불러오는 중을 끄고, 다음에 열 때 다시 요청한다
        const left = s.loading ? { ...s, loading: false, stale: true } : s;
        const next = closeList(left, fx);
        return next.dirty || (next.sel && next.inputValue !== next.sel.label) ? revert(next) : next;
      }
      case "toggle-click":
        if (inactive(s)) return s;
        if (s.open) return closeList(s, fx);
        fx.push({ type: "focus", target: ref("input") });
        return openList(s, fx);
      case "clear-click":
        fx.push({ type: "focus", target: ref("input") });
        return clearAll(s, fx);
      case "option-click":
        return choose(s, /** @type {number} */ (e.row), fx);
      case "option-hover":
        return e.row === s.active ? s : setActive(s, /** @type {number} */ (e.row), fx, false);
      case "create-ok": {
        const opt = { value: /** @type {string} */ (e.value), label: /** @type {string} */ (e.label), created: true };
        const next = s.async ? s : { ...s, options: s.options.concat([opt]) };
        return select(next, opt, fx);
      }
      case "create-cancel":
        return closeList({ ...s, dirty: false }, fx);
      case "close":
        return closeList(s, fx);
      case "open":
        if (inactive(s)) return s;
        fx.push({ type: "focus", target: ref("input") });
        return openList(s, fx);
      case "clear":
        return clearAll(s, fx);
      case "set-options": {
        // 응답 짝짓기: meta.id 나 meta.q 를 주면 마지막 요청과 같을 때만 받는다(늦게 온 옛 응답은 버린다)
        const meta = /** @type {any} */ (e.meta) || {};
        if (meta.id !== undefined && meta.id !== s.reqId) return s;
        if (meta.q !== undefined && s.reqQ !== null && meta.q !== s.reqQ) return s;
        const next = { ...s, options: /** @type {unknown[]} */ (e.list || []).map(toOption), loading: false, stale: false };
        return next.open ? rerender(next, fx) : next;
      }
      case "set-loading": {
        const next = { ...s, loading: !!e.on };
        return next.open ? rerender(next, fx) : next;
      }
      case "set-value": {
        const v = e.value;
        // 같은 값이면 같은 상태(제어 값을 맞출 때마다 새 상태를 만들지 않는다)
        if ((v === "" || v == null) ? !s.sel && !s.dirty : !!s.sel && String(s.sel.value) === String(v) && !s.dirty) return s;
        const found = s.options.find(x => String(x.value) === String(v));
        const opt = v === "" || v == null ? null : (found || { value: String(v), label: /** @type {string} */ (e.label) || String(v) });
        // 옵션을 아직 모르고 이름표도 없으면(서버 그리기 첫 상태) 입력 칸에 코드값을 보이지 않고 비워 둔다. 옵션이 오면($items) 이름표로 채운다
        const shown = !opt ? "" : found || e.label ? opt.label : "";
        return { ...s, sel: opt, dirty: false, inputValue: shown };
      }
      case "$items": {
        // 옵션 원천(<select> 의 <option>)을 앱이 바꿨다. 목록을 다시 읽고, <option selected> 가 바뀌었으면 고른 값도 따른다
        if (e.part !== "sourceOption") return s;
        const list = /** @type {unknown[]} */ (e.items).map(toOption);
        const mark = list.find(x => x.selected) || null;
        let next = { ...s, options: list, marked: mark ? mark.value : null };
        if (mark && mark.value !== s.marked) next = { ...next, sel: mark, dirty: false, inputValue: mark.label };
        // 값이 목록보다 먼저 왔으면(서버 그리기 첫 상태의 defaultValue) 이름표를 값 그대로 두었다. 목록이 오면 이름표를 맞춘다
        const known = next.sel && list.find(x => x.value === String(/** @type {Option} */ (next.sel).value));
        if (known && next.sel && (known.label !== next.sel.label || (!next.dirty && next.inputValue !== known.label))) next = { ...next, sel: known, inputValue: next.dirty ? next.inputValue : known.label };
        return next.open ? rerender(next, fx) : next;
      }
      case "$options": {
        const n = /** @type {any} */ (e.options);
        return { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, invalid: !!n.invalid };
      }
      default:
        return s;
    }
  }

  /** @param {ComboState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "aria-busy": s.loading ? "true" : null, "data-busy": flag(s.loading) }, {
          mousedown: (ev, info) => {
            // 칸 틀의 빈 곳을 누르면 입력 칸에 초점. 입력 칸·단추·목록 상자를 누른 것은 그쪽이 맡는다
            if (info.targetParts.some(p => INNER.includes(p) || p === "listbox")) return;
            if (inactive(s)) return;
            ev.preventDefault();
            send({ type: "root-down" });
          },
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside })
        }, anchor.anchorStyle);
      case "input": {
        const v = view(s);
        const row = s.open && s.active >= 0 ? v.rows[s.active] : null;
        return bundle({
          role: "combobox",
          autocomplete: "off",
          spellcheck: "false",
          "aria-controls": listId,
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open),
          "aria-autocomplete": "list",
          "aria-haspopup": "listbox",
          "aria-activedescendant": row ? optionId(row) : null,
          // 폼 이름은 숨은 값 칸이 가진다
          name: s.name ? null : undefined,
          value: s.inputValue,
          "data-disabled": flag(s.disabled),
          "data-invalid": flag(s.invalid)
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          keydown: ev => {
            // 한글 조합 중에는 넘긴다(machine.js composing)
            if (inactive(s) || composing(ev)) return;
            const k = ev.key, rows = v.rows;
            const handled = k === "ArrowDown" || k === "ArrowUp" ||
              (k === "Enter" && s.open && s.active >= 0) ||
              (k === "Escape" && (s.open || s.dirty)) ||
              ((k === "Home" || k === "End") && s.open && s.active >= 0 && rows.length > 0);
            if (handled) ev.preventDefault();
            if (k === "Escape" && s.open) ev.stopPropagation();
            send({ type: "key", key: k, composing: composing(ev) });
          },
          click: () => send({ type: "input-click" })
        });
      }
      case "hidden":
        return bundle({ type: "hidden", name: s.name || undefined, value: s.sel ? String(s.sel.value) : "" });
      case "clear":
        return bundle({
          type: "button", tabindex: "-1", hidden: flag(!(s.sel || s.inputValue)),
          "aria-label": "선택 지우기", "data-cherrie-part": "clear"
        }, {
          mousedown: ev => ev.preventDefault(),
          click: () => send({ type: "clear-click" })
        });
      case "toggle":
        return bundle({ type: "button", tabindex: "-1", "aria-label": "목록 열기", "data-cherrie-part": "toggle" }, {
          mousedown: ev => ev.preventDefault(),
          click: () => send({ type: "toggle-click" })
        });
      case "listbox":
        return bundle({
          id: listId,
          role: "listbox",
          popover: "manual",
          hidden: false,
          "aria-busy": s.open && s.loading ? "true" : null,
          "data-busy": flag(s.open && s.loading),
          "data-open": flag(s.open),
          "data-cherrie-part": "listbox"
        }, {
          mousedown: ev => ev.preventDefault()
        }, anchor.floatStyle);
      case "live":
        return bundle({ role: "status", "aria-live": "polite", "data-cherrie-part": "live" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return bundle();
    }
  }

  /** 목록 상자 안: 묶음 머리, 옵션, 만들기 행, 상태 행 @param {ComboState} s @param {string} part @param {Send} send */
  function children(s, part, send) {
    if (part === "clear") return [iconSlot("x", "bold")];
    if (part === "toggle") return [iconSlot("caret-down", "bold")];
    if (part !== "listbox") return undefined;
    if (!s.open) return [];
    if (s.loading) return [statusRow(s.loadingText, true)];
    const v = view(s);
    const createRow = v.create ? v.rows.length - 1 : -1;
    return listboxNodes({
      listId,
      items: v.items,
      optionId: opt => `${listId}-o${s.options.indexOf(opt)}`,
      optionKey: opt => `o${s.options.indexOf(opt)}`,
      row: opt => v.rows.findIndex(r => r.opt === opt),
      selected: opt => isSel(s, opt),
      active: s.active,
      query: v.q,
      onPick: row => send({ type: "option-click", row }),
      onHover: row => send({ type: "option-hover", row }),
      create: v.create ? { text: v.create, row: createRow, id: optionId(v.rows[createRow]) } : null,
      empty: s.emptyText
    });
  }

  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    /** @param {Send} send @param {() => ComboState} get */
    api: (send, get) => /** @satisfies {ComboboxApi} */ ({
      // meta: { id } 또는 { q } — query 사건의 detail 에 온 값. 주면 마지막 요청의 응답만 받는다
      setOptions: (/** @type {ReadonlyArray<{ value: string; label: string; icon?: string; meta?: string; group?: string; disabled?: boolean; selected?: boolean; }>} */ list, /** @type {{ id?: number; q?: string; } | undefined} */ meta) => send({ type: "set-options", list, meta }),
      setLoading: (/** @type {boolean} */ on) => send({ type: "set-loading", on }),
      setValue: (/** @type {string | number | null} */ value, /** @type {string | undefined} */ label) => send({ type: "set-value", value, label }),
      getValue: () => { const s = get(); return s.sel ? String(s.sel.value) : ""; },
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      clear: () => send({ type: "clear" })
    })
  });
}
