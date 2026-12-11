/* 생성물 — 고치지 않는다. 원천: src/partmap/status-dot.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** StatusDot 자신(span). 꾸밈이면 aria-hidden 이 붙고, 점만 뜻을 나르면 aria-label 과 role="img"를 단다(aria-label 이 있으면 aria-hidden 이 붙지 않는다) */
const StatusDotRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "info" | "neutral" | "key" | undefined, size?: "sm" | "lg" | undefined, hollow?: boolean | undefined, live?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusDotRoot({ as, className, children, tone, size, hollow, live, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "span" && /** @type {Record<string, unknown>} */ (props)["aria-label"] == null ? { "aria-hidden": "true" } : {}), ...props, ref, className: cx("cherrie-status-dot", {"success":"cherrie-status-dot--success","warning":"cherrie-status-dot--warning","danger":"cherrie-status-dot--danger","info":"cherrie-status-dot--info","neutral":"cherrie-status-dot--neutral","key":"cherrie-status-dot--key"}[/** @type {NonNullable<typeof tone>} */ (tone)], {"sm":"cherrie-status-dot--sm","lg":"cherrie-status-dot--lg"}[/** @type {NonNullable<typeof size>} */ (size)], hollow && "cherrie-status-dot--hollow", live && "cherrie-status-dot--live", className) }, children);
});
StatusDotRoot.displayName = "StatusDot";

/** 부위(span). 점과 글자를 한 줄로 묶는다 */
const StatusDotStatus = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function StatusDotStatus({ as, className, children, size, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-status", {"sm":"cherrie-status--sm"}[/** @type {NonNullable<typeof size>} */ (size)], className) }, children);
});
StatusDotStatus.displayName = "StatusDot.Status";

export const StatusDot = Object.assign(StatusDotRoot, {
  Status: StatusDotStatus
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<StatusDot.Status>) 대신 이 이름을 가져다 쓴다
export { StatusDotStatus };
