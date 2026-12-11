/* 생성물 — 고치지 않는다. 원천: src/react/TimeInput.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { timeInput as spec } from "../headless/core/time-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/time-input.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "time-input": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "label" | "box" | "input" | "toggle" | "pop" | "hidden" | "error">} */
  spec,
  { decorate: describe, displayName: "TimeInput" }
);
const TimeInputTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputTrigger2({ className, children, ...props }, ref) {
    return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-time-input__open", className) }, children);
  }
);
TimeInputTrigger.displayName = "TimeInput.Trigger";
const TimeInputPopup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputPopup2({ className, children, ...props }, ref) {
    return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-time-input__pop", className) }, children);
  }
);
TimeInputPopup.displayName = "TimeInput.Popup";
const TimeInputHiddenInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputHiddenInput2({ className, children, ...props }, ref) {
    return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
  }
);
TimeInputHiddenInput.displayName = "TimeInput.HiddenInput";
const TimeInputError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
TimeInputError.displayName = "TimeInput.Error";
const TimeInputRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children, h(TimeInputHiddenInput), h(TimeInputError));
  }
);
TimeInputRoot.displayName = "TimeInput.Root";
const TimeInputLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputLabel2({ className, children, ...props }, ref) {
    return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
  }
);
TimeInputLabel.displayName = "TimeInput.Label";
const TimeInputInputGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputInputGroup2({ className, children, ...props }, ref) {
    return h(H.Box, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-time-input__box", className) }, children, h(TimeInputTrigger), h(TimeInputPopup));
  }
);
TimeInputInputGroup.displayName = "TimeInput.InputGroup";
const TimeInputInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimeInputInput2({ className, children, ...props }, ref) {
    return h(H.Input, { ...props, ref, className: cx("cherrie-input", className) }, children);
  }
);
TimeInputInput.displayName = "TimeInput.Input";
export const TimeInput = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(name, inputName, value, inputValue, step, min, max, hour12, required, disabled, readOnly, described, label, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { name?: string; inputName?: string; inputValue?: string; step?: string; min?: string; max?: string; hour12?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; described?: string; label?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function TimeInput2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: TimeInputRoot,
    Label: TimeInputLabel,
    InputGroup: TimeInputInputGroup,
    Input: TimeInputInput,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
