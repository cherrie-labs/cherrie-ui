/* 생성물 — 고치지 않는다. 원천: src/partmap/time-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { timeInput as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "TimeInput" });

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

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(name, inputName, value, inputValue, step, min, max, hour12, required, disabled, readOnly, described, label, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function TimeInput(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Trigger, Popup, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(TimeInput, {
  Root: TimeInputRoot,
  Label: TimeInputLabel,
  InputGroup: TimeInputInputGroup,
  Input: TimeInputInput,
  useApi: H.useApi,
  Headless: H
});
