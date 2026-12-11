/* 생성물 — 고치지 않는다. 원천: src/react/DateRangeInput.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { dateRangeInput as spec } from "../headless/core/date-range-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/date-range-input.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "date-range-input": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "label" | "help" | "box" | "start" | "sep" | "end" | "clear" | "toggle" | "pop" | "hiddenStart" | "hiddenEnd" | "live" | "error">} */
  spec,
  { decorate: describe, displayName: "DateRangeInput" }
);
const DateRangeInputInputGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputInputGroup2({ className, children, ...props }, ref) {
    return h(H.Box, { ...props, ref, className: cx("cherrie-date-range-input__box", className) }, children, h(DateRangeInputStartInput), h(DateRangeInputSeparator), h(DateRangeInputEndInput), h(DateRangeInputClear), h(DateRangeInputTrigger), h(DateRangeInputPopup));
  }
);
DateRangeInputInputGroup.displayName = "DateRangeInput.InputGroup";
const DateRangeInputStartInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputStartInput2({ className, children, ...props }, ref) {
    return h(H.Start, { ...props, ref, className: cx("cherrie-date-range-input__field", className) }, children);
  }
);
DateRangeInputStartInput.displayName = "DateRangeInput.StartInput";
const DateRangeInputSeparator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputSeparator2({ className, children, ...props }, ref) {
    return h(H.Sep, { ...props, ref, className: cx("cherrie-date-range-input__sep", className) }, children);
  }
);
DateRangeInputSeparator.displayName = "DateRangeInput.Separator";
const DateRangeInputEndInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputEndInput2({ className, children, ...props }, ref) {
    return h(H.End, { ...props, ref, className: cx("cherrie-date-range-input__field", className) }, children);
  }
);
DateRangeInputEndInput.displayName = "DateRangeInput.EndInput";
const DateRangeInputClear = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputClear2({ className, children, ...props }, ref) {
    return h(H.Clear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-range-input__clear", className) }, children);
  }
);
DateRangeInputClear.displayName = "DateRangeInput.Clear";
const DateRangeInputTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputTrigger2({ className, children, ...props }, ref) {
    return h(H.Toggle, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-date-range-input__open", className) }, children);
  }
);
DateRangeInputTrigger.displayName = "DateRangeInput.Trigger";
const DateRangeInputPopup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputPopup2({ className, children, ...props }, ref) {
    return h(H.Pop, { ...props, ref, className: cx("cherrie-popover", "cherrie-date-range-input__pop", className) }, children);
  }
);
DateRangeInputPopup.displayName = "DateRangeInput.Popup";
const DateRangeInputHiddenStart = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputHiddenStart2({ className, children, ...props }, ref) {
    return h(H.HiddenStart, { ...props, ref, className: cx(className) }, children);
  }
);
DateRangeInputHiddenStart.displayName = "DateRangeInput.HiddenStart";
const DateRangeInputHiddenEnd = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputHiddenEnd2({ className, children, ...props }, ref) {
    return h(H.HiddenEnd, { ...props, ref, className: cx(className) }, children);
  }
);
DateRangeInputHiddenEnd.displayName = "DateRangeInput.HiddenEnd";
const DateRangeInputLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputLive2({ className, children, ...props }, ref) {
    return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
  }
);
DateRangeInputLive.displayName = "DateRangeInput.Live";
const DateRangeInputError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
DateRangeInputError.displayName = "DateRangeInput.Error";
const DateRangeInputRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-date-range-input", className) }, children == null ? children : h(H.Scope, { ranks: { "box": 1 } }, children), h(H.Slot, { part: "box", rank: 1, render: DateRangeInputInputGroup }), h(DateRangeInputHiddenStart), h(DateRangeInputHiddenEnd), h(DateRangeInputLive), h(DateRangeInputError));
  }
);
DateRangeInputRoot.displayName = "DateRangeInput.Root";
const DateRangeInputLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputLabel2({ className, children, ...props }, ref) {
    return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
  }
);
DateRangeInputLabel.displayName = "DateRangeInput.Label";
const DateRangeInputDescription = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateRangeInputDescription2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.Slot, { part: "box", rank: 0, render: DateRangeInputInputGroup }), h(H.Help, { ...props, ref, className: cx("cherrie-field__help", className) }, children == null ? children : h(H.Scope, { ranks: { "box": 0 } }, children)));
  }
);
DateRangeInputDescription.displayName = "DateRangeInput.Description";
export const DateRangeInput = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(min, max, format, weekStart, weekends, today, now, start, end, nameStart, nameEnd, presets, required, disabled, readOnly, label, labelId, helpId)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { min?: string; max?: string; format?: string; weekStart?: string; weekends?: boolean; today?: string; now?: string; start?: string; end?: string; nameStart?: string; nameEnd?: string; presets?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; label?: string; labelId?: string; helpId?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function DateRangeInput2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: DateRangeInputRoot,
    Label: DateRangeInputLabel,
    Description: DateRangeInputDescription,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
