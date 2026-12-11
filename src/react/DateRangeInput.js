/* 생성물 — 고치지 않는다. 원천: src/partmap/date-range-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { dateRangeInput as spec } from "../headless/core/date-range-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/date-range-input.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "date-range-input": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "label" | "help" | "box" | "start" | "sep" | "end" | "clear" | "toggle" | "pop" | "hiddenStart" | "hiddenEnd" | "live" | "error">} */ (spec), { decorate: describe, displayName: "DateRangeInput" });

/** 헤드리스 부위 box. 헤드리스가 만드는 칸 틀(role=group). 팝오버의 기준(anchor)이고, 오류가 새로 보이면 흔들린다(data-shake) */
const DateRangeInputInputGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputInputGroup({ className, children, ...props }, ref) {
  return h(H.Box, { ...props, ref, className: cx("cherrie-date-range-input__box", className) }, children, h(DateRangeInputStartInput), h(DateRangeInputSeparator), h(DateRangeInputEndInput), h(DateRangeInputClear), h(DateRangeInputTrigger), h(DateRangeInputPopup));
});
DateRangeInputInputGroup.displayName = "DateRangeInput.InputGroup";

/** 헤드리스 부위 start */
const DateRangeInputStartInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputStartInput({ className, children, ...props }, ref) {
  return h(H.Start, { ...props, ref, className: cx("cherrie-date-range-input__field", className) }, children);
});
DateRangeInputStartInput.displayName = "DateRangeInput.StartInput";

/** 헤드리스 부위 sep */
const DateRangeInputSeparator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputSeparator({ className, children, ...props }, ref) {
  return h(H.Sep, { ...props, ref, className: cx("cherrie-date-range-input__sep", className) }, children);
});
DateRangeInputSeparator.displayName = "DateRangeInput.Separator";

/** 헤드리스 부위 end */
const DateRangeInputEndInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputEndInput({ className, children, ...props }, ref) {
  return h(H.End, { ...props, ref, className: cx("cherrie-date-range-input__field", className) }, children);
});
DateRangeInputEndInput.displayName = "DateRangeInput.EndInput";

/** 헤드리스 부위 clear */
const DateRangeInputClear = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputClear({ className, children, ...props }, ref) {
  return h(H.Clear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-range-input__clear", className) }, children);
});
DateRangeInputClear.displayName = "DateRangeInput.Clear";

/** 헤드리스 부위 toggle */
const DateRangeInputTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputTrigger({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-range-input__open", className) }, children);
});
DateRangeInputTrigger.displayName = "DateRangeInput.Trigger";

/** 헤드리스 부위 pop */
const DateRangeInputPopup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputPopup({ className, children, ...props }, ref) {
  return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-date-range-input__pop", className) }, children);
});
DateRangeInputPopup.displayName = "DateRangeInput.Popup";

/** 헤드리스 부위 hiddenStart. 헤드리스가 만드는 폼 값 칸(시작일) */
const DateRangeInputHiddenStart = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputHiddenStart({ className, children, ...props }, ref) {
  return h(H.HiddenStart, { ...props, ref, className: cx(className) }, children);
});
DateRangeInputHiddenStart.displayName = "DateRangeInput.HiddenStart";

/** 헤드리스 부위 hiddenEnd. 헤드리스가 만드는 폼 값 칸(종료일) */
const DateRangeInputHiddenEnd = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputHiddenEnd({ className, children, ...props }, ref) {
  return h(H.HiddenEnd, { ...props, ref, className: cx(className) }, children);
});
DateRangeInputHiddenEnd.displayName = "DateRangeInput.HiddenEnd";

/** 헤드리스 부위 live. 끝과 시작을 바꿨다고 읽어 주는 알림 칸 */
const DateRangeInputLive = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputLive({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
DateRangeInputLive.displayName = "DateRangeInput.Live";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸 */
const DateRangeInputError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateRangeInputError.displayName = "DateRangeInput.Error";

/** 헤드리스 부위 root */
const DateRangeInputRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-date-range-input", className) }, children == null ? children : h(H.Scope, { ranks: {"box":1} }, children), h(H.Slot, { part: "box", rank: 1, render: DateRangeInputInputGroup }), h(DateRangeInputHiddenStart), h(DateRangeInputHiddenEnd), h(DateRangeInputLive), h(DateRangeInputError));
});
DateRangeInputRoot.displayName = "DateRangeInput.Root";

/** 헤드리스 부위 label */
const DateRangeInputLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputLabel({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateRangeInputLabel.displayName = "DateRangeInput.Label";

/** 헤드리스 부위 help */
const DateRangeInputDescription = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DateRangeInputDescription({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "box", rank: 0, render: DateRangeInputInputGroup }), h(H.Help, { ...props, ref, className: cx("cherrie-field__help", className) }, children == null ? children : h(H.Scope, { ranks: {"box":0} }, children)));
});
DateRangeInputDescription.displayName = "DateRangeInput.Description";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ getValue(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; setDisabled(...args: unknown[]): unknown; setReadOnly(...args: unknown[]): unknown; validate(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(InputGroup, StartInput, Separator, EndInput, Clear, Trigger, Popup, HiddenStart, HiddenEnd, Live, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const DateRangeInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(min, max, format, weekStart, weekends, today, now, start, end, nameStart, nameEnd, presets, required, disabled, readOnly, label, labelId, helpId)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { min?: string; max?: string; format?: string; weekStart?: string; weekends?: boolean; today?: string; now?: string; start?: string; end?: string; nameStart?: string; nameEnd?: string; presets?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; label?: string; labelId?: string; helpId?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "DateRangeInput",
  Root: DateRangeInputRoot,
  Label: DateRangeInputLabel,
  Description: DateRangeInputDescription,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
