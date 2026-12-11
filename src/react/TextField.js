/* 생성물 — 고치지 않는다. 원천: src/partmap/text-field.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** TextField 자신(input). 크기 변형 prop size 가 input 의 네이티브 size(글자 수)를 대신한다(타입에서 네이티브 size 를 뺀다). 여러 줄은 as="textarea". 검사는 폼의 data-cherrie="field-validate"(field.js)가 따로 한다 */
const TextFieldRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldRoot({ as, className, children, size, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-input", {"sm":"cherrie-input--sm","lg":"cherrie-input--lg"}[/** @type {NonNullable<typeof size>} */ (size)], className) });
});
TextFieldRoot.displayName = "TextField";

/** 부위(div) */
const TextFieldField = forwardPart(/**
 * @param {import("./shared.js").PartProps & { measure?: "short" | "medium" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldField({ as, className, children, measure, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field", {"short":"cherrie-field--short","medium":"cherrie-field--medium"}[/** @type {NonNullable<typeof measure>} */ (measure)], className) }, children);
});
TextFieldField.displayName = "TextField.Field";

/** 부위(label) */
const TextFieldLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldLabel({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__label", className) }, children);
});
TextFieldLabel.displayName = "TextField.Label";

/** 부위(span) */
const TextFieldOptional = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldOptional({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__opt", className) }, children);
});
TextFieldOptional.displayName = "TextField.Optional";

/** 부위(div) */
const TextFieldHelp = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldHelp({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__help", className) }, children);
});
TextFieldHelp.displayName = "TextField.Help";

/** 부위(div) */
const TextFieldError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldError({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TextFieldError.displayName = "TextField.Error";

/** 부위(div) */
const TextFieldCount = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldCount({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field__count", className) }, children);
});
TextFieldCount.displayName = "TextField.Count";

/** 부위(div) */
const TextFieldWrap = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextFieldWrap({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-input-wrap", className) }, children);
});
TextFieldWrap.displayName = "TextField.Wrap";

/** 부위(span) */
const TextFieldWrapEnd = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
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
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<TextField.Field>) 대신 이 이름을 가져다 쓴다
export { TextFieldField, TextFieldLabel, TextFieldOptional, TextFieldHelp, TextFieldError, TextFieldCount, TextFieldWrap, TextFieldWrapEnd };
