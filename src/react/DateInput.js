/* 생성물 — 고치지 않는다. 원천: src/partmap/date-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { dateInput as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "DateInput" });

/** 헤드리스 부위 clear */
const DateInputClear = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputClear({ className, children, ...props }, ref) {
  return h(H.Clear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__clear", className) }, children);
});
DateInputClear.displayName = "DateInput.Clear";

/** 헤드리스 부위 toggle */
const DateInputTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputTrigger({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__open", className) }, children);
});
DateInputTrigger.displayName = "DateInput.Trigger";

/** 헤드리스 부위 pop */
const DateInputPopup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputPopup({ className, children, ...props }, ref) {
  return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-date-input__pop", className) }, children);
});
DateInputPopup.displayName = "DateInput.Popup";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(YYYY-MM-DD) */
const DateInputHiddenInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputHiddenInput({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
DateInputHiddenInput.displayName = "DateInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸 */
const DateInputError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateInputError.displayName = "DateInput.Error";

/** 헤드리스 부위 root */
const DateInputRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children, h(DateInputHiddenInput), h(DateInputError));
});
DateInputRoot.displayName = "DateInput.Root";

/** 헤드리스 부위 label */
const DateInputLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputLabel({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateInputLabel.displayName = "DateInput.Label";

/** 헤드리스 부위 box. 칸 틀. 단추와 팝오버가 이 안에 붙고, 팝오버의 기준(anchor)이다. 오류가 새로 보이면 흔들린다(data-shake) */
const DateInputInputGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputInputGroup({ className, children, ...props }, ref) {
  return h(H.Box, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-date-input__box", className) }, children, h(DateInputClear), h(DateInputTrigger), h(DateInputPopup));
});
DateInputInputGroup.displayName = "DateInput.InputGroup";

/** 헤드리스 부위 input */
const DateInputInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputInput({ className, children, ...props }, ref) {
  return h(H.Input, { ...props, ref, className: cx("cherrie-input", className) }, children);
});
DateInputInput.displayName = "DateInput.Input";

/** 디자인만의 부위(div). 칸 아래 도움말. 작성자가 쓴다(입력 칸의 aria-describedby 는 작성자가 잇는다) */
const DateInputDescription = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateInputDescription({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__help", className) }, children);
});
DateInputDescription.displayName = "DateInput.Description";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(min, max, format, weekStart, weekends, today, now, name, value, inputValue, quick, required, disabled, readOnly, described, label)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function DateInput(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Clear, Trigger, Popup, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(DateInput, {
  Root: DateInputRoot,
  Label: DateInputLabel,
  InputGroup: DateInputInputGroup,
  Input: DateInputInput,
  Description: DateInputDescription,
  useApi: H.useApi,
  Headless: H
});
