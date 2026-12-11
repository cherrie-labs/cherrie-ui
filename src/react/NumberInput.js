/* 생성물 — 고치지 않는다. 원천: src/partmap/number-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { numberInput as spec } from "../headless/core/number-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/number-input.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "number-input": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").NumberInputSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "NumberInput" });

/** 헤드리스 부위 minus */
const NumberInputDecrement = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputDecrement({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Minus), { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__minus", className) }, children);
});
NumberInputDecrement.displayName = "NumberInput.Decrement";

/** 헤드리스 부위 unit. 헤드리스가 만드는 단위 글자(data-unit 이 있을 때) */
const NumberInputUnit = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputUnit({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Unit), { ...props, ref, className: cx("cherrie-number-input__unit", className) }, children);
});
NumberInputUnit.displayName = "NumberInput.Unit";

/** 헤드리스 부위 plus */
const NumberInputIncrement = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputIncrement({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Plus), { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__plus", className) }, children);
});
NumberInputIncrement.displayName = "NumberInput.Increment";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(숫자만) */
const NumberInputHiddenInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputHiddenInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Hidden), { ...props, ref, className: cx(className) }, children);
});
NumberInputHiddenInput.displayName = "NumberInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 범위를 벗어날 때 만드는 오류 문장 칸 */
const NumberInputError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
NumberInputError.displayName = "NumberInput.Error";

/** 디자인만의 부위(div). 필드 묶음. 오류 문장이 이 묶음 끝(도움말 아래)에 붙는다 */
const NumberInputField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputField({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: {"error":0} }, children), h(H.Slot, { part: "error", rank: 0, render: NumberInputError }));
});
NumberInputField.displayName = "NumberInput.Field";

/** 헤드리스 부위 root */
const NumberInputRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" | undefined, block?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputRoot({ className, children, size, block, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-number-input", {"sm":"cherrie-number-input--sm","lg":"cherrie-number-input--lg"}[/** @type {NonNullable<typeof size>} */ (size)], block && "cherrie-number-input--block", className) }, children == null ? children : h(H.Scope, { ranks: {"error":1} }, children), h(NumberInputUnit), h(NumberInputIncrement), h(NumberInputHiddenInput)), h(H.Slot, { part: "error", rank: 1, render: NumberInputError }));
});
NumberInputRoot.displayName = "NumberInput.Root";

/** 헤드리스 부위 input */
const NumberInputInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function NumberInputInput({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(NumberInputDecrement), h(/** @type {React.ElementType} */ (H.Input), { ...props, ref, className: cx("cherrie-number-input__input", className) }, children));
});
NumberInputInput.displayName = "NumberInput.Input";

// 만들어 넣는 부위(Decrement, Unit, Increment, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const NumberInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(min, max, step, pageStep, unit, format, decimals, name, inputName, minusLabel, plusLabel, rangeError, inputValue, disabled, readOnly, described)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { min?: string | undefined; max?: string | undefined; step?: string | undefined; pageStep?: string | undefined; unit?: string | undefined; format?: string | undefined; decimals?: string | undefined; name?: string | undefined; inputName?: string | undefined; minusLabel?: string | undefined; plusLabel?: string | undefined; rangeError?: string | undefined; inputValue?: string | undefined; disabled?: boolean | undefined; readOnly?: boolean | undefined; described?: string | undefined; value?: number | null | undefined; defaultValue?: number | null | undefined; onValueChange?: ((value: number | null) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "NumberInput",
  Field: NumberInputField,
  Root: NumberInputRoot,
  Input: NumberInputInput,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<NumberInput.Field>) 대신 이 이름을 가져다 쓴다
export { NumberInputField, NumberInputRoot, NumberInputInput };
