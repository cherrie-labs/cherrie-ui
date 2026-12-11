/* 생성물 — 고치지 않는다. 원천: src/react/StatusBar.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const StatusBarRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "lg" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusBarRoot2({ as, className, children, size, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "img" }, ...props, ref, className: cx("cherrie-status-bar", { "lg": "cherrie-status-bar--lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) }, children);
  }
);
StatusBarRoot.displayName = "StatusBar";
const StatusBarSegment = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "info" | "later" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusBarSegment2({ as, className, children, tone, ...props }, ref) {
    const tag = as || "i";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__seg", { "success": "cherrie-status-bar__seg--success", "warning": "cherrie-status-bar__seg--warning", "danger": "cherrie-status-bar__seg--danger", "info": "cherrie-status-bar__seg--info", "later": "cherrie-status-bar__seg--later" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
StatusBarSegment.displayName = "StatusBar.Segment";
const StatusBarLegend = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusBarLegend2({ as, className, children, ...props }, ref) {
    const tag = as || "ul";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__legend", className) }, children);
  }
);
StatusBarLegend.displayName = "StatusBar.Legend";
const StatusBarKey = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "info" | "later" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusBarKey2({ as, className, children, tone, ...props }, ref) {
    const tag = as || "li";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__key", { "success": "cherrie-status-bar__key--success", "warning": "cherrie-status-bar__key--warning", "danger": "cherrie-status-bar__key--danger", "info": "cherrie-status-bar__key--info", "later": "cherrie-status-bar__key--later" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
StatusBarKey.displayName = "StatusBar.Key";
const StatusBarCount = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusBarCount2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__n", className) }, children);
  }
);
StatusBarCount.displayName = "StatusBar.Count";
const StatusBarField = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusBarField2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar-field", className) }, children);
  }
);
StatusBarField.displayName = "StatusBar.Field";
const StatusBarFieldValue = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusBarFieldValue2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar-field__value", className) }, children);
  }
);
StatusBarFieldValue.displayName = "StatusBar.FieldValue";
export const StatusBar = Object.assign(StatusBarRoot, {
  Segment: StatusBarSegment,
  Legend: StatusBarLegend,
  Key: StatusBarKey,
  Count: StatusBarCount,
  Field: StatusBarField,
  FieldValue: StatusBarFieldValue
});
