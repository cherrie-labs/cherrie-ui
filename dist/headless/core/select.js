/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/select.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor, iconSlot } from "./machine.js";
import { navigate, typeahead, listboxNodes } from "./listbox.js";
import { bottomSheet } from "./bottom-sheet.js";
const TYPE_MS = 600;
const PHONE = "(max-width: 639.98px) and (pointer: coarse)";
const SHEET_LIKE = '[data-cherrie~="bottom-sheet"], [data-cherrie~="drawer"], [data-cherrie~="mobile-menu"], [data-cherrie~="dialog"][data-sheet-form]';
export const select = { name: "select", parts: { root: { find: [{ self: true }], tag: "div" }, source: { find: [{ native: "select" }], tag: "select" }, sourceOption: { find: [{ native: "option" }], tag: "option", within: "source", many: true, read: { value: { prop: "value" }, label: { prop: "label" }, group: { ancestor: "optgroup", attr: "label" }, disabled: { any: [{ prop: "disabled" }, { ancestor: "optgroup", prop: "disabled" }] }, hidden: { prop: "hidden" }, selected: { prop: "selected" }, index: { prop: "index" }, text: { text: true } } }, label: { find: [{ labels: true }], within: "source", many: true, tag: "label", read: { id: { attr: "id" }, text: { text: true } } }, trigger: { generate: { tag: "button", near: "source", where: "after" } }, listbox: { generate: { tag: "div", near: "root", where: "append" } }, sheet: { generate: { tag: "dialog", near: "root", where: "append" } } }, options: { disabled: { part: "source", prop: "disabled" }, invalid: { part: "source", attr: "aria-invalid" }, describedby: { part: "source", attr: "aria-describedby" }, required: { part: "source", prop: "required" }, ariaLabel: { part: "source", attr: "aria-label" }, labelledby: { part: "source", attr: "aria-labelledby" }, inSheet: { part: "root", ancestor: SHEET_LIKE, attr: "data-cherrie", present: true, default: false }, snap: { part: "sheet", attr: "data-snap", default: "half" }, sourceValue: { part: "source", prop: "value", internal: true } }, nested: [bottomSheet], create: (init) => createSelect(init) };
const optionText = (t) => String(t ?? "").replace(/\s+/g, " ").trim();
function toItem(raw, i) {
  return { key: raw.key, value: String(raw.value ?? optionText(raw.text)), label: String(raw.label ?? optionText(raw.text)), group: raw.group || "", disabled: !!raw.disabled, hidden: !!raw.hidden, selected: !!raw.selected, index: raw.index == null ? i : Number(raw.index) || 0 };
}
function toItems(raws, sourceValue) {
  const items = raws.map(toItem);
  if (!raws.length || raws.some((r) => r.selected !== void 0)) return items;
  const want = sourceValue == null ? null : String(sourceValue);
  const pick = (want === null ? void 0 : items.find((x) => x.value === want)) || items.find((x) => !x.disabled) || items[0];
  return items.map((x) => x === pick ? { ...x, selected: true } : x);
}
export function createSelect(init) {
  const o = init.options;
  const anchor = `--${idFor(init, "anchor")}`;
  const base = init.ids.source || idFor(init, "select");
  const tid = `${base}-trigger`, lid = `${base}-list`, vid = `${base}-value`;
  const sid = `${base}-sheet`, slid = `${sid}-list`, stid = `${sid}-title`, scid = `${sid}-close`;
  const items0 = toItems(init.items.sourceOption || [], o.sourceValue);
  const toLabel = (l, i) => ({ key: l.key, id: l.id || `${base}-label${i ? `-${i}` : ""}`, text: String(l.text ?? "") });
  const fromOptions = (n) => ({ disabled: !!n.disabled, invalid: n.invalid ?? null, describedby: n.describedby ?? null, required: !!n.required, ariaLabel: n.ariaLabel ?? null, labelledby: n.labelledby ?? null, inSheet: !!n.inSheet, snap: n.snap === "full" ? "full" : "half" });
  const initial = { items: items0, selKey: (items0.find((x) => x.selected) || { key: null }).key, labels: (init.items.label || []).map(toLabel), open: false, active: -1, typed: "", pressOpen: false, sheet: false, phone: false, pointer: "", touch: false, ...fromOptions(o) };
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
        const k = e.key;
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
        return open({ ...s, sheet: false, active: -1, touch: false }, e.where || null, fx, true);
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
        return choose(s, e.row, fx);
      case "option-hover":
        return e.row === s.active ? s : setActive(s, e.row, fx, false);
      case "toggle":
        return e.newState === "closed" && s.open ? { ...s, open: false, active: -1 } : s;
      case "open":
        if (e.focus !== false) fx.push({ type: "focus", target: ref("trigger") });
        return open(s, null, fx, e.sheet === false);
      case "close":
        return close(s, fx, true);
      case "$items": {
        if (e.part === "label") {
          const labels = e.items.map(toLabel);
          return { ...s, labels };
        }
        if (e.part !== "sourceOption") return s;
        const items = toItems(e.items, o.sourceValue);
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
    const k = ev.key;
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
        return bundle({ tabindex: "-1", "aria-hidden": "true" }, { focusin: () => send({ type: "source-focus" }), input: (ev, info) => send({ type: "source-input", value: info.value }), change: (ev, info) => send({ type: "source-input", value: info.value }) });
      case "label": {
        const l = s.labels.find((x) => x.key === key);
        return bundle({ id: l ? l.id : void 0 });
      }
      case "trigger": {
        const list = rows(s);
        const row = s.open && s.active >= 0 ? list[s.active] : null;
        return bundle({ type: "button", id: tid, role: "combobox", "aria-haspopup": "listbox", "aria-expanded": ariaBool(shown_(s)), "data-expanded": flag(shown_(s)), "aria-controls": lid, "aria-activedescendant": row ? `${lid}-o${row.index}` : null, disabled: flag(s.disabled), "data-disabled": flag(s.disabled), "aria-invalid": s.invalid, "data-invalid": flag(s.invalid === "true"), "aria-describedby": s.describedby, "aria-required": s.required ? "true" : null, "aria-labelledby": labelledby, "aria-label": labelledby ? null : s.ariaLabel, "data-cherrie-part": "trigger" }, { keydown: onKeydown(s, send), pointerdown: (ev) => send({ type: "trigger-down", pointerType: ev.pointerType || "" }), click: (ev) => {
          if (ev.detail !== 0) send({ type: "trigger-click" });
        }, focusout: (ev, info) => {
          if (s.open && !info.relatedInside) send({ type: "trigger-out" });
        } }, { "anchor-name": anchor });
      }
      case "listbox":
        return bundle({ id: lid, role: "listbox", tabindex: "-1", popover: "auto", hidden: false, "aria-labelledby": labelledby || tid, "data-open": flag(s.open), "data-cherrie-part": "listbox" }, { mousedown: (ev) => ev.preventDefault(), toggle: (ev) => send({ type: "toggle", newState: ev.newState }) }, { "position-anchor": anchor });
      case "sheet":
        return bundle({ id: sid, "data-cherrie": "bottom-sheet", "data-fit": true, "data-snap": s.snap, "aria-labelledby": stid, "data-cherrie-part": "sheet" }, { close: () => send({ type: "sheet-closed" }) });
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
    return listboxNodes({ listId: host, runs: true, items: shown(s), optionId: (opt) => `${host}-o${opt.index}`, optionKey: (opt) => opt.key, row: (opt) => list.indexOf(opt), selected: (opt) => opt.key === s.selKey, active: s.active, check: "start", onPick: (row) => send({ type: "option-click", row }), onHover: (row) => send({ type: "option-hover", row }) });
  }
  function sheetNodes(s, send) {
    const title = s.labels[0] && s.labels[0].text || (s.ariaLabel || "").trim() || "고르기";
    const row = s.sheet && s.active >= 0 ? rows(s)[s.active] : null;
    return [{ tag: "section", key: "panel", attrs: { tabindex: "-1", "data-cherrie-part": "panel" }, children: [{ tag: "button", key: "grabber", attrs: { type: "button", "aria-label": "시트 높이 바꾸기", "data-cherrie-part": "grabber" } }, { tag: "div", key: "head", attrs: { "data-cherrie-part": "head" }, children: [{ tag: "h2", key: "title", attrs: { id: stid, "data-cherrie-open": sid, "data-cherrie-part": "sheet-title" }, children: [title] }, { tag: "button", key: "close", attrs: { id: scid, type: "button", "aria-label": "닫기", "data-cherrie-close": true, "data-cherrie-part": "close" }, children: [iconSlot("x")] }] }, { tag: "div", key: "body", attrs: { "data-cherrie-part": "body" }, children: [{ tag: "div", key: "list", attrs: { id: slid, role: "listbox", "aria-labelledby": stid, tabindex: "0", "data-autofocus": true, "aria-activedescendant": row ? `${slid}-o${row.index}` : null, "data-touch": flag(s.sheet && s.touch), "data-cherrie-part": "sheet-list" }, on: { keydown: onKeydown(s, send) }, children: s.sheet ? optionNodes(s, slid, send) : [] }] }] }];
  }
  return createMachine({ initial, transition, props, children, facts: ["toggle"], onConnect: (send) => {
    send({ type: "mount" });
    return () => {
    };
  }, api: (send) => ({ open: (opts) => send({ type: "open", focus: !(opts && opts.focus === false), sheet: !(opts && opts.sheet === false) }), close: () => send({ type: "close" }) }) });
}
