/* Slider — 네이티브 범위 칸(input type=range) 위에 채운 비율과 값 글자를 얹는다. DOM 을 모른다.
   옛 행동: src/js/slider.js.
   뿌리(data-cherrie="slider") 안에 범위 칸과 값 글자(output)가 있다. 키보드·끌기·접근성 역할은 브라우저의 range 가 맡는다.
   코어는 채운 비율(--_p, 0~1), 값 글자(data-unit 을 붙이고 data-format="comma" 면 천 단위 쉼표), aria-valuetext 를 낸다.
   값의 꼴: number. range 는 늘 값이 있으므로 null 이 없다. */

import { createMachine, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/** @typedef {{ value: number, min: number, max: number, disabled: boolean }} SliderState */

const num = (v, d) => {
  if (v == null || v === "") return d;
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

/**
 * 제어 value(number). 바깥이 제어하는 동안 끌기·키는 요청만 하고, 범위 칸은 승인된 값으로 되돌린다
 */
/** @type {Record<string, import("./contract").ControlSpec>} */
const CONTROLS = {
  value: {
    type: "number",
    // range 는 늘 값이 있다(null 이 없다). 생성 타입이 value: number 가 된다
    nullable: false,
    get: s => s.value,
    set: v => ({ type: "set-value", value: v }),
    normalize: v => num(v, 0)
  }
};

/** @type {ComponentSpec} */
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
  const fmt = v => (comma ? Number(v).toLocaleString("ko-KR") : String(v)) + unit;

  /** @type {SliderState} */
  const initial = { value: num(o.value, 50), min: num(o.min, 0), max: num(o.max, 100), disabled: !!o.disabled };

  const ratio = s => (s.max > s.min ? Math.min(1, Math.max(0, (s.value - s.min) / (s.max - s.min))) : 0);

  /** @param {SliderState} s */
  function transition(s, e) {
    switch (e.type) {
      case "input": {
        const value = num(e.value, s.value);
        return value === s.value ? s : { ...s, value };
      }
      case "set-value": {
        const value = Math.min(s.max, Math.max(s.min, num(e.value, s.value)));
        return value === s.value ? s : { ...s, value };
      }
      case "$options": {
        // 범위 칸의 min·max 가 바뀌면 따라간다(값은 브라우저가 이미 범위 안으로 당겼다)
        const n = /** @type {any} */ (e.options);
        return { ...s, min: num(n.min, 0), max: num(n.max, 100), disabled: !!n.disabled, value: num(n.value, s.value) };
      }
      default:
        return s;
    }
  }

  /** @param {SliderState} s */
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

  /** @param {SliderState} s */
  function children(s, part) {
    return part === "output" ? [fmt(s.value)] : undefined;
  }

  return createMachine({
    controls: CONTROLS,
    initial,
    transition,
    props,
    children,
    api: (send, get) => ({
      getValue: () => get().value,
      set: v => send({ type: "set-value", value: v }),
      setValue: v => send({ type: "set-value", value: v })
    })
  });
}
