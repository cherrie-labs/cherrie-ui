/* 생성물 — 고치지 않는다. 원천: src/headless/core/tag-input.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, VISUALLY_HIDDEN, composing } from "./machine.js";
import { errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";
import { josa, filterOptions } from "./text.js";
import { navigate, listboxNodes } from "./listbox.js";
function toSuggestion(raw) {
  if (typeof raw === "string") return { value: raw, label: raw, icon: "", meta: "", group: "", disabled: false };
  return {
    value: String(raw.value ?? raw.label ?? ""),
    label: String(raw.label ?? raw.value ?? ""),
    icon: raw.icon || "",
    meta: raw.meta || "",
    group: raw.group || "",
    disabled: !!raw.disabled
  };
}
function suggestView(list, q, have) {
  const taken = new Set(have.map((t) => t.toLowerCase()));
  const items = (
    /** @type {Suggestion[]} */
    filterOptions(list, q).filter((o) => !taken.has(o.label.toLowerCase()))
  );
  return { items, rows: items.filter((o) => !o.disabled) };
}
const resultText = (count) => count ? `${count}개 결과` : EMPTY_TEXT;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SPLIT = /[,\n;]+/;
const EMPTY_TEXT = "추천할 항목이 없습니다";
const clean = (t) => String(t == null ? "" : t).replace(/\s+/g, " ").trim();
const sameList = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
function withTags(s, tags) {
  const vals = tags.filter((t) => !t.error).map((t) => t.text);
  const all = tags.map((t) => t.text);
  return { ...s, tags, values: sameList(vals, s.values) ? s.values : vals, texts: sameList(all, s.texts) ? s.texts : all };
}
function normalizeValue(v) {
  const arr = v == null ? [] : Array.isArray(v) ? v : [v];
  if (arr.every((x) => typeof x === "string" && x === clean(x) && x)) return (
    /** @type {string[]} */
    arr
  );
  return arr.map(clean).filter(Boolean);
}
function applyValues(tags, values, check) {
  const old = new Map(tags.map((t) => [t.text.toLowerCase(), t]));
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  values.forEach((text) => {
    const k = text.toLowerCase();
    if (seen.has(k)) return;
    seen.add(k);
    const had = old.get(k);
    out.push(had && had.text === text ? had : { text, error: check(text) });
  });
  return out;
}
const CONTROLS = {
  value: {
    type: "string[]",
    get: (s) => s.texts,
    set: (v) => ({ type: "set-value", value: v }),
    normalize: normalizeValue,
    // 바깥이 값을 쥐면 태그 더하기·지우기는 요청만 한다. 입력 칸 글자·안내·목록은 남기고, 맞는 태그는 앞 값으로 둔다
    keep: (next, prev, fx) => [{ ...next, tags: prev.tags, values: prev.values, texts: prev.texts }, fx.filter((f) => !(f.type === "emit" && /:change$/.test(String(f.name))))]
  }
};
export const tagInput = {
  name: "tag-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    control: { find: [], tag: "div" },
    input: { find: [{ role: ["combobox"] }, { native: "input:not([type=hidden])" }], tag: "input" },
    tags: { generate: { tag: "span", near: "input", where: "before" } },
    source: { find: [{ native: "select" }], tag: "select" },
    sourceOption: {
      find: [{ native: "option" }],
      tag: "option",
      within: "source",
      many: true,
      read: {
        value: { prop: "value" },
        label: { text: true },
        icon: { attr: "data-icon" },
        meta: { attr: "data-meta" },
        group: { ancestor: "optgroup", attr: "label" },
        disabled: { prop: "disabled" }
      }
    },
    values: { generate: { tag: "span", near: "root", where: "append" } },
    // 오류 문장은 필드 묶음(뿌리의 부모) 끝. 부모가 없으면 칸 틀 뒤
    error: { generate: { tag: "div", near: "root", up: 1, where: "append", fallback: [{ near: "control", where: "after" }] } },
    listbox: { generate: { tag: "div", near: "root", where: "append" } },
    live: { generate: { tag: "div", near: "root", where: "append" } }
  },
  options: {
    disabled: { part: "input", prop: "disabled" },
    readOnly: { part: "input", prop: "readOnly" },
    max: { attr: "data-max", number: true, default: 0 },
    validate: { attr: "data-validate" },
    pattern: { attr: "data-pattern" },
    invalidText: { attr: "data-invalid-text" },
    initial: { attr: "data-initial" },
    name: { any: [{ attr: "data-name" }, { part: "input", attr: "name" }] },
    placeholder: { part: "input", attr: "placeholder" },
    describedBy: { part: "input", attr: "aria-describedby" }
  },
  controls: CONTROLS,
  create: (init) => createTagInput(init)
};
export function createTagInput(init) {
  const o = init.options;
  const base = init.ids.input || idFor(init, "ti");
  const errId = `${base}-err`;
  const listId = `${base}-list`;
  const max = Math.max(0, Math.floor(Number(o.max) || 0));
  const kind = (
    /** @type {string} */
    o.validate || ""
  );
  let pattern = null;
  try {
    pattern = o.pattern ? new RegExp(
      /** @type {string} */
      o.pattern
    ) : null;
  } catch {
    pattern = null;
  }
  const invalidText = (
    /** @type {string} */
    o.invalidText || ""
  );
  const name = (
    /** @type {string} */
    o.name || ""
  );
  const basePlaceholder = (
    /** @type {string} */
    o.placeholder || ""
  );
  const suggestions = (init.items.sourceOption || []).map(toSuggestion);
  let initial = {
    tags: [],
    values: [],
    texts: [],
    transient: "",
    text: "",
    composing: false,
    validator: null,
    suggestions,
    hasList: suggestions.length > 0,
    open: false,
    active: -1,
    disabled: !!o.disabled,
    readOnly: !!o.readOnly,
    describedBy: (
      /** @type {string} */
      o.describedBy || ""
    )
  };
  const inactive = (s) => s.disabled || s.readOnly;
  function check(s, text) {
    if (s.validator) {
      const c = s.validator(text);
      if (c) return String(c);
    }
    if (kind === "email" && !EMAIL.test(text)) return invalidText || `“${text}”${josa(text, "은/는")} 이메일 주소 형식이 아닙니다. name@example.com 처럼 입력해 주세요.`;
    if (pattern && !pattern.test(text)) return invalidText || `“${text}”${josa(text, "은/는")} 형식이 맞지 않습니다. 다시 확인해 주세요.`;
    return "";
  }
  function changed(s, fx) {
    fx.push({
      type: "emit",
      target: ref("root"),
      name: `cherrie-${init.name}:change`,
      detail: { values: s.values, invalid: s.tags.filter((t) => t.error).map((t) => t.text) }
    });
    return s;
  }
  function addMany(s, parts, fromList, fx) {
    let skipped = "";
    let tags = s.tags;
    parts.forEach((raw) => {
      const text = clean(raw);
      if (!text) return;
      if (tags.some((t) => t.text.toLowerCase() === text.toLowerCase())) {
        skipped = `“${text}”${josa(text, "은/는")} 이미 추가했습니다.`;
        return;
      }
      if (max && tags.length >= max) {
        skipped = `최대 ${max}개까지 추가할 수 있습니다.`;
        return;
      }
      tags = tags.concat([{ text, error: fromList ? "" : check(s, text) }]);
    });
    if (skipped) fx.push({ type: "replay", target: ref("control"), attr: "data-shake" });
    const next = { ...withTags(s, tags), transient: skipped };
    return tags !== s.tags ? changed(next, fx) : next;
  }
  function removeAt(s, i, fx) {
    const t = s.tags[i];
    if (!t) return s;
    let next = changed({ ...withTags(s, s.tags.filter((_, k) => k !== i)), transient: "" }, fx);
    if (next.open) next = rerender(next, fx);
    if (next.hasList) fx.push({ type: "announce", target: ref("live"), text: `${t.text} 지움` });
    return next;
  }
  const view = (s) => suggestView(s.suggestions, s.text, s.tags.map((t) => t.text));
  const optionId = (s, opt) => `${listId}-o${s.suggestions.indexOf(opt)}`;
  function rerender(s, fx) {
    if (!s.open) return s;
    fx.push({ type: "announce", target: ref("live"), text: resultText(view(s).items.length) });
    return s.active === -1 ? s : { ...s, active: -1 };
  }
  function openList(s, fx) {
    if (!s.hasList || s.open) return s;
    const next = rerender({ ...s, open: true }, fx);
    fx.push({ type: "show-popover", target: ref("listbox") });
    fx.push({ type: "position", target: ref("listbox"), anchor: ref("root") });
    return next;
  }
  function closeList(s, fx) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("listbox") });
    return { ...s, open: false, active: -1 };
  }
  function setActive(s, i, fx, scroll) {
    const rows = view(s).rows;
    const next = i < 0 || !rows[i] ? -1 : i;
    if (next >= 0 && scroll !== false) {
      fx.push({ type: "scroll-into-view", target: ref("option", optionId(s, rows[next])), container: ref("listbox"), margin: 4 });
    }
    return next === s.active ? s : { ...s, active: next };
  }
  function choose(s, i, fx) {
    const row = view(s).rows[i];
    if (!row) return s;
    return rerender(addMany({ ...s, text: "" }, [row.label], true, fx), fx);
  }
  function takeText(s, value, fx) {
    let next = { ...s, text: value, transient: "" };
    if (value.includes(",") && !next.composing) {
      const parts = value.split(SPLIT);
      const rest = (
        /** @type {string} */
        parts.pop()
      );
      next = { ...addMany(next, parts, false, fx), text: rest };
    }
    if (!next.hasList) return next;
    if (next.text.trim()) return next.open ? rerender(next, fx) : openList(next, fx);
    return closeList(next, fx);
  }
  function commit(s, fx) {
    if (!clean(s.text)) return s.text ? { ...s, text: "" } : s;
    return { ...addMany(s, [s.text], false, fx), text: "" };
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount":
        return changed(s, fx);
      case "input":
        if (inactive(s)) return s;
        return takeText(
          s,
          /** @type {string} */
          e.value ?? "",
          fx
        );
      case "composition":
        if (e.on) return s.composing ? s : { ...s, composing: true };
        return inactive(s) ? { ...s, composing: false } : takeText(
          { ...s, composing: false },
          /** @type {string} */
          e.value ?? s.text,
          fx
        );
      case "key": {
        if (inactive(s)) return s;
        const k = e.key;
        if (e.composing) return s;
        if (s.hasList) {
          const rows = view(s).rows;
          if (k === "ArrowDown" || k === "ArrowUp") {
            if (!s.open) {
              const opened = openList(s, fx);
              return setActive(opened, k === "ArrowDown" ? 0 : view(opened).rows.length - 1, fx);
            }
            if (!rows.length) return s;
            return setActive(
              s,
              /** @type {number} */
              navigate(k, s.active, rows.length),
              fx
            );
          }
          if (k === "Enter" && s.open && s.active >= 0) return choose(s, s.active, fx);
          if (k === "Escape" && s.open) return closeList(s, fx);
          if ((k === "Home" || k === "End") && s.open && s.active >= 0) return setActive(
            s,
            /** @type {number} */
            navigate(k, s.active, rows.length),
            fx
          );
          if (k === "Tab" && s.open) return closeList(s, fx);
        }
        if (k === "Enter" || k === ",") {
          if (k === "Enter" && !clean(s.text)) return s;
          const next = commit(s, fx);
          return next.open ? rerender(next, fx) : next;
        }
        if (k === "Backspace" && s.text === "" && s.tags.length) return removeAt(s, s.tags.length - 1, fx);
        return s;
      }
      case "paste": {
        if (inactive(s)) return s;
        const cur = typeof e.value === "string" ? e.value : s.text;
        const sel = (
          /** @type {[number, number] | undefined} */
          e.selection
        );
        const [a, b] = sel ? sel : [cur.length, cur.length];
        const parts = (cur.slice(0, a) + /** @type {string} */
        e.text + cur.slice(b)).split(SPLIT);
        const rest = (
          /** @type {string} */
          parts.pop()
        );
        return { ...addMany({ ...s, transient: "" }, parts, false, fx), text: rest };
      }
      case "remove-click":
        if (inactive(s)) return s;
        fx.push({ type: "focus", target: ref("input") });
        return removeAt(
          s,
          /** @type {number} */
          e.index,
          fx
        );
      case "control-down":
        fx.push({ type: "focus", target: ref("input") });
        return s;
      case "focusout": {
        if (e.inside) return s;
        const next = closeList(s, fx);
        return clean(next.text) && !inactive(next) ? commit(next, fx) : next;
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
      case "add":
        return addMany(
          s,
          /** @type {string[]} */
          e.list,
          false,
          fx
        );
      case "set-value": {
        const vals = normalizeValue(e.value);
        if (!e.reset && sameList(vals, s.texts)) return s;
        if (e.reset && sameList(vals, s.values) && s.values.length === s.texts.length) return s;
        if (e.reset) return changed({ ...addMany({ ...withTags(s, []), transient: "" }, vals, false, []), transient: "" }, fx);
        return changed(withTags(s, applyValues(s.tags, vals, (t) => check(s, t))), fx);
      }
      case "clear":
        return changed({ ...withTags(s, []), transient: "" }, fx);
      case "set-validator": {
        const next = { ...s, validator: (
          /** @type {any} */
          e.fn || null
        ) };
        return changed(withTags(next, next.tags.map((t) => ({ text: t.text, error: check(next, t.text) }))), fx);
      }
      case "set-suggestions": {
        const list = (
          /** @type {any[]} */
          (e.list || []).map(toSuggestion)
        );
        const next = { ...s, suggestions: list };
        return next.open ? rerender(next, fx) : next;
      }
      case "$items": {
        if (e.part !== "sourceOption") return s;
        const items = (
          /** @type {any[]} */
          e.items
        );
        const next = { ...s, suggestions: items.map(toSuggestion), hasList: s.hasList || items.length > 0 };
        return next.open ? rerender(next, fx) : next;
      }
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        return { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, describedBy: n.describedBy || "" };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    const bad = s.tags.filter((t) => t.error);
    const message = s.transient || (bad.length ? bad.length > 1 ? `${bad[0].error} 외 ${bad.length - 1}개도 지우거나 고쳐 주세요.` : bad[0].error : "");
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside })
        }, s.hasList ? { "anchor-name": `--${listId}` } : void 0);
      case "control":
        return bundle({ "data-cherrie-part": "control" }, {
          mousedown: (ev, info) => {
            if (inactive(s) || info.targetParts.some((p) => p === "input" || p === "tag-remove")) return;
            ev.preventDefault();
            send({ type: "control-down" });
          }
        });
      case "input": {
        const list = s.hasList;
        const row = list && s.open && s.active >= 0 ? view(s).rows[s.active] : null;
        return bundle({
          value: s.text,
          // 폼 이름은 숨은 값 칸들이 가진다
          name: name ? null : void 0,
          placeholder: s.tags.length ? "" : basePlaceholder || null,
          "aria-describedby": describedBy(s.describedBy, errId, true),
          ...invalidAttrs(bad.length > 0),
          "data-disabled": flag(s.disabled),
          role: list ? "combobox" : void 0,
          autocomplete: list ? "off" : void 0,
          "aria-controls": list ? listId : void 0,
          "aria-expanded": list ? ariaBool(s.open) : void 0,
          "data-expanded": list ? flag(s.open) : void 0,
          "aria-autocomplete": list ? "list" : void 0,
          "aria-haspopup": list ? "listbox" : void 0,
          "aria-activedescendant": list ? row ? optionId(s, row) : null : void 0
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          compositionstart: () => send({ type: "composition", on: true }),
          compositionend: (ev, info) => send({ type: "composition", on: false, value: info.value }),
          keydown: (ev) => {
            if (inactive(s)) return;
            const k = ev.key || "";
            if (!composing(ev)) {
              const rows = list ? view(s).rows : [];
              const listKey = list && (k === "ArrowDown" || k === "ArrowUp" || k === "Enter" && s.open && s.active >= 0 || k === "Escape" && s.open || (k === "Home" || k === "End") && s.open && s.active >= 0 && rows.length > 0);
              const own = k === "Enter" && clean(s.text) || k === "," || k === "Backspace" && s.text === "" && s.tags.length > 0;
              if (listKey || own) ev.preventDefault();
              if (k === "Escape" && list && s.open) ev.stopPropagation();
            }
            send({ type: "key", key: k, composing: composing(ev) });
          },
          paste: (ev, info) => {
            if (inactive(s)) return;
            const text = info.text || "";
            if (!SPLIT.test(text)) return;
            ev.preventDefault();
            send({ type: "paste", text, value: info.value, selection: info.selection });
          }
        });
      }
      case "tags":
        return bundle({ "data-cherrie-part": "tags" }, {}, { display: "contents" });
      case "values":
        return bundle({ hidden: true, "data-cherrie-part": "values" });
      case "error": {
        const b = errorProps(errId, message, true);
        return b && bundle({ ...b.attrs, role: "alert" });
      }
      case "listbox":
        if (!s.hasList) return null;
        return bundle({
          id: listId,
          role: "listbox",
          popover: "manual",
          hidden: false,
          "data-open": flag(s.open),
          "data-cherrie-part": "listbox"
        }, {
          mousedown: (ev) => ev.preventDefault()
        }, { "position-anchor": `--${listId}` });
      case "live":
        if (!s.hasList) return null;
        return bundle({ role: "status", "aria-live": "polite", "data-cherrie-part": "live" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return bundle();
    }
  }
  function children(s, part, send) {
    if (part === "tags") {
      return s.tags.map((t, i) => ({
        tag: "span",
        key: `t:${t.text}`,
        attrs: { "data-cherrie-part": "tag", "aria-invalid": t.error ? "true" : null, "data-invalid": flag(!!t.error) },
        children: [
          { tag: "span", key: "text", attrs: { "data-cherrie-part": "tag-text" }, children: [t.text] },
          {
            tag: "button",
            key: "remove",
            attrs: { type: "button", "data-cherrie-part": "tag-remove", "aria-label": `${t.text} 지우기` },
            on: { mousedown: (ev) => ev.preventDefault(), click: () => send({ type: "remove-click", index: i }) },
            children: [iconSlot("x", "bold")]
          }
        ]
      }));
    }
    if (part === "values") {
      return name ? s.values.map((v) => ({ tag: "input", key: `v:${v}`, attrs: { type: "hidden", name, value: v } })) : [];
    }
    if (part === "error") {
      const bad = s.tags.filter((t) => t.error);
      return errorChildren(s.transient || (bad.length ? bad.length > 1 ? `${bad[0].error} 외 ${bad.length - 1}개도 지우거나 고쳐 주세요.` : bad[0].error : ""));
    }
    if (part === "listbox") {
      if (!s.hasList || !s.open) return [];
      const v = view(s);
      return listboxNodes({
        listId,
        items: v.items,
        query: s.text,
        active: s.active,
        empty: EMPTY_TEXT,
        optionId: (opt) => optionId(s, opt),
        optionKey: (opt) => `o${s.suggestions.indexOf(opt)}`,
        row: (opt) => v.rows.indexOf(opt),
        selected: () => false,
        onPick: (row) => send({ type: "option-click", row }),
        onHover: (row) => send({ type: "option-hover", row })
      });
    }
    return void 0;
  }
  if (o.initial) initial = { ...addMany(initial, String(o.initial).split(","), false, []), transient: "" };
  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    mount: true,
    api: (send, get) => ({
      getValue: () => get().values.slice(),
      setValue: (arr) => send({ type: "set-value", value: arr || [], reset: true }),
      // 더한 개수를 돌려준다(옛 API). 바깥이 값을 쥐면 요청만 하므로 0
      add: (arr) => {
        const n = get().tags.length;
        send({ type: "add", list: Array.isArray(arr) ? arr : [arr] });
        return get().tags.length - n;
      },
      clear: () => send({ type: "clear" }),
      setValidator: (fn) => send({ type: "set-validator", fn }),
      setSuggestions: (list) => send({ type: "set-suggestions", list })
    })
  });
}
