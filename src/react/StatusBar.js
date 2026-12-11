/* 생성물 — 고치지 않는다. 원천: src/partmap/status-bar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** StatusBar 자신(div). 작성자가 수치를 말하는 aria-label 을 단다 */
const StatusBarRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "lg" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusBarRoot({ as, className, children, size, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "img" }, ...props, ref, className: cx("cherrie-status-bar", {"lg":"cherrie-status-bar--lg"}[/** @type {NonNullable<typeof size>} */ (size)], className) }, children);
});
StatusBarRoot.displayName = "StatusBar";

/** 부위(i) */
const StatusBarSegment = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "info" | "later" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusBarSegment({ as, className, children, tone, ...props }, ref) {
  const tag = as || "i";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-status-bar__seg", {"success":"cherrie-status-bar__seg--success","warning":"cherrie-status-bar__seg--warning","danger":"cherrie-status-bar__seg--danger","info":"cherrie-status-bar__seg--info","later":"cherrie-status-bar__seg--later"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
StatusBarSegment.displayName = "StatusBar.Segment";

/** 부위(ul) */
const StatusBarLegend = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusBarLegend({ as, className, children, ...props }, ref) {
  const tag = as || "ul";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-status-bar__legend", className) }, children);
});
StatusBarLegend.displayName = "StatusBar.Legend";

/** 부위(li) */
const StatusBarKey = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "info" | "later" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusBarKey({ as, className, children, tone, ...props }, ref) {
  const tag = as || "li";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-status-bar__key", {"success":"cherrie-status-bar__key--success","warning":"cherrie-status-bar__key--warning","danger":"cherrie-status-bar__key--danger","info":"cherrie-status-bar__key--info","later":"cherrie-status-bar__key--later"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
StatusBarKey.displayName = "StatusBar.Key";

/** 부위(span) */
const StatusBarCount = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusBarCount({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-status-bar__n", className) }, children);
});
StatusBarCount.displayName = "StatusBar.Count";

/** 부위(div) */
const StatusBarField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusBarField({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-status-bar-field", className) }, children);
});
StatusBarField.displayName = "StatusBar.Field";

/** 부위(span) */
const StatusBarFieldValue = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusBarFieldValue({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-status-bar-field__value", className) }, children);
});
StatusBarFieldValue.displayName = "StatusBar.FieldValue";

export const StatusBar = Object.assign(StatusBarRoot, {
  Segment: StatusBarSegment,
  Legend: StatusBarLegend,
  Key: StatusBarKey,
  Count: StatusBarCount,
  Field: StatusBarField,
  FieldValue: StatusBarFieldValue
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<StatusBar.Segment>) 대신 이 이름을 가져다 쓴다
export { StatusBarSegment, StatusBarLegend, StatusBarKey, StatusBarCount, StatusBarField, StatusBarFieldValue };
