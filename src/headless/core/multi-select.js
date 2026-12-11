/* MultiSelect — 여러 개를 골라 칸 안 태그로 보이는 선택 상자(WAI-ARIA combobox + 다중 선택 listbox). DOM 을 모른다.
   뿌리(data-cherrie="multi-select") 안에 입력 칸(input)과 옵션 원천 <select hidden multiple> 이 있다.
   연결 층이 태그 줄(입력 칸 앞), 지우기·열기 단추, 숨은 값 칸 묶음, 목록 상자, 알림 칸을 만들어 넣는다.
   목록 상자는 popover(manual)로 최상위 층에 뜨고 뿌리에 anchor 로 붙는다. 초점은 늘 입력 칸에 있고, 강조는 aria-activedescendant 다.
   이동·그리기는 목록 상자 공용(listbox.js)을 쓴다. 옛 src/js/multi-select.js 와 같은 걸음으로 움직인다. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, VISUALLY_HIDDEN, composing } from "./machine.js";
import { filterOptions } from "./text.js";
import { navigate, toOption, listboxNodes } from "./listbox.js";
import { sameValue, normalizeList, askedOr } from "./values.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Placement} Placement */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean }} Option
 * @typedef {{
 *   disabled: boolean, readOnly: boolean, invalid: boolean,
 *   name: string, emptyText: string, placeholder: string | null,
 *   maxVisible: number, max: number,
 *   options: Option[],
 *   picked: Option[],
 *   inputValue: string,
 *   marked: string,
 *   open: boolean,
 *   active: number,
 *   asked?: readonly string[] | null,
 *   early?: readonly string[] | null,
 * }} MultiState
 */

/** 누르기를 그쪽이 맡는 부위(틀 빈 곳 누르기에서 뺀다) */
const INNER = ["input", "clear", "toggle", "tag-remove", "listbox"];
/** 입력 칸의 틀이 없을 때의 자리: 입력 칸 바로 뒤 */
/** @type {Placement[]} */
const INPUT_SIDE = [{ near: "input", where: "after" }];

/** 고른 값 목록(제어 값은 values.js 의 sameValue 로 칸마다 견준다) @param {Array<{ value: unknown }>} picked @returns {string[]} */
const valuesOf = picked => picked.map(o => String(o.value));
/** 제어 value: 부모가 준 값(asked)과 뜻이 같으면 그 값 그대로(차례·없는 값 때문에 되울리지 않는다) */
/** @param {MultiState} s */
const controlledValue = s => askedOr(valuesOf(s.picked), s.asked || null, asked => {
  const seen = new Set();
  return asked.filter(v => !seen.has(v) && !!seen.add(v) && s.options.some((/** @type {{ value: unknown }} */ o) => String(o.value) === v));
});

/**
 * 제어 값. value 는 고른 옵션 값의 배열(문자열). null·undefined 는 빈 배열.
 * 바깥이 제어하는 동안 고르기·지우기는 요청만 하고, 치던 글자와 목록 여닫기는 남긴다(keep)
 * @type {Record<string, import("./contract").ControlSpec>}
 */
const CONTROLS = {
  value: {
    type: "string[]",
    get: controlledValue,
    set: v => ({ type: "set-value", value: v, quiet: true, asked: true }),
    normalize: normalizeList,
    keep: (next, prev, fx) => [{ ...next, picked: prev.picked }, fx.filter(f => !(f.type === "emit" && /:change$/.test(f.name)))]
  }
};

/**
 * 명령형 API
 * @typedef {{
 *   setOptions: (list: ReadonlyArray<{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean }>) => void,
 *   setValue: (values: string | readonly string[] | null) => void,
 *   getValue: () => string[],
 *   open: () => void,
 *   close: () => void,
 *   clear: () => void,
 * }} MultiSelectApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{
 *   change: { values: string[], options: Array<{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean, selected?: boolean }> },
 * }} MultiSelectEvents
 */

