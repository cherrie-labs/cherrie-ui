/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DateInput.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { dateInput as spec } from "../headless/core/date-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/date-input.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "date-input": classes });
const H = createComponent(spec, { decorate: describe, displayName: "DateInput" });
const DateInputClear = forwardPart(function DateInputClear2({ className, children, ...props }, ref) {
  return h(H.Clear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__clear", className) }, children);
});
DateInputClear.displayName = "DateInput.Clear";
const DateInputTrigger = forwardPart(function DateInputTrigger2({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__open", className) }, children);
});
DateInputTrigger.displayName = "DateInput.Trigger";
const DateInputPopup = forwardPart(function DateInputPopup2({ className, children, ...props }, ref) {
  return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-date-input__pop", className) }, children);
});
DateInputPopup.displayName = "DateInput.Popup";
const DateInputHiddenInput = forwardPart(function DateInputHiddenInput2({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
DateInputHiddenInput.displayName = "DateInput.HiddenInput";
const DateInputError = forwardPart(function DateInputError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateInputError.displayName = "DateInput.Error";
const DateInputRoot = forwardPart(function DateInputRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children, h(DateInputHiddenInput), h(DateInputError));
});
DateInputRoot.displayName = "DateInput.Root";
const DateInputLabel = forwardPart(function DateInputLabel2({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateInputLabel.displayName = "DateInput.Label";
const DateInputInputGroup = forwardPart(function DateInputInputGroup2({ className, children, ...props }, ref) {
  return h(H.Box, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-date-input__box", className) }, children, h(DateInputClear), h(DateInputTrigger), h(DateInputPopup));
});
DateInputInputGroup.displayName = "DateInput.InputGroup";
const DateInputInput = forwardPart(function DateInputInput2({ className, children, ...props }, ref) {
  return h(H.Input, { ...props, ref, className: cx("cherrie-input", className) }, children);
});
DateInputInput.displayName = "DateInput.Input";
const DateInputDescription = forwardPart(function DateInputDescription2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__help", className) }, children);
});
DateInputDescription.displayName = "DateInput.Description";
export const DateInput = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "DateInput", Root: DateInputRoot, Label: DateInputLabel, InputGroup: DateInputInputGroup, Input: DateInputInput, Description: DateInputDescription, useApi: H.useApi, Headless: H });
export { DateInputRoot, DateInputLabel, DateInputInputGroup, DateInputInput, DateInputDescription };
