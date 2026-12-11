/* TagInput — 자유 입력 태그(Tokenizer). Enter·쉼표로 태그를 만들고, 붙여 넣은 글은 쉼표·줄바꿈·쌍반점으로 나눈다. DOM 을 모른다.
   옛 행동: src/js/tag-input.js. 뿌리(data-cherrie="tag-input") 안에 칸 틀(control, [data-cherrie-part="control"]) > 입력 칸(input).
   연결 층이 만들어 넣는 것: 태그 자리(tags, 입력 칸 바로 앞. display: contents 라 태그가 칸 틀의 줄에 그대로 선다),
   폼 값 칸 묶음(values, 숨은 input 들), 오류 칸(error, 필드 묶음 끝), 제안이 있으면 목록 상자(listbox)와 알림 칸(live).
   제안 원천은 <select hidden> 의 <option>. 목록 상자의 이동·그리기는 공용 core/listbox.js(navigate·listboxNodes)를 쓴다.
   바뀔 때마다 cherrie-tag-input:change { values: 맞는 태그 글자[], invalid: 틀린 태그 글자[] }. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, VISUALLY_HIDDEN, composing } from "./machine.js";
import { errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";
import { josa, filterOptions } from "./text.js";
import { navigate, listboxNodes } from "./listbox.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./listbox.js").ListOption} Suggestion */

/**
 * @typedef {{ text: string, error: string }} Tag
 * @typedef {{
 *   tags: Tag[],
 *   values: string[],
 *   texts: string[],
 *   transient: string,
 *   text: string,
 *   composing: boolean,
 *   validator: ((text: string) => unknown) | null,
 *   suggestions: Suggestion[],
 *   hasList: boolean,
 *   open: boolean,
 *   active: number,
 *   disabled: boolean, readOnly: boolean,
 *   describedBy: string,
 * }} TagState
 */

/** 제안 하나. 글자 하나(setSuggestions(["a"]))도 받는다 @param {any} raw @returns {Suggestion} */
function toSuggestion(raw) {
  if (typeof raw === "string") return { value: raw, label: raw, icon: "", meta: "", group: "", disabled: false };
  return {
    value: String(raw.value ?? raw.label ?? ""), label: String(raw.label ?? raw.value ?? ""), icon: raw.icon || "", meta: raw.meta || "",
    group: raw.group || "", disabled: !!raw.disabled
  };
}

/**
 * 보이는 제안과 고를 수 있는 행. 이미 태그로 있는 것(대소문자 무시)은 뺀다
 * @param {Suggestion[]} list @param {string} q @param {string[]} have 이미 있는 태그 글자
 */
function suggestView(list, q, have) {
  const taken = new Set(have.map(t => t.toLowerCase()));
  const items = /** @type {Suggestion[]} */ (filterOptions(list, q)).filter(o => !taken.has(o.label.toLowerCase()));
  return { items, rows: items.filter(o => !o.disabled) };
}

/** 결과 수 알림 글자(Combobox·MultiSelect 와 같은 꼴) @param {number} count */
const resultText = count => (count ? `${count}개 결과` : EMPTY_TEXT);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SPLIT = /[,\n;]+/;
const EMPTY_TEXT = "추천할 항목이 없습니다";
/** @param {unknown} t */
const clean = t => String(t == null ? "" : t).replace(/\s+/g, " ").trim();
/** @param {string[]} a @param {string[]} b */
const sameList = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

/**
 * 태그 목록을 바꾸고 두 글자 목록을 다시 센다. values: 맞는 태그(폼 값·change·getValue), texts: 모든 태그(제어 값).
 * 내용이 같으면 앞의 배열을 그대로 쓴다(값이 같으면 상태도 같다)
 * @param {TagState} s
 * @param {Tag[]} tags
 * @returns {TagState}
 */
function withTags(s, tags) {
  const vals = tags.filter(t => !t.error).map(t => t.text);
  const all = tags.map(t => t.text);
  return { ...s, tags, values: sameList(vals, s.values) ? s.values : vals, texts: sameList(all, s.texts) ? s.texts : all };
}