/** @type {import("./contract").ComponentSpec<MultiSelectApi, MultiSelectEvents>} */
export const multiSelect = {
  name: "multi-select",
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
    // 태그 줄: 입력 칸 앞에 둔다. 입력 칸과 한 줄에 흐르도록 상자를 만들지 않는다(display: contents)
    tagList: { generate: { tag: "span", near: "input", where: "before" } },
    clear: { generate: { tag: "button", near: "input", up: 2, where: "append", fallback: INPUT_SIDE } },
    toggle: { generate: { tag: "button", near: "input", up: 2, where: "append", fallback: INPUT_SIDE } },
    values: { generate: { tag: "span", near: "root", where: "append" } },
    listbox: { generate: { tag: "div", near: "root", where: "append" } },
    live: { generate: { tag: "div", near: "root", where: "append" } }
  },
  options: {
    disabled: { part: "input", prop: "disabled" },
    readOnly: { part: "input", prop: "readOnly" },
    invalid: { part: "input", attr: "aria-invalid", equals: "true" },
    name: { any: [{ attr: "data-name" }, { part: "input", attr: "name" }] },
    placeholder: { part: "input", attr: "placeholder" },
    maxVisible: { attr: "data-max-visible", number: true, default: 3 },
    max: { attr: "data-max", number: true, default: 0 },
    emptyText: { attr: "data-empty", default: "결과가 없습니다" }
  },
  controls: CONTROLS,
  // 다른 부품이 효과 request 로 보내면 받는 사건. FilterBar 초기화가 지우기 단추를 누르는 대신 보낸다(꺼진·읽기 전용 상자도 지우고, 초점이 움직이지 않는다)
  requests: ["clear"],
  create: init => createMultiSelect(init)
};


/** @param {Option[]} list */
const markOf = list => list.filter(o => o.selected).map(o => o.value).join("\u0000");

