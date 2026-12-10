/* 생성물 — 고치지 않는다. 원천: src/partmap/progress.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Progress 자신(div). 작성자가 aria-label 또는 aria-labelledby 와 aria-valuenow 를 단다. 막대 폭은 Bar 의 style */
const ProgressRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger", size?: "sm", indeterminate?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressRoot({ as, className, children, tone, size, indeterminate, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "progressbar" }, ...(tag === "div" && props["aria-valuenow"] != null ? { "aria-valuemin": "0", "aria-valuemax": "100" } : {}), ...props, ref, className: cx("cherrie-progress", {"success":"cherrie-progress--success","warning":"cherrie-progress--warning","danger":"cherrie-progress--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], {"sm":"cherrie-progress--sm"}[/** @type {NonNullable<typeof size>} */ (size)], indeterminate && "cherrie-progress--indeterminate", className) }, children);
});
ProgressRoot.displayName = "Progress";

/** 부위(div) */
const ProgressBar = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressBar({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress__bar", className) }, children);
});
ProgressBar.displayName = "Progress.Bar";

/** 부위(div) */
const ProgressField = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressField({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress-field", className) }, children);
});
ProgressField.displayName = "Progress.Field";

/** 부위(div) */
const ProgressFieldHead = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressFieldHead({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress-field__head", className) }, children);
});
ProgressFieldHead.displayName = "Progress.FieldHead";

/** 부위(span) */
const ProgressFieldLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressFieldLabel({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress-field__label", className) }, children);
});
ProgressFieldLabel.displayName = "Progress.FieldLabel";

/** 부위(span) */
const ProgressFieldValue = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressFieldValue({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress-field__value", className) }, children);
});
ProgressFieldValue.displayName = "Progress.FieldValue";

/** 부위(div) */
const ProgressTrack = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressTrack({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress-track", className) }, children);
});
ProgressTrack.displayName = "Progress.Track";

/** 부위(span) */
const ProgressMark = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressMark({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-progress__mark", className) }, children);
});
ProgressMark.displayName = "Progress.Mark";

/** 부위(span) */
const ProgressMarkLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressMarkLabel({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress__mark-label", className) }, children);
});
ProgressMarkLabel.displayName = "Progress.MarkLabel";

/** 부위(ol) */
const ProgressSteps = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressSteps({ as, className, children, ...props }, ref) {
  const tag = as || "ol";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress-steps", className) }, children);
});
ProgressSteps.displayName = "Progress.Steps";

/** 부위(li) */
const ProgressStep = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ProgressStep({ as, className, children, ...props }, ref) {
  const tag = as || "li";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-progress-steps__step", className) }, children);
});
ProgressStep.displayName = "Progress.Step";

export const Progress = Object.assign(ProgressRoot, {
  Bar: ProgressBar,
  Field: ProgressField,
  FieldHead: ProgressFieldHead,
  FieldLabel: ProgressFieldLabel,
  FieldValue: ProgressFieldValue,
  Track: ProgressTrack,
  Mark: ProgressMark,
  MarkLabel: ProgressMarkLabel,
  Steps: ProgressSteps,
  Step: ProgressStep
});
