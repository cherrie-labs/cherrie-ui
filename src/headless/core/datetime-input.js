/* DateTimeInput — 날짜 칸(DateInput)과 시각 칸(TimeInput)을 한 칸으로 묶는다. 폼 값은 ISO YYYY-MM-DDTHH:MM(시간대 표시 없음). DOM 을 모른다.
   옛 행동: src/js/datetime-input.js.
   옛 스크립트는 안쪽 날짜·시각 칸을 스스로 지었다. 헤드리스는 작성자의 마크업을 옮기지 않으므로 안쪽 두 부품을 마크업에 쓴다:
     뿌리(data-cherrie="datetime-input") > 줄(data-cherrie-part="row") > [data-cherrie="date-input"] · [data-cherrie="time-input"], 그 뒤 시간대 줄(data-cherrie-part="tz")
   이 코어는 안쪽 코어를 부르지 않는다. 안쪽 칸이 숨은 값 칸에 내는 change 를 뿌리에서 듣고 합친다.
   안쪽 칸의 글자를 바꿀 때(시각 지우기, setValue)는 그 칸에 사용자가 친 것처럼 글자를 넣는다(효과 fill: input·change 를 낸다).
   시간대 줄은 이 기기의 시간대를 Intl 로 읽어 한 줄로 보인다. 마크업에 없으면 도움말 앞(없으면 뿌리 끝)에 만든다.
   시간대 이름은 붙은 뒤($mount)에 채운다. 서버(Node)와 브라우저는 시간대·로캘 자료가 달라 같은 시간대도 다른 글자로 쓰므로(협정 세계시(UTC+0)와 (UTC)),
   서버 그림과 브라우저의 첫 그림은 이름 없이 같게 그린다(Calendar 의 오늘 표시와 같은 규칙). */

import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";
import * as U from "./date.js";
import { ERROR_PART, errorProps, errorChildren, ERROR_OWNER } from "./field-error.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").EventInfo} EventInfo */

/**
 * 명령형 API
 * @typedef {{
 *   getValue: () => string,
 *   setValue: (iso: string | null) => void,
 *   setOptions: (patch: { min?: string | null, max?: string | null, timeMin?: string | null, timeMax?: string | null, timeStep?: string | null }) => void,
 *   setDisabled: (on: boolean) => void,
 *   setReadOnly: (on: boolean) => void,
 *   validate: () => boolean,
 * }} DatetimeInputApi
 */
/**
 * 사건(cherrie-datetime-input:<사건>)과 detail
 * @typedef {{ change: { value: string } }} DatetimeInputEvents
 */

/**
 * @typedef {{
 *   disabled: boolean, readOnly: boolean, required: boolean, hour12: boolean, format: "iso" | "long",
 *   min: string, max: string, name: string, labelId: string, tzId: string, zone: string,
 *   date: string, time: string, timeText: boolean, value: string,
 *   error: string, errorMade: boolean, which: "" | "date" | "time", over: { min?: string, max?: string, timeMin?: string, timeMax?: string, timeStep?: string },
 *   attrs: Record<string, any>, live: boolean,
 * }} DtState
 */

const HOSTS = { date: "dateHost", time: "timeHost" };
const TZ_ICON = iconSlot("globe-hemisphere-east");

