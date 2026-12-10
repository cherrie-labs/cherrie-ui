/* 생성물 — 고치지 않는다. 원천: src/partmap/text-field.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** TextField 자신(input). 크기 변형 prop size 가 input 의 네이티브 size(글자 수)를 대신한다(타입에서 네이티브 size 를 뺀다). 여러 줄은 as="textarea". 검사는 폼의 data-cherrie="field-validate"(field.js)가 따로 한다 */
const TextFieldRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldRoot({ as, className, children, size, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-input", {"sm":"cherrie-input--sm","lg":"cherrie-input--lg"}[/** @type {NonNullable<typeof size>} */ (size)], className) });
});
TextFieldRoot.displayName = "TextField";

/** 부위(div) */
const TextFieldField = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { measure?: "short" | "medium" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldField({ as, className, children, measure, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field", {"short":"cherrie-field--short","medium":"cherrie-field--medium"}[/** @type {NonNullable<typeof measure>} */ (measure)], className) }, children);
});
TextFieldField.displayName = "TextField.Field";

/** 부위(label) */
const TextFieldLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldLabel({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
TextFieldLabel.displayName = "TextField.Label";

/** 부위(span) */
const TextFieldOptional = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldOptional({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__opt", className) }, children);
});
TextFieldOptional.displayName = "TextField.Optional";

/** 부위(div) */
const TextFieldHelp = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldHelp({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__help", className) }, children);
});
TextFieldHelp.displayName = "TextField.Help";

/** 부위(div) */
const TextFieldError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldError({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TextFieldError.displayName = "TextField.Error";

/** 부위(div) */
const TextFieldCount = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldCount({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__count", className) }, children);
});
TextFieldCount.displayName = "TextField.Count";

/** 부위(div) */
const TextFieldWrap = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldWrap({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-input-wrap", className) }, children);
});
TextFieldWrap.displayName = "TextField.Wrap";

/** 부위(span) */
const TextFieldWrapEnd = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TextFieldWrapEnd({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-input-wrap__end", className) }, children);
});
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
