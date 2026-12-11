/* Select — 기본 <select> 를 목록 팝업으로 연다(WAI-ARIA select-only combobox). DOM 을 모른다.
   뿌리(data-cherrie="select")는 원본 select 를 감싸는 상자다. 원본 select 가 값·폼 제출·required·disabled·change 의 원천으로 남는다.
   연결 층이 원본 뒤에 트리거 단추(role=combobox)를, 뿌리 끝에 목록 상자(role=listbox, popover auto)를 만들어 넣는다.
   원본은 탭 순서와 낭독에서 빠지고, 초점이 오면(이름표 누르기) 트리거로 넘긴다. 초점은 늘 트리거에 있고 강조는 aria-activedescendant 다.
   고르면 원본의 selectedIndex 를 바꾸고 원본에서 input·change 를 낸다. 앱이 원본을 바꾸고 input·change 를 내면 따라간다.
   이동·글자 찾기(한글 첫소리)·그리기는 목록 상자 공용(listbox.js)을 쓴다. 옛 src/js/select.js 와 같은 걸음으로 움직인다.
   좁은 손가락 화면(639.98px 이하, pointer coarse)에서는 같은 목록을 바닥 시트로 연다. 시트(<dialog data-cherrie="bottom-sheet">)는
   연결 층이 뿌리 끝에 만들어 넣고, 끌기·높이 맞춤·여닫기 움직임은 바닥 시트 부품이 맡는다. 코어는 시트 안 여는 표시(data-cherrie-open)를
   누르는 click 으로 열고, 닫기 단추(data-cherrie-close)를 누르는 click 으로 닫는다. 여는 click 을 받는 부품이 없으면(기본 동작이 막히지 않으면) 팝업으로 연다.
   이미 시트·서랍 안에 있는 Select 는 시트를 겹쳐 쌓지 않고 팝업으로 연다. */

import { createMachine, flag, ariaBool, ref, bundle, idFor, iconSlot } from "./machine.js";
import { navigate, typeahead, listboxNodes } from "./listbox.js";
import { bottomSheet } from "./bottom-sheet.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").NeutralEvent} NeutralEvent */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, value: string, label: string, group: string, disabled: boolean, hidden: boolean, selected: boolean, index: number }} SelectItem
 * @typedef {{
 *   items: SelectItem[],
 *   selKey: string | null,
 *   labels: Array<{ key: string, id: string, text: string }>,
 *   open: boolean,
 *   active: number,
 *   typed: string,
 *   pressOpen: boolean,
 *   sheet: boolean, phone: boolean, inSheet: boolean, pointer: string, touch: boolean, snap: string,
 *   disabled: boolean, invalid: string | null, describedby: string | null, required: boolean,
 *   ariaLabel: string | null, labelledby: string | null,
 * }} SelectState
 */

/** 이 시간 안에 이어 친 글자는 하나의 검색어다. Space 도 이 안이면 고르기가 아니라 글자다 */
const TYPE_MS = 600;
/** 바닥 시트로 여는 화면: 휴대폰 폭(639.98px 이하)의 손가락 화면 */
const PHONE = "(max-width: 639.98px) and (pointer: coarse)";
/** 이미 바닥 시트 모양으로 뜬 층. 이 안의 Select 는 시트를 겹쳐 쌓지 않는다. 시트 꼴 대화상자는 Dialog 코어가 뿌리에 적는 data-sheet-form 으로 안다(클래스를 읽지 않는다) */
const SHEET_LIKE = '[data-cherrie~="bottom-sheet"], [data-cherrie~="drawer"], [data-cherrie~="mobile-menu"], [data-cherrie~="dialog"][data-sheet-form]';

/**
 * 명령형 API
 * @typedef {{
 *   open: (opts?: { focus?: boolean, sheet?: boolean }) => void,
 *   close: () => void,
 * }} SelectApi
 */