/** @type {import("./contract").ComponentSpec<DatetimeInputApi, DatetimeInputEvents>} */
export const datetimeInput = {
  name: "datetime-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    label: { find: [{ native: "label" }], tag: "span" },
    row: { tag: "div" },
    dateHost: { find: [{ native: '[data-cherrie~="date-input"]' }], tag: "div" },
    timeHost: { find: [{ native: '[data-cherrie~="time-input"]' }], tag: "div" },
    dateField: { find: [{ native: '[data-cherrie~="date-input"] input:not([type=hidden])' }], tag: "input" },
    timeField: { find: [{ native: '[data-cherrie~="time-input"] input:not([type=hidden])' }], tag: "input" },
    // 시각 칸에도 날짜 칸과 같은 지우기(×)를 둔다. 글자가 있고 바꿀 수 있을 때만 보인다
    timeClear: { generate: { tag: "button", near: "timeField", where: "after" } },
    help: { tag: "div" },
    // 마크업에 적은 시간대 줄이 있으면 그것을 쓴다(안쪽 칸의 aria-describedby 가 그 id 를 가리킨다)
    tz: { tag: "p", find: [{ part: true }], generate: { tag: "p", near: "help", where: "before", fallback: [{ near: "root", where: "append" }] } },
    hidden: { find: [{ native: ":scope > input[type=hidden]" }], generate: { tag: "input", near: "root", where: "append" } },
    error: ERROR_PART
  },
  options: {
    name: { attr: "data-name" },
    value: { attr: "data-value" },
    min: { attr: "data-min" },
    max: { attr: "data-max" },
    format: { attr: "data-format" },
    hour12: { attr: "data-hour12", present: true },
    timezone: { attr: "data-timezone" },
    required: { attr: "data-required", present: true },
    disabled: { attr: "data-disabled", present: true },
    readOnly: { attr: "data-readonly", present: true },
    labelId: { part: "label", attr: "id" },
    // 안쪽 칸의 aria-describedby 가 시간대 줄을 가리킨다. 마크업에 적은 id 를 쓴다
    tzId: { part: "tz", attr: "id" },
    dateValue: { part: "dateHost", attr: "data-value" },
    timeValue: { part: "timeHost", attr: "data-value" }
  },
  controls: {
    value: {
      type: "string",
      get: (/** @type {DtState} */ s) => s.value,
      set: v => ({ type: "set-value", value: v }),
      normalize: v => (v != null && U.splitDateTime(String(v)) ? String(v) : "")
    }
  },
  create: init => createDatetimeInput(init)
};

