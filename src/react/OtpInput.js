/* 생성물 — 고치지 않는다. 원천: src/partmap/otp-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { otpInput as spec } from "../headless/core/otp-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/otp-input.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "otp-input": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").OtpInputSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "OtpInput" });

/** 헤드리스 부위 cells. 헤드리스가 만드는 칸 상자. 칸은 코어가 그린다 */
const OtpInputCells = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputCells({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Cells), { ...props, ref, className: cx("cherrie-otp-input__cells", className) }, children == null ? children : h(H.Scope, { ranks: {"error":1} }, children)), h(H.Slot, { part: "error", rank: 1, render: OtpInputError }));
});
OtpInputCells.displayName = "OtpInput.Cells";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸 */
const OtpInputHiddenInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputHiddenInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Hidden), { ...props, ref, className: cx(className) }, children);
});
OtpInputHiddenInput.displayName = "OtpInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 만드는 오류 문장 칸 */
const OtpInputError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
OtpInputError.displayName = "OtpInput.Error";

/** 디자인만의 부위(div). 필드 묶음. 오류 문장이 이 묶음 끝에 붙는다 */
const OtpInputField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputField({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: {"error":0} }, children), h(H.Slot, { part: "error", rank: 0, render: OtpInputError }));
});
OtpInputField.displayName = "OtpInput.Field";

/** 헤드리스 부위 root */
const OtpInputRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "role": "group", ...props, ref, className: cx("cherrie-otp-input", className) }, h(OtpInputCells), children, h(OtpInputHiddenInput));
});
OtpInputRoot.displayName = "OtpInput.Root";

/** 디자인만의 부위(div) */
const OtpInputResendRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputResendRow({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-otp-input__resend", className) }, children);
});
OtpInputResendRow.displayName = "OtpInput.ResendRow";

/** 헤드리스 부위 timer */
const OtpInputTimer = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputTimer({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Timer), { "data-otp-timer": "", ...props, ref, className: cx("cherrie-type-numeric", className) }, children);
});
OtpInputTimer.displayName = "OtpInput.Timer";

/** 헤드리스 부위 resend */
const OtpInputResend = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputResend({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Resend), { "type": "button", "data-otp-resend": "", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
});
OtpInputResend.displayName = "OtpInput.Resend";

/** 헤드리스 부위 hint */
const OtpInputHint = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function OtpInputHint({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Hint), { "data-otp-hint": "", ...props, ref, className: cx(className) }, children);
});
OtpInputHint.displayName = "OtpInput.Hint";

// 만들어 넣는 부위(Cells, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const OtpInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(length, name, cellLabel, value, invalid, disabled, readOnly, timer, hasTimer)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { length?: number | undefined; name?: string | undefined; cellLabel?: string | undefined; invalid?: string | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; timer?: number | undefined; hasTimer?: boolean | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "OtpInput",
  Field: OtpInputField,
  Root: OtpInputRoot,
  ResendRow: OtpInputResendRow,
  Timer: OtpInputTimer,
  Resend: OtpInputResend,
  Hint: OtpInputHint,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<OtpInput.Field>) 대신 이 이름을 가져다 쓴다
export { OtpInputField, OtpInputRoot, OtpInputResendRow, OtpInputTimer, OtpInputResend, OtpInputHint };