/** @type {import("./contract").ComponentSpec<SelectApi, import("./contract").NoEvents>} */
export const select = {
  name: "select",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    source: { find: [{ native: "select" }], tag: "select" },
    sourceOption: {
      find: [{ native: "option" }],
      tag: "option",
      within: "source",
      many: true,
      read: {
        value: { prop: "value" },
        label: { prop: "label" },
        group: { ancestor: "optgroup", attr: "label" },
        // 꺼진 묶음(optgroup disabled) 안의 항목도 꺼진 것이다
        disabled: { any: [{ prop: "disabled" }, { ancestor: "optgroup", prop: "disabled" }] },
        hidden: { prop: "hidden" },
        selected: { prop: "selected" },
        index: { prop: "index" },
        // 붙기 전(서버 그리기·첫 그림)에는 요소가 없어 label·value 속성을 모른다. 그때는 항목의 글자가 둘의 값이다(option 요소의 규칙과 같다)
        text: { text: true }
      }
    },
    // 원본 select 의 이름표(<label for>). 트리거가 aria-labelledby 로 가리킨다
    label: { find: [{ labels: true }], within: "source", many: true, tag: "label", read: { id: { attr: "id" }, text: { text: true } } },
    trigger: { generate: { tag: "button", near: "source", where: "after" } },
    listbox: { generate: { tag: "div", near: "root", where: "append" } },
    // 좁은 손가락 화면의 바닥 시트(<dialog>). 안(머리·닫기·목록)은 코어가 그린다
    sheet: { generate: { tag: "dialog", near: "root", where: "append" } }
  },
  options: {
    disabled: { part: "source", prop: "disabled" },
    invalid: { part: "source", attr: "aria-invalid" },
    describedby: { part: "source", attr: "aria-describedby" },
    required: { part: "source", prop: "required" },
    ariaLabel: { part: "source", attr: "aria-label" },
    labelledby: { part: "source", attr: "aria-labelledby" },
    // 이미 시트·서랍 안이면 시트를 겹쳐 쌓지 않는다
    inSheet: { part: "root", ancestor: SHEET_LIKE, attr: "data-cherrie", present: true, default: false },
    // 시트 높이(half·full)는 바닥 시트 부품이 끌기로 바꾼다. 읽어서 그대로 다시 적어, 다시 그려도 끌어 올린 높이를 덮지 않는다
    snap: { part: "sheet", attr: "data-snap", default: "half" },
    // 원본 select 의 값. 붙기 전에는 항목의 selected 를 모르므로 이 값(작성자의 value·defaultValue)으로 고른 항목을 정한다. 공개 prop 이 아니다
    sourceValue: { part: "source", prop: "value", internal: true }
  },
  // 바닥 시트(data-cherrie="bottom-sheet")의 끌기·높이 단계·여닫기는 BottomSheet 부품이 맡는다. React·Vue 연결 층은 이 목록으로 그 시트에 붙인다
  nested: [bottomSheet],
  create: init => createSelect(init)
};

/** 글자의 앞뒤 공백을 떼고 이어진 공백을 하나로(option 요소의 label·value 폴백 규칙) @param {unknown} t */
const optionText = t => String(t ?? "").replace(/\s+/g, " ").trim();

/** @param {any} raw @param {number} i @returns {SelectItem} */
function toItem(raw, i) {
  return {
    key: raw.key, value: String(raw.value ?? optionText(raw.text)), label: String(raw.label ?? optionText(raw.text)), group: raw.group || "",
    disabled: !!raw.disabled, hidden: !!raw.hidden, selected: !!raw.selected, index: raw.index == null ? i : Number(raw.index) || 0
  };
}

/**
 * 읽은 항목을 상태의 항목으로. 요소에서 읽은 항목은 selected 를 그대로 쓴다. 붙기 전(작성자 prop 에서 읽은 항목)에는 selected 를 모르므로
 * 브라우저가 하는 대로 정한다: 원본의 값과 같은 항목, 없으면 꺼지지 않은 첫 항목
 * @param {any[]} raws @param {unknown} sourceValue @returns {SelectItem[]}
 */
