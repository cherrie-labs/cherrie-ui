/* 생성물 — 고치지 않는다. 원천: src/react/OtpInput.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { otpInput as spec } from "../headless/core/otp-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/otp-input.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "otp-input": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "cells" | "hidden" | "error" | "timer" | "resend" | "hint">} */
  spec,
  { decorate: describe, displayName: "OtpInput" }
);
const OtpInputCells = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputCells2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.Cells, { ...props, ref, className: cx("cherrie-otp-input__cells", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 1 } }, children)), h(H.Slot, { part: "error", rank: 1, render: OtpInputError }));
  }
);
OtpInputCells.displayName = "OtpInput.Cells";
const OtpInputHiddenInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputHiddenInput2({ className, children, ...props }, ref) {
    return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
  }
);
OtpInputHiddenInput.displayName = "OtpInput.HiddenInput";
const OtpInputError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
OtpInputError.displayName = "OtpInput.Error";
const OtpInputField = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputField2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 0 } }, children), h(H.Slot, { part: "error", rank: 0, render: OtpInputError }));
  }
);
OtpInputField.displayName = "OtpInput.Field";
const OtpInputRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { "role": "group", ...props, ref, className: cx("cherrie-otp-input", className) }, h(OtpInputCells), children, h(OtpInputHiddenInput));
  }
);
OtpInputRoot.displayName = "OtpInput.Root";
const OtpInputResendRow = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputResendRow2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-otp-input__resend", className) }, children);
  }
);
OtpInputResendRow.displayName = "OtpInput.ResendRow";
const OtpInputTimer = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputTimer2({ className, children, ...props }, ref) {
    return h(H.Timer, { "data-otp-timer": "", ...props, ref, className: cx("cherrie-type-numeric", className) }, children);
  }
);
OtpInputTimer.displayName = "OtpInput.Timer";
const OtpInputResend = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputResend2({ className, children, ...props }, ref) {
    return h(H.Resend, { "type": "button", "data-otp-resend": "", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--text", "cherrie-btn--sm", className) }, children);
  }
);
OtpInputResend.displayName = "OtpInput.Resend";
const OtpInputHint = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function OtpInputHint2({ className, children, ...props }, ref) {
    return h(H.Hint, { "data-otp-hint": "", ...props, ref, className: cx(className) }, children);
  }
);
OtpInputHint.displayName = "OtpInput.Hint";
export const OtpInput = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(length, name, cellLabel, value, invalid, disabled, readOnly, timer, hasTimer)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { length?: number; name?: string; cellLabel?: string; invalid?: string; disabled?: boolean; readOnly?: boolean; timer?: number; hasTimer?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function OtpInput2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Field: OtpInputField,
    Root: OtpInputRoot,
    ResendRow: OtpInputResendRow,
    Timer: OtpInputTimer,
    Resend: OtpInputResend,
    Hint: OtpInputHint,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
