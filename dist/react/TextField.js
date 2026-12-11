/* 생성물 — 고치지 않는다. 원천: src/react/TextField.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TextFieldRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldRoot2({ as, className, children, size, ...props }, ref) {
    const tag = as || "input";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input", { "sm": "cherrie-input--sm", "lg": "cherrie-input--lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) });
  }
);
TextFieldRoot.displayName = "TextField";
const TextFieldField = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { measure?: "short" | "medium" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldField2({ as, className, children, measure, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", { "short": "cherrie-field--short", "medium": "cherrie-field--medium" }[
      /** @type {NonNullable<typeof measure>} */
      measure
    ], className) }, children);
  }
);
TextFieldField.displayName = "TextField.Field";
const TextFieldLabel = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldLabel2({ as, className, children, ...props }, ref) {
    const tag = as || "label";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__label", className) }, children);
  }
);
TextFieldLabel.displayName = "TextField.Label";
const TextFieldOptional = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldOptional2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__opt", className) }, children);
  }
);
TextFieldOptional.displayName = "TextField.Optional";
const TextFieldHelp = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldHelp2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__help", className) }, children);
  }
);
TextFieldHelp.displayName = "TextField.Help";
const TextFieldError = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldError2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
TextFieldError.displayName = "TextField.Error";
const TextFieldCount = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldCount2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__count", className) }, children);
  }
);
TextFieldCount.displayName = "TextField.Count";
const TextFieldWrap = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldWrap2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input-wrap", className) }, children);
  }
);
TextFieldWrap.displayName = "TextField.Wrap";
const TextFieldWrapEnd = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextFieldWrapEnd2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input-wrap__end", className) }, children);
  }
);
TextFieldWrapEnd.displayName = "TextField.WrapEnd";
export const TextField = Object.assign(TextFieldRoot, {
  Field: TextFieldField,
  Label: TextFieldLabel,
  Optional: TextFieldOptional,
  Help: TextFieldHelp,
  Error: TextFieldError,
  Count: TextFieldCount,
  Wrap: TextFieldWrap,
  WrapEnd: TextFieldWrapEnd
});
