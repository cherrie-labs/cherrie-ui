/* 생성물 — 고치지 않는다. 원천: src/react/Progress.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ProgressRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger", size?: "sm", indeterminate?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressRoot2({ as, className, children, tone, size, indeterminate, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "progressbar" }, ...tag === "div" && /** @type {Record<string, unknown>} */
    props["aria-valuenow"] != null ? { "aria-valuemin": "0", "aria-valuemax": "100" } : {}, ...props, ref, className: cx("cherrie-progress", { "success": "cherrie-progress--success", "warning": "cherrie-progress--warning", "danger": "cherrie-progress--danger" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], { "sm": "cherrie-progress--sm" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], indeterminate && "cherrie-progress--indeterminate", className) }, children);
  }
);
ProgressRoot.displayName = "Progress";
const ProgressBar = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressBar2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress__bar", className) }, children);
  }
);
ProgressBar.displayName = "Progress.Bar";
const ProgressField = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressField2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress-field", className) }, children);
  }
);
ProgressField.displayName = "Progress.Field";
const ProgressFieldHead = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressFieldHead2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress-field__head", className) }, children);
  }
);
ProgressFieldHead.displayName = "Progress.FieldHead";
const ProgressFieldLabel = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressFieldLabel2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress-field__label", className) }, children);
  }
);
ProgressFieldLabel.displayName = "Progress.FieldLabel";
const ProgressFieldValue = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressFieldValue2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress-field__value", className) }, children);
  }
);
ProgressFieldValue.displayName = "Progress.FieldValue";
const ProgressTrack = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressTrack2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress-track", className) }, children);
  }
);
ProgressTrack.displayName = "Progress.Track";
const ProgressMark = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressMark2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-progress__mark", className) }, children);
  }
);
ProgressMark.displayName = "Progress.Mark";
const ProgressMarkLabel = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressMarkLabel2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress__mark-label", className) }, children);
  }
);
ProgressMarkLabel.displayName = "Progress.MarkLabel";
const ProgressSteps = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressSteps2({ as, className, children, ...props }, ref) {
    const tag = as || "ol";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress-steps", className) }, children);
  }
);
ProgressSteps.displayName = "Progress.Steps";
const ProgressStep = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProgressStep2({ as, className, children, ...props }, ref) {
    const tag = as || "li";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-progress-steps__step", className) }, children);
  }
);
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
