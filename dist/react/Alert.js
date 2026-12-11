/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Alert.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const AlertRoot = forwardPart(function AlertRoot2({ as, className, children, tone, variant, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "status" }, ...props, ref, className: cx("cherrie-alert", { "success": "cherrie-alert--success", "warning": "cherrie-alert--warning", "danger": "cherrie-alert--danger" }[tone], { "outline": "cherrie-alert--outline" }[variant], className) }, children);
});
AlertRoot.displayName = "Alert";
const AlertBody = forwardPart(function AlertBody2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__body", className) }, children);
});
AlertBody.displayName = "Alert.Body";
const AlertTitle = forwardPart(function AlertTitle2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__title", className) }, children);
});
AlertTitle.displayName = "Alert.Title";
const AlertText = forwardPart(function AlertText2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__text", className) }, children);
});
AlertText.displayName = "Alert.Text";
const AlertActions = forwardPart(function AlertActions2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-alert__actions", className) }, children);
});
AlertActions.displayName = "Alert.Actions";
export const Alert = Object.assign(AlertRoot, { Body: AlertBody, Title: AlertTitle, Text: AlertText, Actions: AlertActions });
export { AlertBody, AlertTitle, AlertText, AlertActions };
