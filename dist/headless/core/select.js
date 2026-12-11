/* 생성물 — 고치지 않는다. 원천: src/headless/core/select.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor, iconSlot } from "./machine.js";
import { navigate, typeahead, listboxNodes } from "./listbox.js";
import { bottomSheet } from "./bottom-sheet.js";
const TYPE_MS = 600;
const PHONE = "(max-width: 639.98px) and (pointer: coarse)";
const SHEET_LIKE = '[data-cherrie~="bottom-sheet"], [data-cherrie~="drawer"], [data-cherrie~="mobile-menu"], [data-cherrie~="dialog"][data-sheet-form]';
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
    snap: { part: "sheet", attr: "data-snap", default: "half" }
  },
  // 바닥 시트(data-cherrie="bottom-sheet")의 끌기·높이 단계·여닫기는 BottomSheet 부품이 맡는다. React·Vue 연결 층은 이 목록으로 그 시트에 붙인다
  nested: [bottomSheet],
  create: (init) => createSelect(init)
};
function toItem(raw) {
  return {
    key: raw.key,
    value: String(raw.value ?? ""),
    label: String(raw.label ?? ""),
    group: raw.group || "",
    disabled: !!raw.disabled,
    hidden: !!raw.hidden,
    selected: !!raw.selected,
    index: Number(raw.index) || 0
  };
}
export function createSelect(init) {
  const o = init.options;
  const anchor = `--${idFor(init, "anchor")}`;
  const base = init.ids.source || idFor(init, "select");
  const tid = `${base}-trigger`, lid = `${base}-list`, vid = `${base}-value`;
  const sid = `${base}-sheet`, slid = `${sid}-list`, stid = `${sid}-title`, scid = `${sid}-close`;
  const items0 = (init.items.sourceOption || []).map(toItem);
  const toLabel = (l, i) => ({ key: l.key, id: l.id || `${base}-label${i ? `-${i}` : ""}`, text: String(l.text ?? "") });
  const fromOptions = (n) => ({
    disabled: !!n.disabled,
    invalid: n.invalid ?? null,
    describedby: n.describedby ?? null,
    required: !!n.required,
    ariaLabel: n.ariaLabel ?? null,
    labelledby: n.labelledby ?? null,
    inSheet: !!n.inSheet,
    snap: n.snap === "full" ? "full" : "half"
  });
  const initial = {
    items: items0,
    selKey: (items0.find((x) => x.selected) || { key: null }).key,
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
  const shown_ = (s) => s.open || s.sheet;
  const shown = (s) => s.items.filter((x) => !x.hidden);
  const rows = (s) => shown(s).filter((x) => !x.disabled);
  const selected = (s) => s.items.find((x) => x.key === s.selKey) || null;
  const selRow = (s) => rows(s).findIndex((x) => x.key === s.selKey);
  function setActive(s, i, fx, scroll) {
    const list = rows(s);
    const next = i < 0 || !list[i] ? -1 : i;
    if (next >= 0 && scroll !== false) {
      const host = s.sheet ? slid : lid;
      fx.push({ type: "scroll-into-view", target: ref("option", `${host}-o${list[next].index}`), container: s.sheet ? ref("sheet", slid) : ref("listbox"), margin: 4 });
    }
    return next === s.active ? s : { ...s, active: next };
  }
  function open(s, where, fx, noSheet) {
    if (shown_(s) || s.disabled) return s;
    if (!noSheet && s.phone && !s.inSheet) {
      fx.push({ type: "emit", target: ref("sheet", stid), name: "click", native: true, cancelable: true, then: { type: "sheet-missing", where }, otherwise: { type: "sheet-shown" } });
      const next2 = { ...s, sheet: true, active: -1, touch: s.pointer === "touch" || s.pointer === "pen" };
      const r2 = selRow(next2);
      return setActive(next2, where === "last" ? rows(next2).length - 1 : where === "first" ? 0 : r2 >= 0 ? r2 : 0, fx);
    }
    fx.push({ type: "show-popover", target: ref("listbox") });
    fx.push({ type: "position", target: ref("listbox"), anchor: ref("trigger") });
    const next = { ...s, open: true, active: -1 };
    const r = selRow(next);
    return setActive(next, where === "last" ? rows(next).length - 1 : where === "first" ? 0 : r >= 0 ? r : 0, fx);
  }
  function close(s, fx, focusTrigger) {
    if (s.sheet) {
      fx.push({ type: "emit", target: ref("sheet", scid), name: "click", native: true });
      return { ...s, sheet: false, active: -1 };
    }
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("listbox") });
    if (focusTrigger) fx.push({ type: "focus", target: ref("trigger") });
    return { ...s, open: false, active: -1 };
  }
  function choose(s, i, fx) {
    const it = rows(s)[i];
    if (!it) return s;
    const changed = it.key !== s.selKey;
    let next = { ...s, selKey: it.key, items: s.items.map((x) => x.selected === (x.key === it.key) ? x : { ...x, selected: x.key === it.key }) };
    fx.push({ type: "set-prop", target: ref("source"), prop: "selectedIndex", value: it.index });
    next = close(next, fx, true);
    if (changed) {
      fx.push({ type: "emit", target: ref("source"), name: "input", native: true });
      fx.push({ type: "emit", target: ref("source"), name: "change", native: true });
    }
    return next;
  }
  function find(s, ch, fx) {
    const r = typeahead(s.typed, ch, rows(s).map((x) => x.label), s.active, fx, { ms: TYPE_MS, resetType: "typed-reset" });
    const next = { ...s, typed: r.buffer };
    return r.index >= 0 ? setActive(next, r.index, fx) : next;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "key": {
        const k = (
          /** @type {string} */
          e.key
        );
        if (!shown_(s)) {
          const from = s.pointer ? { ...s, pointer: "" } : s;
          if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(k)) return open(from, k === "Home" ? "first" : k === "End" ? "last" : null, fx);
          if (k.length === 1 && k !== " " && !e.alt) return find(open(from, null, fx), k, fx);
          return from;
        }
        if (s.sheet && s.touch) s = { ...s, touch: false };
        if (k === "ArrowUp" && e.alt) return choose(s, s.active, fx);
        const n = navigate(k, s.active, rows(s).length, { wrap: false, page: 10 });
        if (n !== null) return setActive(s, n, fx);
        if (k === "Enter" || k === " " && !s.typed) return s.active >= 0 ? choose(s, s.active, fx) : close(s, fx, true);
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
        if (s.sheet) return s;
        if (s.pressOpen || s.open) return close({ ...s, pressOpen: false }, fx, true);
        return open(s, null, fx);
      case "sheet-shown":
        return s;
      case "sheet-missing": {
        if (!s.sheet) return s;
        return open(
          { ...s, sheet: false, active: -1, touch: false },
          /** @type {any} */
          e.where || null,
          fx,
          true
        );
      }
      case "sheet-closed":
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
        const it = s.items.find((x) => x.value === e.value && x.key === s.selKey) || s.items.find((x) => x.value === e.value);
        if (!it || it.key === s.selKey) return s;
        return { ...s, selKey: it.key, items: s.items.map((x) => ({ ...x, selected: x.key === it.key })) };
      }
      case "option-click":
        return choose(
          s,
          /** @type {number} */
          e.row,
          fx
        );
      case "option-hover":
        return e.row === s.active ? s : setActive(
          s,
          /** @type {number} */
          e.row,
          fx,
          false
        );
      case "toggle":
        return e.newState === "closed" && s.open ? { ...s, open: false, active: -1 } : s;
      case "open":
        if (e.focus !== false) fx.push({ type: "focus", target: ref("trigger") });
        return open(s, null, fx, e.sheet === false);
      case "close":
        return close(s, fx, true);
      case "$items": {
        if (e.part === "label") {
          const labels = (
            /** @type {any[]} */
            e.items.map(toLabel)
          );
          return { ...s, labels };
        }
        if (e.part !== "sourceOption") return s;
        const items = (
          /** @type {any[]} */
          e.items.map(toItem)
        );
        const next = { ...s, items, selKey: (items.find((x) => x.selected) || { key: null }).key };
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
  const onKeydown = (s, send) => (ev) => {
    if (ev.isComposing || ev.metaKey || ev.ctrlKey) return;
    const k = (
      /** @type {string} */
      ev.key
    );
    if (!shown_(s)) {
      if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(k) || k.length === 1 && k !== " " && !ev.altKey) ev.preventDefault();
    } else if (["ArrowDown", "ArrowUp", "Home", "End", "PageDown", "PageUp", "Enter", "Escape"].includes(k) || k === " " || k.length === 1 && !ev.altKey) {
      ev.preventDefault();
      if (k === "Escape") ev.stopPropagation();
    }
    send({ type: "key", key: k, alt: !!ev.altKey });
  };
  function props(s, part, key, send) {
    const labelledby = s.labelledby || s.labels.map((l) => l.id).join(" ") || null;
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
        const l = s.labels.find((x) => x.key === key);
        return bundle({ id: l ? l.id : void 0 });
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
          pointerdown: (ev) => send({ type: "trigger-down", pointerType: ev.pointerType || "" }),
          // 키보드로 생긴 click(detail 0)은 keydown 이 이미 처리했다
          click: (ev) => {
            if (ev.detail !== 0) send({ type: "trigger-click" });
          },
          focusout: (ev, info) => {
            if (s.open && !info.relatedInside) send({ type: "trigger-out" });
          }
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
          mousedown: (ev) => ev.preventDefault(),
          toggle: (ev) => send({ type: "toggle", newState: ev.newState })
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
  function children(s, part, send) {
    if (part === "trigger") {
      const it = selected(s);
      const placeholder = !!it && it.value === "" && it.index === 0;
      return [{ tag: "span", key: "value", attrs: { id: vid, "data-cherrie-part": "value", "data-placeholder": flag(placeholder) }, children: [it ? it.label : ""] }];
    }
    if (part === "sheet") return sheetNodes(s, send);
    if (part !== "listbox") return void 0;
    if (!s.open) return [];
    return optionNodes(s, lid, send);
  }
  function optionNodes(s, host, send) {
    const list = rows(s);
    return listboxNodes({
      listId: host,
      // 원본의 차례 그대로: optgroup 사이에 낀 option 은 그 자리에 선다
      runs: true,
      items: shown(s),
      optionId: (opt) => `${host}-o${/** @type {any} */
      opt.index}`,
      optionKey: (opt) => (
        /** @type {any} */
        opt.key
      ),
      row: (opt) => list.indexOf(
        /** @type {any} */
        opt
      ),
      selected: (opt) => (
        /** @type {any} */
        opt.key === s.selKey
      ),
      active: s.active,
      check: "start",
      onPick: (row) => send({ type: "option-click", row }),
      onHover: (row) => send({ type: "option-hover", row })
    });
  }
  function sheetNodes(s, send) {
    const title = s.labels[0] && s.labels[0].text || (s.ariaLabel || "").trim() || "고르기";
    const row = s.sheet && s.active >= 0 ? rows(s)[s.active] : null;
    return [{
      // 판의 tabindex·손잡이 이름은 바닥 시트 부품이 비어 있으면 채우는 값과 같다(서버 그리기 뒤 붙어도 속성이 달라지지 않는다)
      tag: "section",
      key: "panel",
      attrs: { tabindex: "-1", "data-cherrie-part": "panel" },
      children: [
        { tag: "button", key: "grabber", attrs: { type: "button", "aria-label": "시트 높이 바꾸기", "data-cherrie-part": "grabber" } },
        {
          tag: "div",
          key: "head",
          attrs: { "data-cherrie-part": "head" },
          children: [
            // 여는 표시: 코어가 이 제목에 click 을 보내 바닥 시트 부품에게 열어 달라고 한다(문서 어디의 data-cherrie-open 이든 그 시트를 연다)
            { tag: "h2", key: "title", attrs: { id: stid, "data-cherrie-open": sid, "data-cherrie-part": "sheet-title" }, children: [title] },
            { tag: "button", key: "close", attrs: { id: scid, type: "button", "aria-label": "닫기", "data-cherrie-close": true, "data-cherrie-part": "close" }, children: [iconSlot("x")] }
          ]
        },
        {
          tag: "div",
          key: "body",
          attrs: { "data-cherrie-part": "body" },
          children: [{
            tag: "div",
            key: "list",
            attrs: {
              id: slid,
              role: "listbox",
              "aria-labelledby": stid,
              tabindex: "0",
              "data-autofocus": true,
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
    onConnect: (send) => {
      send({ type: "mount" });
      return () => {
      };
    },
    api: (send) => ({
      /** opts.focus === false 면 초점을 옮기지 않고, opts.sheet === false 면 휴대폰에서도 팝업으로 연다(미리보기의 열린 견본) */
      open: (opts) => send({ type: "open", focus: !(opts && opts.focus === false), sheet: !(opts && opts.sheet === false) }),
      close: () => send({ type: "close" })
    })
  });
}
