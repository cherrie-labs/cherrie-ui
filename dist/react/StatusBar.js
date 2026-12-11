/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/StatusBar.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const StatusBarRoot = forwardPart(function StatusBarRoot2({ as, className, children, size, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "img" }, ...props, ref, className: cx("cherrie-status-bar", { "lg": "cherrie-status-bar--lg" }[size], className) }, children);
});
StatusBarRoot.displayName = "StatusBar";
const StatusBarSegment = forwardPart(function StatusBarSegment2({ as, className, children, tone, ...props }, ref) {
  const tag = as || "i";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__seg", { "success": "cherrie-status-bar__seg--success", "warning": "cherrie-status-bar__seg--warning", "danger": "cherrie-status-bar__seg--danger", "info": "cherrie-status-bar__seg--info", "later": "cherrie-status-bar__seg--later" }[tone], className) }, children);
});
StatusBarSegment.displayName = "StatusBar.Segment";
const StatusBarLegend = forwardPart(function StatusBarLegend2({ as, className, children, ...props }, ref) {
  const tag = as || "ul";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__legend", className) }, children);
});
StatusBarLegend.displayName = "StatusBar.Legend";
const StatusBarKey = forwardPart(function StatusBarKey2({ as, className, children, tone, ...props }, ref) {
  const tag = as || "li";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__key", { "success": "cherrie-status-bar__key--success", "warning": "cherrie-status-bar__key--warning", "danger": "cherrie-status-bar__key--danger", "info": "cherrie-status-bar__key--info", "later": "cherrie-status-bar__key--later" }[tone], className) }, children);
});
StatusBarKey.displayName = "StatusBar.Key";
const StatusBarCount = forwardPart(function StatusBarCount2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar__n", className) }, children);
});
StatusBarCount.displayName = "StatusBar.Count";
const StatusBarField = forwardPart(function StatusBarField2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar-field", className) }, children);
});
StatusBarField.displayName = "StatusBar.Field";
const StatusBarFieldValue = forwardPart(function StatusBarFieldValue2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status-bar-field__value", className) }, children);
});
StatusBarFieldValue.displayName = "StatusBar.FieldValue";
export const StatusBar = Object.assign(StatusBarRoot, { Segment: StatusBarSegment, Legend: StatusBarLegend, Key: StatusBarKey, Count: StatusBarCount, Field: StatusBarField, FieldValue: StatusBarFieldValue });
export { StatusBarSegment, StatusBarLegend, StatusBarKey, StatusBarCount, StatusBarField, StatusBarFieldValue };
