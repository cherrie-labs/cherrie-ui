/* 생성물 — 고치지 않는다. 원천: src/partmap/checkbox.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Checkbox 자신(label). 안에 <input type="checkbox">를 둔다. 켜짐·섞임은 input 의 checked·indeterminate */
const CheckboxRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CheckboxRoot({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-check", className) }, children);
});
CheckboxRoot.displayName = "Checkbox";

/** 부위(input). 네이티브 체크박스. 섞임은 indeterminate */
const CheckboxInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CheckboxInput({ as, className, children, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "input" ? { "type": "checkbox" } : {}), ...props, ref, className: cx(className) });
});
CheckboxInput.displayName = "Checkbox.Input";

/** 부위(span) */
const CheckboxBox = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CheckboxBox({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-check__box", className) }, children);
});
CheckboxBox.displayName = "Checkbox.Box";

/** 부위(svg) */
const CheckboxTick = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CheckboxTick({ as, className, children, ...props }, ref) {
  const tag = as || "svg";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "strokeWidth": "2", "strokeLinecap": "round", "strokeLinejoin": "round", "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-check__tick", className) }, children);
});
CheckboxTick.displayName = "Checkbox.Tick";

/** 부위(svg) */
const CheckboxDash = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CheckboxDash({ as, className, children, ...props }, ref) {
  const tag = as || "svg";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "strokeWidth": "2", "strokeLinecap": "round", "strokeLinejoin": "round", "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-check__dash", className) }, children);
});
CheckboxDash.displayName = "Checkbox.Dash";

/** 부위(span) */
const CheckboxText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CheckboxText({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-check__text", className) }, children);
});
CheckboxText.displayName = "Checkbox.Text";

/** 부위(span) */
const CheckboxDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CheckboxDescription({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-check__desc", className) }, children);
});
CheckboxDescription.displayName = "Checkbox.Description";

export const Checkbox = Object.assign(CheckboxRoot, {
  Input: CheckboxInput,
  Box: CheckboxBox,
  Tick: CheckboxTick,
  Dash: CheckboxDash,
  Text: CheckboxText,
  Description: CheckboxDescription
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Checkbox.Input>) 대신 이 이름을 가져다 쓴다
export { CheckboxInput, CheckboxBox, CheckboxTick, CheckboxDash, CheckboxText, CheckboxDescription };
