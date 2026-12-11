/* 생성물 — 고치지 않는다. 원천: src/react/Alert.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const AlertRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger", variant?: "outline" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AlertRoot2({ as, className, children, tone, variant, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "status" }, ...props, ref, className: cx("cherrie-alert", { "success": "cherrie-alert--success", "warning": "cherrie-alert--warning", "danger": "cherrie-alert--danger" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], { "outline": "cherrie-alert--outline" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
AlertRoot.displayName = "Alert";
const AlertBody = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AlertBody2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__body", className) }, children);
  }
);
AlertBody.displayName = "Alert.Body";
const AlertTitle = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AlertTitle2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__title", className) }, children);
  }
);
AlertTitle.displayName = "Alert.Title";
const AlertText = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AlertText2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__text", className) }, children);
  }
);
AlertText.displayName = "Alert.Text";
const AlertActions = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AlertActions2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__actions", className) }, children);
  }
);
AlertActions.displayName = "Alert.Actions";
export const Alert = Object.assign(AlertRoot, {
  Body: AlertBody,
  Title: AlertTitle,
  Text: AlertText,
  Actions: AlertActions
});