/** @param {MachineInit} init */
export function createMultiSelect(init) {
  const o = init.options;
  const anchor = `--${idFor(init, "anchor")}`;
  const listId = init.ids.input ? `${init.ids.input}-list` : `${idFor(init, "ms")}-list`;
  /** @type {Option[]} */
  const options = (init.items.sourceOption || []).map(toOption);

  /** @type {MultiState} */
  const initial = {
    disabled: !!o.disabled, readOnly: !!o.readOnly, invalid: !!o.invalid,
    name: /** @type {string} */ (o.name || ""),
    emptyText: /** @type {string} */ (o.emptyText),
    placeholder: /** @type {string | null} */ (o.placeholder ?? null),
    maxVisible: Number.isFinite(Number(o.maxVisible)) ? Number(o.maxVisible) : 3,
    max: Number(o.max) || 0,
    options,
    picked: options.filter(x => x.selected),
    inputValue: "",
    marked: markOf(options),
    open: false,
    active: -1
  };

  /** @param {MultiState} s */
  const inactive = s => s.disabled || s.readOnly;
  /** @param {MultiState} s @param {unknown} v */
  const isPicked = (s, v) => s.picked.some(x => String(x.value) === String(v));

  /** 보이는 옵션(개수 상한에 닿으면 안 고른 옵션은 꺼진다)과 고를 수 있는 행 @param {MultiState} s */
  function view(s) {
    const q = s.inputValue;
    const full = s.max && s.picked.length >= s.max;
    const items = /** @type {Option[]} */ (filterOptions(s.options, q)).map(x => (full && !isPicked(s, x.value) ? { ...x, disabled: true } : x));
    const rows = items.filter(x => !x.disabled);
    return { q, items, rows };
  }
  /** @param {MultiState} s @param {Option} opt */
  const indexOf = (s, opt) => s.options.findIndex(x => String(x.value) === String(opt.value));
  /** @param {MultiState} s @param {Option} opt */
  const optionId = (s, opt) => `${listId}-o${indexOf(s, opt)}`;

  /** 목록을 다시 그린 것으로 친다: 강조를 지우고, 친 글자가 있으면 첫 행을 강조하고, 결과 수를 알린다 @param {MultiState} s @param {Effect[]} fx @returns {MultiState} */
  function rerender(s, fx) {
    if (!s.open) return { ...s, active: -1 };
    const v = view(s);
    fx.push({ type: "announce", target: ref("live"), text: v.items.length ? `${v.items.length}개 결과` : s.emptyText });
    return { ...s, active: v.q.trim() && v.rows.length ? 0 : -1 };
  }

  /** @param {MultiState} s @param {number} i @param {Effect[]} fx @param {boolean} [scroll] @returns {MultiState} */
  function setActive(s, i, fx, scroll) {
    const rows = view(s).rows;
    const next = i < 0 || !rows[i] ? -1 : i;
    if (next >= 0 && scroll !== false) {
      fx.push({ type: "scroll-into-view", target: ref("listbox", optionId(s, rows[next])), container: ref("listbox"), margin: 4 });
    }
    return next === s.active ? s : { ...s, active: next };
  }

  /** @param {MultiState} s @param {Effect[]} fx @returns {MultiState} */
  function openList(s, fx) {
    if (s.open) return s;
    const next = rerender({ ...s, open: true }, fx);
    fx.push({ type: "show-popover", target: ref("listbox") });
    fx.push({ type: "position", target: ref("listbox"), anchor: ref("root") });
    return next;
  }

  /** @param {MultiState} s @param {Effect[]} fx @returns {MultiState} */
  function closeList(s, fx) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("listbox") });
    return { ...s, open: false, active: -1 };
  }

  /** @param {MultiState} s @param {Effect[]} fx */
  function emitChange(s, fx) {
    fx.push(/** @satisfies {import("./contract").Emit<MultiSelectEvents, "change">} */ ({
      type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`,
      detail: { values: s.picked.map(x => x.value), options: s.picked.slice() }
    }));
  }

  /** @param {MultiState} s @param {Option} opt @param {Effect[]} fx @returns {MultiState} */
  function add(s, opt, fx) {
    if (isPicked(s, opt.value)) return remove(s, opt, fx);
    if (s.max && s.picked.length >= s.max) return s;
    // 글자 없이 고르는 중이면 강조를 그 자리에 둔다
    const keep = s.inputValue === "" ? s.active : -1;
    let next = { ...s, picked: s.picked.concat([opt]), inputValue: "" };
    emitChange(next, fx);
    next = rerender(next, fx);
    if (keep >= 0) next = setActive(next, Math.min(keep, view(next).rows.length - 1), fx);
    fx.push({ type: "announce", target: ref("live"), text: `${opt.label} 선택함. 현재 ${next.picked.length}개` });
    return next;
  }

  /** @param {MultiState} s @param {Option} opt @param {Effect[]} fx @returns {MultiState} */
  function remove(s, opt, fx) {
    const keep = s.open && s.inputValue === "" ? s.active : -1;
    let next = { ...s, picked: s.picked.filter(x => String(x.value) !== String(opt.value)) };
    emitChange(next, fx);
    if (next.open) {
      next = rerender(next, fx);
      if (keep >= 0) next = setActive(next, Math.min(keep, view(next).rows.length - 1), fx);
    }
    fx.push({ type: "announce", target: ref("live"), text: `${opt.label} 지움. 현재 ${next.picked.length}개` });
    return next;
  }

  /** @param {MultiState} s @param {Effect[]} fx @returns {MultiState} */
  function clearAll(s, fx) {
    if (!s.picked.length) return s;
    let next = { ...s, picked: /** @type {Option[]} */ ([]) };
    emitChange(next, fx);
    if (next.open) next = rerender(next, fx);
    fx.push({ type: "announce", target: ref("live"), text: "모두 지움" });
    return next;
  }

  /** @param {MultiState} s @param {unknown} values @param {Effect[]} fx @param {boolean} quiet @returns {MultiState} */
  function setValue(s, values, fx, quiet) {
    const want = (values == null ? [] : /** @type {unknown[]} */ ([]).concat(values)).map(String);
    /** @type {Option[]} */
    const picked = [];
    want.forEach(v => { const f = s.options.find(x => String(x.value) === v); if (f && !picked.includes(f)) picked.push(f); });
    if (picked.length === s.picked.length && picked.every((x, i) => x === s.picked[i])) return s;
    let next = { ...s, picked };
    if (!quiet) emitChange(next, fx);
    if (next.open) next = rerender(next, fx);
    return next;
  }

  /** @param {MultiState} s @param {MachineEvent} e @param {Effect[]} fx @returns {MultiState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "input": {
        if (inactive(s)) return s;
        const next = { ...s, inputValue: /** @type {string} */ (e.value ?? "") };
        return next.open ? rerender(next, fx) : openList(next, fx);
      }
      case "key": {
        if (inactive(s) || e.composing) return s;
        const k = e.key;
        if (k === "ArrowDown" || k === "ArrowUp") {
          if (!s.open) {
            const opened = openList(s, fx);
            const rows = view(opened).rows;
            const firstSel = rows.findIndex(r => isPicked(opened, r.value));
            return setActive(opened, k === "ArrowDown" ? (firstSel >= 0 ? firstSel : 0) : rows.length - 1, fx);
          }
          const next = navigate(k, s.active, view(s).rows.length);
          return next === null ? s : setActive(s, next, fx);
        }
        if (k === "Enter" && s.open && s.active >= 0) {
          const row = view(s).rows[s.active];
          return row ? add(s, row, fx) : s;
        }
        if (k === "Escape" && s.open) return closeList(s, fx);
        if ((k === "Home" || k === "End") && s.open && s.active >= 0) return setActive(s, /** @type {number} */ (navigate(k, s.active, view(s).rows.length)), fx);
        if (k === "Tab" && s.open) return closeList(s, fx);
        if (k === "Backspace" && s.inputValue === "" && s.picked.length) return remove(s, s.picked[s.picked.length - 1], fx);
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
        const next = closeList(s, fx);
        return next.inputValue ? { ...next, inputValue: "" } : next;
      }
      case "toggle-click":
        if (inactive(s)) return s;
        if (s.open) return closeList(s, fx);
        fx.push({ type: "focus", target: ref("input") });
        return openList(s, fx);
      case "clear-click":
        if (inactive(s)) return s;
        fx.push({ type: "focus", target: ref("input") });
        return clearAll(s, fx);
      case "tag-remove": {
        if (inactive(s)) return s;
        const opt = s.picked.find(x => String(x.value) === String(e.value));
        if (!opt) return s;
        fx.push({ type: "focus", target: ref("input") });
        return remove(s, opt, fx);
      }
      case "option-click": {
        const row = view(s).rows[/** @type {number} */ (e.row)];
        return row ? add(s, row, fx) : s;
      }
      case "option-hover":
        return e.row === s.active ? s : setActive(s, /** @type {number} */ (e.row), fx, false);
      case "open":
        if (inactive(s)) return s;
        fx.push({ type: "focus", target: ref("input") });
        return openList(s, fx);
      case "close":
        return closeList(s, fx);
      case "clear":
        return clearAll(s, fx);
      case "set-value": {
        const next = setValue(s, e.value, fx, !!e.quiet);
        // 부모가 정한 값이면 받아 둔다(controlledValue 가 견준다). 앱 API 로 바꾼 값은 부모 값이 아니다
        const asked = e.asked ? normalizeList(e.value) : null;
        // 목록이 아직 없을 때 온 값은 적어 두었다가 목록이 처음 올 때 한 번 쓴다($items)
        const early = asked && asked.length && !s.options.length ? asked : null;
        return sameValue(next.asked || null, asked) && sameValue(next.early || null, early) ? next : { ...next, asked, early };
      }
      case "set-options": {
        const next = { ...s, options: /** @type {unknown[]} */ (e.list || []).map(toOption) };
        return next.open ? rerender(next, fx) : next;
      }
      case "$items": {
        // 옵션 원천(<select> 의 <option>)을 앱이 바꿨다. 목록을 다시 읽고, <option selected> 가 바뀌었으면 고른 값도 따른다
        if (e.part !== "sourceOption") return s;
        const list = /** @type {unknown[]} */ (e.items).map(toOption);
        const mark = markOf(list);
        let next = { ...s, options: list, marked: mark };
        if (mark !== s.marked) next = { ...next, picked: list.filter(x => x.selected) };
        // 값이 목록보다 먼저 왔으면(서버 그리기 첫 상태의 defaultValue·value) 그때는 고를 항목이 없었다. 목록이 처음 오면 그 값으로 고르고,
        // 적어 둔 값은 한 번 쓰고 버린다(사용자가 지운 항목이 목록을 다시 불러올 때 되살아나지 않는다)
        if (s.early && list.length) {
          const first = s.early.map(v => list.find(x => String(x.value) === v)).filter((x, i, a) => !!x && a.indexOf(x) === i);
          next = { ...next, early: null, picked: next.picked.length ? next.picked : /** @type {Option[]} */ (first) };
        }
        return next.open ? rerender(next, fx) : next;
      }
      case "$options": {
        // 이름·자리 글자는 처음 값만 쓴다(코어가 입력 칸의 name·placeholder 를 고쳐 적으므로 다시 읽으면 처음 값을 잃는다)
        const n = /** @type {any} */ (e.options);
        return { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, invalid: !!n.invalid };
      }
      default:
        return s;
    }
  }

  /** @param {MultiState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({}, {
          mousedown: (ev, info) => {
            // 틀의 빈 곳·태그 글자를 누르면 입력 칸에 초점. 입력 칸·단추·목록 상자를 누른 것은 그쪽이 맡는다
            if (info.targetParts.some(p => INNER.includes(p))) return;
            if (inactive(s)) return;
            ev.preventDefault();
            send({ type: "root-down" });
          },
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside })
        }, { "anchor-name": anchor });
      case "input": {
        const v = view(s);
        const row = s.open && s.active >= 0 ? v.rows[s.active] : null;
        return bundle({
          role: "combobox",
          autocomplete: "off",
          "aria-controls": listId,
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open),
          "aria-autocomplete": "list",
          "aria-haspopup": "listbox",
          "aria-activedescendant": row ? optionId(s, row) : null,
          // 폼 이름은 숨은 값 칸들이 가진다. 자리 글자는 고른 것이 없을 때만
          name: null,
          placeholder: s.picked.length ? "" : s.placeholder,
          value: s.inputValue,
          "data-disabled": flag(s.disabled),
          "data-invalid": flag(s.invalid)
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          keydown: ev => {
            if (inactive(s) || composing(ev)) return;
            const k = ev.key;
            const rows = v.rows;
            const handled = k === "ArrowDown" || k === "ArrowUp" ||
              (k === "Enter" && s.open && s.active >= 0) ||
              (k === "Escape" && s.open) ||
              ((k === "Home" || k === "End") && s.open && s.active >= 0 && rows.length > 0) ||
              (k === "Backspace" && s.inputValue === "" && s.picked.length > 0);
            if (handled) ev.preventDefault();
            if (k === "Escape" && s.open) ev.stopPropagation();
            send({ type: "key", key: k, composing: composing(ev) });
          },
          click: () => send({ type: "input-click" })
        });
      }
      case "tagList":
        return bundle({ "data-cherrie-part": "tagList" }, {}, { display: "contents" });
      case "values":
        return bundle({ hidden: true, "data-cherrie-part": "values" });
      case "clear":
        return bundle({
          type: "button", tabindex: "-1", hidden: flag(!s.picked.length),
          "aria-label": "모두 지우기", "data-cherrie-part": "clear"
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
          "aria-multiselectable": "true",
          popover: "manual",
          hidden: false,
          "data-open": flag(s.open),
          "data-cherrie-part": "listbox"
        }, {
          mousedown: ev => ev.preventDefault()
        }, { "position-anchor": anchor });
      case "live":
        return bundle({ role: "status", "aria-live": "polite", "data-cherrie-part": "live" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return bundle();
    }
  }

  /** 태그 줄(태그, +N), 숨은 값 칸, 단추 아이콘, 목록 상자 옵션 @param {MultiState} s @param {string} part @param {Send} send */
  function children(s, part, send) {
    if (part === "clear") return [iconSlot("x", "bold")];
    if (part === "toggle") return [iconSlot("caret-down", "bold")];
    if (part === "values") {
      return s.name ? s.picked.map((x, i) => ({ tag: "input", key: `v${i}`, attrs: { type: "hidden", name: s.name, value: String(x.value) } })) : [];
    }
    if (part === "tagList") {
      /** @type {Array<VNode | string>} */
      const out = s.picked.map((x, i) => ({
        tag: "span", key: `t:${x.value}`,
        attrs: { "data-cherrie-part": "tag", "data-extra": flag(i >= s.maxVisible) },
        children: [
          { tag: "span", key: "text", attrs: { "data-cherrie-part": "tag-text" }, children: [x.label] },
          {
            tag: "button", key: "remove",
            attrs: { type: "button", "aria-label": `${x.label} 지우기`, "data-cherrie-part": "tag-remove" },
            on: { mousedown: ev => ev.preventDefault(), click: () => send({ type: "tag-remove", value: x.value }) },
            children: [iconSlot("x", "bold")]
          }
        ]
      }));
      const extra = s.picked.length - s.maxVisible;
      out.push({
        tag: "span", key: "more",
        attrs: { "data-cherrie-part": "more", hidden: flag(extra <= 0), "aria-label": extra > 0 ? `외 ${extra}개 더 선택됨` : null },
        children: [extra > 0 ? `+${extra}` : ""]
      });
      return out;
    }
    if (part !== "listbox") return undefined;
    if (!s.open) return [];
    const v = view(s);
    return listboxNodes({
      listId,
      items: v.items,
      optionId: opt => optionId(s, opt),
      optionKey: opt => `o${indexOf(s, opt)}`,
      row: opt => v.rows.indexOf(opt),
      selected: opt => isPicked(s, opt.value),
      active: s.active,
      query: v.q,
      onPick: row => send({ type: "option-click", row }),
      onHover: row => send({ type: "option-hover", row }),
      empty: s.emptyText
    });
  }

  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    /** @param {Send} send @param {() => MultiState} get */
    api: (send, get) => /** @satisfies {MultiSelectApi} */ ({
      setOptions: (/** @type {ReadonlyArray<{ value: string; label: string; icon?: string; meta?: string; group?: string; disabled?: boolean; selected?: boolean; }>} */ list) => send({ type: "set-options", list }),
      setValue: (/** @type {string | readonly string[] | null} */ values) => send({ type: "set-value", value: values }),
      getValue: () => get().picked.map(x => x.value),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      clear: () => send({ type: "clear" })
    })
  });
}
