/* DateRangeInput — 시작일~종료일 칸. 직접 입력하거나 두 달 달력·빠른 범위에서 고른다. 폼에는 숨은 칸 둘(ISO)이 간다. DOM 을 모른다.
   옛 행동: src/js/date-range-input.js.
   뿌리(data-cherrie="date-range-input", 필드 묶음)에는 이름표(span)와 도움말만 있다. 칸 틀(role=group)과 그 안의 시작·종료 칸, 「~」, 지우기·달력 단추,
   팝오버는 연결 층이 만들어 넣는다(옛 스크립트도 모두 지었다). 숨은 칸 둘과 알림 칸, 오류 칸은 뿌리 끝에 붙는다.
   팝오버 안 달력은 Calendar 코어(cal*)를 기간 고르기로 품는다. 넓은 화면(1024px 이상)이면 두 달을 나란히 보인다(효과 media).
   끝이 시작보다 앞이면 자리를 바꾸고 알림 칸으로 알린다.
   제어 값은 ISO 8601 구간 글자 「시작/끝」이다(2026-10-01/2026-10-17, 한쪽만이면 2026-10-01/, 비면 ""). Calendar 의 기간 값과 같은 꼴이다. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor } from "./machine.js";
import * as U from "./date.js";
import { ERROR_PART, errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";
import { calUid, calInit, calStep, calNodes, calAttrs, calKeydown, calPatch, calSetRange, calReset, calLive, DAY_FOCUS } from "./calendar.js";
import { example, showISO, dateProblem, calOptions, popMousedown, composing, DATE_OPTIONS, kindOf, weekStartOf, todayISO, firstTodayISO, dateUid } from "./date-input.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {(e: MachineEvent) => void} Send */

/** 빠른 범위. ws 는 한 주의 시작 요일(0 일, 1 월) */
/** @type {Record<string, { label: string, at: (t: Date, ws: number) => Date[] }>} */
const PRESETS = {
  today: { label: "오늘", at: t => [t, t] },
  last7: { label: "지난 7일", at: t => [U.addDays(t, -6), t] },
  last30: { label: "지난 30일", at: t => [U.addDays(t, -29), t] },
  thisMonth: { label: "이번 달", at: t => [U.startOfMonth(t), U.endOfMonth(t)] },
  lastMonth: { label: "지난달", at: t => { const p = U.addMonths(U.startOfMonth(t), -1); return [p, U.endOfMonth(p)]; } },
  /* 미래 쪽 — 기본 묶음에는 없고 data-presets 로 고른다 */
  tomorrow: { label: "내일", at: t => { const n = U.addDays(t, 1); return [n, n]; } },
  next7: { label: "다음 7일", at: t => [t, U.addDays(t, 6)] },
  next30: { label: "다음 30일", at: t => [t, U.addDays(t, 29)] },
  thisWeek: { label: "이번 주", at: (t, ws) => [U.startOfWeek(t, ws), U.endOfWeek(t, ws)] },
  nextWeek: { label: "다음 주", at: (t, ws) => { const n = U.addDays(U.startOfWeek(t, ws), 7); return [n, U.endOfWeek(n, ws)]; } },
  weekend: { label: "이번 주말", at: t => {
    const w = t.getDay();
    if (w === 0) return [t, t]; /* 일요일: 남은 주말은 오늘뿐 */
    const sat = U.addDays(t, w === 6 ? 0 : 6 - w);
    return [sat, U.addDays(sat, 1)];
  } },
  nextMonth: { label: "다음 달", at: t => { const n = U.addMonths(U.startOfMonth(t), 1); return [n, U.endOfMonth(n)]; } }
};
const DEFAULT_PRESETS = "today,last7,last30,thisMonth,lastMonth";
/** 넓은 화면(토큰 bp-lg, 1024px). 코어는 CSS 변수를 읽지 못해 값을 적는다 */
const WIDE = "(min-width: 1024px)";
const REQUIRED_MSG = "기간을 입력해 주세요.";

