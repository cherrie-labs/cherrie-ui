/* 생성물 — 고치지 않는다. 원천: src/partmap/slider.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { slider as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Slider" });

/** 헤드리스 부위 root */
const SliderRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SliderRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-slider", className) }, children);
});
SliderRoot.displayName = "Slider.Root";

/** 디자인만의 부위(div) */
const SliderHeader = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SliderHeader({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-slider__head", className) }, children);
});
SliderHeader.displayName = "Slider.Header";

/** 디자인만의 부위(label) */
const SliderLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SliderLabel({ as, className, children, ...props }, ref) {
  return h(as || "label", { ...((as || "label") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-slider__label", className) }, children);
});
SliderLabel.displayName = "Slider.Label";

/** 헤드리스 부위 output. 값 글자. 헤드리스가 단위·쉼표를 붙여 쓴다 */
const SliderValue = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SliderValue({ className, children, ...props }, ref) {
  return h(H.Output, { ...props, ref, className: cx("cherrie-slider__value", className) }, children);
});
SliderValue.displayName = "Slider.Value";

/** 헤드리스 부위 input. 네이티브 범위 칸. 채운 비율은 --_p(0~1) */
const SliderInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SliderInput({ className, children, ...props }, ref) {
  return h(H.Input, { "type": "range", ...props, ref, className: cx("cherrie-slider__input", className) }, children);
});
SliderInput.displayName = "Slider.Input";

/** 디자인만의 부위(div) */
const SliderScale = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SliderScale({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-slider__scale", className) }, children);
});
SliderScale.displayName = "Slider.Scale";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(unit, format, value, min, max, step, disabled)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Slider(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Slider, {
  Root: SliderRoot,
  Header: SliderHeader,
  Label: SliderLabel,
  Value: SliderValue,
  Input: SliderInput,
  Scale: SliderScale,
  useApi: H.useApi,
  Headless: H
});
