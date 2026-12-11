/* 생성물 — 고치지 않는다. 원천: src/partmap/time-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { timeInput as spec } from "../headless/core/time-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/time-input.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "time-input": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").TimeInputSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "TimeInput" });

/** 헤드리스 부위 toggle */
const TimeInputTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Toggle), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-time-input__open", className) }, children);
});
TimeInputTrigger.displayName = "TimeInput.Trigger";

/** 헤드리스 부위 pop */
const TimeInputPopup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputPopup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Pop), { ...props, ref, className: cx("cherrie-popover", "cherrie-time-input__pop", className) }, children);
});
TimeInputPopup.displayName = "TimeInput.Popup";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(HH:MM) */
const TimeInputHiddenInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputHiddenInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Hidden), { ...props, ref, className: cx(className) }, children);
});
TimeInputHiddenInput.displayName = "TimeInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸 */
const TimeInputError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TimeInputError.displayName = "TimeInput.Error";

/** 헤드리스 부위 root */
const TimeInputRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children, h(TimeInputHiddenInput), h(TimeInputError));
});
TimeInputRoot.displayName = "TimeInput.Root";

/** 헤드리스 부위 label */
const TimeInputLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Label), { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
TimeInputLabel.displayName = "TimeInput.Label";

/** 헤드리스 부위 box. 칸 틀. 목록 단추와 목록 상자가 이 안에 붙고, 목록 상자의 기준(anchor)이다. 오류가 새로 보이면 흔들린다(data-shake) */
const TimeInputInputGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputInputGroup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Box), { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-time-input__box", className) }, children, h(TimeInputTrigger), h(TimeInputPopup));
});
TimeInputInputGroup.displayName = "TimeInput.InputGroup";

/** 헤드리스 부위 input */
const TimeInputInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimeInputInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Input), { ...props, ref, className: cx("cherrie-input", className) }, children);
});
TimeInputInput.displayName = "TimeInput.Input";

// 만들어 넣는 부위(Trigger, Popup, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const TimeInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(name, inputName, value, inputValue, step, min, max, hour12, required, disabled, readOnly, described, label, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { name?: string | undefined; inputName?: string | undefined; inputValue?: string | undefined; step?: string | undefined; min?: string | undefined; max?: string | undefined; hour12?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; described?: string | undefined; label?: string | undefined; now?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "TimeInput",
  Root: TimeInputRoot,
  Label: TimeInputLabel,
  InputGroup: TimeInputInputGroup,
  Input: TimeInputInput,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<TimeInput.Root>) 대신 이 이름을 가져다 쓴다
export { TimeInputRoot, TimeInputLabel, TimeInputInputGroup, TimeInputInput };