/**
 * @typedef {{
 *   disabled: boolean, readOnly: boolean, required: boolean,
 *   min: string, max: string, format: "iso" | "long", weekStart: number, weekends: boolean,
 *   isDisabled: ((d: Date, iso: string) => boolean) | null,
 *   nameStart: string, nameEnd: string, label: string, labelId: string, helpId: string, today: string,
 *   presets: string[], marks: Record<string, { off: boolean, on: boolean }>,
 *   start: string, end: string, startText: string, endText: string, error: string, errorMade: boolean, touched: boolean,
 *   live: string, msg: string, last: "start" | "end",
 *   open: boolean, wide: boolean, layout: string | null, cal: import("./calendar.js").Cal, attrs: Record<string, any>, refocus: boolean,
 * }} RangeState
 */

const days = (/** @type {string} */ a, /** @type {string} */ b) => Math.round((/** @type {any} */ (U.parseISO(b)) - /** @type {any} */ (U.parseISO(a))) / 86400000) + 1;
const rangeValue = (/** @type {RangeState} */ s) => (s.start || s.end ? `${s.start}/${s.end}` : "");
const off = (/** @type {RangeState} */ s) => s.disabled || s.readOnly;

/**
 * 확정(옛 commit): 두 칸의 글자를 읽는다. 오류면 { error }, 아니면 { start, end }
 * @param {RangeState} s
 * @returns {{ error: string, start?: undefined, end?: undefined } | { error?: undefined, start: string, end: string }}
 */
function readTexts(s) {
  const rs = U.parseDateText(s.startText), re = U.parseDateText(s.endText);
  const bad = (/** @type {ReturnType<typeof U.parseDateText>} */ r, /** @type {string} */ who) => {
    if ("error" in r) return who + (r.error === "invalid" ? "이 없는 날짜입니다. 월과 일을 확인해 주세요." : ` 형식이 맞지 않습니다. ${example(s.format)} 꼴로 입력해 주세요.`);
    if ("date" in r) return dateProblem(s, U.toISO(r.date));
    return "";
  };
  const msg = bad(rs, "시작일") || bad(re, "종료일");
  if (msg) return { error: msg };
  return { start: "date" in rs ? U.toISO(rs.date) : "", end: "date" in re ? U.toISO(re.date) : "" };
}

/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  value: {
    type: "string",
    get: s => rangeValue(s),
    set: v => ({ type: "set-range", value: v }),
    normalize: v => {
      const [a = "", b = ""] = String(v ?? "").split("/");
      const s = U.parseISO(a) ? a : "", e = U.parseISO(b) ? b : "";
      return s || e ? `${s}/${e}` : "";
    },
    keep: (next, prev, fx) => [
      next.error ? { ...next, start: prev.start, end: prev.end } : { ...next, start: prev.start, end: prev.end, startText: showISO(prev.start, next.format), endText: showISO(prev.end, next.format) },
      fx.filter(f => !(f.type === "emit" && /change$/.test(f.name)))
    ]
  }
};

/** @type {import("./contract").GenerateSpec} */
const INPUT_GEN = { tag: "input", near: "box", where: "append" };

/**
 * 명령형 API
 * @typedef {{
 *   getValue: () => { start: string, end: string },
 *   setValue: (start: string | null | undefined, end: string | null | undefined) => void,
 *   setOptions: (patch: { min?: string | null, max?: string | null, isDisabled?: ((d: Date, iso: string) => boolean) | null, format?: "iso" | "long" }) => void,
 *   open: () => void,
 *   close: () => void,
 *   setDisabled: (on: boolean) => void,
 *   setReadOnly: (on: boolean) => void,
 *   validate: () => boolean,
 * }} DateRangeInputApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ change: { start: string, end: string } }} DateRangeInputEvents
 */

