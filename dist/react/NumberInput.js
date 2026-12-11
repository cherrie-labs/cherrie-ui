/* 생성물 — 고치지 않는다. 원천: src/react/NumberInput.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { numberInput as spec } from "../headless/core/number-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/number-input.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "number-input": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "input" | "minus" | "unit" | "plus" | "hidden" | "error">} */
  spec,
  { decorate: describe, displayName: "NumberInput" }
);
const NumberInputDecrement = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputDecrement2({ className, children, ...props }, ref) {
    return h(H.Minus, { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__minus", className) }, children);
  }
);
NumberInputDecrement.displayName = "NumberInput.Decrement";
const NumberInputUnit = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputUnit2({ className, children, ...props }, ref) {
    return h(H.Unit, { ...props, ref, className: cx("cherrie-number-input__unit", className) }, children);
  }
);
NumberInputUnit.displayName = "NumberInput.Unit";
const NumberInputIncrement = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputIncrement2({ className, children, ...props }, ref) {
    return h(H.Plus, { ...props, ref, className: cx("cherrie-number-input__btn", "cherrie-number-input__plus", className) }, children);
  }
);
NumberInputIncrement.displayName = "NumberInput.Increment";
const NumberInputHiddenInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputHiddenInput2({ className, children, ...props }, ref) {
    return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
  }
);
NumberInputHiddenInput.displayName = "NumberInput.HiddenInput";
const NumberInputError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
NumberInputError.displayName = "NumberInput.Error";
const NumberInputField = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputField2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 0 } }, children), h(H.Slot, { part: "error", rank: 0, render: NumberInputError }));
  }
);
NumberInputField.displayName = "NumberInput.Field";
const NumberInputRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm" | "lg", block?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputRoot2({ className, children, size, block, ...props }, ref) {
    return h(React.Fragment, null, h(H.Root, { ...props, ref, className: cx("cherrie-number-input", { "sm": "cherrie-number-input--sm", "lg": "cherrie-number-input--lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], block && "cherrie-number-input--block", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 1 } }, children), h(NumberInputUnit), h(NumberInputIncrement), h(NumberInputHiddenInput)), h(H.Slot, { part: "error", rank: 1, render: NumberInputError }));
  }
);
NumberInputRoot.displayName = "NumberInput.Root";
const NumberInputInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function NumberInputInput2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(NumberInputDecrement), h(H.Input, { ...props, ref, className: cx("cherrie-number-input__input", className) }, children));
  }
);
NumberInputInput.displayName = "NumberInput.Input";
export const NumberInput = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(min, max, step, pageStep, unit, format, decimals, name, inputName, minusLabel, plusLabel, rangeError, inputValue, disabled, readOnly, described)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { min?: string; max?: string; step?: string; pageStep?: string; unit?: string; format?: string; decimals?: string; name?: string; inputName?: string; minusLabel?: string; plusLabel?: string; rangeError?: string; inputValue?: string; disabled?: boolean; readOnly?: boolean; described?: string; value?: number | null; defaultValue?: number | null; onValueChange?: (value: number | null) => void }} props
  * @returns {React.ReactElement}
  */
  function NumberInput2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Field: NumberInputField,
    Root: NumberInputRoot,
    Input: NumberInputInput,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
