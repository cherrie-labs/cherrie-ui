/* TimeInput — 시각 칸. 직접 입력(14:30 · 오후 2:30)하거나 간격 목록에서 고른다. 폼 값은 HH:MM 이다. DOM 을 모른다.
   옛 행동: src/js/time-input.js.
   뿌리(data-cherrie="time-input", 필드 묶음) 안에 이름표(label)와 칸 틀(data-cherrie-part="box") 안의 입력 칸이 있다.
   연결 층이 숨은 값 칸(뿌리 끝), 목록 단추와 목록 상자(칸 틀 끝), 오류 칸(뿌리 끝)을 만들어 넣는다.
   목록 상자는 popover(manual)로 최상위 층에 뜨고 칸 틀에 anchor 로 붙는다. 초점은 늘 입력 칸에 있고 강조는 aria-activedescendant 다.
   옛 스크립트는 칸 틀을 스스로 만들어 입력 칸을 감쌌다. 헤드리스는 작성자의 요소를 옮기지 않으므로 마크업에 칸 틀을 쓴다. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, composing } from "./machine.js";
import { parseHHMM, parseTimeText, formatTime, toHHMM, toDateValue } from "./date.js";
import { ERROR_PART, errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */

/**
 * @typedef {{
 *   disabled: boolean, readOnly: boolean, required: boolean,
 *   hour12: boolean, step: number, min: string, max: string,
 *   name: string, label: string, now: unknown, described: string,
 *   value: string, text: string, error: string, errorMade: boolean, touched: boolean,
 *   open: boolean, active: number,
 * }} TimeState
 */

const REQUIRED_MSG = "시각을 입력해 주세요.";

/** 옛 hour12 표시: 속성이 있고 "false" 가 아니면 12시간 */
const on12 = (/** @type {unknown} */ v) => v !== undefined && v !== null && v !== false && v !== "false";
const stepOf = (/** @type {unknown} */ v) => { const n = parseInt(String(v ?? ""), 10); return n > 0 && n <= 120 ? n : 30; };

const show = (/** @type {TimeState} */ s, /** @type {string} */ hhmm) => { const t = parseHHMM(hhmm); return t ? formatTime(t, s.hour12) : ""; };
const toMin = (/** @type {string} */ hhmm) => { const t = /** @type {{h:number,m:number}} */ (parseHHMM(hhmm)); return t.h * 60 + t.m; };

/** 범위 밖이면 그 문장 @param {TimeState} s @param {string} hhmm */
function problem(s, hhmm) {
  if ((s.min && hhmm < s.min) || (s.max && hhmm > s.max)) {
    if (s.min && s.max) return `${show(s, s.min)}부터 ${show(s, s.max)}까지 고를 수 있습니다.`;
    return s.min ? `${show(s, s.min)}부터 고를 수 있습니다.` : `${show(s, s.max)}까지 고를 수 있습니다.`;
  }
  return "";
}

/** 목록의 시각들(분 단위 m, HH:MM, 보이는 글자) @param {TimeState} s */
function slots(s) {
  const from = s.min && parseHHMM(s.min) ? toMin(s.min) : 0;
  const to = s.max && parseHHMM(s.max) ? toMin(s.max) : 24 * 60 - 1;
  /** @type {Array<{ m: number, hhmm: string, label: string }>} */
  const out = [];
  for (let m = Math.ceil(from / s.step) * s.step; m <= to; m += s.step) {
    const t = { h: Math.floor(m / 60), m: m % 60 };
    out.push({ m, hhmm: toHHMM(t.h, t.m), label: formatTime(t, s.hour12) });
  }
  return out;
}

/** 이 시각 이상인 첫 칸(없으면 마지막) @param {TimeState} s @param {string} hhmm */
function nearest(s, hhmm) {
  const list = slots(s);
  if (!hhmm || !list.length) return -1;
  const i = list.findIndex(o => o.hhmm >= hhmm);
  return i < 0 ? list.length - 1 : i;
}

