/* Select — 기본 <select> 를 목록 팝업으로 연다(WAI-ARIA select-only combobox). DOM 을 모른다.
   뿌리(data-cherrie="select")는 원본 select 를 감싸는 상자다. 원본 select 가 값·폼 제출·required·disabled·change 의 원천으로 남는다.
   연결 층이 원본 뒤에 트리거 단추(role=combobox)를, 뿌리 끝에 목록 상자(role=listbox, popover auto)를 만들어 넣는다.
   원본은 탭 순서와 낭독에서 빠지고, 초점이 오면(이름표 누르기) 트리거로 넘긴다. 초점은 늘 트리거에 있고 강조는 aria-activedescendant 다.
   고르면 원본의 selectedIndex 를 바꾸고 원본에서 input·change 를 낸다. 앱이 원본을 바꾸고 input·change 를 내면 따라간다.
   이동·글자 찾기(한글 첫소리)·그리기는 목록 상자 공용(listbox.js)을 쓴다. 옛 src/js/select.js 와 같은 걸음으로 움직인다. */

import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { navigate, typeahead, listboxNodes } from "./listbox.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/**
 * @typedef {{ key: string, value: string, label: string, group: string, disabled: boolean, hidden: boolean, selected: boolean, index: number }} SelectItem
 * @typedef {{
 *   items: SelectItem[],
 *   selKey: string | null,
 *   labels: Array<{ key: string, id: string }>,
 *   open: boolean,
 *   active: number,
 *   typed: string,
 *   pressOpen: boolean,
 *   disabled: boolean, invalid: string | null, describedby: string | null, required: boolean,
 *   ariaLabel: string | null, labelledby: string | null,
 * }} SelectState
 */

/** 이 시간 안에 이어 친 글자는 하나의 검색어다. Space 도 이 안이면 고르기가 아니라 글자다 */
const TYPE_MS = 600;

/** @type {ComponentSpec} */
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
        index: { prop: "index" }
      }
    },
    // 원본 select 의 이름표(<label for>). 트리거가 aria-labelledby 로 가리킨다
    label: { find: [{ labels: true }], within: "source", many: true, tag: "label", read: { id: { attr: "id" } } },
    trigger: { generate: { tag: "button", near: "source", where: "after" } },
    listbox: { generate: { tag: "div", near: "root", where: "append" } }
  },
  options: {
    disabled: { part: "source", prop: "disabled" },
    invalid: { part: "source", attr: "aria-invalid" },
    describedby: { part: "source", attr: "aria-describedby" },
    required: { part: "source", prop: "required" },
    ariaLabel: { part: "source", attr: "aria-label" },
    labelledby: { part: "source", attr: "aria-labelledby" }
  },
  create: init => createSelect(init)
};

/** @param {any} raw @returns {SelectItem} */
function toItem(raw) {
  return {
    key: raw.key, value: String(raw.value ?? ""), label: String(raw.label ?? ""), group: raw.group || "",
    disabled: !!raw.disabled, hidden: !!raw.hidden, selected: !!raw.selected, index: Number(raw.index) || 0
  };
}

