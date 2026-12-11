/* 생성물 — 고치지 않는다. 원천: src/react/DateTimeInput.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { datetimeInput as spec } from "../headless/core/datetime-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/datetime-input.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "datetime-input": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "label" | "row" | "dateHost" | "timeHost" | "dateField" | "timeField" | "timeClear" | "help" | "tz" | "hidden" | "error">} */
  spec,
  { decorate: describe, displayName: "DateTimeInput" }
);
const DateTimeInputTimeClear = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputTimeClear2({ className, children, ...props }, ref) {
    return h(H.TimeClear, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", "cherrie-btn--sm", "cherrie-datetime-input__clear", className) }, children);
  }
);
DateTimeInputTimeClear.displayName = "DateTimeInput.TimeClear";
const DateTimeInputTimeZone = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputTimeZone2({ className, children, ...props }, ref) {
    return h(H.Tz, { ...props, ref, className: cx("cherrie-field__help", "cherrie-datetime-input__tz", className) }, children);
  }
);
DateTimeInputTimeZone.displayName = "DateTimeInput.TimeZone";
const DateTimeInputHiddenInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputHiddenInput2({ className, children, ...props }, ref) {
    return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
  }
);
DateTimeInputHiddenInput.displayName = "DateTimeInput.HiddenInput";
const DateTimeInputError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
DateTimeInputError.displayName = "DateTimeInput.Error";
const DateTimeInputRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-field", "cherrie-datetime-input", className) }, children == null ? children : h(H.Scope, { ranks: { "tz": 1 } }, children), h(H.Slot, { part: "tz", rank: 1, render: DateTimeInputTimeZone }), h(DateTimeInputHiddenInput), h(DateTimeInputError));
  }
);
DateTimeInputRoot.displayName = "DateTimeInput.Root";
const DateTimeInputLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputLabel2({ className, children, ...props }, ref) {
    return h(H.Label, { ...props, ref, className: cx("cherrie-field__label", className) }, children);
  }
);
DateTimeInputLabel.displayName = "DateTimeInput.Label";
const DateTimeInputRow = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputRow2({ className, children, ...props }, ref) {
    return h(H.Row, { ...props, ref, className: cx("cherrie-datetime-input__row", className) }, children);
  }
);
DateTimeInputRow.displayName = "DateTimeInput.Row";
const DateTimeInputDateInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputDateInput2({ className, children, ...props }, ref) {
    return h(H.DateHost, { ...props, ref, className: cx("cherrie-field", "cherrie-date-input", className) }, children);
  }
);
DateTimeInputDateInput.displayName = "DateTimeInput.DateInput";
const DateTimeInputDateField = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputDateField2({ className, children, ...props }, ref) {
    return h(H.DateField, { ...props, ref, className: cx("cherrie-input", className) }, children);
  }
);
DateTimeInputDateField.displayName = "DateTimeInput.DateField";
const DateTimeInputTimeInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputTimeInput2({ className, children, ...props }, ref) {
    return h(H.TimeHost, { ...props, ref, className: cx("cherrie-field", "cherrie-time-input", className) }, children);
  }
);
DateTimeInputTimeInput.displayName = "DateTimeInput.TimeInput";
const DateTimeInputTimeField = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputTimeField2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.TimeField, { ...props, ref, className: cx("cherrie-input", className) }, children), h(DateTimeInputTimeClear));
  }
);
DateTimeInputTimeField.displayName = "DateTimeInput.TimeField";
const DateTimeInputDescription = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DateTimeInputDescription2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.Slot, { part: "tz", rank: 0, render: DateTimeInputTimeZone }), h(H.Help, { ...props, ref, className: cx("cherrie-field__help", className) }, children == null ? children : h(H.Scope, { ranks: { "tz": 0 } }, children)));
  }
);
DateTimeInputDescription.displayName = "DateTimeInput.Description";
export const DateTimeInput = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(name, value, min, max, format, hour12, timezone, required, disabled, readOnly, labelId, tzId, dateValue, timeValue)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { name?: string; min?: string; max?: string; format?: string; hour12?: boolean; timezone?: string; required?: boolean; disabled?: boolean; readOnly?: boolean; labelId?: string; tzId?: string; dateValue?: string; timeValue?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function DateTimeInput2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: DateTimeInputRoot,
    Label: DateTimeInputLabel,
    Row: DateTimeInputRow,
    DateInput: DateTimeInputDateInput,
    DateField: DateTimeInputDateField,
    TimeInput: DateTimeInputTimeInput,
    TimeField: DateTimeInputTimeField,
    Description: DateTimeInputDescription,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