/** 확정(옛 commit): 글자를 읽어 값을 정하거나 오류를 둔다. 이벤트를 낼지(notify)와 새 상태를 돌려준다. 효과는 없다(처리기가 미리 견줄 수 있게) */
/** @param {TimeState} s */
function settle(s) {
  const r = parseTimeText(s.text);
  if ("empty" in r) {
    const next = { ...s, value: "", text: "", error: "" };
    const req = s.touched && s.required ? REQUIRED_MSG : "";
    return { next: { ...next, error: req }, notify: s.value !== "" };
  }
  if ("error" in r) {
    const msg = r.error === "invalid" ? "없는 시각입니다. 시는 0~23, 분은 0~59로 입력해 주세요." : "시각 형식이 맞지 않습니다. 14:30 또는 오후 2:30 꼴로 입력해 주세요.";
    return { next: { ...s, value: "", error: msg }, notify: s.value !== "" };
  }
  const hhmm = toHHMM(r.h, r.m);
  const msg = problem(s, hhmm);
  if (msg) return { next: { ...s, value: "", error: msg }, notify: s.value !== "" };
  return { next: { ...s, value: hhmm, text: show(s, hhmm), error: "" }, notify: hhmm !== s.value };
}

/**
 * 제어 값. value 는 HH:MM 글자. null·undefined·못 읽는 글자는 「값 없음」("")
 * 바깥이 제어하는 동안 확정·고르기는 요청만 하고, 값과 바뀐다는 알림(change)은 되돌린다. 목록 닫기·오류 문장은 남긴다
 */
/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  value: {
    type: "string",
    get: s => s.value,
    set: v => ({ type: "set-value", value: v }),
    normalize: v => (v != null && parseHHMM(String(v)) ? String(v) : ""),
    keep: (next, prev, fx) => [
      { ...next, value: prev.value, text: next.error ? next.text : show(next, prev.value) },
      fx.filter(f => !(f.type === "emit" && /change$/.test(f.name)))
    ]
  }
};

/**
 * 명령형 API
 * @typedef {{
 *   getValue: () => string,
 *   setValue: (hhmm: string | null) => void,
 *   setOptions: (patch: { min?: string | null, max?: string | null, step?: number | string, hour12?: boolean }) => void,
 *   open: () => void,
 *   close: () => void,
 *   validate: () => boolean,
 * }} TimeInputApi
 */
/**
 * 사건(cherrie-time-input:<사건>)과 detail
 * @typedef {{ change: { value: string } }} TimeInputEvents
 */

/** @type {import("./contract").ComponentSpec<TimeInputApi, TimeInputEvents>} */
export const timeInput = {
  name: "time-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    label: { find: [{ native: "label" }], tag: "label" },
    box: { tag: "div" },
    input: { find: [{ role: ["combobox"] }, { native: "input:not([type=hidden])" }], tag: "input" },
    toggle: { generate: { tag: "button", near: "box", where: "append" } },
    pop: { generate: { tag: "div", near: "box", where: "append" } },
    hidden: { find: [{ native: "input[type=hidden]" }], generate: { tag: "input", near: "root", where: "append" } },
    error: ERROR_PART
  },
  options: {
    name: { attr: "data-name" },
    inputName: { part: "input", attr: "name" },
    value: { attr: "data-value" },
    inputValue: { part: "input", prop: "value" },
    step: { attr: "data-step" },
    min: { attr: "data-min" },
    max: { attr: "data-max" },
    hour12: { attr: "data-hour12" },
    required: { any: [{ part: "input", prop: "required" }, { attr: "data-required", present: true }] },
    disabled: { part: "input", prop: "disabled" },
    readOnly: { part: "input", prop: "readOnly" },
    described: { part: "input", attr: "aria-describedby" },
    label: { part: "label", text: true },
    now: { ancestor: "html", attr: "data-cherrie-now" }
  },
  controls: CONTROLS,
  create: init => createTimeInput(init)
};

