/* 생성물 — 고치지 않는다. 원천: src/partmap/alert.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Alert 자신(div). 실패·막힘은 role="alert"로 바꾼다 */
const AlertRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | undefined, variant?: "outline" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AlertRoot({ as, className, children, tone, variant, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "status" }, ...props, ref, className: cx("cherrie-alert", {"success":"cherrie-alert--success","warning":"cherrie-alert--warning","danger":"cherrie-alert--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], {"outline":"cherrie-alert--outline"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
AlertRoot.displayName = "Alert";

/** 부위(div) */
const AlertBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AlertBody({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-alert__body", className) }, children);
});
AlertBody.displayName = "Alert.Body";

/** 부위(div) */
const AlertTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AlertTitle({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-alert__title", className) }, children);
});
AlertTitle.displayName = "Alert.Title";

/** 부위(div) */
const AlertText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AlertText({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-alert__text", className) }, children);
});
AlertText.displayName = "Alert.Text";

/** 부위(div) */
const AlertActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AlertActions({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-alert__actions", className) }, children);
});
AlertActions.displayName = "Alert.Actions";

export const Alert = Object.assign(AlertRoot, {
  Body: AlertBody,
  Title: AlertTitle,
  Text: AlertText,
  Actions: AlertActions
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Alert.Body>) 대신 이 이름을 가져다 쓴다
export { AlertBody, AlertTitle, AlertText, AlertActions };
