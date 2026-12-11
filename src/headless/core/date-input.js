/* DateInput — 날짜 칸. 직접 입력하거나 달력 팝오버에서 고른다. 폼에는 ISO(YYYY-MM-DD)가 숨은 칸으로 간다. DOM 을 모른다.
   옛 행동: src/js/date-input.js.
   뿌리(data-cherrie="date-input", 필드 묶음) 안에 이름표와 칸 틀(data-cherrie-part="box") 안의 입력 칸이 있다.
   연결 층이 지우기·달력 단추와 팝오버(칸 틀 끝), 숨은 값 칸(뿌리 끝), 오류 칸(뿌리 끝)을 만들어 넣는다.
   팝오버는 popover(manual)로 최상위 층에 뜨고 칸 틀에 anchor 로 붙는다. 안의 달력은 Calendar 코어의 상태·그리기(cal*)를 그대로 품는다.
   옛 스크립트는 칸 틀을 스스로 만들어 입력 칸을 감쌌다. 헤드리스는 작성자의 요소를 옮기지 않으므로 마크업에 칸 틀을 쓴다(TimeInput 과 같다).
   옛 스크립트처럼 팝오버 안 달력은 열 때만 값·옵션을 맞춘다(닫힌 동안의 달력은 마지막으로 연 때 그대로다). */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, composing } from "./machine.js";
import * as U from "./date.js";
import { ERROR_PART, errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";
import { calUid, calInit, calStep, calNodes, calAttrs, calKeydown, calPatch, calSetValue, calReset, calLive, DAY_FOCUS } from "./calendar.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").NeutralEvent} NeutralEvent */
/** @typedef {import("./contract").EventInfo} EventInfo */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {(e: MachineEvent) => void} Send */

/* ── 날짜 칸 둘(DateInput·DateRangeInput)이 함께 쓰는 것 ── */

/**
 * 날짜 칸이 짓는 id(팝오버 등). 옛 스크립트(dateUtil.uid)처럼 날짜 칸 모두가 한 차례를 나눠 <접두>-<차례> 로 짓는다.
 * 서버 그림과 이름이 같아야 하는 연결 층(React)은 idBase 를 준다
 */
let dateSeq = 0;
/** @param {{ idBase?: string }} init @param {string} prefix @param {string} name */
export const dateUid = (init, prefix, name) => (init.idBase ? `${init.idBase}-${name}` : `${prefix}-${++dateSeq}`);

/** 표시 꼴의 예시(오류 문장)
 * @param {string} kind */
export const example = kind => (kind === "long" ? "2026년 10월 17일" : "2026-10-17");
/** ISO → 보이는 글자
 * @param {string} iso @param {string} kind */
export const showISO = (iso, kind) => (iso ? U.format(/** @type {Date} */ (U.parseISO(iso)), kind) : "");
/** 꺼진 날: data-disable-weekends(주말) 또는 setOptions 의 isDisabled 함수
 * @param {Pick<DateState, "weekends" | "isDisabled">} s @param {string} iso */
export function blockedISO(s, iso) {
  const d = U.parseISO(iso);
  if (!d) return false;
  if (s.weekends && (d.getDay() === 0 || d.getDay() === 6)) return true;
  return !!(s.isDisabled && s.isDisabled(d, iso));
}
/** 범위 밖·꺼진 날의 오류 문장(없으면 빈 글자)
 * @param {Pick<DateState, "min" | "max" | "format" | "weekends" | "isDisabled">} s @param {string} iso */
export function dateProblem(s, iso) {
  if ((s.min && iso < s.min) || (s.max && iso > s.max)) {
    if (s.min && s.max) return `${showISO(s.min, s.format)}부터 ${showISO(s.max, s.format)}까지 고를 수 있습니다.`;
    return s.min ? `${showISO(s.min, s.format)}부터 고를 수 있습니다.` : `${showISO(s.max, s.format)}까지 고를 수 있습니다.`;
  }
  if (blockedISO(s, iso)) return "이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.";
  return "";
}
/** 팝오버 안 달력에 넘길 옵션(열 때마다 맞춘다). 오늘도 넘겨 붙은 뒤 바뀐 오늘(data-today·now)이 오늘 표시·Tab 날에 닿게 한다
 * @param {Pick<DateState, "min" | "max" | "weekStart" | "weekends" | "isDisabled" | "today">} s */
export const calOptions = s => ({ min: s.min, max: s.max, weekStart: s.weekStart, weekends: s.weekends, isDisabled: s.isDisabled, today: s.today });

