/* 생성물 — 고치지 않는다. 원천: src/partmap/date-range-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { dateRangeInput as spec } from "../headless/core/date-range-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/date-range-input.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "date-range-input": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").DateRangeInputSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "DateRangeInput" });

/** 헤드리스 부위 box. 헤드리스가 만드는 칸 틀(role=group). 팝오버의 기준(anchor)이고, 오류가 새로 보이면 흔들린다(data-shake) */
const DateRangeInputInputGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputInputGroup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Box), { ...props, ref, className: cx("cherrie-date-range-input__box", className) }, children, h(DateRangeInputStartInput), h(DateRangeInputSeparator), h(DateRangeInputEndInput), h(DateRangeInputClear), h(DateRangeInputTrigger), h(DateRangeInputPopup));
});
DateRangeInputInputGroup.displayName = "DateRangeInput.InputGroup";

/** 헤드리스 부위 start */
const DateRangeInputStartInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputStartInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Start), { ...props, ref, className: cx("cherrie-date-range-input__field", className) }, children);
});
DateRangeInputStartInput.displayName = "DateRangeInput.StartInput";

/** 헤드리스 부위 sep */
const DateRangeInputSeparator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputSeparator({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Sep), { ...props, ref, className: cx("cherrie-date-range-input__sep", className) }, children);
});
DateRangeInputSeparator.displayName = "DateRangeInput.Separator";

/** 헤드리스 부위 end */
const DateRangeInputEndInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputEndInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.End), { ...props, ref, className: cx("cherrie-date-range-input__field", className) }, children);
});
DateRangeInputEndInput.displayName = "DateRangeInput.EndInput";

/** 헤드리스 부위 clear */
const DateRangeInputClear = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputClear({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Clear), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-range-input__clear", className) }, children);
});
DateRangeInputClear.displayName = "DateRangeInput.Clear";

/** 헤드리스 부위 toggle */
const DateRangeInputTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Toggle), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-range-input__open", className) }, children);
});
DateRangeInputTrigger.displayName = "DateRangeInput.Trigger";

/** 헤드리스 부위 pop */
const DateRangeInputPopup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputPopup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Pop), { ...props, ref, className: cx("cherrie-popover", "cherrie-date-range-input__pop", className) }, children);
});
DateRangeInputPopup.displayName = "DateRangeInput.Popup";

/** 헤드리스 부위 hiddenStart. 헤드리스가 만드는 폼 값 칸(시작일) */
const DateRangeInputHiddenStart = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputHiddenStart({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.HiddenStart), { ...props, ref, className: cx(className) }, children);
});
DateRangeInputHiddenStart.displayName = "DateRangeInput.HiddenStart";

/** 헤드리스 부위 hiddenEnd. 헤드리스가 만드는 폼 값 칸(종료일) */
const DateRangeInputHiddenEnd = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputHiddenEnd({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.HiddenEnd), { ...props, ref, className: cx(className) }, children);
});
DateRangeInputHiddenEnd.displayName = "DateRangeInput.HiddenEnd";

/** 헤드리스 부위 live. 끝과 시작을 바꿨다고 읽어 주는 알림 칸 */
const DateRangeInputLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
DateRangeInputLive.displayName = "DateRangeInput.Live";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸 */
const DateRangeInputError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateRangeInputError.displayName = "DateRangeInput.Error";

/** 헤드리스 부위 root */
const DateRangeInputRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-field", "cherrie-date-range-input", className) }, children == null ? children : h(H.Scope, { ranks: {"box":1} }, children), h(H.Slot, { part: "box", rank: 1, render: DateRangeInputInputGroup }), h(DateRangeInputHiddenStart), h(DateRangeInputHiddenEnd), h(DateRangeInputLive), h(DateRangeInputError));
});
DateRangeInputRoot.displayName = "DateRangeInput.Root";

/** 헤드리스 부위 label */
const DateRangeInputLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Label), { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateRangeInputLabel.displayName = "DateRangeInput.Label";

/** 헤드리스 부위 help */
const DateRangeInputDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateRangeInputDescription({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "box", rank: 0, render: DateRangeInputInputGroup }), h(/** @type {React.ElementType} */ (H.Help), { ...props, ref, className: cx("cherrie-field__help", className) }, children == null ? children : h(H.Scope, { ranks: {"box":0} }, children)));
});
DateRangeInputDescription.displayName = "DateRangeInput.Description";

// 만들어 넣는 부위(InputGroup, StartInput, Separator, EndInput, Clear, Trigger, Popup, HiddenStart, HiddenEnd, Live, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const DateRangeInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(min, max, format, weekStart, weekends, today, now, start, end, nameStart, nameEnd, presets, required, disabled, readOnly, label, labelId, helpId)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { min?: string | undefined; max?: string | undefined; format?: "iso" | "long" | undefined; weekStart?: string | undefined; weekends?: boolean | undefined; today?: string | undefined; now?: string | undefined; start?: string | undefined; end?: string | undefined; nameStart?: string | undefined; nameEnd?: string | undefined; presets?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; label?: string | undefined; labelId?: string | undefined; helpId?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "DateRangeInput",
  Root: DateRangeInputRoot,
  Label: DateRangeInputLabel,
  Description: DateRangeInputDescription,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<DateRangeInput.Root>) 대신 이 이름을 가져다 쓴다
export { DateRangeInputRoot, DateRangeInputLabel, DateRangeInputDescription };