/**
 * 제어 값 value: 칸에 보이는 모든 태그의 글자 배열, 보이는 차례대로. 틀린 태그(검사에 걸린 것)도 들고, 칸에서는 틀림(aria-invalid)으로 보인다.
 * 틀린 태그를 값에서 빼면, 부모가 준 값([“nope”])과 코어의 값([])이 늘 달라 그릴 때마다 다시 맞추게 된다(무한 갱신).
 * 폼 값(숨은 칸)·change 의 values·getValue 는 옛 스크립트처럼 맞는 태그만이다. 계약 변경(0.2 7단계 input)
 */
/** @param {unknown} v @returns {string[]} */
function normalizeValue(v) {
  const arr = v == null ? [] : Array.isArray(v) ? v : [v];
  // 이미 고른 꼴이면 같은 배열(부모가 받은 배열을 그대로 돌려줄 때 === 로 같다)
  if (arr.every(x => typeof x === "string" && x === clean(x) && x)) return /** @type {string[]} */ (arr);
  return arr.map(clean).filter(Boolean);
}

/**
 * 부모가 준 글자 목록대로 태그를 다시 세운다. 차례는 목록을 따르고, 이미 있는 태그(대소문자 무시)는 그 검사 결과를 다시 쓴다.
 * 같은 글자가 두 번이면 앞의 것만(칸이 중복을 받지 않는다). 새 글자는 검사를 거친다
 * @param {Tag[]} tags
 * @param {string[]} values
 * @param {(text: string) => string} check
 * @returns {Tag[]}
 */
function applyValues(tags, values, check) {
  const old = new Map(tags.map(t => [t.text.toLowerCase(), t]));
  const seen = new Set();
  /** @type {Tag[]} */
  const out = [];
  values.forEach(text => {
    const k = text.toLowerCase();
    if (seen.has(k)) return;
    seen.add(k);
    const had = old.get(k);
    out.push(had && had.text === text ? had : { text, error: check(text) });
  });
  return out;
}

/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  value: {
    type: "string[]",
    get: s => s.texts,
    set: v => ({ type: "set-value", value: v }),
    normalize: normalizeValue,
    // 바깥이 값을 쥐면 태그 더하기·지우기는 요청만 한다. 입력 칸 글자·안내·목록은 남기고, 맞는 태그는 앞 값으로 둔다
    keep: (next, prev, fx) => [{ ...next, tags: prev.tags, values: prev.values, texts: prev.texts }, fx.filter(f => !(f.type === "emit" && /:change$/.test(String(f.name))))]
  }
};

/**
 * 명령형 API. add 는 실제로 더한 개수를 돌려준다(바깥이 값을 쥐면 요청만 하므로 0)
 * @typedef {{
 *   getValue: () => string[],
 *   setValue: (values?: readonly string[] | null) => void,
 *   add: (tags: string | readonly string[]) => number,
 *   clear: () => void,
 *   setValidator: (fn: ((text: string) => unknown) | null) => void,
 *   setSuggestions: (list?: ReadonlyArray<string | { value?: string, label?: string, icon?: string, meta?: string, group?: string, disabled?: boolean }>) => void,
 * }} TagInputApi
 */
/**
 * 사건(cherrie-tag-input:<사건>)과 detail. values 는 맞는 태그, invalid 는 검사에 걸린 태그
 * @typedef {{ change: { values: string[], invalid: string[] } }} TagInputEvents
 */

/** @type {import("./contract").ComponentSpec<TagInputApi, TagInputEvents>} */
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
    validate: { attr: "data-validate", propType: '"email"' },
    pattern: { attr: "data-pattern" },
    invalidText: { attr: "data-invalid-text" },
    initial: { attr: "data-initial" },
    name: { any: [{ attr: "data-name" }, { part: "input", attr: "name" }] },
    placeholder: { part: "input", attr: "placeholder" },
    describedBy: { part: "input", attr: "aria-describedby" }
  },
  controls: CONTROLS,
  create: init => createTagInput(init)
};