/** 팝오버 안에서 누를 수 있는 부위. 그 밖(빈 곳)을 눌러도 초점이 칸 밖으로 새지 않게 mousedown 기본 동작을 막는다 */
const PRESSABLE = new Set(["day", "pick", "prev", "next", "title", "quick-btn", "preset"]);
/** 팝오버의 mousedown: 단추가 아닌 곳을 누르면 초점을 지킨다(옛 스크립트는 바깥 pointerdown 만 닫았다. 헤드리스는 초점이 뿌리 밖으로 나가면 닫는다)
 * @param {NeutralEvent} ev @param {EventInfo} info */
export const popMousedown = (ev, info) => { if (!info.targetParts.some(p => PRESSABLE.has(p))) ev.preventDefault(); };

/** 한글 조합 중(machine.js 의 composing). 날짜 부품들이 이 파일에서 가져다 쓴다 */
export { composing };

/** 옛 마크업 속성의 공통 옵션 */
/** @type {Record<string, import("./contract").ReadSpec>} */
export const DATE_OPTIONS = {
  min: { attr: "data-min" },
  max: { attr: "data-max" },
  format: { attr: "data-format", propType: '"iso" | "long"' },
  weekStart: { attr: "data-week-start" },
  weekends: { attr: "data-disable-weekends", present: true },
  today: { ancestor: "[data-today]", attr: "data-today" },
  now: { ancestor: "[data-cherrie-now]", attr: "data-cherrie-now" }
};
/** @param {unknown} v @returns {"iso" | "long"} */
export const kindOf = v => (v === "long" ? "long" : "iso");
/** @param {unknown} v @returns {number} */
export const weekStartOf = v => (v === "1" || v === 1 ? 1 : 0);
/** @param {{ today?: unknown, now?: unknown }} o */
export const todayISO = o => U.toISO(U.today({ today: o.today, now: o.now }));
/** 첫 그림(붙기 전)의 오늘. 받지 않았으면 빈 글자다(그리는 중에는 시계를 읽지 않는다. date.js firstToday) @param {{ today?: unknown, now?: unknown }} o */
export const firstTodayISO = o => { const d = U.firstToday({ today: o.today, now: o.now }); return d ? U.toISO(d) : ""; };

/* ── 빠른 고르기 ── */
/** @type {Record<string, { label: string, at: (t: Date) => Date }>} */
const QUICK = {
  today: { label: "오늘", at: t => t },
  tomorrow: { label: "내일", at: t => U.addDays(t, 1) },
  yesterday: { label: "어제", at: t => U.addDays(t, -1) }
};

/**
 * @typedef {{
 *   disabled: boolean, readOnly: boolean, required: boolean,
 *   min: string, max: string, format: "iso" | "long", weekStart: number, weekends: boolean,
 *   isDisabled: ((d: Date, iso: string) => boolean) | null,
 *   name: string, label: string, described: string, today: string, quick: string[], quickOff: Record<string, boolean>,
 *   value: string, text: string, error: string, errorMade: boolean, touched: boolean,
 *   open: boolean, cal: import("./calendar.js").Cal, attrs: Record<string, unknown>, refocus: boolean,
 *   forced: { disabled?: boolean, readOnly?: boolean },
 * }} DateState
 */

const REQUIRED_MSG = "날짜를 입력해 주세요.";

/**
 * 확정(옛 commit): 글자를 읽어 값을 정하거나 오류를 둔다
 * @param {DateState} s
 */
function settle(s) {
  const r = U.parseDateText(s.text);
  if ("empty" in r) {
    const req = s.touched && s.required ? REQUIRED_MSG : "";
    return { next: { ...s, value: "", text: "", error: req }, notify: s.value !== "" };
  }
  if ("error" in r) {
    const msg = r.error === "invalid" ? "없는 날짜입니다. 월과 일을 확인해 주세요." : `날짜 형식이 맞지 않습니다. ${example(s.format)} 꼴로 입력해 주세요.`;
    return { next: { ...s, value: "", error: msg }, notify: s.value !== "" };
  }
  const iso = U.toISO(r.date);
  const msg = dateProblem(s, iso);
  if (msg) return { next: { ...s, value: "", error: msg }, notify: s.value !== "" };
  return { next: { ...s, value: iso, text: showISO(iso, s.format), error: "" }, notify: iso !== s.value };
}

