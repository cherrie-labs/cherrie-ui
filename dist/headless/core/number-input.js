/* 생성물 — 고치지 않는다. 원천: src/headless/core/number-input.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, idFor, composing } from "./machine.js";
import { errorProps, errorChildren, describedBy, invalidAttrs, ERROR_OWNER } from "./field-error.js";
const num = (v, d) => {
  if (v == null || v === "") return d;
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
function decimals(x) {
  const s = String(x);
  if (s.includes("e-")) return parseInt(s.split("e-")[1], 10);
  const i = s.indexOf(".");
  return i < 0 ? 0 : s.length - i - 1;
}
function group(n) {
  let s = String(n);
  const neg = s.charAt(0) === "-";
  if (neg) s = s.slice(1);
  const p = s.split(".");
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (neg ? "-" : "") + p.join(".");
}
function parse(str) {
  const s = String(str).replace(/[,\s]/g, "");
  if (s === "" || s === "-" || s === "." || s === "-.") return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}
const CONTROLS = {
  value: {
    type: "number",
    // 빈칸은 null 이다
    nullable: true,
    get: (s) => s.typed ? s.base : s.value,
    set: (v) => ({ type: "set-value", value: v }),
    normalize: (v) => v == null || v === "" ? null : num(v, null)
  }
};
export const numberInput = {
  name: "number-input",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    input: { find: [{ role: ["spinbutton"] }, { native: "input:not([type=hidden])" }], tag: "input" },
    minus: { generate: { tag: "button", near: "input", where: "before" } },
    unit: { generate: { tag: "span", near: "root", where: "append" } },
    plus: { generate: { tag: "button", near: "root", where: "append" } },
    hidden: { find: [{ native: "input[type=hidden]" }], generate: { tag: "input", near: "root", where: "append" } },
    // 오류 문장은 필드 묶음(뿌리의 부모)의 맨 끝, 도움말 아래. 옛 Cherrie.fieldError.place 와 같다
    error: { generate: { tag: "div", near: "root", up: 1, where: "append", fallback: [{ near: "root", where: "after" }] } }
  },
  options: {
    min: { attr: "data-min" },
    max: { attr: "data-max" },
    step: { attr: "data-step" },
    pageStep: { attr: "data-page-step" },
    unit: { attr: "data-unit" },
    format: { attr: "data-format" },
    decimals: { attr: "data-decimals" },
    name: { attr: "data-name" },
    inputName: { part: "input", attr: "name" },
    minusLabel: { attr: "data-minus-label" },
    plusLabel: { attr: "data-plus-label" },
    rangeError: { attr: "data-range-error" },
    inputValue: { part: "input", prop: "value" },
    disabled: { part: "input", prop: "disabled" },
    readOnly: { part: "input", prop: "readOnly" },
    described: { part: "input", attr: "aria-describedby" }
  },
  controls: CONTROLS,
  create: (init) => createNumberInput(init)
};
export function createNumberInput(init) {
  const o = init.options;
  const min = num(o.min, null);
  const max = num(o.max, null);
  const step = num(o.step, 1);
  const pageStep = num(o.pageStep, step * 10);
  const unit = String(o.unit || "");
  const plain = o.format === "plain";
  const precision = Math.max(decimals(step), min == null ? 0 : decimals(min), num(o.decimals, 0));
  const name = String(o.name || o.inputName || "");
  const errId = idFor(init, "num-err");
  const round = (n) => Number(n.toFixed(precision));
  const clamp = (n) => min != null && n < min ? min : max != null && n > max ? max : n;
  const fmt = (n) => plain ? String(n) : group(n);
  const outOfRange = (n) => n != null && (min != null && n < min || max != null && n > max);
  const shown = (value, focused) => value == null ? "" : focused ? String(value) : fmt(value);
  const rangeText = () => {
    if (o.rangeError) return String(o.rangeError);
    if (min != null && max != null) return `${fmt(min) + unit} 이상 ${fmt(max)}${unit} 이하로 입력해 주세요.`;
    if (min != null) return `${fmt(min) + unit} 이상으로 입력해 주세요.`;
    return `${fmt(
      /** @type {number} */
      max
    ) + unit} 이하로 입력해 주세요.`;
  };
  const p0 = parse(String(o.inputValue ?? ""));
  const v0 = p0 == null ? null : round(p0);
  const initial = {
    disabled: !!o.disabled,
    readOnly: !!o.readOnly,
    described: String(o.described || ""),
    value: v0,
    text: shown(v0, false),
    focused: false,
    typed: false,
    base: v0,
    error: outOfRange(v0),
    errorMade: outOfRange(v0)
  };
  const inactive = (s) => s.disabled || s.readOnly;
  function emit(fx, value) {
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:change`, detail: { value, valid: !outOfRange(value) } });
  }
  function withError(s, on, fx) {
    if (on === s.error) return s;
    fx.push({ type: "validity", target: ref("input"), message: on ? rangeText() : "" });
    return { ...s, error: on, errorMade: s.errorMade || on };
  }
  function setTo(s, value, fx) {
    const next = withError({ ...s, value, text: shown(value, s.focused), typed: false, base: value }, false, fx);
    emit(fx, value);
    return next;
  }
  function stepBy(s, dir, mult, fx) {
    if (inactive(s)) return s;
    const next = s.value == null ? clamp(0) : clamp(round(s.value + dir * step * (mult || 1)));
    return setTo(s, next, fx);
  }
  function commit(s, announce, fx) {
    const n = parse(s.text);
    const value = n == null ? null : round(n);
    const next = withError({ ...s, value, text: shown(value, s.focused), typed: false, base: value }, outOfRange(value), fx);
    if (announce) emit(fx, value);
    return next;
  }
  const atMin = (s) => s.value != null && min != null && s.value <= min;
  const atMax = (s) => s.value != null && max != null && s.value >= max;
  function hold(s, dir, fx, first) {
    const next = stepBy(s, dir, 1, fx);
    if (dir > 0 ? atMax(next) : atMin(next)) fx.push({ type: "cancel-timer", id: "hold" });
    else fx.push({ type: "timer", id: "hold", ms: first ? 400 : 80, then: { type: "hold-tick", dir } });
    return next;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "input": {
        const raw = String(e.value ?? "").replace(/,/g, "");
        const neg = raw.charAt(0) === "-" && (min == null || min < 0);
        let v = raw.replace(/[^\d.]/g, "");
        const dot = v.indexOf(".");
        if (dot >= 0) v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, "");
        if (precision === 0) v = v.replace(/\./g, "");
        else if (dot >= 0) v = v.slice(0, v.indexOf(".") + 1 + precision + 20);
        v = (neg ? "-" : "") + v;
        const value = parse(v);
        const next = { ...s, text: v, value, typed: true, base: s.typed ? s.base : s.value };
        return s.error && !outOfRange(value) ? withError(next, false, fx) : next;
      }
      case "key": {
        if (inactive(s)) return s;
        const k = e.key;
        if (k === "ArrowUp" || k === "ArrowDown") return stepBy(s, k === "ArrowUp" ? 1 : -1, e.shiftKey ? 10 : 1, fx);
        if (k === "PageUp" || k === "PageDown") return stepBy(s, k === "PageUp" ? 1 : -1, pageStep / step, fx);
        if (k === "Home" && min != null) return setTo(s, min, fx);
        if (k === "End" && max != null) return setTo(s, max, fx);
        if (k === "Enter") return commit(s, true, fx);
        return s;
      }
      case "focus":
        return inactive(s) ? { ...s, focused: true } : { ...s, focused: true, text: shown(s.value, true) };
      case "blur":
        return commit({ ...s, focused: false }, true, fx);
      case "hold-start":
        if (inactive(s)) return s;
        return hold(
          s,
          /** @type {number} */
          e.dir,
          fx,
          true
        );
      case "hold-tick":
        return inactive(s) ? s : hold(
          s,
          /** @type {number} */
          e.dir,
          fx,
          false
        );
      case "hold-stop":
        fx.push({ type: "cancel-timer", id: "hold" });
        return s;
      case "step":
        return stepBy(
          s,
          /** @type {number} */
          e.dir,
          1,
          fx
        );
      case "set-value": {
        const value = e.value == null || e.value === "" ? null : round(Number(e.value));
        const v = Number.isFinite(value) ? value : null;
        return withError({ ...s, value: v, text: shown(v, s.focused), typed: false, base: v }, outOfRange(v), fx);
      }
      case "sync-validity":
        fx.push({ type: "validity", target: ref("input"), message: s.error ? rangeText() : "" });
        return s;
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        const next = { ...s, disabled: !!n.disabled, readOnly: !!n.readOnly, described: String(n.described || "") };
        if (inactive(next)) fx.push({ type: "cancel-timer", id: "hold" });
        return next;
      }
      default:
        return s;
    }
  }
  const btn = (s, dir) => {
    const label = dir < 0 ? o.minusLabel || "값 줄이기" : o.plusLabel || "값 늘리기";
    const off = inactive(s) || (dir < 0 ? atMin(s) : atMax(s));
    return { type: "button", tabindex: "-1", "aria-label": String(label), disabled: flag(off), "data-cherrie-part": dir < 0 ? "minus" : "plus" };
  };
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ ...ERROR_OWNER, "data-has-unit": flag(!!unit) });
      case "input":
        return bundle({
          role: "spinbutton",
          inputmode: "decimal",
          autocomplete: "off",
          spellcheck: "false",
          "aria-valuemin": min == null ? null : String(min),
          "aria-valuemax": max == null ? null : String(max),
          "aria-valuenow": s.value == null ? null : String(s.value),
          "aria-valuetext": s.value == null ? null : fmt(s.value) + unit,
          // 폼 이름은 숨은 값 칸이 가진다
          name: null,
          value: s.text,
          ...invalidAttrs(s.error),
          "aria-describedby": describedBy(s.described, errId, s.error),
          "data-disabled": flag(s.disabled)
        }, {
          // 한글 조합 중에는 거르지 않는다(조합이 깨진다). 조합이 끝나면 compositionend 에서 거른다.
          // 거른 글자가 상태와 같아도 칸 글자는 연결 층이 사건 뒤에 상태로 맞춘다(dom/settle.js)
          input: (ev, info) => {
            if (!composing(ev)) send({ type: "input", value: info.value });
          },
          compositionend: (ev, info) => send({ type: "input", value: info.value }),
          keydown: (ev) => {
            if (inactive(s) || composing(ev)) return;
            const k = ev.key;
            if (k === "ArrowUp" || k === "ArrowDown" || k === "PageUp" || k === "PageDown" || k === "Home" && min != null || k === "End" && max != null) ev.preventDefault();
            send({ type: "key", key: k, shiftKey: !!ev.shiftKey });
          },
          focus: () => send({ type: "focus" }),
          blur: () => send({ type: "blur" })
        });
      case "minus":
      case "plus": {
        const dir = part === "minus" ? -1 : 1;
        const stop = () => send({ type: "hold-stop" });
        return bundle(btn(s, dir), {
          pointerdown: (ev) => {
            if ((ev.button ?? 0) !== 0 || inactive(s)) return;
            ev.preventDefault();
            send({ type: "hold-start", dir });
          },
          pointerup: stop,
          pointercancel: stop,
          pointerleave: stop,
          click: (ev) => {
            if (ev.detail === 0) send({ type: "step", dir });
          }
        });
      }
      case "unit":
        return unit ? bundle({ "aria-hidden": "true", "data-cherrie-part": "unit" }) : null;
      case "hidden":
        return bundle({ type: "hidden", name: name || void 0, value: s.value == null ? "" : String(s.value) });
      case "error":
        return errorProps(errId, s.error ? rangeText() : "", s.errorMade);
      default:
        return bundle();
    }
  }
  function children(s, part) {
    if (part === "minus") return [iconSlot("minus", "bold")];
    if (part === "plus") return [iconSlot("plus", "bold")];
    if (part === "unit") return [unit];
    if (part === "error") return errorChildren(s.error ? rangeText() : "");
    return void 0;
  }
  const controls = {
    value: {
      ...CONTROLS.value,
      // 승인된 값(base)으로 값·칸 글자·오류를 되돌린다. 알림(change)·validity 효과는 버린다
      keep: (next, prev, fx) => {
        const v = prev.typed ? prev.base : prev.value;
        return [
          { ...next, value: v, base: v, typed: false, text: shown(v, next.focused), error: prev.error, errorMade: prev.errorMade },
          fx.filter((f) => !(f.type === "emit" || f.type === "validity"))
        ];
      }
    }
  };
  return createMachine({
    controls,
    initial,
    transition,
    props,
    children,
    // 처음부터 범위 밖이면 그 문장을 입력 칸의 setCustomValidity 에도 건다(옛 스크립트와 같다)
    onConnect: (send) => {
      if (initial.error) send({ type: "sync-validity" });
      return () => send({ type: "hold-stop" });
    },
    api: (send, get) => ({
      getValue: () => get().value,
      setValue: (v) => send({ type: "set-value", value: v }),
      refresh: () => {
      }
    })
  });
}
