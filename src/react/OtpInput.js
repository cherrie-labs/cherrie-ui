/* 생성물 — 고치지 않는다. 원천: src/partmap/otp-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { otpInput as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "OtpInput" });

/** 헤드리스 부위 cells. 헤드리스가 만드는 칸 상자. 칸은 코어가 그린다 */
const OtpInputCells = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputCells({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Cells, { ...props, ref, className: cx("cherrie-otp-input__cells", className) }, children == null ? children : h(H.Scope, { ranks: {"error":1} }, children)), h(H.Slot, { part: "error", rank: 1, render: OtpInputError }));
});
OtpInputCells.displayName = "OtpInput.Cells";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸 */
const OtpInputHiddenInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputHiddenInput({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
OtpInputHiddenInput.displayName = "OtpInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 만드는 오류 문장 칸 */
const OtpInputError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
OtpInputError.displayName = "OtpInput.Error";

/** 디자인만의 부위(div). 필드 묶음. 오류 문장이 이 묶음 끝에 붙는다 */
const OtpInputField = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputField({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: {"error":0} }, children), h(H.Slot, { part: "error", rank: 0, render: OtpInputError }));
});
OtpInputField.displayName = "OtpInput.Field";

/** 헤드리스 부위 root */
const OtpInputRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputRoot({ className, children, ...props }, ref) {
  return h(H.Root, { "role": "group", ...props, ref, className: cx("cherrie-otp-input", className) }, h(OtpInputCells), children, h(OtpInputHiddenInput));
});
OtpInputRoot.displayName = "OtpInput.Root";

/** 디자인만의 부위(div) */
const OtpInputResendRow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputResendRow({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-otp-input__resend", className) }, children);
});
OtpInputResendRow.displayName = "OtpInput.ResendRow";

/** 헤드리스 부위 timer */
const OtpInputTimer = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputTimer({ className, children, ...props }, ref) {
  return h(H.Timer, { "data-otp-timer": "", ...props, ref, className: cx("cherrie-type-numeric", className) }, children);
});
OtpInputTimer.displayName = "OtpInput.Timer";

/** 헤드리스 부위 resend */
const OtpInputResend = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputResend({ className, children, ...props }, ref) {
  return h(H.Resend, { "type": "button", "data-otp-resend": "", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
});
OtpInputResend.displayName = "OtpInput.Resend";

/** 헤드리스 부위 hint */
const OtpInputHint = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function OtpInputHint({ className, children, ...props }, ref) {
  return h(H.Hint, { "data-otp-hint": "", ...props, ref, className: cx(className) }, children);
});
OtpInputHint.displayName = "OtpInput.Hint";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(length, name, cellLabel, value, invalid, disabled, readOnly, timer, hasTimer)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function OtpInput(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Cells, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(OtpInput, {
  Field: OtpInputField,
  Root: OtpInputRoot,
  ResendRow: OtpInputResendRow,
  Timer: OtpInputTimer,
  Resend: OtpInputResend,
  Hint: OtpInputHint,
  useApi: H.useApi,
  Headless: H
});
