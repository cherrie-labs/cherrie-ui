/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TextField.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TextFieldRoot = forwardPart(function TextFieldRoot2({ as, className, children, size, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input", { "sm": "cherrie-input--sm", "lg": "cherrie-input--lg" }[size], className) });
});
TextFieldRoot.displayName = "TextField";
const TextFieldField = forwardPart(function TextFieldField2({ as, className, children, measure, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field", { "short": "cherrie-field--short", "medium": "cherrie-field--medium" }[measure], className) }, children);
});
TextFieldField.displayName = "TextField.Field";
const TextFieldLabel = forwardPart(function TextFieldLabel2({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
TextFieldLabel.displayName = "TextField.Label";
const TextFieldOptional = forwardPart(function TextFieldOptional2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__opt", className) }, children);
});
TextFieldOptional.displayName = "TextField.Optional";
const TextFieldHelp = forwardPart(function TextFieldHelp2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__help", className) }, children);
});
TextFieldHelp.displayName = "TextField.Help";
const TextFieldError = forwardPart(function TextFieldError2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TextFieldError.displayName = "TextField.Error";
const TextFieldCount = forwardPart(function TextFieldCount2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-field__count", className) }, children);
});
TextFieldCount.displayName = "TextField.Count";
const TextFieldWrap = forwardPart(function TextFieldWrap2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input-wrap", className) }, children);
});
TextFieldWrap.displayName = "TextField.Wrap";
const TextFieldWrapEnd = forwardPart(function TextFieldWrapEnd2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-input-wrap__end", className) }, children);
});
TextFieldWrapEnd.displayName = "TextField.WrapEnd";
export const TextField = Object.assign(TextFieldRoot, { Field: TextFieldField, Label: TextFieldLabel, Optional: TextFieldOptional, Help: TextFieldHelp, Error: TextFieldError, Count: TextFieldCount, Wrap: TextFieldWrap, WrapEnd: TextFieldWrapEnd });
export { TextFieldField, TextFieldLabel, TextFieldOptional, TextFieldHelp, TextFieldError, TextFieldCount, TextFieldWrap, TextFieldWrapEnd };
