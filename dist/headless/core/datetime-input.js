/* 생성물 — 고치지 않는다. 원천: src/headless/core/datetime-input.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";
import * as U from "./date.js";
import { ERROR_PART, errorProps, errorChildren, ERROR_OWNER } from "./field-error.js";
const HOSTS = { date: "dateHost", time: "timeHost" };
const TZ_ICON = iconSlot("globe-hemisphere-east");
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
      get: (s) => s.value,
      set: (v) => ({ type: "set-value", value: v }),
      normalize: (v) => v != null && U.splitDateTime(String(v)) ? String(v) : ""
    }
  },
  create: (init) => createDatetimeInput(init)
};
export function createDatetimeInput(init) {
  const o = (
    /** @type {Record<string, any>} */
    init.options
  );
  const idBase = idFor(init, "dt");
  const errId = idFor(init, "dt-err");
  const v0 = U.splitDateTime(String(o.value || ""));
  const base = {
    disabled: !!o.disabled,
    readOnly: !!o.readOnly,
    required: !!o.required,
    hour12: !!o.hour12,
    format: o.format === "long" ? "long" : "iso",
    min: String(o.min || ""),
    max: String(o.max || ""),
    name: String(o.name || ""),
    labelId: String(o.labelId || `${idBase}-l`),
    tzId: String(o.tzId || `${idBase}-tz`),
    zone: String(o.timezone || ""),
    date: v0 ? v0.date : String(o.dateValue || ""),
    time: v0 ? v0.time : String(o.timeValue || ""),
    timeText: false,
    value: "",
    error: "",
    errorMade: false,
    which: "",
    over: {},
    attrs: o,
    // 붙기 전에는 시간대 이름을 쓰지 않는다(머리 주석)
    live: false
  };
  base.timeText = !!base.time;
  const initial = { ...base, value: base.date && base.time && !problem(base, `${base.date}T${base.time}`) ? `${base.date}T${base.time}` : "" };
  const off = (s) => s.disabled || s.readOnly;
  function show(s, iso) {
    const p = U.splitDateTime(iso);
    const day = U.format(
      /** @type {Date} */
      U.parseISO((p ? p.date : iso).slice(0, 10)),
      s.format
    );
    return p ? `${day} ${U.formatTime(
      /** @type {any} */
      U.parseHHMM(p.time),
      s.hour12
    )}` : day;
  }
  function problem(s, v) {
    const lo = s.min.length > 10 ? s.min : "", hi = s.max.length > 10 ? s.max : "";
    const day = v.slice(0, 10);
    if (lo && v < lo) return { msg: `${show(s, lo)} 이후로 고를 수 있습니다.`, which: day === lo.slice(0, 10) ? "time" : "date" };
    if (hi && v > hi) return { msg: `${show(s, hi)} 이전으로 고를 수 있습니다.`, which: day === hi.slice(0, 10) ? "time" : "date" };
    return null;
  }
  function emitChange(fx, value) {
    fx.push({ type: "emit", target: ref("hidden"), name: "change", native: true });
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value } });
  }
  function withError(prev, next, fx) {
    if (next.error === prev.error && prev.errorMade === next.errorMade) return next;
    if (next.error && !prev.error) fx.push({ type: "replay", target: ref("row"), attr: "data-shake" });
    return next.error ? { ...next, errorMade: true } : next;
  }
  function combine(s, fx) {
    let v = s.date && s.time ? `${s.date}T${s.time}` : "";
    const bad = v ? problem(s, v) : null;
    let next = s;
    if (bad) {
      v = "";
      next = withError(s, { ...s, error: bad.msg, which: bad.which }, fx);
    } else if (s.error) next = withError(s, { ...s, error: "", which: "" }, fx);
    if (v !== s.value) {
      next = { ...next, value: v };
      emitChange(fx, v);
    }
    return next;
  }
  const fill = (fx, part, text) => fx.push({ type: "fill", target: ref(part), value: text });
  function transition(s, e, fx) {
    switch (e.type) {
      case "inner-change": {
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
        const p = (
          /** @type {any} */
          e.patch || {}
        );
        const over = { ...s.over };
        const next = { ...s };
        if ("min" in p) {
          next.min = p.min ? String(p.min) : "";
          over.min = next.min.slice(0, 10);
        }
        if ("max" in p) {
          next.max = p.max ? String(p.max) : "";
          over.max = next.max.slice(0, 10);
        }
        if ("timeMin" in p) over.timeMin = p.timeMin ? String(p.timeMin) : "";
        if ("timeMax" in p) over.timeMax = p.timeMax ? String(p.timeMax) : "";
        if ("timeStep" in p) over.timeStep = p.timeStep ? String(p.timeStep) : "";
        return combine({ ...next, over }, fx);
      }
      case "set-state":
        return { ...s, .../** @type {Partial<DtState>} */
        e.patch };
      case "$mount":
        return s.live ? s : { ...s, live: true };
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        const next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, required: !!n.required, labelId: String(n.labelId || s.labelId), zone: String(n.timezone || ""), attrs: n };
        if (n.min !== s.attrs.min) next.min = String(n.min || "");
        if (n.max !== s.attrs.max) next.max = String(n.max || "");
        return next;
      }
      default:
        return s;
    }
  }
  const sideOf = (info) => info.targetParts.includes(HOSTS.date) ? "date" : info.targetParts.includes(HOSTS.time) ? "time" : null;
  const overAttr = (s, k) => k in s.over ? s.over[k] || null : void 0;
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          change: (ev, info) => {
            const side = sideOf(info);
            if (side && info.targetParts[0] === HOSTS[side]) send({ type: "inner-change", which: side, value: info.value });
          },
          input: (ev, info) => {
            if (sideOf(info) === "time") send({ type: "time-typed", value: info.value });
          },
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
        return bundle({
          disabled: flag(s.disabled),
          readonly: flag(s.readOnly),
          "aria-invalid": s.error && s.which === (part === "dateField" ? "date" : "time") ? "true" : void 0
        });
      case "timeClear":
        return bundle({
          type: "button",
          "aria-label": "시각 지우기",
          "data-cherrie-part": "timeClear",
          hidden: flag(!s.timeText || off(s))
        }, { click: () => send({ type: "time-clear" }) });
      case "tz":
        return bundle({ id: s.tzId, "data-cherrie-part": "tz" });
      case "hidden":
        return bundle({ type: "hidden", name: s.name || void 0, value: s.value });
      case "error":
        return errorProps(errId, s.error, s.errorMade);
      default:
        return bundle();
    }
  }
  function children(s, part) {
    if (part === "timeClear") return [iconSlot("x")];
    if (part === "tz") return [{ ...TZ_ICON, attrs: { ...TZ_ICON.attrs, "data-cherrie-part": "tz-icon" } }, { tag: "span", key: "text", children: [s.live ? `시간대: ${U.timeZoneLabel(s.zone || void 0)}` : ""] }];
    if (part === "error") return errorChildren(s.error);
    return void 0;
  }
  return createMachine({
    controls: datetimeInput.controls,
    mount: true,
    initial,
    transition,
    props,
    children,
    api: (send, get) => ({
      getValue: () => get().value,
      setValue: (iso) => send({ type: "set-value", value: iso }),
      setOptions: (patch) => send({ type: "set-options", patch }),
      setDisabled: (on) => send({ type: "set-state", patch: { disabled: !!on } }),
      setReadOnly: (on) => send({ type: "set-state", patch: { readOnly: !!on } }),
      // 안쪽 칸의 확정은 안쪽 부품이 한다. 여기서는 합친 값의 범위와 필수(한쪽만 찬 칸)를 본다
      validate: () => {
        send({ type: "focusout", inside: false });
        return !get().error && (!get().required || !!get().value);
      }
    })
  });
}
