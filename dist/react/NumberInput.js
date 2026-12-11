/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/NumberInput.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { numberInput as spec } from "../headless/core/number-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/number-input.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "number-input": classes });
const H = createComponent(spec, { decorate: describe, displayName: "NumberInput" });
const NumberInputDecrement = forwardPart(function NumberInputDecrement2({ className, children, ...props }, ref) {
  return h(H.Minus, { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__minus", className) }, children);
});
NumberInputDecrement.displayName = "NumberInput.Decrement";
const NumberInputUnit = forwardPart(function NumberInputUnit2({ className, children, ...props }, ref) {
  return h(H.Unit, { ...props, ref, className: cx("cherrie-number-input__unit", className) }, children);
});
NumberInputUnit.displayName = "NumberInput.Unit";
const NumberInputIncrement = forwardPart(function NumberInputIncrement2({ className, children, ...props }, ref) {
  return h(H.Plus, { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__plus", className) }, children);
});
NumberInputIncrement.displayName = "NumberInput.Increment";
const NumberInputHiddenInput = forwardPart(function NumberInputHiddenInput2({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
NumberInputHiddenInput.displayName = "NumberInput.HiddenInput";
const NumberInputError = forwardPart(function NumberInputError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
NumberInputError.displayName = "NumberInput.Error";
const NumberInputField = forwardPart(function NumberInputField2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 0 } }, children), h(H.Slot, { part: "error", rank: 0, render: NumberInputError }));
});
NumberInputField.displayName = "NumberInput.Field";
const NumberInputRoot = forwardPart(function NumberInputRoot2({ className, children, size, block, ...props }, ref) {
  return h(React.Fragment, null, h(H.Root, { ...props, ref, className: cx("cherrie-number-input", { "sm": "cherrie-number-input--sm", "lg": "cherrie-number-input--lg" }[size], block && "cherrie-number-input--block", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 1 } }, children), h(NumberInputUnit), h(NumberInputIncrement), h(NumberInputHiddenInput)), h(H.Slot, { part: "error", rank: 1, render: NumberInputError }));
});
NumberInputRoot.displayName = "NumberInput.Root";
const NumberInputInput = forwardPart(function NumberInputInput2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(NumberInputDecrement), h(H.Input, { ...props, ref, className: cx("cherrie-number-input__input", className) }, children));
});
NumberInputInput.displayName = "NumberInput.Input";
export const NumberInput = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "NumberInput", Field: NumberInputField, Root: NumberInputRoot, Input: NumberInputInput, useApi: H.useApi, Headless: H });
export { NumberInputField, NumberInputRoot, NumberInputInput };
