/* 생성물 — 고치지 않는다. 원천: src/react/DateInput.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { dateInput as spec } from "../headless/core/date-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/date-input.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "date-input": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "label" | "box" | "input" | "clear" | "toggle" | "pop" | "hidden" | "error">} */
  spec,
  { decorate: describe, displayName: "DateInput" }
);
const DateInputClear = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputClear2({ className, children, ...props }, ref) {
    return h(H.Clear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__clear", className) }, children);
  }
);
DateInputClear.displayName = "DateInput.Clear";
const DateInputTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputTrigger2({ className, children, ...props }, ref) {
    return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-input__open", className) }, children);
  }
);
DateInputTrigger.displayName = "DateInput.Trigger";
const DateInputPopup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputPopup2({ className, children, ...props }, ref) {
    return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-date-input__pop", className) }, children);
  }
);
DateInputPopup.displayName = "DateInput.Popup";
const DateInputHiddenInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputHiddenInput2({ className, children, ...props }, ref) {
    return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
  }
);
DateInputHiddenInput.displayName = "DateInput.HiddenInput";
const DateInputError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
DateInputError.displayName = "DateInput.Error";
const DateInputRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children, h(DateInputHiddenInput), h(DateInputError));
  }
);
DateInputRoot.displayName = "DateInput.Root";
const DateInputLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputLabel2({ className, children, ...props }, ref) {
    return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
  }
);
DateInputLabel.displayName = "DateInput.Label";
const DateInputInputGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputInputGroup2({ className, children, ...props }, ref) {
    return h(H.Box, { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-date-input__box", className) }, children, h(DateInputClear), h(DateInputTrigger), h(DateInputPopup));
  }
);
DateInputInputGroup.displayName = "DateInput.InputGroup";
const DateInputInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputInput2({ className, children, ...props }, ref) {
    return h(H.Input, { ...props, ref, className: cx("cherrie-input", className) }, children);
  }
);
DateInputInput.displayName = "DateInput.Input";
const DateInputDescription = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateInputDescription2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__help", className) }, children);
  }
);
DateInputDescription.displayName = "DateInput.Description";
export const DateInput = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(min, max, format, weekStart, weekends, today, now, name, value, inputValue, quick, required, disabled, readOnly, described, label)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { min?: string; max?: string; format?: string; weekStart?: string; weekends?: boolean; today?: string; now?: string; name?: string; inputValue?: string; quick?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; described?: string; label?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function DateInput2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: DateInputRoot,
    Label: DateInputLabel,
    InputGroup: DateInputInputGroup,
    Input: DateInputInput,
    Description: DateInputDescription,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
