/* 생성물 — 고치지 않는다. 원천: src/headless/core/slider.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle } from "./machine.js";
const num = (v, d) => {
  if (v == null || v === "") return d;
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
function places(x) {
  const t = String(x);
  if (t.includes("e-")) return parseInt(t.split("e-")[1], 10);
  const i = t.indexOf(".");
  return i < 0 ? 0 : t.length - i - 1;
}
export function snapRange(v, r) {
  const { min, step } = r;
  if (r.max < min) return min;
  let n = Math.min(r.max, Math.max(min, v));
  if (!step) return n;
  const p = Math.max(places(step), places(min));
  const fix = (x) => Number(x.toFixed(p));
  const top = fix(min + Math.floor(fix((r.max - min) / step)) * step);
  n = fix(min + Math.floor(fix((n - min) / step) + 0.5) * step);
  return Math.min(top, Math.max(min, n));
}
function stepOf(v) {
  if (v == null || v === "") return 1;
  if (String(v).toLowerCase() === "any") return null;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 1;
}
const CONTROLS = {
  value: {
    // range 는 늘 값이 있다(null 이 없다). nullable 을 달지 않아 알리는 값의 타입이 number 다
    type: "number",
    get: (s) => s.value,
    set: (v) => ({ type: "set-value", value: v }),
    normalize: (v) => num(v, 0)
  }
};
export const slider = {
  name: "slider",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    input: { find: [{ native: "input[type=range]" }], tag: "input" },
    output: { find: [{ native: "output" }], tag: "output" }
  },
  options: {
    unit: { attr: "data-unit" },
    format: { attr: "data-format" },
    value: { part: "input", prop: "value" },
    min: { part: "input", attr: "min" },
    max: { part: "input", attr: "max" },
    step: { part: "input", attr: "step" },
    disabled: { part: "input", prop: "disabled" }
  },
  controls: CONTROLS,
  create: (init) => createSlider(init)
};
export function createSlider(init) {
  const o = init.options;
  const unit = String(o.unit || "");
  const comma = o.format === "comma";
  const fmt = (v) => (comma ? Number(v).toLocaleString("ko-KR") : String(v)) + unit;
  const r0 = { min: num(o.min, 0), max: num(o.max, 100), step: stepOf(o.step) };
  const initial = { ...r0, value: snapRange(num(o.value, (r0.min + r0.max) / 2), r0), disabled: !!o.disabled };
  const ratio = (s) => s.max > s.min ? Math.min(1, Math.max(0, (s.value - s.min) / (s.max - s.min))) : 0;
  function transition(s, e) {
    switch (e.type) {
      case "input": {
        const value = num(e.value, s.value);
        return value === s.value ? s : { ...s, value };
      }
      case "set-value": {
        const value = snapRange(num(e.value, s.value), s);
        return value === s.value ? s : { ...s, value };
      }
      case "$options": {
        const n = (
          /** @type {any} */
          e.options
        );
        const r = { min: num(n.min, 0), max: num(n.max, 100), step: stepOf(n.step) };
        return { ...s, ...r, disabled: !!n.disabled, value: snapRange(num(n.value, s.value), r) };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "input":
        return bundle({ value: String(s.value), min: String(s.min), max: String(s.max), "aria-valuetext": fmt(s.value) }, {
          input: (ev, info) => send({ type: "input", value: info.value })
        }, { "--_p": String(ratio(s)) });
      case "output":
        return bundle({ "data-cherrie-part": "output" });
      default:
        return bundle();
    }
  }
  function children(s, part) {
    return part === "output" ? [fmt(s.value)] : void 0;
  }
  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    api: (send, get) => ({
      getValue: () => get().value,
      set: (v) => send({ type: "set-value", value: v }),
      setValue: (v) => send({ type: "set-value", value: v })
    })
  });
}