/** @param {MachineInit} init */
export function createSelect(init) {
  const o = init.options;
  const anchor = `--${idFor(init, "anchor")}`;
  const base = init.ids.source || idFor(init, "select");
  const tid = `${base}-trigger`, lid = `${base}-list`, vid = `${base}-value`;
  const items0 = (init.items.sourceOption || []).map(toItem);

  /** @param {any} n */
  const fromOptions = n => ({
    disabled: !!n.disabled, invalid: n.invalid ?? null, describedby: n.describedby ?? null, required: !!n.required,
    ariaLabel: n.ariaLabel ?? null, labelledby: n.labelledby ?? null
  });

  /** @type {SelectState} */
  const initial = {
    items: items0,
    selKey: (items0.find(x => x.selected) || { key: null }).key,
    labels: (init.items.label || []).map((l, i) => ({ key: l.key, id: /** @type {string} */ (l.id) || `${base}-label${i ? `-${i}` : ""}` })),
    open: false,
    active: -1,
    typed: "",
    pressOpen: false,
    ...fromOptions(o)
  };

  /** 그리는 옵션(숨은 것 뺌)과 고를 수 있는 칸 */
  const shown = s => s.items.filter(x => !x.hidden);
  const rows = s => shown(s).filter(x => !x.disabled);
  const selected = s => s.items.find(x => x.key === s.selKey) || null;
  const selRow = s => rows(s).findIndex(x => x.key === s.selKey);

  function setActive(s, i, fx, scroll) {
    const list = rows(s);
    const next = i < 0 || !list[i] ? -1 : i;
    if (next >= 0 && scroll !== false) fx.push({ type: "scroll-into-view", target: ref("option", `${lid}-o${list[next].index}`), container: ref("listbox"), margin: 4 });
    return next === s.active ? s : { ...s, active: next };
  }

  /** @param {"first" | "last" | null} where */
  function open(s, where, fx) {
    if (s.open || s.disabled) return s;
    fx.push({ type: "show-popover", target: ref("listbox") });
    fx.push({ type: "position", target: ref("listbox"), anchor: ref("trigger") });
    const next = { ...s, open: true, active: -1 };
    const r = selRow(next);
    return setActive(next, where === "last" ? rows(next).length - 1 : where === "first" ? 0 : (r >= 0 ? r : 0), fx);
  }

  function close(s, fx, focusTrigger) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("listbox") });
    if (focusTrigger) fx.push({ type: "focus", target: ref("trigger") });
    return { ...s, open: false, active: -1 };
  }

  /** 고르기: 원본에 넣고 input·change 를 낸다(바뀌었을 때만) */
  function choose(s, i, fx) {
    const it = rows(s)[i];
    if (!it) return s;
    const changed = it.key !== s.selKey;
    let next = { ...s, selKey: it.key, items: s.items.map(x => (x.selected === (x.key === it.key) ? x : { ...x, selected: x.key === it.key })) };
    fx.push({ type: "set-prop", target: ref("source"), prop: "selectedIndex", value: it.index });
    next = close(next, fx, true);
    if (changed) {
      fx.push({ type: "emit", target: ref("source"), name: "input", native: true });
      fx.push({ type: "emit", target: ref("source"), name: "change", native: true });
    }
    return next;
  }

  function find(s, ch, fx) {
    const r = typeahead(s.typed, ch, rows(s).map(x => x.label), s.active, fx, { ms: TYPE_MS, resetType: "typed-reset" });
    const next = { ...s, typed: r.buffer };
    return r.index >= 0 ? setActive(next, r.index, fx) : next;
  }

  /** @param {SelectState} s */
  function transition(s, e, fx) {
    switch (e.type) {
      case "key": {
        const k = /** @type {string} */ (e.key);
        if (!s.open) {
          if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(k)) return open(s, k === "Home" ? "first" : k === "End" ? "last" : null, fx);
          if (k.length === 1 && k !== " " && !e.alt) return find(open(s, null, fx), k, fx);
          return s;
        }
        if (k === "ArrowUp" && e.alt) return choose(s, s.active, fx);
        const n = navigate(k, s.active, rows(s).length, { wrap: false, page: 10 });
        if (n !== null) return setActive(s, n, fx);
        if (k === "Enter" || (k === " " && !s.typed)) return s.active >= 0 ? choose(s, s.active, fx) : close(s, fx, true);
        if (k === "Escape") return close(s, fx, true);
        if (k === "Tab") return close(s, fx, false);
        if (k.length === 1 && !e.alt) return find(s, k, fx);
        return s;
      }
      case "typed-reset":
        return s.typed ? { ...s, typed: "" } : s;
      case "trigger-down":
        return { ...s, pressOpen: s.open };
      case "trigger-click":
        if (s.pressOpen || s.open) return close({ ...s, pressOpen: false }, fx, true);
        return open(s, null, fx);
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
        return open(s, null, fx);
      case "close":
        return close(s, fx, true);
      case "$items": {
        if (e.part === "label") {
          const labels = /** @type {any[]} */ (e.items).map((l, i) => ({ key: l.key, id: l.id || `${base}-label${i ? `-${i}` : ""}` }));
          return { ...s, labels };
        }
        if (e.part !== "sourceOption") return s;
        // 원본이 원천이다: 옵션 목록과 고른 값을 그대로 받는다. 열려 있으면 강조는 고른 칸으로 다시 둔다
        const items = /** @type {any[]} */ (e.items).map(toItem);
        const next = { ...s, items, selKey: (items.find(x => x.selected) || { key: null }).key };
        if (!next.open) return next;
        return { ...next, active: Math.min(next.active, rows(next).length - 1) };
      }
      case "$options": {
        const next = { ...s, ...fromOptions(e.options) };
        return next.disabled && next.open ? close(next, fx, false) : next;
      }
      default:
        return s;
    }
  }

  /** @param {SelectState} s */
  function props(s, part, key, send) {
    const labelledby = s.labelledby || s.labels.map(l => l.id).join(" ") || null;
    switch (part) {
      case "root":
        return bundle({ "data-enhanced": true });
      case "source":
        return bundle({ tabindex: "-1", "aria-hidden": "true" }, {
          focusin: () => send({ type: "source-focus" }),
          input: (ev, info) => send({ type: "source-input", value: info.value })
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
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open),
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
          keydown: ev => {
            if (ev.isComposing || ev.metaKey || ev.ctrlKey) return;
            const k = /** @type {string} */ (ev.key);
            if (!s.open) {
              if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(k) || (k.length === 1 && k !== " " && !ev.altKey)) ev.preventDefault();
            } else if (["ArrowDown", "ArrowUp", "Home", "End", "PageDown", "PageUp", "Enter", "Escape"].includes(k) || k === " " || (k.length === 1 && !ev.altKey)) {
              ev.preventDefault();
              // 대화상자 안이면 Esc 가 대화상자까지 닫지 않게 여기서 멈춘다
              if (k === "Escape") ev.stopPropagation();
            }
            send({ type: "key", key: k, alt: !!ev.altKey });
          },
          pointerdown: () => send({ type: "trigger-down" }),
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
      default:
        return bundle();
    }
  }

  function children(s, part, send) {
    if (part === "trigger") {
      const it = selected(s);
      // 값이 빈 첫 항목(「선택해 주세요」)은 자리 글자처럼 옅게 보인다
      const placeholder = !!it && it.value === "" && it.index === 0;
      return [{ tag: "span", key: "value", attrs: { id: vid, "data-cherrie-part": "value", "data-placeholder": flag(placeholder) }, children: [it ? it.label : ""] }];
    }
    if (part !== "listbox") return undefined;
    if (!s.open) return [];
    const list = rows(s);
    return listboxNodes({
      listId: lid,
      items: shown(s),
      optionId: opt => `${lid}-o${/** @type {any} */ (opt).index}`,
      optionKey: opt => /** @type {any} */ (opt).key,
      row: opt => list.indexOf(/** @type {any} */ (opt)),
      selected: opt => /** @type {any} */ (opt).key === s.selKey,
      active: s.active,
      check: "start",
      onPick: row => send({ type: "option-click", row }),
      onHover: row => send({ type: "option-hover", row })
    });
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    // 팝업의 열림은 브라우저 popover 가 원천이다(바깥 누르기, Esc)
    facts: ["toggle"],
    api: send => ({
      /** opts.focus === false 면 초점을 옮기지 않는다(미리보기의 열린 견본) */
      open: opts => send({ type: "open", focus: !(opts && opts.focus === false) }),
      close: () => send({ type: "close" })
    })
  });
}