/** @type {import("./contract").ComponentSpec<DateRangeInputApi, DateRangeInputEvents>} */
export const dateRangeInput = {
  name: "date-range-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    // 이름표와 도움말은 작성자가 data-cherrie-part 로 표시한다(코어는 디자인 클래스를 모른다). 이름표가 <label> 이면 그것을 쓴다
    label: { find: [{ native: "label" }], tag: "span" },
    help: { tag: "div" },
    box: { generate: { tag: "div", near: "help", where: "before", fallback: [{ near: "root", where: "append" }] } },
    start: { generate: INPUT_GEN },
    sep: { generate: { tag: "span", near: "box", where: "append" } },
    end: { generate: INPUT_GEN },
    clear: { generate: { tag: "button", near: "box", where: "append" } },
    toggle: { generate: { tag: "button", near: "box", where: "append" } },
    pop: { generate: { tag: "div", near: "box", where: "append" } },
    hiddenStart: { generate: { tag: "input", near: "root", where: "append" } },
    hiddenEnd: { generate: { tag: "input", near: "root", where: "append" } },
    live: { generate: { tag: "span", near: "root", where: "append" } },
    error: ERROR_PART
  },
  options: {
    ...(/** @type {Record<string, import("./contract").ReadSpec>} */ (DATE_OPTIONS)),
    start: { attr: "data-start" },
    end: { attr: "data-end" },
    nameStart: { attr: "data-name-start" },
    nameEnd: { attr: "data-name-end" },
    presets: { attr: "data-presets" },
    required: { attr: "data-required", present: true },
    disabled: { attr: "data-disabled", present: true },
    readOnly: { attr: "data-readonly", present: true },
    label: { part: "label", text: true },
    labelId: { part: "label", attr: "id" },
    helpId: { part: "help", attr: "id" }
  },
  controls: CONTROLS,
  create: init => createDateRangeInput(init)
};

