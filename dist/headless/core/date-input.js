/* 생성물 — 고치지 않는다. 원천: src/headless/core/date-input.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, composing } from "./machine.js";
import * as U from "./date.js";
import { ERROR_PART, errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";
import { calUid, calInit, calStep, calNodes, calAttrs, calKeydown, calPatch, calSetValue, calReset, calLive, DAY_FOCUS } from "./calendar.js";
let dateSeq = 0;
export const dateUid = (init, prefix, name) => init.idBase ? `${init.idBase}-${name}` : `${prefix}-${++dateSeq}`;
export const example = (kind) => kind === "long" ? "2026년 10월 17일" : "2026-10-17";
export const showISO = (iso, kind) => iso ? U.format(
  /** @type {Date} */
  U.parseISO(iso),
  kind
) : "";
export function blockedISO(s, iso) {
  const d = U.parseISO(iso);
  if (!d) return false;
  if (s.weekends && (d.getDay() === 0 || d.getDay() === 6)) return true;
  return !!(s.isDisabled && s.isDisabled(d, iso));
}
export function dateProblem(s, iso) {
  if (s.min && iso < s.min || s.max && iso > s.max) {
    if (s.min && s.max) return `${showISO(s.min, s.format)}부터 ${showISO(s.max, s.format)}까지 고를 수 있습니다.`;
    return s.min ? `${showISO(s.min, s.format)}부터 고를 수 있습니다.` : `${showISO(s.max, s.format)}까지 고를 수 있습니다.`;
  }
  if (blockedISO(s, iso)) return "이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.";
  return "";
}
export const calOptions = (s) => ({ min: s.min, max: s.max, weekStart: s.weekStart, weekends: s.weekends, isDisabled: s.isDisabled, today: s.today });
const PRESSABLE = /* @__PURE__ */ new Set(["day", "pick", "prev", "next", "title", "quick-btn", "preset"]);
export const popMousedown = (ev, info) => {
  if (!info.targetParts.some((p) => PRESSABLE.has(p))) ev.preventDefault();
};
export { composing };
export const DATE_OPTIONS = {
  min: { attr: "data-min" },
  max: { attr: "data-max" },
  format: { attr: "data-format" },
  weekStart: { attr: "data-week-start" },
  weekends: { attr: "data-disable-weekends", present: true },
  today: { ancestor: "[data-today]", attr: "data-today" },
  now: { ancestor: "[data-cherrie-now]", attr: "data-cherrie-now" }
};
export const kindOf = (v) => v === "long" ? "long" : "iso";
export const weekStartOf = (v) => v === "1" || v === 1 ? 1 : 0;
export const todayISO = (o) => U.toISO(U.today({ today: o.today, now: o.now }));
export const firstTodayISO = (o) => U.toISO(U.firstToday({ today: o.today, now: o.now }));
const QUICK = {
  today: { label: "오늘", at: (t) => t },
  tomorrow: { label: "내일", at: (t) => U.addDays(t, 1) },
  yesterday: { label: "어제", at: (t) => U.addDays(t, -1) }
};
const REQUIRED_MSG = "날짜를 입력해 주세요.";
function settle(s) {
  const r = U.parseDateText(s.text);
  if ("empty" in r) {
    const req = s.touched && s.required ? REQUIRED_MSG : "";
    return { next: { ...s, value: "", text: "", error: req }, notify: s.value !== "" };
  }
  if ("error" in r) {
    const msg2 = r.error === "invalid" ? "없는 날짜입니다. 월과 일을 확인해 주세요." : `날짜 형식이 맞지 않습니다. ${example(s.format)} 꼴로 입력해 주세요.`;
    return { next: { ...s, value: "", error: msg2 }, notify: s.value !== "" };
  }
  const iso = U.toISO(r.date);
  const msg = dateProblem(s, iso);
  if (msg) return { next: { ...s, value: "", error: msg }, notify: s.value !== "" };
  return { next: { ...s, value: iso, text: showISO(iso, s.format), error: "" }, notify: iso !== s.value };
}
const CONTROLS = {
  value: {
    type: "string",
    get: (s) => s.value,
    set: (v) => ({ type: "set-value", value: v }),
    normalize: (v) => v != null && U.parseISO(String(v)) ? String(v) : "",
    keep: (next, prev, fx) => [
      { ...next, value: prev.value, text: next.error ? next.text : showISO(prev.value, next.format) },
      fx.filter((f) => !(f.type === "emit" && /change$/.test(f.name)))
    ]
  }
};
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
  create: (init) => createDateInput(init)
};
export function createDateInput(init) {
  const o = (
    /** @type {Record<string, any>} */
    init.options
  );
  const popId = dateUid(init, "cherrie-date-pop", "pop");
  const anchor = `--${idFor(init, "anchor")}`;
  const errId = idFor(init, "date-err");
  const P = "pop";
  const base = {
    disabled: !!o.disabled,
    readOnly: !!o.readOnly,
    required: !!o.required,
    min: String(o.min || ""),
    max: String(o.max || ""),
    format: kindOf(o.format),
    weekStart: weekStartOf(o.weekStart),
    weekends: !!o.weekends,
    isDisabled: null,
    name: String(o.name || ""),
    label: String(o.label || ""),
    described: String(o.described || ""),
    today: firstTodayISO(o),
    quick: String(o.quick || "").split(/[\s,]+/).filter((k) => QUICK[k]),
    quickOff: {},
    value: "",
    text: "",
    error: "",
    errorMade: false,
    touched: false,
    open: false,
    cal: (
      /** @type {any} */
      null
    ),
    attrs: o,
    refocus: false,
    forced: {}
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
  const initial = { ...base, value, text: value || !typed ? showISO(value, base.format) : typed };
  const inactive = (s) => s.disabled || s.readOnly;
  function emitChange(fx, v) {
    fx.push({ type: "emit", target: ref("hidden"), name: "change", native: true });
    const detail = { value: v, date: v ? U.parseISO(v) : null };
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail });
  }
  function withError(prev, next, fx) {
    if (next.error === prev.error && prev.errorMade === next.errorMade) return next;
    fx.push({ type: "validity", target: ref("input"), message: next.error });
    if (next.error && !prev.error) fx.push({ type: "replay", target: ref("box"), attr: "data-shake" });
    return next.error ? { ...next, errorMade: true } : next;
  }
  function commit(s, fx) {
    const { next, notify } = settle(s);
    const done = withError(s, next, fx);
    if (notify) emitChange(fx, done.value);
    return done;
  }
  function set(s, iso, notify, fx) {
    const next = withError(s, { ...s, value: iso, text: showISO(iso, s.format), error: "" }, fx);
    if (notify && iso !== s.value) emitChange(fx, iso);
    return next;
  }
  function open(s, fx) {
    if (s.open) return s;
    const cal = calReset(calSetValue(calPatch(s.cal, calOptions(s)), s.value));
    const t = (
      /** @type {Date} */
      U.parseISO(s.today)
    );
    const quickOff = {};
    s.quick.forEach((k) => {
      quickOff[k] = !!dateProblem(s, U.toISO(QUICK[k].at(t)));
    });
    fx.push({ type: "show-popover", target: ref(P) });
    fx.push({ type: "position", target: ref(P), anchor: ref("box") });
    fx.push({ type: "focus", target: ref(P, DAY_FOCUS) });
    return { ...s, open: true, cal, quickOff };
  }
  function close(s, fx, focus) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref(P) });
    if (focus) fx.push({ type: "focus", target: ref("input") });
    return { ...s, open: false };
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "$mount": {
        const today = todayISO(o);
        const cal = calLive(s.cal, today);
        return cal === s.cal && today === s.today ? s : { ...s, today, cal };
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
        return { ...set(s, "", true, fx), refocus: true };
      case "quick": {
        if (s.quickOff[
          /** @type {string} */
          e.key
        ]) return s;
        const iso = U.toISO(QUICK[
          /** @type {string} */
          e.key
        ].at(
          /** @type {Date} */
          U.parseISO(s.today)
        ));
        return close(set(s, iso, true, fx), fx, true);
      }
      case "cal": {
        const inner = [];
        const r = calStep(s.cal, e, inner, P);
        const next = r.cal === s.cal ? s : { ...s, cal: r.cal };
        if (!r.changed) {
          fx.push(...inner);
          return inner.some((f) => f.type === "focus" || f.type === "focus-initial") ? { ...next, refocus: true } : next;
        }
        fx.push(...inner.filter((f) => f.type !== "focus"));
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
        const p = (
          /** @type {any} */
          e.patch || {}
        );
        const next = { ...s };
        if ("min" in p) next.min = p.min ? String(p.min) : "";
        if ("max" in p) next.max = p.max ? String(p.max) : "";
        if ("isDisabled" in p) next.isDisabled = typeof p.isDisabled === "function" ? p.isDisabled : null;
        if ("format" in p) next.format = kindOf(p.format);
        return { ...next, text: showISO(next.value, next.format) };
      }
      case "set-state": {
        const patch = (
          /** @type {Partial<DateState>} */
          e.patch
        );
        const next = { ...s, ...patch, forced: { ...s.forced, ...patch } };
        return inactive(next) ? close(next, fx, false) : next;
      }
      case "open":
        return inactive(s) ? s : open(s, fx);
      case "close":
        return close(s, fx, false);
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        let next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, required: !!n.required, described: String(n.described || ""), label: String(n.label || "") };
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
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER }, {
          focusin: () => send({ type: "focusin" }),
          focusout: (ev, info) => send({ type: "focusout", inside: info.relatedInside }),
          keydown: (ev) => {
            if (ev.key === "Escape" && s.open) {
              ev.preventDefault();
              ev.stopPropagation();
              send({ type: "escape" });
            }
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
          disabled: s.forced.disabled === void 0 ? void 0 : flag(s.forced.disabled),
          readonly: s.forced.readOnly === void 0 ? void 0 : flag(s.forced.readOnly),
          ...invalidAttrs(!!s.error),
          "aria-describedby": describedBy(s.described, errId, !!s.error)
        }, {
          input: (ev, info) => send({ type: "input", value: info.value }),
          change: () => send({ type: "commit" }),
          keydown: (ev) => {
            const c = composing(ev);
            if (!c && ev.key === "Enter" && !inactive(s)) {
              const { next } = settle(s);
              if (next.text !== s.text || next.error) ev.preventDefault();
            } else if (!c && ev.key === "ArrowDown" && !inactive(s)) ev.preventDefault();
            send({ type: "key", key: ev.key, composing: c });
          }
        });
      case "hidden":
        return bundle({ type: "hidden", name: s.name || void 0, value: s.value });
      case "clear":
        return bundle({
          type: "button",
          "aria-label": "날짜 지우기",
          "data-cherrie-part": "clear",
          // 칸에 글자가 있으면 보인다. 잘못 친 날짜로 오류가 난 동안에도 한 번에 비울 수 있게 한다
          hidden: flag(!(s.value || s.text.trim()) || inactive(s)),
          disabled: flag(inactive(s))
        }, { click: () => send({ type: "clear-click" }) });
      case "toggle":
        return bundle({
          type: "button",
          "aria-label": "달력 열기",
          "aria-haspopup": "dialog",
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open),
          "aria-controls": popId,
          disabled: flag(inactive(s)),
          "data-cherrie-part": "toggle"
        }, { click: () => send({ type: "toggle-click" }) });
      case "pop":
        return bundle({
          id: popId,
          popover: "manual",
          role: "dialog",
          "data-open": flag(s.open),
          "data-cherrie-part": "pop",
          "aria-label": `${s.label ? `${s.label.replace(/\(선택\)/, "").trim()} ` : ""}날짜 고르기`
        }, { mousedown: popMousedown }, { "position-anchor": anchor });
      case "error":
        return errorProps(errId, s.error, s.errorMade);
      default:
        return bundle();
    }
  }
  function children(s, part, send) {
    if (part === "toggle") return [iconSlot("calendar-blank")];
    if (part === "clear") return [iconSlot("x")];
    if (part === "error") return errorChildren(s.error);
    if (part !== "pop") return void 0;
    const kids = [{
      tag: "div",
      key: "calendar",
      attrs: { "data-cherrie-part": "calendar", ...calAttrs(s.cal) },
      on: { keydown: calKeydown(s.cal, send) },
      children: calNodes(s.cal, send)
    }];
    if (s.quick.length) {
      kids.push({
        tag: "div",
        key: "quick",
        attrs: { "data-cherrie-part": "quick" },
        children: s.quick.map((k) => ({
          tag: "button",
          key: k,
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
    api: (send, get) => ({
      getValue: () => get().value,
      setValue: (iso) => send({ type: "set-value", value: iso }),
      setOptions: (patch) => send({ type: "set-options", patch }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      setDisabled: (on) => send({ type: "set-state", patch: { disabled: !!on } }),
      setReadOnly: (on) => send({ type: "set-state", patch: { readOnly: !!on } }),
      validate: () => {
        send({ type: "commit" });
        return !get().error;
      }
    })
  });
}
