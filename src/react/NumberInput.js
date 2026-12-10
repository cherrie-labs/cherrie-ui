/* 생성물 — 고치지 않는다. 원천: src/partmap/number-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { numberInput as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "NumberInput" });

/** 헤드리스 부위 minus */
const NumberInputDecrement = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputDecrement({ className, children, ...props }, ref) {
  return h(H.Minus, { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__minus", className) }, children);
});
NumberInputDecrement.displayName = "NumberInput.Decrement";

/** 헤드리스 부위 unit. 헤드리스가 만드는 단위 글자(data-unit 이 있을 때) */
const NumberInputUnit = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputUnit({ className, children, ...props }, ref) {
  return h(H.Unit, { ...props, ref, className: cx("cherrie-number-input__unit", className) }, children);
});
NumberInputUnit.displayName = "NumberInput.Unit";

/** 헤드리스 부위 plus */
const NumberInputIncrement = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputIncrement({ className, children, ...props }, ref) {
  return h(H.Plus, { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__plus", className) }, children);
});
NumberInputIncrement.displayName = "NumberInput.Increment";

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸(숫자만) */
const NumberInputHiddenInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputHiddenInput({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
NumberInputHiddenInput.displayName = "NumberInput.HiddenInput";

/** 헤드리스 부위 error. 헤드리스가 처음 범위를 벗어날 때 만드는 오류 문장 칸 */
const NumberInputError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
NumberInputError.displayName = "NumberInput.Error";

/** 디자인만의 부위(div). 필드 묶음. 오류 문장이 이 묶음 끝(도움말 아래)에 붙는다 */
const NumberInputField = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputField({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: {"error":0} }, children), h(H.Slot, { part: "error", rank: 0, render: NumberInputError }));
});
NumberInputField.displayName = "NumberInput.Field";

/** 헤드리스 부위 root */
const NumberInputRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg", block?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputRoot({ className, children, size, block, ...props }, ref) {
  return h(React.Fragment, null, h(H.Root, { ...props, ref, className: cx("cherrie-number-input", {"sm":"cherrie-number-input--sm","lg":"cherrie-number-input--lg"}[/** @type {NonNullable<typeof size>} */ (size)], block && "cherrie-number-input--block", className) }, children == null ? children : h(H.Scope, { ranks: {"error":1} }, children), h(NumberInputUnit), h(NumberInputIncrement), h(NumberInputHiddenInput)), h(H.Slot, { part: "error", rank: 1, render: NumberInputError }));
});
NumberInputRoot.displayName = "NumberInput.Root";

/** 헤드리스 부위 input */
const NumberInputInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function NumberInputInput({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(NumberInputDecrement), h(H.Input, { ...props, ref, className: cx("cherrie-number-input__input", className) }, children));
});
NumberInputInput.displayName = "NumberInput.Input";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(min, max, step, pageStep, unit, format, decimals, name, inputName, minusLabel, plusLabel, rangeError, inputValue, disabled, readOnly, described)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function NumberInput(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Decrement, Unit, Increment, HiddenInput, Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(NumberInput, {
  Field: NumberInputField,
  Root: NumberInputRoot,
  Input: NumberInputInput,
  useApi: H.useApi,
  Headless: H
});
