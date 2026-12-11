/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TimeInput.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { timeInput as spec } from "../headless/core/time-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/time-input.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "time-input": classes });
const H = createComponent(spec, { decorate: describe, displayName: "TimeInput" });
const TimeInputTrigger = forwardPart(function TimeInputTrigger2({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-time-input__open", className) }, children);
});
TimeInputTrigger.displayName = "TimeInput.Trigger";
const TimeInputPopup = forwardPart(function TimeInputPopup2({ className, children, ...props }, ref) {
  return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-time-input__pop", className) }, children);
});
TimeInputPopup.displayName = "TimeInput.Popup";
const TimeInputHiddenInput = forwardPart(function TimeInputHiddenInput2({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
TimeInputHiddenInput.displayName = "TimeInput.HiddenInput";
const TimeInputError = forwardPart(function TimeInputError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TimeInputError.displayName = "TimeInput.Error";
const TimeInputRoot = forwardPart(function TimeInputRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children, h(TimeInputHiddenInput), h(TimeInputError));
});
TimeInputRoot.displayName = "TimeInput.Root";
const TimeInputLabel = forwardPart(function TimeInputLabel2({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
TimeInputLabel.displayName = "TimeInput.Label";
const TimeInputInputGroup = forwardPart(function TimeInputInputGroup2({ className, children, ...props }, ref) {
  return h(H.Box, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-time-input__box", className) }, children, h(TimeInputTrigger), h(TimeInputPopup));
});
TimeInputInputGroup.displayName = "TimeInput.InputGroup";
const TimeInputInput = forwardPart(function TimeInputInput2({ className, children, ...props }, ref) {
  return h(H.Input, { ...props, ref, className: cx("cherrie-input", className) }, children);
});
TimeInputInput.displayName = "TimeInput.Input";
export const TimeInput = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "TimeInput", Root: TimeInputRoot, Label: TimeInputLabel, InputGroup: TimeInputInputGroup, Input: TimeInputInput, useApi: H.useApi, Headless: H });
export { TimeInputRoot, TimeInputLabel, TimeInputInputGroup, TimeInputInput };
