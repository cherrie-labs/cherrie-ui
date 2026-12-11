/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/DateTimeInput.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { datetimeInput as spec } from "../headless/core/datetime-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/datetime-input.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "datetime-input": classes });
const H = createComponent(spec, { decorate: describe, displayName: "DateTimeInput" });
const DateTimeInputTimeClear = forwardPart(function DateTimeInputTimeClear2({ className, children, ...props }, ref) {
  return h(H.TimeClear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-datetime-input__clear", className) }, children);
});
DateTimeInputTimeClear.displayName = "DateTimeInput.TimeClear";
const DateTimeInputTimeZone = forwardPart(function DateTimeInputTimeZone2({ className, children, ...props }, ref) {
  return h(H.Tz, { ...props, ref, className: cx("cherrie-field__help", "cherrie-datetime-input__tz", className) }, children);
});
DateTimeInputTimeZone.displayName = "DateTimeInput.TimeZone";
const DateTimeInputHiddenInput = forwardPart(function DateTimeInputHiddenInput2({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
DateTimeInputHiddenInput.displayName = "DateTimeInput.HiddenInput";
const DateTimeInputError = forwardPart(function DateTimeInputError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateTimeInputError.displayName = "DateTimeInput.Error";
const DateTimeInputRoot = forwardPart(function DateTimeInputRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-datetime-input", className) }, children == null ? children : h(H.Scope, { ranks: { "tz": 1 } }, children), h(H.Slot, { part: "tz", rank: 1, render: DateTimeInputTimeZone }), h(DateTimeInputHiddenInput), h(DateTimeInputError));
});
DateTimeInputRoot.displayName = "DateTimeInput.Root";
const DateTimeInputLabel = forwardPart(function DateTimeInputLabel2({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateTimeInputLabel.displayName = "DateTimeInput.Label";
const DateTimeInputRow = forwardPart(function DateTimeInputRow2({ className, children, ...props }, ref) {
  return h(H.Row, { ...props, ref, className: cx("cherrie-datetime-input__row", className) }, children);
});
DateTimeInputRow.displayName = "DateTimeInput.Row";
const DateTimeInputDateInput = forwardPart(function DateTimeInputDateInput2({ className, children, ...props }, ref) {
  return h(H.DateHost, { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children);
});
DateTimeInputDateInput.displayName = "DateTimeInput.DateInput";
const DateTimeInputDateField = forwardPart(function DateTimeInputDateField2({ className, children, ...props }, ref) {
  return h(H.DateField, { ...props, ref, className: cx("cherrie-input", className) }, children);
});
DateTimeInputDateField.displayName = "DateTimeInput.DateField";
const DateTimeInputTimeInput = forwardPart(function DateTimeInputTimeInput2({ className, children, ...props }, ref) {
  return h(H.TimeHost, { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children);
});
DateTimeInputTimeInput.displayName = "DateTimeInput.TimeInput";
const DateTimeInputTimeField = forwardPart(function DateTimeInputTimeField2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.TimeField, { ...props, ref, className: cx("cherrie-input", className) }, children), h(DateTimeInputTimeClear));
});
DateTimeInputTimeField.displayName = "DateTimeInput.TimeField";
const DateTimeInputDescription = forwardPart(function DateTimeInputDescription2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "tz", rank: 0, render: DateTimeInputTimeZone }), h(H.Help, { ...props, ref, className: cx("cherrie-field__help", className) }, children == null ? children : h(H.Scope, { ranks: { "tz": 0 } }, children)));
});
DateTimeInputDescription.displayName = "DateTimeInput.Description";
export const DateTimeInput = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "DateTimeInput", Root: DateTimeInputRoot, Label: DateTimeInputLabel, Row: DateTimeInputRow, DateInput: DateTimeInputDateInput, DateField: DateTimeInputDateField, TimeInput: DateTimeInputTimeInput, TimeField: DateTimeInputTimeField, Description: DateTimeInputDescription, useApi: H.useApi, Headless: H });
export { DateTimeInputRoot, DateTimeInputLabel, DateTimeInputRow, DateTimeInputDateInput, DateTimeInputDateField, DateTimeInputTimeInput, DateTimeInputTimeField, DateTimeInputDescription };
