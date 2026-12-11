/* 생성물 — 고치지 않는다. 원천: src/partmap/time-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { timeInput as spec } from "../headless/core/time-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/time-input.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "time-input": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "label" | "box" | "input" | "toggle" | "pop" | "hidden" | "error">} */ (spec), { decorate: describe, displayName: "TimeInput" });

/** 헤드리스 부위 toggle */
const TimeInputTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputTrigger({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-time-input__open", className) }, children);
});
TimeInputTrigger.displayName = "TimeInput.Trigger";

/** 헤드리스 부위 pop */
const TimeInputPopup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputPopup({ className, children, ...props }, ref) {
  return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-time-input__pop", className) }, children);
});
TimeInputPopup.displayName = "TimeInput.Popup";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(HH:MM) */
const TimeInputHiddenInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputHiddenInput({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
TimeInputHiddenInput.displayName = "TimeInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸 */
const TimeInputError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TimeInputError.displayName = "TimeInput.Error";

/** 헤드리스 부위 root */
const TimeInputRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children, h(TimeInputHiddenInput), h(TimeInputError));
});
TimeInputRoot.displayName = "TimeInput.Root";

/** 헤드리스 부위 label */
const TimeInputLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputLabel({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
TimeInputLabel.displayName = "TimeInput.Label";

/** 헤드리스 부위 box. 칸 틀. 목록 단추와 목록 상자가 이 안에 붙고, 목록 상자의 기준(anchor)이다. 오류가 새로 보이면 흔들린다(data-shake) */
const TimeInputInputGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputInputGroup({ className, children, ...props }, ref) {
  return h(H.Box, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-time-input__box", className) }, children, h(TimeInputTrigger), h(TimeInputPopup));
});
TimeInputInputGroup.displayName = "TimeInput.InputGroup";

/** 헤드리스 부위 input */
const TimeInputInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TimeInputInput({ className, children, ...props }, ref) {
  return h(H.Input, { ...props, ref, className: cx("cherrie-input", className) }, children);
});
TimeInputInput.displayName = "TimeInput.Input";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; validate(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(Trigger, Popup, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const TimeInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(name, inputName, value, inputValue, step, min, max, hour12, required, disabled, readOnly, described, label, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { name?: string; inputName?: string; inputValue?: string; step?: string; min?: string; max?: string; hour12?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; described?: string; label?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "TimeInput",
  Root: TimeInputRoot,
  Label: TimeInputLabel,
  InputGroup: TimeInputInputGroup,
  Input: TimeInputInput,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