/**
 * 제어 값. value 는 ISO 날짜 글자. null·undefined·못 읽는 글자는 「값 없음」("")
 * 바깥이 제어하는 동안 확정·고르기는 요청만 하고, 값과 바뀐다는 알림(change)은 되돌린다. 팝오버 닫기·오류 문장은 남긴다
 */
/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  value: {
    type: "string",
    get: s => s.value,
    set: v => ({ type: "set-value", value: v }),
    normalize: v => (v != null && U.parseISO(String(v)) ? String(v) : ""),
    keep: (next, prev, fx) => [
      { ...next, value: prev.value, text: next.error ? next.text : showISO(prev.value, next.format) },
      fx.filter(f => !(f.type === "emit" && /change$/.test(f.name)))
    ]
  }
};

/**
 * 명령형 API
 * @typedef {{
 *   getValue: () => string,
 *   setValue: (iso: string | null) => void,
 *   setOptions: (patch: { min?: string | null, max?: string | null, isDisabled?: ((d: Date, iso: string) => boolean) | null, format?: "iso" | "long" }) => void,
 *   open: () => void,
 *   close: () => void,
 *   setDisabled: (on: boolean) => void,
 *   setReadOnly: (on: boolean) => void,
 *   validate: () => boolean,
 * }} DateInputApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ change: { value: string, date: Date | null } }} DateInputEvents
 */

/** @type {import("./contract").ComponentSpec<DateInputApi, DateInputEvents>} */
export const dateInput = {
  name: "date-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    label: { find: [{ native: "label" }], tag: "label" },
    box: { tag: "div" },
    input: { find: [{ native: "input:not([type=hidden])" }], tag: "input" },
    clear: { generate: { tag: "button", near: "box", where: "append" } },
    toggle: { generate: { tag: "button", near: "box", where: "append" } },
    pop: { generate: { tag: "div", near: "box", where: "append" } },
    hidden: { find: [{ native: "input[type=hidden]" }], generate: { tag: "input", near: "root", where: "append" } },
    error: ERROR_PART
  },
  options: {
    ...DATE_OPTIONS,
    name: { any: [{ attr: "data-name" }, { part: "input", attr: "name" }] },
    value: { attr: "data-value" },
    inputValue: { part: "input", prop: "value" },
    quick: { attr: "data-quick" },
    required: { any: [{ part: "input", prop: "required" }, { attr: "data-required", present: true }] },
    disabled: { part: "input", prop: "disabled" },
    readOnly: { part: "input", prop: "readOnly" },
    described: { part: "input", attr: "aria-describedby" },
    label: { part: "label", text: true }
  },
  controls: CONTROLS,
  create: init => createDateInput(init)
};