/** @param {MachineInit} init */
export function createTagInput(init) {
  const o = init.options;
  const base = init.ids.input || idFor(init, "ti");
  const errId = `${base}-err`;
  const listId = `${base}-list`;
  const max = Math.max(0, Math.floor(Number(o.max) || 0));
  const kind = /** @type {string} */ (o.validate || "");
  /** @type {RegExp | null} */
  let pattern = null;
  try { pattern = o.pattern ? new RegExp(/** @type {string} */ (o.pattern)) : null; } catch { pattern = null; }
  const invalidText = /** @type {string} */ (o.invalidText || "");
  const name = /** @type {string} */ (o.name || "");
  // 처음 자리표시 글자. 태그가 있으면 비우고, 다 지우면 되살린다(코어가 바꾼 값을 다시 읽지 않게 처음 것만 쓴다)
  const basePlaceholder = /** @type {string} */ (o.placeholder || "");
  const suggestions = (init.items.sourceOption || []).map(toSuggestion);

  /** @type {TagState} */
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
    describedBy: /** @type {string} */ (o.describedBy || "")
  };

  /** @param {TagState} s */
  const inactive = s => s.disabled || s.readOnly;

  /** @param {TagState} s @param {string} text @returns {string} */
  function check(s, text) {
    if (s.validator) { const c = s.validator(text); if (c) return String(c); }
    if (kind === "email" && !EMAIL.test(text)) return invalidText || `“${text}”${josa(text, "은/는")} 이메일 주소 형식이 아닙니다. name@example.com 처럼 입력해 주세요.`;
    if (pattern && !pattern.test(text)) return invalidText || `“${text}”${josa(text, "은/는")} 형식이 맞지 않습니다. 다시 확인해 주세요.`;
    return "";
  }

  /** @param {TagState} s @param {Effect[]} fx */
  function changed(s, fx) {
    fx.push(/** @satisfies {import("./contract").Emit<TagInputEvents, "change">} */ ({
      type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`,
      detail: { values: s.values, invalid: s.tags.filter(t => t.error).map(t => t.text) }
    }));
    return s;
  }

  /** 글 조각 여럿을 태그로. 중복·상한에 걸린 조각은 건너뛰고 안내(흔들림)만 남긴다 */
  /** @param {TagState} s @param {unknown[]} parts @param {boolean} fromList @param {Effect[]} fx */
  function addMany(s, parts, fromList, fx) {
    let skipped = "";
    let tags = s.tags;
    parts.forEach(raw => {
      const text = clean(raw);
      if (!text) return;
      if (tags.some(t => t.text.toLowerCase() === text.toLowerCase())) { skipped = `“${text}”${josa(text, "은/는")} 이미 추가했습니다.`; return; }
      if (max && tags.length >= max) { skipped = `최대 ${max}개까지 추가할 수 있습니다.`; return; }
      tags = tags.concat([{ text, error: fromList ? "" : check(s, text) }]);
    });
    if (skipped) fx.push({ type: "replay", target: ref("control"), attr: "data-shake" });
    const next = { ...withTags(s, tags), transient: skipped };
    return tags !== s.tags ? changed(next, fx) : next;
  }

  /** @param {TagState} s @param {number} i @param {Effect[]} fx */
  function removeAt(s, i, fx) {
    const t = s.tags[i];
    if (!t) return s;
    let next = changed({ ...withTags(s, s.tags.filter((_, k) => k !== i)), transient: "" }, fx);
    if (next.open) next = rerender(next, fx);
    if (next.hasList) fx.push({ type: "announce", target: ref("live"), text: `${t.text} 지움` });
    return next;
  }

  /* ── 제안 목록 ── */
  /** @param {TagState} s */
  const view = s => suggestView(s.suggestions, s.text, s.tags.map(t => t.text));
  /** 옵션 id(aria-activedescendant 와 스크롤 대상). 차례는 제안 원천의 차례다 @param {TagState} s @param {Suggestion} opt */
  const optionId = (s, opt) => `${listId}-o${s.suggestions.indexOf(opt)}`;

  /** 목록을 다시 그린 것으로 친다: 강조를 지우고 결과 수를 알린다(옛 목록 상자의 render) */
  /** @param {TagState} s @param {Effect[]} fx @returns {TagState} */
  function rerender(s, fx) {
    if (!s.open) return s;
    fx.push({ type: "announce", target: ref("live"), text: resultText(view(s).items.length) });
    return s.active === -1 ? s : { ...s, active: -1 };
  }

  /** @param {TagState} s @param {Effect[]} fx */
  function openList(s, fx) {
    if (!s.hasList || s.open) return s;
    const next = rerender({ ...s, open: true }, fx);
    fx.push({ type: "show-popover", target: ref("listbox") });
    fx.push({ type: "position", target: ref("listbox"), anchor: ref("root") });
    return next;
  }

  /** @param {TagState} s @param {Effect[]} fx */
  function closeList(s, fx) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("listbox") });
    return { ...s, open: false, active: -1 };
  }

  /** @param {TagState} s @param {number} i @param {Effect[]} fx @param {boolean} [scroll] */
  function setActive(s, i, fx, scroll) {
    const rows = view(s).rows;
    const next = i < 0 || !rows[i] ? -1 : i;
    if (next >= 0 && scroll !== false) {
      fx.push({ type: "scroll-into-view", target: ref("option", optionId(s, rows[next])), container: ref("listbox"), margin: 4 });
    }
    return next === s.active ? s : { ...s, active: next };
  }

  /** @param {TagState} s @param {number} i @param {Effect[]} fx */
  function choose(s, i, fx) {
    const row = view(s).rows[i];
    if (!row) return s;
    return rerender(addMany({ ...s, text: "" }, [row.label], true, fx), fx);
  }

  /** 입력 칸의 글자를 받는다. 조합 중이 아니면 쉼표 앞 조각을 태그로 만들고, 제안 목록을 여닫는다 */
  /** @param {TagState} s @param {string} value @param {Effect[]} fx */
  function takeText(s, value, fx) {
    let next = { ...s, text: value, transient: "" };
    if (value.includes(",") && !next.composing) {
      const parts = value.split(SPLIT);
      const rest = /** @type {string} */ (parts.pop());
      next = { ...addMany(next, parts, false, fx), text: rest };
    }
    if (!next.hasList) return next;
    if (next.text.trim()) return next.open ? rerender(next, fx) : openList(next, fx);
    return closeList(next, fx);
  }

  /** @param {TagState} s @param {Effect[]} fx */
  function commit(s, fx) {
    if (!clean(s.text)) return s.text ? { ...s, text: "" } : s;
    return { ...addMany(s, [s.text], false, fx), text: "" };
  }

  /** @param {TagState} s @param {MachineEvent} e @param {Effect[]} fx @returns {TagState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount":
        // 처음 태그(data-initial)를 넣고 처음 change 를 낸다(옛 스크립트가 붙을 때 낸 것과 같다)
        return changed(s, fx);
      case "input":
        if (inactive(s)) return s;
        return takeText(s, /** @type {string} */ (e.value ?? ""), fx);
      case "composition":
        if (e.on) return s.composing ? s : { ...s, composing: true };
        // 조합이 끝나면 그 글자로 다시 한 번 받는다(옛 compositionend → onInput)
        return inactive(s) ? { ...s, composing: false } : takeText({ ...s, composing: false }, /** @type {string} */ (e.value ?? s.text), fx);
      case "key": {
        if (inactive(s)) return s;
        const k = e.key;
        // 목록 상자가 먼저(옛 lb.keydown). 조합 중 키는 목록도 태그도 건드리지 않는다
        if (e.composing) return s;
        if (s.hasList) {
          const rows = view(s).rows;
          if (k === "ArrowDown" || k === "ArrowUp") {
            if (!s.open) {
              const opened = openList(s, fx);
              return setActive(opened, k === "ArrowDown" ? 0 : view(opened).rows.length - 1, fx);
            }
            if (!rows.length) return s;
            return setActive(s, /** @type {number} */ (navigate(k, s.active, rows.length)), fx);
          }
          if (k === "Enter" && s.open && s.active >= 0) return choose(s, s.active, fx);
          if (k === "Escape" && s.open) return closeList(s, fx);
          if ((k === "Home" || k === "End") && s.open && s.active >= 0) return setActive(s, /** @type {number} */ (navigate(k, s.active, rows.length)), fx);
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
        // 나눔 글자가 든 글만 받는다. 칸 글자의 고른 구간을 붙인 글로 바꾼 뒤 나눈다(옛 스크립트와 같다). 구간을 모르면 끝에 붙인다
        const cur = typeof e.value === "string" ? e.value : s.text;
        const sel = /** @type {[number, number] | undefined} */ (e.selection);
        const [a, b] = sel ? sel : [cur.length, cur.length];
        const parts = (cur.slice(0, a) + /** @type {string} */ (e.text) + cur.slice(b)).split(SPLIT);
        const rest = /** @type {string} */ (parts.pop());
        return { ...addMany({ ...s, transient: "" }, parts, false, fx), text: rest };
      }
      case "remove-click":
        if (inactive(s)) return s;
        fx.push({ type: "focus", target: ref("input") });
        return removeAt(s, /** @type {number} */ (e.index), fx);
      case "control-down":
        fx.push({ type: "focus", target: ref("input") });
        return s;
      case "focusout": {
        if (e.inside) return s;
        const next = closeList(s, fx);
        return clean(next.text) && !inactive(next) ? commit(next, fx) : next;
      }
      case "option-click":
        return choose(s, /** @type {number} */ (e.row), fx);
      case "option-hover":
        return e.row === s.active ? s : setActive(s, /** @type {number} */ (e.row), fx, false);
      case "add":
        return addMany(s, /** @type {string[]} */ (e.list), false, fx);
      case "set-value": {
        const vals = normalizeValue(e.value);
        // 같은 값(차례까지)이면 같은 상태다. 바깥이 같은 값을 다시 줘도 다시 그리거나 알리지 않는다
        if (!e.reset && sameList(vals, s.texts)) return s;
        if (e.reset && sameList(vals, s.values) && s.values.length === s.texts.length) return s;
        // 옛 setValue: 처음부터 다시 넣는다(검사를 거친다). 안내는 지운다
        if (e.reset) return changed({ ...addMany({ ...withTags(s, []), transient: "" }, vals, false, []), transient: "" }, fx);
        return changed(withTags(s, applyValues(s.tags, vals, t => check(s, t))), fx);
      }
      case "clear":
        return changed({ ...withTags(s, []), transient: "" }, fx);
      case "set-validator": {
        const next = { ...s, validator: /** @type {any} */ (e.fn) || null };
        return changed(withTags(next, next.tags.map(t => ({ text: t.text, error: check(next, t.text) }))), fx);
      }
      case "set-suggestions": {
        const list = /** @type {any[]} */ (e.list || []).map(toSuggestion);
        const next = { ...s, suggestions: list };
        return next.open ? rerender(next, fx) : next;
      }
      case "$items": {
        if (e.part !== "sourceOption") return s;
        // 제안 원천(<select> 의 option)은 연결 층이 붙은 뒤에 읽어 줄 수도 있다(React 는 처음 그린 다음 $items 로 준다).
        // 그래서 목록 상자가 있는지(hasList)는 처음 항목만이 아니라 원천에서 처음 항목을 받은 때에도 정한다
        const items = /** @type {any[]} */ (e.items);
        const next = { ...s, suggestions: items.map(toSuggestion), hasList: s.hasList || items.length > 0 };
        return next.open ? rerender(next, fx) : next;
      }
      case "$options": {
        const n = /** @type {any} */ (e.options);
        return { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, describedBy: n.describedBy || "" };
      }
      default:
        return s;
    }
  }

  /** @param {TagState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send @returns {PropBundle | null} */
  function props(s, part, key, send) {
    const bad = s.tags.filter(t => t.error);
    const message = s.transient || (bad.length ? (bad.length > 1 ? `${bad[0].error} 외 ${bad.length - 1}개도 지우거나 고쳐 주세요.` : bad[0].error) : "");
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside })
        }, s.hasList ? { "anchor-name": `--${listId}` } : undefined);
      case "control":
        return bundle({ "data-cherrie-part": "control" }, {
          mousedown: (ev, info) => {
            // 칸 틀의 빈 곳(태그 글자 포함)을 누르면 입력 칸에 초점. 입력 칸과 지우기 단추는 그쪽이 맡는다
            if (inactive(s) || info.targetParts.some(p => p === "input" || p === "tag-remove")) return;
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
          name: name ? null : undefined,
          placeholder: s.tags.length ? "" : (basePlaceholder || null),
          "aria-describedby": describedBy(s.describedBy, errId, true),
          ...invalidAttrs(bad.length > 0),
          "data-disabled": flag(s.disabled),
          role: list ? "combobox" : undefined,
          autocomplete: list ? "off" : undefined,
          "aria-controls": list ? listId : undefined,
          "aria-expanded": list ? ariaBool(s.open) : undefined,
          "data-expanded": list ? flag(s.open) : undefined,
          "aria-autocomplete": list ? "list" : undefined,
          "aria-haspopup": list ? "listbox" : undefined,
          "aria-activedescendant": list ? (row ? optionId(s, row) : null) : undefined
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          compositionstart: () => send({ type: "composition", on: true }),
          compositionend: (ev, info) => send({ type: "composition", on: false, value: info.value }),
          keydown: ev => {
            if (inactive(s)) return;
            // 한글 조합 중에는 키를 넘긴다(machine.js composing)
            const k = ev.key || "";
            if (!composing(ev)) {
              const rows = list ? view(s).rows : [];
              const listKey = list && (k === "ArrowDown" || k === "ArrowUp" ||
                (k === "Enter" && s.open && s.active >= 0) ||
                (k === "Escape" && s.open) ||
                ((k === "Home" || k === "End") && s.open && s.active >= 0 && rows.length > 0));
              const own = (k === "Enter" && clean(s.text)) || k === "," || (k === "Backspace" && s.text === "" && s.tags.length > 0);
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
        // 태그가 칸 틀의 줄(flex-wrap)에 그대로 서게 자리 상자는 상자를 만들지 않는다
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
          mousedown: ev => ev.preventDefault()
        }, { "position-anchor": `--${listId}` });
      case "live":
        if (!s.hasList) return null;
        return bundle({ role: "status", "aria-live": "polite", "data-cherrie-part": "live" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return bundle();
    }
  }

  /** @param {TagState} s @param {string} part @param {(e: MachineEvent) => void} send @returns {Array<VNode | string> | undefined} */
  function children(s, part, send) {
    if (part === "tags") {
      return s.tags.map((t, i) => ({
        tag: "span",
        key: `t:${t.text}`,
        attrs: { "data-cherrie-part": "tag", "aria-invalid": t.error ? "true" : null, "data-invalid": flag(!!t.error) },
        children: [
          { tag: "span", key: "text", attrs: { "data-cherrie-part": "tag-text" }, children: [t.text] },
          {
            tag: "button", key: "remove",
            attrs: { type: "button", "data-cherrie-part": "tag-remove", "aria-label": `${t.text} 지우기` },
            on: { mousedown: ev => ev.preventDefault(), click: () => send({ type: "remove-click", index: i }) },
            children: [iconSlot("x", "bold")]
          }
        ]
      }));
    }
    if (part === "values") {
      return name ? s.values.map(v => ({ tag: "input", key: `v:${v}`, attrs: { type: "hidden", name, value: v } })) : [];
    }
    if (part === "error") {
      const bad = s.tags.filter(t => t.error);
      return errorChildren(s.transient || (bad.length ? (bad.length > 1 ? `${bad[0].error} 외 ${bad.length - 1}개도 지우거나 고쳐 주세요.` : bad[0].error) : ""));
    }
    if (part === "listbox") {
      if (!s.hasList || !s.open) return [];
      const v = view(s);
      // 고른 표시는 없다(고르면 태그가 되고 목록에서 빠진다). 결과가 없으면 상태 행
      return listboxNodes({
        listId, items: v.items, query: s.text, active: s.active, empty: EMPTY_TEXT,
        optionId: opt => optionId(s, opt), optionKey: opt => `o${s.suggestions.indexOf(opt)}`,
        row: opt => v.rows.indexOf(opt), selected: () => false,
        onPick: row => send({ type: "option-click", row }), onHover: row => send({ type: "option-hover", row })
      });
    }
    return undefined;
  }

  // 처음 태그: data-initial="a,b,c"(옛 스크립트처럼 검사를 거친다)
  if (o.initial) initial = { ...addMany(initial, String(o.initial).split(","), false, []), transient: "" };

  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    mount: true,
    /** @param {(e: MachineEvent) => void} send @param {() => TagState} get */
    api: (send, get) => /** @satisfies {TagInputApi} */ ({
      getValue: () => get().values.slice(),
      setValue: (/** @type {readonly string[] | null | undefined} */ arr) => send({ type: "set-value", value: arr || [], reset: true }),
      // 더한 개수를 돌려준다(옛 API). 바깥이 값을 쥐면 요청만 하므로 0
      add: (/** @type {string | readonly string[]} */ arr) => { const n = get().tags.length; send({ type: "add", list: Array.isArray(arr) ? arr : [arr] }); return get().tags.length - n; },
      clear: () => send({ type: "clear" }),
      setValidator: (/** @type {((text: string) => unknown) | null} */ fn) => send({ type: "set-validator", fn }),
      setSuggestions: (/** @type {ReadonlyArray<string | { value?: string; label?: string; icon?: string; meta?: string; group?: string; disabled?: boolean; }> | undefined} */ list) => send({ type: "set-suggestions", list })
    })
  });
}
