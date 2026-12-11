/* Slider — 네이티브 범위 칸(input type=range) 위에 채운 비율과 값 글자를 얹는다. DOM 을 모른다.
   옛 행동: src/js/slider.js.
   뿌리(data-cherrie="slider") 안에 범위 칸과 값 글자(output)가 있다. 키보드·끌기·접근성 역할은 브라우저의 range 가 맡는다.
   코어는 채운 비율(--_p, 0~1), 값 글자(data-unit 을 붙이고 data-format="comma" 면 천 단위 쉼표), aria-valuetext 를 낸다.
   값의 꼴: number. range 는 늘 값이 있으므로 null 이 없다. */

import { createMachine, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */

/** @typedef {{ value: number, min: number, max: number, step: number | null, disabled: boolean }} SliderState */

/**
 * 명령형 API
 * @typedef {{ getValue: () => number, set: (value: number) => void, setValue: (value: number) => void }} SliderApi
 */

/** @type {(v: unknown, d: number) => number} */
const num = (v, d) => {
  if (v == null || v === "") return d;
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

/** 소수 자릿수(step·min 의 자릿수로 반올림해 0.1 + 0.2 같은 오차를 지운다) */
function places(/** @type {number} */ x) {
  const t = String(x);
  if (t.includes("e-")) return parseInt(t.split("e-")[1], 10);
  const i = t.indexOf(".");
  return i < 0 ? 0 : t.length - i - 1;
}

/**
 * 범위 칸이 값을 받을 때의 브라우저 규칙(HTML range 의 값 정리): 범위 안으로 당기고, min 에서 step 간격의 가장 가까운 값으로 맞춘다.
 * 두 값의 한가운데면 큰 쪽. step 에 맞는 값 가운데 max 를 넘지 않는 가장 큰 값이 실제 끝이다. max < min 이면 min. step 이 null(any)이면 맞추지 않는다.
 * 옛 Cherrie.slider.set 은 input.value 에 넣어 브라우저가 이렇게 정리했다
 * @param {number} v
 * @param {{ min: number, max: number, step: number | null }} r
 * @returns {number}
 */
export function snapRange(v, r) {
  const { min, step } = r;
  if (r.max < min) return min;
  let n = Math.min(r.max, Math.max(min, v));
  if (!step) return n;
  const p = Math.max(places(step), places(min));
  const fix = (/** @type {number} */ x) => Number(x.toFixed(p));
  const top = fix(min + Math.floor(fix((r.max - min) / step)) * step);
  n = fix(min + Math.floor(fix((n - min) / step) + 0.5) * step);
  return Math.min(top, Math.max(min, n));
}

/** step 꼴: 비었으면 1, "any" 면 null(맞추지 않는다), 0 이하·못 읽으면 1(브라우저 기본) */
function stepOf(/** @type {unknown} */ v) {
  if (v == null || v === "") return 1;
  if (String(v).toLowerCase() === "any") return null;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

/**
 * 제어 value(number). 바깥이 제어하는 동안 끌기·키는 요청만 하고, 범위 칸은 승인된 값으로 되돌린다
 */
/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  value: {
    // range 는 늘 값이 있다(null 이 없다). nullable 을 달지 않아 알리는 값의 타입이 number 다
    type: "number",
    get: s => s.value,
    set: v => ({ type: "set-value", value: v }),
    normalize: v => num(v, 0)
  }
};

/** @type {import("./contract").ComponentSpec<SliderApi, import("./contract").NoEvents>} */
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
  create: init => createSlider(init)
};

/** @param {MachineInit} init */
export function createSlider(init) {
  const o = init.options;
  const unit = String(o.unit || "");
  const comma = o.format === "comma";
  /** @param {unknown} v */
  const fmt = v => (comma ? Number(v).toLocaleString("ko-KR") : String(v)) + unit;

  const r0 = { min: num(o.min, 0), max: num(o.max, 100), step: stepOf(o.step) };
  /** @type {SliderState} */
  const initial = { ...r0, value: snapRange(num(o.value, (r0.min + r0.max) / 2), r0), disabled: !!o.disabled };

  /** @param {SliderState} s */
  const ratio = s => (s.max > s.min ? Math.min(1, Math.max(0, (s.value - s.min) / (s.max - s.min))) : 0);

  /** @param {SliderState} s @param {MachineEvent} e @returns {SliderState} */
  function transition(s, e) {
    switch (e.type) {
      case "input": {
        const value = num(e.value, s.value);
        return value === s.value ? s : { ...s, value };
      }
      case "set-value": {
        // 브라우저가 범위 칸에 값을 넣을 때처럼 범위·step 에 맞춘다(제어 값·set() 모두)
        const value = snapRange(num(e.value, s.value), s);
        return value === s.value ? s : { ...s, value };
      }
      case "$options": {
        // 범위 칸의 min·max·step 이 바뀌면 따라간다(값은 브라우저가 이미 정리했다. 같은 규칙으로 한 번 더 맞춘다)
        const n = /** @type {any} */ (e.options);
        const r = { min: num(n.min, 0), max: num(n.max, 100), step: stepOf(n.step) };
        return { ...s, ...r, disabled: !!n.disabled, value: snapRange(num(n.value, s.value), r) };
      }
      default:
        return s;
    }
  }

  /** @param {SliderState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "input":
        // min·max 도 낸다. 공급자 prop 으로 범위를 받는 쪽(React)은 범위 칸에 따로 적지 않아도 되고, 범위를 모른 채 값을 먼저 쓰다
        // 브라우저가 기본 범위(0~100)로 당기는 일이 없다. 바닐라는 마크업의 min·max 를 읽어 같은 값을 쓴다
        return bundle({ value: String(s.value), min: String(s.min), max: String(s.max), "aria-valuetext": fmt(s.value) }, {
          input: (ev, info) => send({ type: "input", value: info.value })
        }, { "--_p": String(ratio(s)) });
      case "output":
        return bundle({ "data-cherrie-part": "output" });
      default:
        return bundle();
    }
  }

  /** @param {SliderState} s @param {string} part */
  function children(s, part) {
    return part === "output" ? [fmt(s.value)] : undefined;
  }

  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    /** @param {(e: import("./contract").MachineEvent) => void} send @param {() => SliderState} get */
    api: (send, get) => /** @satisfies {SliderApi} */ ({
      getValue: () => get().value,
      set: (/** @type {number} */ v) => send({ type: "set-value", value: v }),
      setValue: (/** @type {number} */ v) => send({ type: "set-value", value: v })
    })
  });
}