/** @param {MachineInit} init */
export function createDateInput(init) {
  const o = /** @type {Record<string, any>} */ (init.options);
  const popId = dateUid(init, "cherrie-date-pop", "pop");
  const anchor = `--${idFor(init, "anchor")}`;
  const errId = idFor(init, "date-err");
  const P = "pop";

  /** @type {DateState} */
  const base = {
    disabled: !!o.disabled, readOnly: !!o.readOnly, required: !!o.required,
    min: String(o.min || ""), max: String(o.max || ""), format: kindOf(o.format), weekStart: weekStartOf(o.weekStart), weekends: !!o.weekends,
    isDisabled: null,
    name: String(o.name || ""), label: String(o.label || ""), described: String(o.described || ""), today: firstTodayISO(o),
    quick: String(o.quick || "").split(/[\s,]+/).filter(k => QUICK[k]), quickOff: {},
    value: "", text: "", error: "", errorMade: false, touched: false,
    open: false, cal: /** @type {any} */ (null), attrs: o, refocus: false, forced: {}
  };
  base.cal = calInit(calOptions(base), calUid(init));
  const typed = String(o.inputValue || "");
  const first = String(o.value || typed);
  let value = "";
  if (first) {
    const r0 = U.parseDateText(first);
    const iso0 = "date" in r0 ? U.toISO(r0.date) : "";
    if (iso0 && !dateProblem(base, iso0)) value = iso0;
  }
  // 못 읽은 글자(잘못 친 날짜)는 지우지 않고 둔다(옛 스크립트와 같다. validate() 가 오류를 보인다)
  /** @type {DateState} */
  const initial = { ...base, value, text: value || !typed ? showISO(value, base.format) : typed };

  /** @param {Pick<DateState, "disabled" | "readOnly">} s */
  const inactive = s => s.disabled || s.readOnly;

  /** @param {Effect[]} fx @param {string} v */
  function emitChange(fx, v) {
    fx.push({ type: "emit", target: ref("hidden"), name: "change", native: true });
    const detail = { value: v, date: v ? U.parseISO(v) : null };
    fx.push(/** @satisfies {import("./contract").Emit<DateInputEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail }));
  }

  /**
   * 오류 문장을 바꾼다. 새로 보일 때 칸 틀을 흔든다. 같은 문장을 입력 칸의 setCustomValidity 에도 건다
   * @param {DateState} prev @param {DateState} next @param {Effect[]} fx @returns {DateState}
   */
  function withError(prev, next, fx) {
    if (next.error === prev.error && prev.errorMade === next.errorMade) return next;
    fx.push({ type: "validity", target: ref("input"), message: next.error });
    if (next.error && !prev.error) fx.push({ type: "replay", target: ref("box"), attr: "data-shake" });
    return next.error ? { ...next, errorMade: true } : next;
  }

  /** @param {DateState} s @param {Effect[]} fx @returns {DateState} */
  function commit(s, fx) {
    const { next, notify } = settle(s);
    const done = withError(s, next, fx);
    if (notify) emitChange(fx, done.value);
    return done;
  }

  /** 값을 정한다(옛 set). 오류를 지운다
   * @param {DateState} s @param {string} iso @param {boolean} notify @param {Effect[]} fx @returns {DateState} */
  function set(s, iso, notify, fx) {
    const next = withError(s, { ...s, value: iso, text: showISO(iso, s.format), error: "" }, fx);
    if (notify && iso !== s.value) emitChange(fx, iso);
    return next;
  }

  /** 오늘 기준의 날(붙기 전이라 오늘을 모르면 자리 날. 붙으면 $mount 가 다시 센다) @param {DateState} s */
  const todayDate = s => /** @type {Date} */ (U.parseISO(s.today) || U.parseISO(U.NO_TODAY));
  /** 빠른 고르기 단추마다 꺼짐 여부 @param {DateState} s */
  function quickOffOf(s) {
    const t = todayDate(s);
    /** @type {Record<string, boolean>} */
    const out = {};
    s.quick.forEach(k => { out[k] = !!dateProblem(s, U.toISO(QUICK[k].at(t))); });
    return out;
  }

  /** @param {DateState} s @param {Effect[]} fx @returns {DateState} */
  function open(s, fx) {
    if (s.open) return s;
    // 열 때 달력을 지금 옵션·값에 맞추고 처음으로(값의 달, 날 판) 돌린다. 빠른 고르기 단추도 이때 다시 본다
    const cal = calReset(calSetValue(calPatch(s.cal, calOptions(s)), s.value));
    const quickOff = quickOffOf(s);
    fx.push({ type: "show-popover", target: ref(P) });
    fx.push({ type: "position", target: ref(P), anchor: ref("box") });
    fx.push({ type: "focus", target: ref(P, DAY_FOCUS) });
    return { ...s, open: true, cal, quickOff };
  }

  /** @param {DateState} s @param {Effect[]} fx @param {boolean} focus @returns {DateState} */
  function close(s, fx, focus) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref(P) });
    if (focus) fx.push({ type: "focus", target: ref("input") });
    return { ...s, open: false };
  }

  /** @param {DateState} s @param {MachineEvent} e @param {Effect[]} fx @returns {DateState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount": {
        // 붙은 뒤에 오늘을 이 기기 시계로 다시 정하고 달력의 오늘 표시를 켠다(calendar.js 의 calLive)
        const today = todayISO(o);
        const cal = calLive(s.cal, today);
        if (cal === s.cal && today === s.today) return s;
        const next = { ...s, today, cal };
        // 붙기 전에 열려 있었으면(처음부터 연 제어 값) 빠른 고르기 단추를 이 오늘로 다시 본다
        return s.open ? { ...next, quickOff: quickOffOf(next) } : next;
      }
      case "input": {
        let next = { ...s, text: String(e.value ?? "") };
        if (next.error) {
          const r = U.parseDateText(next.text);
          if ("date" in r && !dateProblem(s, U.toISO(r.date))) next = withError(next, { ...next, error: "" }, fx);
        }
        return next;
      }
      case "commit":
        return commit(s, fx);
      case "key": {
        if (e.composing) return s;
        if (e.key === "Enter") return commit(s, fx);
        if (e.key === "ArrowDown" && !inactive(s)) return open(s, fx);
        return s;
      }
      case "escape":
        return close(s, fx, true);
      case "toggle-click":
        if (inactive(s)) return s;
        return s.open ? close(s, fx, true) : open(s, fx);
      case "clear-click":
        fx.push({ type: "focus", target: ref("input") });
        // 누른 × 가 숨으며 초점을 잃는다(focusout, 옮겨 갈 곳 없음). 칸으로 초점을 돌릴 때까지 그 focusout 을 떠남으로 보지 않는다
        return { ...set(s, "", true, fx), refocus: true };
      case "quick": {
        if (s.quickOff[/** @type {string} */ (e.key)]) return s;
        const iso = U.toISO(QUICK[/** @type {string} */ (e.key)].at(todayDate(s)));
        return close(set(s, iso, true, fx), fx, true);
      }
      case "cal": {
        /** @type {Effect[]} */
        const inner = [];
        const r = calStep(s.cal, e, inner, P);
        const next = r.cal === s.cal ? s : { ...s, cal: r.cal };
        // 다시 그리며 초점 받은 단추가 빠지면(달 넘김·판 바꿈) 브라우저가 focusout(옮겨 갈 곳 없음)을 낸다. 달력이 초점을 옮길 때까지 그것을 떠남으로 보지 않는다
        if (!r.changed) { fx.push(...inner); return inner.some(f => f.type === "focus" || f.type === "focus-initial") ? { ...next, refocus: true } : next; }
        // 날을 고르면 값을 정하고 닫는다. 달력이 낸 초점 효과는 버린다(초점은 입력 칸으로 돌아간다)
        fx.push(...inner.filter(f => f.type !== "focus"));
        return close(set(next, r.cal.value, true, fx), fx, true);
      }
      case "focusin":
        return s.touched && !s.refocus ? s : { ...s, touched: true, refocus: false };
      case "focusout": {
        if (e.inside || s.refocus) return s;
        if (s.open) return close(s, fx, false);
        if (s.touched && s.value === "" && s.text.trim() === "" && s.required) return withError(s, { ...s, error: REQUIRED_MSG }, fx);
        return s;
      }
      case "set-value": {
        const v = e.value != null && U.parseISO(String(e.value)) ? String(e.value) : "";
        return set(s, v, false, fx);
      }
      case "set-options": {
        const p = /** @type {any} */ (e.patch) || {};
        const next = { ...s };
        if ("min" in p) next.min = p.min ? String(p.min) : "";
        if ("max" in p) next.max = p.max ? String(p.max) : "";
        if ("isDisabled" in p) next.isDisabled = typeof p.isDisabled === "function" ? p.isDisabled : null;
        if ("format" in p) next.format = kindOf(p.format);
        return { ...next, text: showISO(next.value, next.format) };
      }
      case "set-state": {
        const patch = /** @type {Partial<DateState>} */ (e.patch);
        const next = { ...s, ...patch, forced: { ...s.forced, ...patch } };
        return inactive(next) ? close(next, fx, false) : next;
      }
      case "open":
        return inactive(s) ? s : open(s, fx);
      case "close":
        return close(s, fx, false);
      case "$options": {
        const n = /** @type {any} */ (e.options);
        let next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, required: !!n.required, described: String(n.described || ""), label: String(n.label || "") };
        // 마크업에서 바뀐 범위·꼴 속성만 따른다(setOptions 로 준 값을 지우지 않는다)
        const was = s.attrs;
        if (n.min !== was.min) next.min = String(n.min || "");
        if (n.max !== was.max) next.max = String(n.max || "");
        if (n.format !== was.format) next = { ...next, format: kindOf(n.format), text: showISO(next.value, kindOf(n.format)) };
        if (n.today !== was.today || n.now !== was.now) next.today = todayISO(n);
        next.attrs = n;
        if (inactive(next) && next.open) next = close(next, fx, false);
        return next;
      }
      default:
        return s;
    }
  }

  /** @param {DateState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          focusin: () => send({ type: "focusin" }),
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside }),
          keydown: ev => {
            if (ev.key === "Escape" && s.open) { ev.preventDefault(); ev.stopPropagation(); send({ type: "escape" }); }
          }
        });
      case "box":
        return bundle({ "data-cherrie-part": "box" }, {}, { "anchor-name": anchor });
      case "input":
        return bundle({
          type: "text",
          autocomplete: "off",
          spellcheck: "false",
          // 폼 이름은 숨은 값 칸이 가진다
          name: null,
          value: s.text,
          // 꺼짐·읽기 전용은 칸의 속성이 원천이다(작성자나 묶음 부품 DateTimeInput 이 건다). 명령형 setDisabled·setReadOnly 를 부른 뒤에만 적는다
          disabled: s.forced.disabled === undefined ? undefined : flag(s.forced.disabled),
          readonly: s.forced.readOnly === undefined ? undefined : flag(s.forced.readOnly),
          ...invalidAttrs(!!s.error),
          "aria-describedby": describedBy(s.described, errId, !!s.error)
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          change: () => send({ type: "commit" }),
          keydown: ev => {
            const c = composing(ev);
            if (!c && ev.key === "Enter" && !inactive(s)) {
              // 글자를 확정한 Enter 는 폼을 보내지 않는다. 한 번 더 누르면 보낸다(옛 스크립트와 같다)
              const { next } = settle(s);
              if (next.text !== s.text || next.error) ev.preventDefault();
            } else if (!c && ev.key === "ArrowDown" && !inactive(s)) ev.preventDefault();
            send({ type: "key", key: ev.key, composing: c });
          }
        });
      case "hidden":
        return bundle({ type: "hidden", name: s.name || undefined, value: s.value });
      case "clear":
        return bundle({
          type: "button", "aria-label": "날짜 지우기", "data-cherrie-part": "clear",
          // 칸에 글자가 있으면 보인다. 잘못 친 날짜로 오류가 난 동안에도 한 번에 비울 수 있게 한다
          hidden: flag(!(s.value || s.text.trim()) || inactive(s)), disabled: flag(inactive(s))
        }, { click: () => send({ type: "clear-click" }) });
      case "toggle":
        return bundle({
          type: "button", "aria-label": "달력 열기", "aria-haspopup": "dialog", "aria-expanded": ariaBool(s.open), "data-expanded": flag(s.open),
          "aria-controls": popId, disabled: flag(inactive(s)), "data-cherrie-part": "toggle"
        }, { click: () => send({ type: "toggle-click" }) });
      case "pop":
        return bundle({
          id: popId, popover: "manual", role: "dialog", "data-open": flag(s.open), "data-cherrie-part": "pop",
          "aria-label": `${s.label ? `${s.label.replace(/\(선택\)/, "").trim()} ` : ""}날짜 고르기`
        }, { mousedown: popMousedown }, { "position-anchor": anchor });
      case "error":
        return errorProps(errId, s.error, s.errorMade);
      default:
        return bundle();
    }
  }

  /** @param {DateState} s @param {string} part @param {Send} send */
  function children(s, part, send) {
    if (part === "toggle") return [iconSlot("calendar-blank")];
    if (part === "clear") return [iconSlot("x")];
    if (part === "error") return errorChildren(s.error);
    if (part !== "pop") return undefined;
    /** @type {VNode[]} */
    const kids = [{
      tag: "div", key: "calendar",
      attrs: { "data-cherrie-part": "calendar", ...calAttrs(s.cal) },
      on: { keydown: calKeydown(s.cal, send) },
      children: calNodes(s.cal, send)
    }];
    if (s.quick.length) {
      kids.push({
        tag: "div", key: "quick", attrs: { "data-cherrie-part": "quick" },
        children: s.quick.map(k => ({
          tag: "button", key: k,
          attrs: { type: "button", "data-cherrie-part": "quick-btn", "data-pick": k, disabled: flag(s.quickOff[k]) },
          on: { click: () => send({ type: "quick", key: k }) },
          children: [QUICK[k].label]
        }))
      });
    }
    return kids;
  }

  return createMachine({
    controls: CONTROLS,
    mount: true,
    initial,
    transition,
    props,
    children,
    /** @param {Send} send @param {() => DateState} get */
    api: (send, get) => /** @satisfies {DateInputApi} */ ({
      getValue: () => get().value,
      setValue: (/** @type {string | null} */ iso) => send({ type: "set-value", value: iso }),
      setOptions: (/** @type {{ min?: string | null; max?: string | null; isDisabled?: ((d: Date, iso: string) => boolean) | null; format?: "iso" | "long"; }} */ patch) => send({ type: "set-options", patch }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      setDisabled: (/** @type {boolean} */ on) => send({ type: "set-state", patch: { disabled: !!on } }),
      setReadOnly: (/** @type {boolean} */ on) => send({ type: "set-state", patch: { readOnly: !!on } }),
      validate: () => { send({ type: "commit" }); return !get().error; }
    })
  });
}