function toItems(raws, sourceValue) {
  const items = raws.map(toItem);
  if (!raws.length || raws.some(r => r.selected !== undefined)) return items;
  const want = sourceValue == null ? null : String(sourceValue);
  const pick = (want === null ? undefined : items.find(x => x.value === want)) || items.find(x => !x.disabled) || items[0];
  return items.map(x => (x === pick ? { ...x, selected: true } : x));
}

/** @param {MachineInit} init @returns {import("./contract").Machine<SelectState, SelectApi> & { getState(): SelectState }} */
export function createSelect(init) {
  const o = init.options;
  const anchor = `--${idFor(init, "anchor")}`;
  const base = init.ids.source || idFor(init, "select");
  const tid = `${base}-trigger`, lid = `${base}-list`, vid = `${base}-value`;
  const sid = `${base}-sheet`, slid = `${sid}-list`, stid = `${sid}-title`, scid = `${sid}-close`;
  const items0 = toItems(init.items.sourceOption || [], o.sourceValue);

  /** @param {any} l @param {number} i */
  const toLabel = (l, i) => ({ key: l.key, id: l.id || `${base}-label${i ? `-${i}` : ""}`, text: String(l.text ?? "") });
  /** @param {any} n */
  const fromOptions = n => ({
    disabled: !!n.disabled, invalid: n.invalid ?? null, describedby: n.describedby ?? null, required: !!n.required,
    ariaLabel: n.ariaLabel ?? null, labelledby: n.labelledby ?? null, inSheet: !!n.inSheet,
    snap: n.snap === "full" ? "full" : "half"
  });

  /** @type {SelectState} */
  const initial = {
    items: items0,
    selKey: (items0.find(x => x.selected) || { key: null }).key,
    labels: (init.items.label || []).map(toLabel),
    open: false,
    active: -1,
    typed: "",
    pressOpen: false,
    sheet: false,
    phone: false,
    pointer: "",
    touch: false,
    ...fromOptions(o)
  };
  /** 열린 곳이 있나(팝업 또는 시트) */
  /** @param {SelectState} s */
  const shown_ = s => s.open || s.sheet;

  /** 그리는 옵션(숨은 것 뺌)과 고를 수 있는 칸 */
  /** @param {SelectState} s */
  const shown = s => s.items.filter(x => !x.hidden);
  /** @param {SelectState} s */
  const rows = s => shown(s).filter(x => !x.disabled);
  /** @param {SelectState} s */
  const selected = s => s.items.find(x => x.key === s.selKey) || null;
  /** @param {SelectState} s */
  const selRow = s => rows(s).findIndex(x => x.key === s.selKey);

  /** @param {SelectState} s @param {number} i @param {Effect[]} fx @param {boolean} [scroll] */
  function setActive(s, i, fx, scroll) {
    const list = rows(s);
    const next = i < 0 || !list[i] ? -1 : i;
    if (next >= 0 && scroll !== false) {
      const host = s.sheet ? slid : lid;
      fx.push({ type: "scroll-into-view", target: ref("option", `${host}-o${list[next].index}`), container: s.sheet ? ref("sheet", slid) : ref("listbox"), margin: 4 });
    }
    return next === s.active ? s : { ...s, active: next };
  }

  /** @param {SelectState} s @param {"first" | "last" | null} where @param {Effect[]} fx @param {boolean} [noSheet] 휴대폰에서도 팝업으로 */
  function open(s, where, fx, noSheet) {
    if (shown_(s) || s.disabled) return s;
    if (!noSheet && s.phone && !s.inSheet) {
      // 시트 안 여는 표시를 누른다. 바닥 시트 부품이 받아 열면 기본 동작을 막는다(otherwise). 막히지 않으면(then) 받는 부품이 없으니 팝업
      fx.push({ type: "emit", target: ref("sheet", stid), name: "click", native: true, cancelable: true, then: { type: "sheet-missing", where }, otherwise: { type: "sheet-shown" } });
      const next = { ...s, sheet: true, active: -1, touch: s.pointer === "touch" || s.pointer === "pen" };
      const r = selRow(next);
      return setActive(next, where === "last" ? rows(next).length - 1 : where === "first" ? 0 : (r >= 0 ? r : 0), fx);
    }
    fx.push({ type: "show-popover", target: ref("listbox") });
    fx.push({ type: "position", target: ref("listbox"), anchor: ref("trigger") });
    const next = { ...s, open: true, active: -1 };
    const r = selRow(next);
    return setActive(next, where === "last" ? rows(next).length - 1 : where === "first" ? 0 : (r >= 0 ? r : 0), fx);
  }

  /** @param {SelectState} s @param {Effect[]} fx @param {boolean} focusTrigger */
  function close(s, fx, focusTrigger) {
    if (s.sheet) {
      // 시트의 닫기 단추를 누른다(바닥 시트 부품이 움직임과 함께 닫는다). 닫히면 브라우저가 트리거로 초점을 돌려준다
      fx.push({ type: "emit", target: ref("sheet", scid), name: "click", native: true });
      return { ...s, sheet: false, active: -1 };
    }
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("listbox") });
    if (focusTrigger) fx.push({ type: "focus", target: ref("trigger") });
    return { ...s, open: false, active: -1 };
  }

  /** 고르기: 원본에 넣고 input·change 를 낸다(바뀌었을 때만) @param {SelectState} s @param {number} i @param {Effect[]} fx */
  function choose(s, i, fx) {
    const it = rows(s)[i];
    if (!it) return s;
    const changed = it.key !== s.selKey;
    /** @type {SelectState} */
    let next = { ...s, selKey: it.key, items: s.items.map(x => (x.selected === (x.key === it.key) ? x : { ...x, selected: x.key === it.key })) };
    fx.push({ type: "set-prop", target: ref("source"), prop: "selectedIndex", value: it.index });
    next = close(next, fx, true);
    if (changed) {
      fx.push({ type: "emit", target: ref("source"), name: "input", native: true });
      fx.push({ type: "emit", target: ref("source"), name: "change", native: true });
    }
    return next;
  }

  /** @param {SelectState} s @param {string} ch @param {Effect[]} fx */
  function find(s, ch, fx) {
    const r = typeahead(s.typed, ch, rows(s).map(x => x.label), s.active, fx, { ms: TYPE_MS, resetType: "typed-reset" });
    const next = { ...s, typed: r.buffer };
    return r.index >= 0 ? setActive(next, r.index, fx) : next;
  }

  /** @param {SelectState} s @param {MachineEvent} e @param {Effect[]} fx */
  function transition(s, e, fx) {
    switch (e.type) {
      case "key": {
        const k = /** @type {string} */ (e.key);
        if (!shown_(s)) {
          // 키로 열면 손가락 표시를 지운다
          const from = s.pointer ? { ...s, pointer: "" } : s;
          if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(k)) return open(from, k === "Home" ? "first" : k === "End" ? "last" : null, fx);
          if (k.length === 1 && k !== " " && !e.alt) return find(open(from, null, fx), k, fx);
          return from;
        }
        // 시트에서 키를 누르면 활성 항목 바탕을 다시 그린다
        if (s.sheet && s.touch) s = { ...s, touch: false };
        if (k === "ArrowUp" && e.alt) return choose(s, s.active, fx);
        const n = navigate(k, s.active, rows(s).length, { wrap: false, page: 10 });
        if (n !== null) return setActive(s, n, fx);
        if (k === "Enter" || (k === " " && !s.typed)) return s.active >= 0 ? choose(s, s.active, fx) : close(s, fx, true);
        if (k === "Escape") return close(s, fx, true);
        if (k === "Tab") return s.sheet ? s : close(s, fx, false);
        if (k.length === 1 && !e.alt) return find(s, k, fx);
        return s;
      }
      case "typed-reset":
        return s.typed ? { ...s, typed: "" } : s;
      case "trigger-down":
        return { ...s, pressOpen: s.open, pointer: String(e.pointerType || "") };
      case "trigger-click":
        // 시트가 열린 동안 트리거는 모달 뒤에 있다(코어가 낸 여는 click 이 여기까지 오기도 한다)
        if (s.sheet) return s;
        if (s.pressOpen || s.open) return close({ ...s, pressOpen: false }, fx, true);
        return open(s, null, fx);
      case "sheet-shown":
        return s;
      case "sheet-missing": {
        // 여는 click 을 받는 바닥 시트 부품이 없다: 팝업으로 연다
        if (!s.sheet) return s;
        return open({ ...s, sheet: false, active: -1, touch: false }, /** @type {any} */ (e.where) || null, fx, true);
      }
      case "sheet-closed":
        // 시트가 닫혔다(닫기 단추, 끌어내리기, Esc, 바깥 누르기)
        return s.sheet ? { ...s, sheet: false, active: -1 } : s;
      case "media":
        return s.phone === !!e.matches ? s : { ...s, phone: !!e.matches };
      case "mount":
        fx.push({ type: "observe", id: "select-phone", on: "media", target: ref("root"), query: PHONE, then: { type: "media" } });
        return s;
      case "trigger-out":
        return close(s, fx, false);
      case "source-focus":
        fx.push({ type: "focus", target: ref("trigger") });
        return s;
      case "source-input": {
        // 원본에서 input·change 가 났다(사용자가 고른 것의 메아리이거나, 앱이 값을 바꾸고 낸 것). 원본 값을 따른다
        const it = s.items.find(x => x.value === e.value && x.key === s.selKey) || s.items.find(x => x.value === e.value);
        if (!it || it.key === s.selKey) return s;
        return { ...s, selKey: it.key, items: s.items.map(x => ({ ...x, selected: x.key === it.key })) };
      }
      case "option-click":
        return choose(s, /** @type {number} */ (e.row), fx);
      case "option-hover":
        return e.row === s.active ? s : setActive(s, /** @type {number} */ (e.row), fx, false);
      case "toggle":
        // 바깥 누르기·Esc 로 브라우저가 팝업을 닫았다
        return e.newState === "closed" && s.open ? { ...s, open: false, active: -1 } : s;
      case "open":
        if (e.focus !== false) fx.push({ type: "focus", target: ref("trigger") });
        return open(s, null, fx, e.sheet === false);
      case "close":
        return close(s, fx, true);
      case "$items": {
        if (e.part === "label") {
          const labels = /** @type {any[]} */ (e.items).map(toLabel);
          return { ...s, labels };
        }
        if (e.part !== "sourceOption") return s;
        // 원본이 원천이다: 옵션 목록과 고른 값을 그대로 받는다. 열려 있으면 강조는 고른 칸으로 다시 둔다
        const items = toItems(/** @type {any[]} */ (e.items), o.sourceValue);
        const next = { ...s, items, selKey: (items.find(x => x.selected) || { key: null }).key };
        if (!shown_(next)) return next;
        return { ...next, active: Math.min(next.active, rows(next).length - 1) };
      }
      case "$options": {
        const next = { ...s, ...fromOptions(e.options) };
        return next.disabled && shown_(next) ? close(next, fx, false) : next;
      }
      default:
        return s;
    }
  }

  /** 트리거와 시트 목록이 같이 쓰는 키 처리: 기본 동작을 막을 키를 막고 코어에 보낸다 */
  /** @param {SelectState} s @param {Send} send @returns {(ev: NeutralEvent) => void} */
  const onKeydown = (s, send) => ev => {
    if (ev.isComposing || ev.metaKey || ev.ctrlKey) return;
    const k = /** @type {string} */ (ev.key);
    if (!shown_(s)) {
      if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(k) || (k.length === 1 && k !== " " && !ev.altKey)) ev.preventDefault();
    } else if (["ArrowDown", "ArrowUp", "Home", "End", "PageDown", "PageUp", "Enter", "Escape"].includes(k) || k === " " || (k.length === 1 && !ev.altKey)) {
      ev.preventDefault();
      // 대화상자 안이면 Esc 가 대화상자까지 닫지 않게 여기서 멈춘다
      if (k === "Escape") ev.stopPropagation();
    }
    send({ type: "key", key: k, alt: !!ev.altKey });
  };

  /** @param {SelectState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    const labelledby = s.labelledby || s.labels.map(l => l.id).join(" ") || null;
    switch (part) {
      case "root":
        return bundle({ "data-enhanced": true });
      case "source":
        return bundle({ tabindex: "-1", "aria-hidden": "true" }, {
          focusin: () => send({ type: "source-focus" }),
          // 앱이 값을 바꾸고 change 만 내도 따른다(input 은 없어도 된다)
          input: (ev, info) => send({ type: "source-input", value: info.value }),
          change: (ev, info) => send({ type: "source-input", value: info.value })
        });
      case "label": {
        const l = s.labels.find(x => x.key === key);
        return bundle({ id: l ? l.id : undefined });
      }
      case "trigger": {
        const list = rows(s);
        const row = s.open && s.active >= 0 ? list[s.active] : null;
        return bundle({
          type: "button",
          id: tid,
          role: "combobox",
          "aria-haspopup": "listbox",
          "aria-expanded": ariaBool(shown_(s)),
          "data-expanded": flag(shown_(s)),
          "aria-controls": lid,
          "aria-activedescendant": row ? `${lid}-o${row.index}` : null,
          disabled: flag(s.disabled),
          "data-disabled": flag(s.disabled),
          "aria-invalid": s.invalid,
          "data-invalid": flag(s.invalid === "true"),
          "aria-describedby": s.describedby,
          "aria-required": s.required ? "true" : null,
          "aria-labelledby": labelledby,
          "aria-label": labelledby ? null : s.ariaLabel,
          "data-cherrie-part": "trigger"
        }, {
          keydown: onKeydown(s, send),
          pointerdown: ev => send({ type: "trigger-down", pointerType: ev.pointerType || "" }),
          // 키보드로 생긴 click(detail 0)은 keydown 이 이미 처리했다
          click: ev => { if (ev.detail !== 0) send({ type: "trigger-click" }); },
          focusout: (ev, info) => { if (s.open && !info.relatedInside) send({ type: "trigger-out" }); }
        }, { "anchor-name": anchor });
      }
      case "listbox":
        return bundle({
          id: lid,
          role: "listbox",
          tabindex: "-1",
          popover: "auto",
          hidden: false,
          "aria-labelledby": labelledby || tid,
          "data-open": flag(s.open),
          "data-cherrie-part": "listbox"
        }, {
          // 목록을 눌러도 초점은 트리거에 남는다
          mousedown: ev => ev.preventDefault(),
          toggle: ev => send({ type: "toggle", newState: ev.newState })
        }, { "position-anchor": anchor });
      case "sheet":
        return bundle({
          id: sid,
          "data-cherrie": "bottom-sheet",
          // 시트 높이는 항목 수에 맞춘다(디자인 CSS). 화면 절반보다 길면 절반에서 멈춘다
          "data-fit": true,
          // 바닥 시트 부품이 비어 있으면 채우는 값(half)과 같게 처음부터 적는다. 서버 그리기 뒤 부품이 붙어도 속성이 달라지지 않는다
          "data-snap": s.snap,
          "aria-labelledby": stid,
          "data-cherrie-part": "sheet"
        }, {
          close: () => send({ type: "sheet-closed" })
        });
      default:
        return bundle();
    }
  }

  /** @param {SelectState} s @param {string} part @param {Send} send */
  function children(s, part, send) {
    if (part === "trigger") {
      const it = selected(s);
      // 값이 빈 첫 항목(「선택해 주세요」)은 자리 글자처럼 옅게 보인다
      const placeholder = !!it && it.value === "" && it.index === 0;
      return [{ tag: "span", key: "value", attrs: { id: vid, "data-cherrie-part": "value", "data-placeholder": flag(placeholder) }, children: [it ? it.label : ""] }];
    }
    if (part === "sheet") return sheetNodes(s, send);
    if (part !== "listbox") return undefined;
    if (!s.open) return [];
    return optionNodes(s, lid, send);
  }

  /** 목록 상자 안(팝업과 시트가 같이 쓴다). 항목 id 는 그리는 곳의 id 를 앞에 붙여 겹치지 않는다 */
  /** @param {SelectState} s @param {string} host @param {Send} send */
  function optionNodes(s, host, send) {
    const list = rows(s);
    return listboxNodes({
      listId: host,
      // 원본의 차례 그대로: optgroup 사이에 낀 option 은 그 자리에 선다
      runs: true,
      items: shown(s),
      optionId: opt => `${host}-o${/** @type {any} */ (opt).index}`,
      optionKey: opt => /** @type {any} */ (opt).key,
      row: opt => list.indexOf(/** @type {any} */ (opt)),
      selected: opt => /** @type {any} */ (opt).key === s.selKey,
      active: s.active,
      check: "start",
      onPick: row => send({ type: "option-click", row }),
      onHover: row => send({ type: "option-hover", row })
    });
  }

  /** 바닥 시트의 안: 판·손잡이·머리(제목, 닫기)·몸(목록 상자). 제목은 원본의 첫 이름표 글자(없으면 aria-label, 그것도 없으면 「고르기」) */
  /** @param {SelectState} s @param {Send} send */
  function sheetNodes(s, send) {
    const title = (s.labels[0] && s.labels[0].text) || (s.ariaLabel || "").trim() || "고르기";
    const row = s.sheet && s.active >= 0 ? rows(s)[s.active] : null;
    return [{
      // 판의 tabindex·손잡이 이름은 바닥 시트 부품이 비어 있으면 채우는 값과 같다(서버 그리기 뒤 붙어도 속성이 달라지지 않는다)
      tag: "section", key: "panel", attrs: { tabindex: "-1", "data-cherrie-part": "panel" },
      children: [
        { tag: "button", key: "grabber", attrs: { type: "button", "aria-label": "시트 높이 바꾸기", "data-cherrie-part": "grabber" } },
        {
          tag: "div", key: "head", attrs: { "data-cherrie-part": "head" },
          children: [
            // 여는 표시: 코어가 이 제목에 click 을 보내 바닥 시트 부품에게 열어 달라고 한다(문서 어디의 data-cherrie-open 이든 그 시트를 연다)
            { tag: "h2", key: "title", attrs: { id: stid, "data-cherrie-open": sid, "data-cherrie-part": "sheet-title" }, children: [title] },
            { tag: "button", key: "close", attrs: { id: scid, type: "button", "aria-label": "닫기", "data-cherrie-close": true, "data-cherrie-part": "close" }, children: [iconSlot("x")] }
          ]
        },
        {
          tag: "div", key: "body", attrs: { "data-cherrie-part": "body" },
          children: [{
            tag: "div", key: "list",
            attrs: {
              id: slid, role: "listbox", "aria-labelledby": stid, tabindex: "0", "data-autofocus": true,
              "aria-activedescendant": row ? `${slid}-o${row.index}` : null,
              // 손가락으로 연 동안은 활성 항목 바탕을 그리지 않는다(디자인 CSS). 키를 누르면 다시 그린다
              "data-touch": flag(s.sheet && s.touch),
              "data-cherrie-part": "sheet-list"
            },
            on: { keydown: onKeydown(s, send) },
            children: s.sheet ? optionNodes(s, slid, send) : []
          }]
        }
      ]
    }];
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    // 팝업의 열림은 브라우저 popover 가 원천이다(바깥 누르기, Esc)
    facts: ["toggle"],
    onConnect: send => {
      send({ type: "mount" });
      return () => {};
    },
    /** @param {Send} send */
    api: send => /** @satisfies {SelectApi} */ ({
      /** opts.focus === false 면 초점을 옮기지 않고, opts.sheet === false 면 휴대폰에서도 팝업으로 연다(미리보기의 열린 견본) */
      open: (/** @type {{ focus?: boolean; sheet?: boolean; } | undefined} */ opts) => send({ type: "open", focus: !(opts && opts.focus === false), sheet: !(opts && opts.sheet === false) }),
      close: () => send({ type: "close" })
    })
  });
}
