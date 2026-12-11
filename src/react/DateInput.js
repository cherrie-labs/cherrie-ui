/* 생성물 — 고치지 않는다. 원천: src/partmap/date-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { dateInput as spec } from "../headless/core/date-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/date-input.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "date-input": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").DateInputSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "DateInput" });

/** 헤드리스 부위 clear */
const DateInputClear = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputClear({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Clear), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__clear", className) }, children);
});
DateInputClear.displayName = "DateInput.Clear";

/** 헤드리스 부위 toggle */
const DateInputTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Toggle), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__open", className) }, children);
});
DateInputTrigger.displayName = "DateInput.Trigger";

/** 헤드리스 부위 pop */
const DateInputPopup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputPopup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Pop), { ...props, ref, className: cx("cherrie-popover", "cherrie-date-input__pop", className) }, children);
});
DateInputPopup.displayName = "DateInput.Popup";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(YYYY-MM-DD) */
const DateInputHiddenInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputHiddenInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Hidden), { ...props, ref, className: cx(className) }, children);
});
DateInputHiddenInput.displayName = "DateInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 틀릴 때 만드는 오류 문장 칸 */
const DateInputError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
DateInputError.displayName = "DateInput.Error";

/** 헤드리스 부위 root */
const DateInputRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children, h(DateInputHiddenInput), h(DateInputError));
});
DateInputRoot.displayName = "DateInput.Root";

/** 헤드리스 부위 label */
const DateInputLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Label), { ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
DateInputLabel.displayName = "DateInput.Label";

/** 헤드리스 부위 box. 칸 틀. 단추와 팝오버가 이 안에 붙고, 팝오버의 기준(anchor)이다. 오류가 새로 보이면 흔들린다(data-shake) */
const DateInputInputGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputInputGroup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Box), { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-date-input__box", className) }, children, h(DateInputClear), h(DateInputTrigger), h(DateInputPopup));
});
DateInputInputGroup.displayName = "DateInput.InputGroup";

/** 헤드리스 부위 input */
const DateInputInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Input), { ...props, ref, className: cx("cherrie-input", className) }, children);
});
DateInputInput.displayName = "DateInput.Input";

/** 디자인만의 부위(div). 칸 아래 도움말. 작성자가 쓴다(입력 칸의 aria-describedby 는 작성자가 잇는다) */
const DateInputDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DateInputDescription({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__help", className) }, children);
});
DateInputDescription.displayName = "DateInput.Description";

// 만들어 넣는 부위(Clear, Trigger, Popup, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const DateInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(min, max, format, weekStart, weekends, today, now, name, value, inputValue, quick, required, disabled, readOnly, described, label)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { min?: string | undefined; max?: string | undefined; format?: "iso" | "long" | undefined; weekStart?: string | undefined; weekends?: boolean | undefined; today?: string | undefined; now?: string | undefined; name?: string | undefined; inputValue?: string | undefined; quick?: string | undefined; required?: boolean | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; described?: string | undefined; label?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "DateInput",
  Root: DateInputRoot,
  Label: DateInputLabel,
  InputGroup: DateInputInputGroup,
  Input: DateInputInput,
  Description: DateInputDescription,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<DateInput.Root>) 대신 이 이름을 가져다 쓴다
export { DateInputRoot, DateInputLabel, DateInputInputGroup, DateInputInput, DateInputDescription };
