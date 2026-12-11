/* 생성물 — 고치지 않는다. 원천: src/partmap/slider.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { slider as spec } from "../headless/core/slider.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/slider.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "slider": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").SliderSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Slider" });

/** 헤드리스 부위 root */
const SliderRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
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
 * @param {React.ForwardedRef<HTMLElementTagNameMap["output"]>} ref
 */ function SliderValue({ className, children, ...props }, ref) {
  return h(H.Output, { ...props, ref, className: cx("cherrie-slider__value", className) }, children);
});
SliderValue.displayName = "Slider.Value";

/** 헤드리스 부위 input. 네이티브 범위 칸. 채운 비율은 --_p(0~1) */
const SliderInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SliderInput({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Input), { "type": "range", ...props, ref, className: cx("cherrie-slider__input", className) }, children);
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

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Slider = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(unit, format, value, min, max, step, disabled)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { unit?: string; format?: string; min?: string; max?: string; step?: string; disabled?: boolean; value?: number | null; defaultValue?: number | null; onValueChange?: (value: number) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Slider",
  Root: SliderRoot,
  Header: SliderHeader,
  Label: SliderLabel,
  Value: SliderValue,
  Input: SliderInput,
  Scale: SliderScale,
  useApi: H.useApi,
  Headless: H
});