/** @param {MachineInit} init */
export function createDatetimeInput(init) {
  const o = /** @type {Record<string, any>} */ (init.options);
  const idBase = idFor(init, "dt");
  const errId = idFor(init, "dt-err");
  const v0 = U.splitDateTime(String(o.value || ""));

  /** @type {DtState} */
  const base = {
    disabled: !!o.disabled, readOnly: !!o.readOnly, required: !!o.required, hour12: !!o.hour12, format: o.format === "long" ? "long" : "iso",
    min: String(o.min || ""), max: String(o.max || ""), name: String(o.name || ""), labelId: String(o.labelId || `${idBase}-l`), tzId: String(o.tzId || `${idBase}-tz`), zone: String(o.timezone || ""),
    date: v0 ? v0.date : String(o.dateValue || ""), time: v0 ? v0.time : String(o.timeValue || ""), timeText: false, value: "",
    error: "", errorMade: false, which: "", over: {}, attrs: o,
    // 붙기 전에는 시간대 이름을 쓰지 않는다(머리 주석)
    live: false
  };
  base.timeText = !!base.time;
  const initial = { ...base, value: base.date && base.time && !problem(base, `${base.date}T${base.time}`) ? `${base.date}T${base.time}` : "" };

  const off = (/** @type {DtState} */ s) => s.disabled || s.readOnly;

  /** 보이는 글자(오류 문장) @param {DtState} s @param {string} iso */
  function show(s, iso) {
    const p = U.splitDateTime(iso);
    const day = U.format(/** @type {Date} */ (U.parseISO((p ? p.date : iso).slice(0, 10))), s.format);
    return p ? `${day} ${U.formatTime(/** @type {any} */ (U.parseHHMM(p.time)), s.hour12)}` : day;
  }
  /**
   * 범위 밖이면 { msg, which }. 날짜가 경계일과 같으면 시각이, 아니면 날짜가 문제다. 날짜만 적은 min·max 는 날짜 칸이 맡는다
   * @param {DtState} s @param {string} v
   * @returns {{ msg: string, which: "date" | "time" } | null}
   */
  function problem(s, v) {
    const lo = s.min.length > 10 ? s.min : "", hi = s.max.length > 10 ? s.max : "";
    const day = v.slice(0, 10);
    if (lo && v < lo) return { msg: `${show(s, lo)} 이후로 고를 수 있습니다.`, which: day === lo.slice(0, 10) ? "time" : "date" };
    if (hi && v > hi) return { msg: `${show(s, hi)} 이전으로 고를 수 있습니다.`, which: day === hi.slice(0, 10) ? "time" : "date" };
    return null;
  }

  /** @param {Effect[]} fx @param {string} value */
  function emitChange(fx, value) {
    fx.push({ type: "emit", target: ref("hidden"), name: "change", native: true });
    fx.push(/** @satisfies {import("./contract").Emit<DatetimeInputEvents, "change">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value } }));
  }

  /** @param {DtState} prev @param {DtState} next @param {Effect[]} fx */
  function withError(prev, next, fx) {
    if (next.error === prev.error && prev.errorMade === next.errorMade) return next;
    if (next.error && !prev.error) fx.push({ type: "replay", target: ref("row"), attr: "data-shake" });
    return next.error ? { ...next, errorMade: true } : next;
  }

  /** 두 칸을 합친다(옛 combine). 범위 밖이면 값을 비우고 오류를 보인다 @param {DtState} s @param {Effect[]} fx */
  function combine(s, fx) {
    let v = s.date && s.time ? `${s.date}T${s.time}` : "";
    const bad = v ? problem(s, v) : null;
    let next = s;
    if (bad) { v = ""; next = withError(s, { ...s, error: bad.msg, which: bad.which }, fx); }
    else if (s.error) next = withError(s, { ...s, error: "", which: "" }, fx);
    if (v !== s.value) {
      next = { ...next, value: v };
      emitChange(fx, v);
    }
    return next;
  }

  /** 안쪽 칸에 글자를 넣는다(사용자가 친 것처럼 input·change 를 낸다) */
  const fill = (/** @type {Effect[]} */ fx, /** @type {string} */ part, /** @type {string} */ text) => fx.push({ type: "fill", target: ref(part), value: text });

  /** @param {DtState} s @param {MachineEvent} e @param {Effect[]} fx @returns {DtState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "inner-change": {
        // 안쪽 칸이 값을 정했다(숨은 칸의 change). 그 칸의 값을 받아 합친다
        const v = String(e.value || "");
        const next = e.which === "date" ? { ...s, date: v } : { ...s, time: v, timeText: v ? true : s.timeText };
        return combine(next, fx);
      }
      case "time-typed":
        return { ...s, timeText: !!String(e.value || "").trim() };
      case "time-clear":
        fill(fx, "timeField", "");
        fx.push({ type: "focus", target: ref("timeField") });
        return { ...s, timeText: false };
      case "focusout": {
        if (e.inside) return s;
        const a = !!s.date, b = !!s.time;
        if (s.required && a !== b) return withError(s, { ...s, error: a ? "시각을 입력해 주세요." : "날짜를 입력해 주세요.", which: a ? "time" : "date" }, fx);
        return s;
      }
      case "set-value": {
        const p = U.splitDateTime(String(e.value || ""));
        fill(fx, "dateField", p ? p.date : "");
        fill(fx, "timeField", p ? p.time : "");
        return s;
      }
      case "set-options": {
        const p = /** @type {any} */ (e.patch) || {};
        const over = { ...s.over };
        const next = { ...s };
        if ("min" in p) { next.min = p.min ? String(p.min) : ""; over.min = next.min.slice(0, 10); }
        if ("max" in p) { next.max = p.max ? String(p.max) : ""; over.max = next.max.slice(0, 10); }
        if ("timeMin" in p) over.timeMin = p.timeMin ? String(p.timeMin) : "";
        if ("timeMax" in p) over.timeMax = p.timeMax ? String(p.timeMax) : "";
        if ("timeStep" in p) over.timeStep = p.timeStep ? String(p.timeStep) : "";
        return combine({ ...next, over }, fx);
      }
      case "set-state":
        return { ...s, .../** @type {Partial<DtState>} */ (e.patch) };
      case "$mount":
        return s.live ? s : { ...s, live: true };
      case "$options": {
        const n = /** @type {any} */ (e.options);
        const next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, required: !!n.required, labelId: String(n.labelId || s.labelId), zone: String(n.timezone || ""), attrs: n };
        if (n.min !== s.attrs.min) next.min = String(n.min || "");
        if (n.max !== s.attrs.max) next.max = String(n.max || "");
        return next;
      }
      default:
        return s;
    }
  }

  /** 안쪽 칸이 어느 쪽인가(이벤트 대상에서 뿌리까지 만난 부위) */
  const sideOf = (/** @type {EventInfo} */ info) => (info.targetParts.includes(HOSTS.date) ? "date" : info.targetParts.includes(HOSTS.time) ? "time" : null);
  /** setOptions 로 바꾼 값만 안쪽 뿌리의 속성에 쓴다(마크업에 적은 값은 건드리지 않는다) */
  const overAttr = (/** @type {DtState} */ s, /** @type {"min" | "max" | "timeMin" | "timeMax" | "timeStep"} */ k) => (k in s.over ? s.over[k] || null : undefined);

  /** @param {DtState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          change: (ev, info) => {
            const side = sideOf(info);
            // 안쪽 뿌리 바로 밑의 숨은 값 칸(부위 표시가 없어 처음 만난 부위가 안쪽 뿌리다)만 본다. 보이는 칸의 change 는 안쪽 부품이 확정한다
            if (side && info.targetParts[0] === HOSTS[side]) send({ type: "inner-change", which: side, value: info.value });
          },
          input: (ev, info) => { if (sideOf(info) === "time") send({ type: "time-typed", value: info.value }); },
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside })
        });
      case "label":
        return bundle({ id: s.labelId });
      case "row":
        return bundle({ role: "group", "aria-labelledby": s.labelId, "data-cherrie-part": "row" });
      case "dateHost":
        return bundle({ "data-min": overAttr(s, "min"), "data-max": overAttr(s, "max") });
      case "timeHost":
        return bundle({ "data-min": overAttr(s, "timeMin"), "data-max": overAttr(s, "timeMax"), "data-step": overAttr(s, "timeStep") });
      case "dateField":
      case "timeField":
        // 뿌리의 꺼짐·읽기 전용을 안쪽 칸에 건다. 안쪽 부품이 칸의 속성을 다시 읽어 따른다.
        // 합친 값의 오류는 탓할 칸에만 aria-invalid 로 건다(옛 행동). 오류가 없으면 적지 않아 안쪽 부품의 값이 남는다
        return bundle({
          disabled: flag(s.disabled), readonly: flag(s.readOnly),
          "aria-invalid": s.error && s.which === (part === "dateField" ? "date" : "time") ? "true" : undefined
        });
      case "timeClear":
        return bundle({
          type: "button", "aria-label": "시각 지우기", "data-cherrie-part": "timeClear",
          hidden: flag(!s.timeText || off(s))
        }, { click: () => send({ type: "time-clear" }) });
      case "tz":
        return bundle({ id: s.tzId, "data-cherrie-part": "tz" });
      case "hidden":
        return bundle({ type: "hidden", name: s.name || undefined, value: s.value });
      case "error":
        return errorProps(errId, s.error, s.errorMade);
      default:
        return bundle();
    }
  }

  /** @param {DtState} s @param {string} part */
  function children(s, part) {
    if (part === "timeClear") return [iconSlot("x")];
    if (part === "tz") return [{ ...TZ_ICON, attrs: { ...TZ_ICON.attrs, "data-cherrie-part": "tz-icon" } }, { tag: "span", key: "text", children: [s.live ? `시간대: ${U.timeZoneLabel(s.zone || undefined)}` : ""] }];
    if (part === "error") return errorChildren(s.error);
    return undefined;
  }

  return createMachine({
    controls: datetimeInput.controls,
    mount: true,
    initial,
    transition,
    props,
    children,
    /** @param {(e: MachineEvent) => void} send @param {() => DtState} get */
    api: (send, get) => /** @satisfies {DatetimeInputApi} */ ({
      getValue: () => get().value,
      setValue: (/** @type {string | null} */ iso) => send({ type: "set-value", value: iso }),
      setOptions: (/** @type {{ min?: string | null; max?: string | null; timeMin?: string | null; timeMax?: string | null; timeStep?: string | null; }} */ patch) => send({ type: "set-options", patch }),
      setDisabled: (/** @type {boolean} */ on) => send({ type: "set-state", patch: { disabled: !!on } }),
      setReadOnly: (/** @type {boolean} */ on) => send({ type: "set-state", patch: { readOnly: !!on } }),
      // 안쪽 칸의 확정은 안쪽 부품이 한다. 여기서는 합친 값의 범위와 필수(한쪽만 찬 칸)를 본다
      validate: () => { send({ type: "focusout", inside: false }); return !get().error && (!get().required || !!get().value); }
    })
  });
}
