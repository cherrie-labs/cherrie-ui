/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/OtpInput.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { otpInput as spec } from "../headless/core/otp-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/otp-input.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "otp-input": classes });
const H = createComponent(spec, { decorate: describe, displayName: "OtpInput" });
const OtpInputCells = forwardPart(function OtpInputCells2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Cells, { ...props, ref, className: cx("cherrie-otp-input__cells", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 1 } }, children)), h(H.Slot, { part: "error", rank: 1, render: OtpInputError }));
});
OtpInputCells.displayName = "OtpInput.Cells";
const OtpInputHiddenInput = forwardPart(function OtpInputHiddenInput2({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
OtpInputHiddenInput.displayName = "OtpInput.HiddenInput";
const OtpInputError = forwardPart(function OtpInputError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
OtpInputError.displayName = "OtpInput.Error";
const OtpInputField = forwardPart(function OtpInputField2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 0 } }, children), h(H.Slot, { part: "error", rank: 0, render: OtpInputError }));
});
OtpInputField.displayName = "OtpInput.Field";
const OtpInputRoot = forwardPart(function OtpInputRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { "role": "group", ...props, ref, className: cx("cherrie-otp-input", className) }, h(OtpInputCells), children, h(OtpInputHiddenInput));
});
OtpInputRoot.displayName = "OtpInput.Root";
const OtpInputResendRow = forwardPart(function OtpInputResendRow2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-otp-input__resend", className) }, children);
});
OtpInputResendRow.displayName = "OtpInput.ResendRow";
const OtpInputTimer = forwardPart(function OtpInputTimer2({ className, children, ...props }, ref) {
  return h(H.Timer, { "data-otp-timer": "", ...props, ref, className: cx("cherrie-type-numeric", className) }, children);
});
OtpInputTimer.displayName = "OtpInput.Timer";
const OtpInputResend = forwardPart(function OtpInputResend2({ className, children, ...props }, ref) {
  return h(H.Resend, { "type": "button", "data-otp-resend": "", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
});
OtpInputResend.displayName = "OtpInput.Resend";
const OtpInputHint = forwardPart(function OtpInputHint2({ className, children, ...props }, ref) {
  return h(H.Hint, { "data-otp-hint": "", ...props, ref, className: cx(className) }, children);
});
OtpInputHint.displayName = "OtpInput.Hint";
export const OtpInput = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "OtpInput", Field: OtpInputField, Root: OtpInputRoot, ResendRow: OtpInputResendRow, Timer: OtpInputTimer, Resend: OtpInputResend, Hint: OtpInputHint, useApi: H.useApi, Headless: H });
export { OtpInputField, OtpInputRoot, OtpInputResendRow, OtpInputTimer, OtpInputResend, OtpInputHint };