/** @param {MachineInit} init */
export function createDateRangeInput(init) {
  const o = /** @type {Record<string, any>} */ (init.options);
  const idBase = dateUid(init, "cherrie-range", "range");
  const popId = `${idBase}-pop`;
  const anchor = `--${idFor(init, "anchor")}`;
  const errId = idFor(init, "range-err");
  const P = "pop";

  const s0 = U.parseDateText(String(o.start || "")), e0 = U.parseDateText(String(o.end || ""));
  let si = "date" in s0 ? U.toISO(s0.date) : "", ei = "date" in e0 ? U.toISO(e0.date) : "";
  if (si && ei && ei < si) [si, ei] = [ei, si];

  /** @type {RangeState} */
  const base = {
    disabled: !!o.disabled, readOnly: !!o.readOnly, required: !!o.required,
    min: String(o.min || ""), max: String(o.max || ""), format: kindOf(o.format), weekStart: weekStartOf(o.weekStart), weekends: !!o.weekends,
    isDisabled: null,
    nameStart: String(o.nameStart || ""), nameEnd: String(o.nameEnd || ""),
    label: String(o.label || ""), labelId: String(o.labelId || `${idBase}-l`), helpId: String(o.helpId || ""), today: firstTodayISO(o),
    presets: (o.presets == null ? DEFAULT_PRESETS : String(o.presets)).split(/[\s,]+/).filter(k => PRESETS[k]),
    marks: {},
    start: si, end: ei, startText: "", endText: "", error: "", errorMade: false, touched: false,
    live: "", msg: "", last: "start",
    open: false, wide: false, layout: null, cal: /** @type {any} */ (null), attrs: o, refocus: false
  };
  base.cal = calInit({ ...calOptions(base), mode: "range" }, calUid(init));
  const initial = { ...base, startText: showISO(si, base.format), endText: showISO(ei, base.format) };

  /** @param {Effect[]} fx @param {RangeState} s */
  function emitChange(fx, s) {
    fx.push({ type: "emit", target: ref("hiddenStart"), name: "change", native: true });
    const detail = { start: s.start, end: s.end };
    fx.push(/** @satisfies {import("./contract").Emit<DateRangeInputEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail }));
  }

  /** 오류 문장을 바꾼다. 두 칸 모두 틀림으로 걸고, 새로 보일 때 칸 틀을 흔든다 @param {RangeState} prev @param {RangeState} next @param {Effect[]} fx */
  function withError(prev, next, fx) {
    if (next.error === prev.error && prev.errorMade === next.errorMade) return next;
    fx.push({ type: "validity", target: ref("start"), message: next.error });
    fx.push({ type: "validity", target: ref("end"), message: next.error });
    if (next.error && !prev.error) fx.push({ type: "replay", target: ref("box"), attr: "data-shake" });
    return next.error ? { ...next, errorMade: true } : next;
  }

  /** 값을 정한다(옛 setValue). 끝이 시작보다 앞이면 바꾸고 알린다 @param {RangeState} s @param {string} a @param {string} b @param {boolean} notify @param {Effect[]} fx */
  function setRange(s, a, b, notify, fx) {
    let swapped = false;
    if (a && b && b < a) { [a, b] = [b, a]; swapped = true; }
    const changed = a !== s.start || b !== s.end;
    let next = { ...s, start: a || "", end: b || "", startText: showISO(a, s.format), endText: showISO(b, s.format) };
    next = withError(s, { ...next, error: "" }, fx);
    if (swapped) next = { ...next, live: `끝이 시작보다 앞서 순서를 바꿨습니다. ${showISO(a, s.format)}부터 ${showISO(b, s.format)}까지.` };
    if (changed && notify) emitChange(fx, next);
    return next;
  }

  /** @param {RangeState} s @param {Effect[]} fx */
  function commit(s, fx) {
    const r = readTexts(s);
    if (r.error) {
      const had = s.start || s.end;
      const next = withError(s, { ...s, start: "", end: "", error: r.error }, fx);
      if (had) emitChange(fx, next);
      return next;
    }
    let next = setRange(s, /** @type {string} */ (r.start), /** @type {string} */ (r.end), true, fx);
    if (!r.start && !r.end && next.touched && next.required) next = withError(next, { ...next, error: REQUIRED_MSG }, fx);
    return next;
  }

  /** 빠른 범위 하나의 [시작, 끝]. 범위(min·max) 안으로 자르고, 통째로 밖이면 null @param {RangeState} s @param {string} key @returns {[string, string] | null} */
  function presetRange(s, key) {
    const r = PRESETS[key].at(/** @type {Date} */ (U.parseISO(s.today) || U.parseISO(U.NO_TODAY)), s.weekStart);
    const a = U.clampISO(U.toISO(r[0]), s.min, s.max), b = U.clampISO(U.toISO(r[1]), s.min, s.max);
    if (a > b) return null;
    if ((s.min && U.toISO(r[1]) < s.min) || (s.max && U.toISO(r[0]) > s.max)) return null;
    return [a, b];
  }
  /** 빠른 범위 단추의 꺼짐·눌림(옛 markPresets). 열 때와 달력으로 기간을 마칠 때 다시 본다 */
  /** @param {RangeState} s */
  function markPresets(s) {
    const marks = /** @type {RangeState["marks"]} */ ({});
    s.presets.forEach(k => {
      const r = presetRange(s, k);
      marks[k] = { off: !r, on: !!r && r[0] === s.start && r[1] === s.end };
    });
    return { ...s, marks };
  }

  /** @param {{ start: string, end: string, fmt: "iso" | "long" }} st */
  function describe(st) {
    if (!st.start) return "시작일을 고르세요.";
    if (!st.end) return `${showISO(st.start, st.fmt)}부터. 종료일을 고르세요.`;
    return `${showISO(st.start, st.fmt)} ~ ${showISO(st.end, st.fmt)} · ${days(st.start, st.end)}일`;
  }

  /** @param {RangeState} s @param {Effect[]} fx */
  function open(s, fx) {
    if (s.open) return s;
    const cal = calReset(calSetRange(calPatch(s.cal, { ...calOptions(s), months: s.wide ? 2 : 1 }), s.start, s.end));
    fx.push({ type: "show-popover", target: ref(P) });
    fx.push({ type: "position", target: ref(P), anchor: ref("box") });
    // 넓은 화면이면 두 달. 붙일 때 곧바로 한 번 알려 온다
    fx.push({ type: "observe", id: "wide", on: "media", target: ref(P), query: WIDE, then: { type: "media" } });
    fx.push({ type: "focus", target: ref(P, DAY_FOCUS) });
    return markPresets({ ...s, open: true, cal, layout: s.wide ? "wide" : "narrow", msg: describe({ start: "", end: "", fmt: s.format }), refocus: true });
  }

  /** @param {RangeState} s @param {Effect[]} fx @param {boolean} focus */
  function close(s, fx, focus) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref(P) });
    fx.push({ type: "unobserve", id: "wide" });
    if (focus) fx.push({ type: "focus", target: ref(s.last) });
    // 고르다 만 시작일 글자는 지우고 확정된 값을 다시 보인다
    return { ...s, open: false, startText: showISO(s.start, s.format), endText: showISO(s.end, s.format) };
  }

  /** @param {RangeState} s @param {MachineEvent} e @param {Effect[]} fx @returns {RangeState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount": {
        // 붙은 뒤에 오늘을 이 기기 시계로 다시 정하고 달력의 오늘 표시를 켠다(calendar.js 의 calLive)
        const today = todayISO(o);
        const cal = calLive(s.cal, today);
        return cal === s.cal && today === s.today ? s : { ...s, today, cal };
      }
      case "input": {
        let next = e.which === "end" ? { ...s, endText: String(e.value ?? "") } : { ...s, startText: String(e.value ?? "") };
        if (next.error) {
          const r = readTexts(next);
          if (!r.error) next = withError(next, { ...next, error: "" }, fx);
        }
        return next;
      }
      case "commit":
        return commit(s, fx);
      case "key": {
        if (e.composing) return s;
        if (e.key === "Enter") return commit(s, fx);
        if (e.key === "ArrowDown" && !off(s)) return open({ ...s, last: /** @type {"start" | "end"} */ (e.which) }, fx);
        return s;
      }
      case "escape":
        return close(s, fx, true);
      case "toggle-click":
        if (off(s)) return s;
        return s.open ? close(s, fx, true) : open({ ...s, last: "start" }, fx);
      case "clear-click":
        fx.push({ type: "focus", target: ref("start") });
        return { ...setRange(s, "", "", true, fx), refocus: true };
      case "preset": {
        const key = /** @type {string} */ (e.key);
        const r = s.marks[key] && s.marks[key].off ? null : presetRange(s, key);
        if (!r) return s;
        return close(setRange(s, r[0], r[1], true, fx), fx, true);
      }
      case "media": {
        const wide = !!e.matches;
        if (!s.open) return { ...s, wide };
        if (wide === s.wide && s.layout) return s;
        return { ...s, wide, layout: wide ? "wide" : "narrow", cal: calPatch(s.cal, { months: wide ? 2 : 1 }) };
      }
      case "cal": {
        /** @type {Effect[]} */
        const inner = [];
        const r = calStep(s.cal, e, inner, P);
        let next = r.cal === s.cal ? s : { ...s, cal: r.cal };
        if (!r.changed) {
          fx.push(...inner);
          return inner.some(f => f.type === "focus" || f.type === "focus-initial") ? { ...next, refocus: true } : next;
        }
        const c = r.cal;
        next = { ...next, msg: describe({ start: c.start, end: c.end, fmt: s.format }) };
        if (c.start && c.end) {
          // 기간을 마치면 값을 정하고 닫는다. 달력이 낸 초점 효과는 버린다(초점은 칸으로 돌아간다)
          fx.push(...inner.filter(f => f.type !== "focus"));
          return close(markPresets(setRange(next, c.start, c.end, true, fx)), fx, true);
        }
        fx.push(...inner);
        return { ...next, startText: showISO(c.start, s.format), endText: "", refocus: true };
      }
      case "focusin":
        return { ...s, touched: true, refocus: false, last: /** @type {"start" | "end" | undefined} */ (e.which) || s.last };
      case "focusout": {
        if (e.inside || s.refocus) return s;
        if (s.open) return close(s, fx, false);
        if (s.touched && !s.start && !s.end && !s.startText.trim() && !s.endText.trim() && s.required) return withError(s, { ...s, error: REQUIRED_MSG }, fx);
        return s;
      }
      case "set-range": {
        const [a = "", b = ""] = String(e.value ?? "").split("/");
        return setRange(s, U.parseISO(a) ? a : "", U.parseISO(b) ? b : "", false, fx);
      }
      case "set-options": {
        const p = /** @type {any} */ (e.patch) || {};
        const next = { ...s };
        if ("min" in p) next.min = p.min ? String(p.min) : "";
        if ("max" in p) next.max = p.max ? String(p.max) : "";
        if ("isDisabled" in p) next.isDisabled = typeof p.isDisabled === "function" ? p.isDisabled : null;
        if ("format" in p) next.format = kindOf(p.format);
        return { ...next, startText: showISO(next.start, next.format), endText: showISO(next.end, next.format) };
      }
      case "set-state": {
        const next = { ...s, .../** @type {Partial<RangeState>} */ (e.patch) };
        return off(next) ? close(next, fx, false) : next;
      }
      case "open":
        return off(s) ? s : open({ ...s, last: "start" }, fx);
      case "close":
        return close(s, fx, false);
      case "$options": {
        const n = /** @type {any} */ (e.options);
        const was = s.attrs;
        let next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, required: !!n.required, label: String(n.label || ""), helpId: String(n.helpId || ""), attrs: n };
        if (n.labelId && n.labelId !== s.labelId) next.labelId = String(n.labelId);
        if (n.min !== was.min) next.min = String(n.min || "");
        if (n.max !== was.max) next.max = String(n.max || "");
        if (n.format !== was.format) next = { ...next, format: kindOf(n.format), startText: showISO(next.start, kindOf(n.format)), endText: showISO(next.end, kindOf(n.format)) };
        if (n.today !== was.today || n.now !== was.now) next.today = todayISO(n);
        if (off(next) && next.open) next = close(next, fx, false);
        return next;
      }
      default:
        return s;
    }
  }

  /** @param {RangeState} s @param {"start" | "end"} which @param {Send} send */
  function field(s, which, send) {
    const text = which === "start" ? "시작일" : "종료일";
    return bundle({
      type: "text", autocomplete: "off", spellcheck: "false", id: `${idBase}-${which}`, "aria-label": text, placeholder: text,
      "data-which": which, "data-cherrie-part": which,
      value: which === "start" ? s.startText : s.endText,
      disabled: flag(s.disabled), readonly: flag(s.readOnly),
      ...invalidAttrs(!!s.error),
      "aria-describedby": describedBy(s.helpId, errId, !!s.error)
    }, {
      input: (ev, info) => send({ type: "input", which, value: info.value }),
      change: () => send({ type: "commit" }),
      focusin: () => send({ type: "focusin", which }),
      keydown: ev => {
        const c = composing(ev);
        if (!c && ev.key === "Enter" && !off(s)) {
          // 글자를 확정해서 바뀌거나 틀리면 폼을 보내지 않는다(옛 스크립트와 같다)
          const next = commit(s, []);
          if (next.startText !== s.startText || next.endText !== s.endText || next.error) ev.preventDefault();
        } else if (!c && ev.key === "ArrowDown" && !off(s)) ev.preventDefault();
        send({ type: "key", key: ev.key, which, composing: c });
      }
    });
  }

  /** @param {RangeState} s @param {string} part @param {string | undefined} key @param {Send} send */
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
      case "label":
        return bundle({ id: s.labelId });
      case "box":
        return bundle({
          role: "group", "aria-labelledby": s.labelId, "data-cherrie-part": "box",
          // 꺼짐·읽기 전용 칸 틀의 모양(date-range-input.css 가 읽는다). 칸 틀은 단추가 아니라 ARIA 짝이 없다
          "data-disabled": flag(s.disabled), "data-readonly": flag(s.readOnly)
        }, {}, { "anchor-name": anchor });
      case "start":
      case "end":
        return field(s, part, send);
      case "sep":
        return bundle({ "aria-hidden": "true", "data-cherrie-part": "sep" });
      case "clear":
        return bundle({
          type: "button", "aria-label": "기간 지우기", "data-cherrie-part": "clear",
          hidden: flag(!(s.start || s.end) || off(s)), disabled: flag(off(s))
        }, { click: () => send({ type: "clear-click" }) });
      case "toggle":
        return bundle({
          type: "button", "aria-label": "달력 열기", "aria-haspopup": "dialog", "aria-expanded": ariaBool(s.open), "data-expanded": flag(s.open),
          "aria-controls": popId, disabled: flag(off(s)), "data-cherrie-part": "toggle"
        }, { click: () => send({ type: "toggle-click" }) });
      case "pop":
        return bundle({
          id: popId, popover: "manual", role: "dialog", "data-open": flag(s.open), "data-cherrie-part": "pop", "data-layout": s.layout,
          "aria-label": `${s.label ? `${s.label.replace(/\(선택\)/, "").trim()} ` : ""}기간 고르기`
        }, { mousedown: popMousedown }, { "position-anchor": anchor });
      case "hiddenStart":
        return bundle({ type: "hidden", name: s.nameStart || undefined, value: s.start });
      case "hiddenEnd":
        return bundle({ type: "hidden", name: s.nameEnd || undefined, value: s.end });
      case "live":
        return bundle({ role: "status", "data-cherrie-part": "live" });
      case "error":
        return errorProps(errId, s.error, s.errorMade);
      default:
        return bundle();
    }
  }

  /** @param {RangeState} s @param {string} part @param {Send} send */
  function children(s, part, send) {
    switch (part) {
      case "sep": return ["~"];
      case "clear": return [iconSlot("x")];
      case "toggle": return [iconSlot("calendar-blank")];
      case "live": return [s.live];
      case "error": return errorChildren(s.error);
      case "pop": break;
      default: return undefined;
    }
    const c = s.cal;
    let hover = "";
    if (c.hover && c.start && !c.end) {
      const lo = c.hover < c.start ? c.hover : c.start, hi = c.hover < c.start ? c.start : c.hover;
      hover = ` → ${showISO(lo, s.format)} ~ ${showISO(hi, s.format)} · ${days(lo, hi)}일`;
    }
    const kids = [];
    if (s.presets.length) {
      kids.push({
        tag: "div", key: "presets", attrs: { "data-cherrie-part": "presets", role: "group", "aria-label": "빠른 범위" },
        children: s.presets.map(k => {
          const m = s.marks[k] || { off: false, on: false };
          return {
            tag: "button", key: k,
            attrs: { type: "button", "data-cherrie-part": "preset", "data-preset": k, "aria-pressed": ariaBool(m.on), "data-pressed": flag(m.on), disabled: flag(m.off) },
            on: { click: () => send({ type: "preset", key: k }) },
            children: [PRESETS[k].label]
          };
        })
      });
    }
    kids.push({
      tag: "div", key: "main", attrs: { "data-cherrie-part": "main" },
      children: [
        { tag: "div", key: "calendar", attrs: { "data-cherrie-part": "calendar", ...calAttrs(c) }, on: { keydown: calKeydown(c, send) }, children: calNodes(c, send) },
        {
          tag: "p", key: "status", attrs: { "data-cherrie-part": "status" },
          children: [
            { tag: "span", key: "msg", attrs: { "data-msg": true, role: "status" }, children: [s.msg] },
            { tag: "span", key: "hover", attrs: { "data-hover": true, "aria-hidden": "true" }, children: [hover] }
          ]
        }
      ]
    });
    return kids;
  }

  return createMachine({
    controls: CONTROLS,
    mount: true,
    initial,
    transition,
    props,
    children,
    /** @param {Send} send @param {() => RangeState} get */
    api: (send, get) => /** @satisfies {DateRangeInputApi} */ ({
      getValue: () => ({ start: get().start, end: get().end }),
      setValue: (/** @type {string | null | undefined} */ a, /** @type {string | null | undefined} */ b) => send({ type: "set-range", value: `${a || ""}/${b || ""}` }),
      setOptions: (/** @type {{ min?: string | null; max?: string | null; isDisabled?: ((d: Date, iso: string) => boolean) | null; format?: "iso" | "long"; }} */ patch) => send({ type: "set-options", patch }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      setDisabled: (/** @type {boolean} */ on) => send({ type: "set-state", patch: { disabled: !!on } }),
      setReadOnly: (/** @type {boolean} */ on) => send({ type: "set-state", patch: { readOnly: !!on } }),
      validate: () => { send({ type: "commit" }); return !get().error; }
    })
  });
}
