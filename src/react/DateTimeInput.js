/* 생성물 — 고치지 않는다. 원천: src/partmap/datetime-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { datetimeInput as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "DateTimeInput" });

/** 헤드리스 부위 timeClear */
const DateTimeInputTimeClear = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputTimeClear({ className, children, ...props }, ref) {
  return h(H.TimeClear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-datetime-input__clear", className) }, children);
});
DateTimeInputTimeClear.displayName = "DateTimeInput.TimeClear";

/** 헤드리스 부위 tz. 이 기기의 시간대 한 줄. 안쪽 칸의 aria-describedby 가 가리킨다 */
const DateTimeInputTimeZone = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputTimeZone({ className, children, ...props }, ref) {
  return h(H.Tz, { ...props, ref, className: cx("cherrie-field__help", "cherrie-datetime-input__tz", className) }, children);
});
DateTimeInputTimeZone.displayName = "DateTimeInput.TimeZone";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(YYYY-MM-DDTHH:MM) */
const DateTimeInputHiddenInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputHiddenInput({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
DateTimeInputHiddenInput.displayName = "DateTimeInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸(합친 값의 범위·필수) */
const DateTimeInputError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateTimeInputError.displayName = "DateTimeInput.Error";

/** 헤드리스 부위 root */
const DateTimeInputRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-datetime-input", className) }, children == null ? children : h(H.Scope, { ranks: {"tz":1} }, children), h(H.Slot, { part: "tz", rank: 1, render: DateTimeInputTimeZone }), h(DateTimeInputHiddenInput), h(DateTimeInputError));
});
DateTimeInputRoot.displayName = "DateTimeInput.Root";

/** 헤드리스 부위 label */
const DateTimeInputLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputLabel({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateTimeInputLabel.displayName = "DateTimeInput.Label";

/** 헤드리스 부위 row. role=group. 안에 DateInput 과 TimeInput 을 둔다. 오류가 새로 보이면 흔들린다(data-shake) */
const DateTimeInputRow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputRow({ className, children, ...props }, ref) {
  return h(H.Row, { ...props, ref, className: cx("cherrie-datetime-input__row", className) }, children);
});
DateTimeInputRow.displayName = "DateTimeInput.Row";

/** 헤드리스 부위 dateHost. 안쪽 DateInput 의 뿌리(data-cherrie="date-input") */
const DateTimeInputDateInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputDateInput({ className, children, ...props }, ref) {
  return h(H.DateHost, { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children);
});
DateTimeInputDateInput.displayName = "DateTimeInput.DateInput";

/** 헤드리스 부위 dateField. 안쪽 DateInput 의 칸. 꺼짐·읽기 전용을 뿌리에서 받아 건다 */
const DateTimeInputDateField = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputDateField({ className, children, ...props }, ref) {
  return h(H.DateField, { ...props, ref, className: cx("cherrie-input", className) }, children);
});
DateTimeInputDateField.displayName = "DateTimeInput.DateField";

/** 헤드리스 부위 timeHost. 안쪽 TimeInput 의 뿌리(data-cherrie="time-input") */
const DateTimeInputTimeInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputTimeInput({ className, children, ...props }, ref) {
  return h(H.TimeHost, { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children);
});
DateTimeInputTimeInput.displayName = "DateTimeInput.TimeInput";

/** 헤드리스 부위 timeField */
const DateTimeInputTimeField = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputTimeField({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.TimeField, { ...props, ref, className: cx("cherrie-input", className) }, children), h(DateTimeInputTimeClear));
});
DateTimeInputTimeField.displayName = "DateTimeInput.TimeField";

/** 헤드리스 부위 help */
const DateTimeInputDescription = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateTimeInputDescription({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "tz", rank: 0, render: DateTimeInputTimeZone }), h(H.Help, { ...props, ref, className: cx("cherrie-field__help", className) }, children == null ? children : h(H.Scope, { ranks: {"tz":0} }, children)));
});
DateTimeInputDescription.displayName = "DateTimeInput.Description";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(name, value, min, max, format, hour12, timezone, required, disabled, readOnly, labelId, tzId, dateValue, timeValue)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function DateTimeInput(props) {
  return h(H, props);
}
// 만들어 넣는 부위(TimeClear, TimeZone, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(DateTimeInput, {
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
