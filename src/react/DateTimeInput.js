/* 생성물 — 고치지 않는다. 원천: src/partmap/datetime-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { datetimeInput as spec } from "../headless/core/datetime-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/datetime-input.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "datetime-input": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").DatetimeInputSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "DateTimeInput" });

/** 헤드리스 부위 timeClear */
const DateTimeInputTimeClear = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputTimeClear({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.TimeClear), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-datetime-input__clear", className) }, children);
});
DateTimeInputTimeClear.displayName = "DateTimeInput.TimeClear";

/** 헤드리스 부위 tz. 이 기기의 시간대 한 줄. 안쪽 칸의 aria-describedby 가 가리킨다 */
const DateTimeInputTimeZone = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputTimeZone({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Tz), { ...props, ref, className: cx("cherrie-field__help", "cherrie-datetime-input__tz", className) }, children);
});
DateTimeInputTimeZone.displayName = "DateTimeInput.TimeZone";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(YYYY-MM-DDTHH:MM) */
const DateTimeInputHiddenInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputHiddenInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Hidden), { ...props, ref, className: cx(className) }, children);
});
DateTimeInputHiddenInput.displayName = "DateTimeInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸(합친 값의 범위·필수) */
const DateTimeInputError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateTimeInputError.displayName = "DateTimeInput.Error";

/** 헤드리스 부위 root */
const DateTimeInputRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-field", "cherrie-datetime-input", className) }, children == null ? children : h(H.Scope, { ranks: {"tz":1} }, children), h(H.Slot, { part: "tz", rank: 1, render: DateTimeInputTimeZone }), h(DateTimeInputHiddenInput), h(DateTimeInputError));
});
DateTimeInputRoot.displayName = "DateTimeInput.Root";

/** 헤드리스 부위 label */
const DateTimeInputLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Label), { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateTimeInputLabel.displayName = "DateTimeInput.Label";

/** 헤드리스 부위 row. role=group. 안에 DateInput 과 TimeInput 을 둔다. 오류가 새로 보이면 흔들린다(data-shake) */
const DateTimeInputRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputRow({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Row), { ...props, ref, className: cx("cherrie-datetime-input__row", className) }, children);
});
DateTimeInputRow.displayName = "DateTimeInput.Row";

/** 헤드리스 부위 dateHost. 안쪽 DateInput 의 뿌리(data-cherrie="date-input") */
const DateTimeInputDateInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputDateInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.DateHost), { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children);
});
DateTimeInputDateInput.displayName = "DateTimeInput.DateInput";

/** 헤드리스 부위 dateField. 안쪽 DateInput 의 칸. 꺼짐·읽기 전용을 뿌리에서 받아 건다 */
const DateTimeInputDateField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputDateField({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.DateField), { ...props, ref, className: cx("cherrie-input", className) }, children);
});
DateTimeInputDateField.displayName = "DateTimeInput.DateField";

/** 헤드리스 부위 timeHost. 안쪽 TimeInput 의 뿌리(data-cherrie="time-input") */
const DateTimeInputTimeInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputTimeInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.TimeHost), { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children);
});
DateTimeInputTimeInput.displayName = "DateTimeInput.TimeInput";

/** 헤드리스 부위 timeField */
const DateTimeInputTimeField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputTimeField({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.TimeField), { ...props, ref, className: cx("cherrie-input", className) }, children), h(DateTimeInputTimeClear));
});
DateTimeInputTimeField.displayName = "DateTimeInput.TimeField";

/** 헤드리스 부위 help */
const DateTimeInputDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateTimeInputDescription({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "tz", rank: 0, render: DateTimeInputTimeZone }), h(/** @type {React.ElementType} */ (H.Help), { ...props, ref, className: cx("cherrie-field__help", className) }, children == null ? children : h(H.Scope, { ranks: {"tz":0} }, children)));
});
DateTimeInputDescription.displayName = "DateTimeInput.Description";

// 만들어 넣는 부위(TimeClear, TimeZone, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const DateTimeInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(name, value, min, max, format, hour12, timezone, required, disabled, readOnly, labelId, tzId, dateValue, timeValue)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { name?: string | undefined; min?: string | undefined; max?: string | undefined; format?: string | undefined; hour12?: boolean | undefined; timezone?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; labelId?: string | undefined; tzId?: string | undefined; dateValue?: string | undefined; timeValue?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "DateTimeInput",
  Root: DateTimeInputRoot,
  Label: DateTimeInputLabel,
  Row: DateTimeInputRow,
  DateInput: DateTimeInputDateInput,
  DateField: DateTimeInputDateField,
  TimeInput: DateTimeInputTimeInput,
  TimeField: DateTimeInputTimeField,
  Description: DateTimeInputDescription,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<DateTimeInput.Root>) 대신 이 이름을 가져다 쓴다
export { DateTimeInputRoot, DateTimeInputLabel, DateTimeInputRow, DateTimeInputDateInput, DateTimeInputDateField, DateTimeInputTimeInput, DateTimeInputTimeField, DateTimeInputDescription };