/** @param {MachineInit} init */
export function createTimeInput(init) {
  const o = init.options;
  const listId = idFor(init, "time-list");
  const anchor = `--${idFor(init, "anchor")}`;
  const errId = idFor(init, "time-err");
  const optionId = (/** @type {{ m: number }} */ slot) => `${listId}-${slot.m}`;

  /** @type {TimeState} */
  const base = {
    disabled: !!o.disabled, readOnly: !!o.readOnly, required: !!o.required,
    hour12: on12(o.hour12), step: stepOf(o.step), min: String(o.min || ""), max: String(o.max || ""),
    name: String(o.name || o.inputName || ""), label: String(o.label || ""), now: o.now, described: String(o.described || ""),
    value: "", text: "", error: "", errorMade: false, touched: false,
    open: false, active: -1
  };
  const typed = String(o.inputValue || "");
  const r0 = parseTimeText(String(o.value || typed));
  let value = "";
  if ("h" in r0 && !problem(base, toHHMM(r0.h, r0.m))) value = toHHMM(r0.h, r0.m);
  // 못 읽은 글자(잘못 친 시각)는 지우지 않고 둔다. DateInput 과 같다
  /** @type {TimeState} */
  const initial = { ...base, value, text: value || !typed ? show(base, value) : typed };

  const inactive = (/** @type {TimeState} */ s) => s.disabled || s.readOnly;

  /** @param {Effect[]} fx @param {string} value */
  function emitChange(fx, value) {
    fx.push({ type: "emit", target: ref("hidden"), name: "change", native: true });
    fx.push(/** @satisfies {import("./contract").Emit<TimeInputEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value } }));
  }

  /**
   * 오류 문장을 바꾼다. 새로 보일 때 칸 틀을 흔든다. 같은 문장을 입력 칸의 setCustomValidity 에도 건다
   * @param {TimeState} prev @param {TimeState} next @param {Effect[]} fx
   */
  function withError(prev, next, fx) {
    if (next.error === prev.error && prev.errorMade === next.errorMade) return next;
    fx.push({ type: "validity", target: ref("input"), message: next.error });
    if (next.error && !prev.error) fx.push({ type: "replay", target: ref("box"), attr: "data-shake" });
    return next.error ? { ...next, errorMade: true } : next;
  }

  /** @param {TimeState} s @param {Effect[]} fx */
  function commit(s, fx) {
    const { next, notify } = settle(s);
    const done = withError(s, next, fx);
    if (notify) emitChange(fx, done.value);
    return done;
  }

  /** 값을 정한다(옛 set). 오류를 지운다 @param {TimeState} s @param {string} hhmm @param {boolean} notify @param {Effect[]} fx */
  function set(s, hhmm, notify, fx) {
    const next = withError(s, { ...s, value: hhmm, text: show(s, hhmm), error: "" }, fx);
    if (notify && hhmm !== s.value) emitChange(fx, hhmm);
    return next;
  }

  /** @param {TimeState} s @param {number} i @param {boolean} scroll @param {Effect[]} fx */
  function setActive(s, i, scroll, fx) {
    const list = slots(s);
    const next = i < 0 || !list[i] ? -1 : i;
    if (next >= 0 && scroll) fx.push({ type: "scroll-into-view", target: ref("pop", optionId(list[next])), container: ref("pop", listId) });
    return next === s.active ? s : { ...s, active: next };
  }

  /** @param {TimeState} s */
  function nowHHMM(s) {
    const n = toDateValue(s.now) || new Date();
    return toHHMM(n.getHours(), n.getMinutes());
  }

  /** @param {TimeState} s @param {Effect[]} fx */
  function open(s, fx) {
    if (s.open) return s;
    const i = nearest(s, s.value || nowHHMM(s));
    fx.push({ type: "show-popover", target: ref("pop") });
    fx.push({ type: "position", target: ref("pop"), anchor: ref("box") });
    const list = slots(s);
    if (i >= 0) fx.push({ type: "scroll-into-view", target: ref("pop", optionId(list[i])), container: ref("pop", listId), block: "center" });
    return { ...s, open: true, active: i };
  }

  /** @param {TimeState} s @param {Effect[]} fx @param {boolean} focus */
  function close(s, fx, focus) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("pop") });
    if (focus) fx.push({ type: "focus", target: ref("input") });
    return { ...s, open: false, active: -1 };
  }

  /** @param {TimeState} s @param {number} i @param {Effect[]} fx */
  function pick(s, i, fx) {
    const slot = slots(s)[i];
    if (!slot) return s;
    return close(set(s, slot.hhmm, true, fx), fx, true);
  }

  /** @param {TimeState} s @param {number} delta @param {Effect[]} fx */
  function move(s, delta, fx) {
    const n = slots(s).length;
    if (!n) return s;
    return setActive(s, Math.max(0, Math.min(n - 1, s.active + delta)), true, fx);
  }

  /** @param {TimeState} s @param {MachineEvent} e @param {Effect[]} fx @returns {TimeState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "input": {
        let next = { ...s, text: String(e.value ?? "") };
        const r = parseTimeText(next.text);
        if (next.error && "h" in r && !problem(s, toHHMM(r.h, r.m))) next = withError(next, { ...next, error: "" }, fx);
        if (next.open && "h" in r) next = setActive(next, nearest(next, toHHMM(r.h, r.m)), true, fx);
        return next;
      }
      case "commit":
        return commit(s, fx);
      case "key": {
        if (inactive(s) || e.composing) return s;
        const k = e.key;
        if (k === "ArrowDown" || k === "ArrowUp") return s.open ? move(s, k === "ArrowDown" ? 1 : -1, fx) : open(s, fx);
        if (k === "Enter") return s.open && s.active >= 0 ? pick(s, s.active, fx) : commit(s, fx);
        if ((k === "PageDown" || k === "PageUp") && s.open) return move(s, k === "PageDown" ? 4 : -4, fx);
        if (k === "Escape" && s.open) return close(s, fx, true);
        return s;
      }
      case "input-click":
        return inactive(s) || s.open ? s : open(s, fx);
      case "toggle-click":
        if (inactive(s)) return s;
        if (s.open) return close(s, fx, true);
        fx.push({ type: "focus", target: ref("input") });
        return open(s, fx);
      case "option-click":
        return pick(s, /** @type {number} */ (e.index), fx);
      case "focusin":
        return s.touched ? s : { ...s, touched: true };
      case "focusout": {
        if (e.inside) return s;
        if (s.open) return close(s, fx, false);
        if (s.touched && s.value === "" && s.text.trim() === "" && s.required) return withError(s, { ...s, error: REQUIRED_MSG }, fx);
        return s;
      }
      case "set-value": {
        const v = e.value != null && parseHHMM(String(e.value)) ? String(e.value) : "";
        if (v === s.value && s.text === show(s, v) && !s.error) return s;
        return set(s, v, false, fx);
      }
      case "set-options": {
        const p = /** @type {any} */ (e.patch) || {};
        let next = { ...s };
        if ("min" in p) next.min = p.min ? String(p.min) : "";
        if ("max" in p) next.max = p.max ? String(p.max) : "";
        if ("step" in p) next.step = stepOf(p.step);
        if ("hour12" in p) next.hour12 = !!p.hour12;
        return { ...next, text: show(next, next.value) };
      }
      case "open":
        return inactive(s) ? s : open(s, fx);
      case "close":
        return close(s, fx, false);
      case "$options": {
        const n = /** @type {any} */ (e.options);
        let next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, required: !!n.required, described: String(n.described || ""), label: String(n.label || ""), now: n.now };
        if (inactive(next) && next.open) next = close(next, fx, false);
        return next;
      }
      default:
        return s;
    }
  }

  /** @param {TimeState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          focusin: () => send({ type: "focusin" }),
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside })
        });
      case "box":
        return bundle({ "data-cherrie-part": "box" }, {}, { "anchor-name": anchor });
      case "input": {
        const list = s.open ? slots(s) : [];
        const act = s.active >= 0 ? list[s.active] : null;
        return bundle({
          type: "text",
          autocomplete: "off",
          spellcheck: "false",
          role: "combobox",
          "aria-autocomplete": "none",
          "aria-haspopup": "listbox",
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open),
          "aria-controls": listId,
          "aria-activedescendant": act ? optionId(act) : null,
          // 폼 이름은 숨은 값 칸이 가진다
          name: null,
          value: s.text,
          ...invalidAttrs(!!s.error),
          "aria-describedby": describedBy(s.described, errId, !!s.error),
          "data-disabled": flag(s.disabled)
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          change: () => send({ type: "commit" }),
          keydown: ev => {
            // 한글 조합 중에는 넘긴다(machine.js composing)
            if (inactive(s) || composing(ev)) return;
            const k = ev.key;
            if (k === "ArrowDown" || k === "ArrowUp") ev.preventDefault();
            else if (k === "Enter") {
              if (s.open && s.active >= 0) ev.preventDefault();
              else {
                // 확정해서 글자가 바뀌거나 틀리면 폼 제출을 막는다(옛 스크립트와 같다)
                const { next } = settle(s);
                if (next.text !== s.text || next.error) ev.preventDefault();
              }
            } else if ((k === "PageDown" || k === "PageUp") && s.open) ev.preventDefault();
            else if (k === "Escape" && s.open) { ev.preventDefault(); ev.stopPropagation(); }
            send({ type: "key", key: k, composing: composing(ev) });
          },
          click: () => send({ type: "input-click" })
        });
      }
      case "hidden":
        return bundle({ type: "hidden", name: s.name || undefined, value: s.value });
      case "toggle":
        return bundle({
          type: "button", tabindex: "-1", "aria-label": "시각 목록 열기", disabled: flag(inactive(s)), "data-cherrie-part": "toggle"
        }, {
          mousedown: ev => ev.preventDefault(),
          click: () => send({ type: "toggle-click" })
        });
      case "pop":
        return bundle({ popover: "manual", "data-open": flag(s.open), "data-cherrie-part": "pop" }, {}, { "position-anchor": anchor });
      case "error":
        return errorProps(errId, s.error, s.errorMade);
      default:
        return bundle();
    }
  }

  /** @param {TimeState} s @param {string} part @param {(e: MachineEvent) => void} send */
  function children(s, part, send) {
    if (part === "toggle") return [iconSlot("clock")];
    if (part === "error") return errorChildren(s.error);
    if (part !== "pop") return undefined;
    const name = `${s.label ? `${s.label.replace(/\(선택\)/, "").trim()} ` : ""}시각 목록`;
    const list = s.open ? slots(s) : [];
    return [{
      tag: "ul",
      key: "list",
      attrs: { id: listId, role: "listbox", "aria-label": name, "data-cherrie-part": "list" },
      // 목록을 눌러도 입력 칸의 초점을 지킨다
      on: { mousedown: (/** @type {import("./contract").NeutralEvent} */ ev) => ev.preventDefault() },
      children: list.map((slot, i) => ({
        tag: "li",
        key: slot.hhmm,
        attrs: {
          id: optionId(slot), role: "option", "data-cherrie-part": "option", "data-value": slot.hhmm,
          "aria-selected": ariaBool(slot.hhmm === s.value), "data-selected": flag(slot.hhmm === s.value),
          "data-highlighted": flag(i === s.active)
        },
        on: { click: () => send({ type: "option-click", index: i }) },
        children: [slot.label]
      }))
    }];
  }

  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    /** @param {(e: MachineEvent) => void} send @param {() => TimeState} get */
    api: (send, get) => /** @satisfies {TimeInputApi} */ ({
      getValue: () => get().value,
      setValue: (/** @type {string | null} */ hhmm) => send({ type: "set-value", value: hhmm }),
      setOptions: (/** @type {{ min?: string | null; max?: string | null; step?: number | string; hour12?: boolean; }} */ patch) => send({ type: "set-options", patch }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      validate: () => { send({ type: "commit" }); return !get().error; }
    })
  });
}
