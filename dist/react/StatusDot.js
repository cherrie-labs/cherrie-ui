/* 생성물 — 고치지 않는다. 원천: src/react/StatusDot.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const StatusDotRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "info" | "neutral" | "key", size?: "sm" | "lg", hollow?: boolean, live?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusDotRoot2({ as, className, children, tone, size, hollow, live, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "span" && /** @type {Record<string, unknown>} */
    props["aria-label"] == null ? { "aria-hidden": "true" } : {}, ...props, ref, className: cx("cherrie-status-dot", { "success": "cherrie-status-dot--success", "warning": "cherrie-status-dot--warning", "danger": "cherrie-status-dot--danger", "info": "cherrie-status-dot--info", "neutral": "cherrie-status-dot--neutral", "key": "cherrie-status-dot--key" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], { "sm": "cherrie-status-dot--sm", "lg": "cherrie-status-dot--lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], hollow && "cherrie-status-dot--hollow", live && "cherrie-status-dot--live", className) }, children);
  }
);
StatusDotRoot.displayName = "StatusDot";
const StatusDotStatus = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function StatusDotStatus2({ as, className, children, size, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-status", { "sm": "cherrie-status--sm" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) }, children);
  }
);
StatusDotStatus.displayName = "StatusDot.Status";
export const StatusDot = Object.assign(StatusDotRoot, {
  Status: StatusDotStatus
});
