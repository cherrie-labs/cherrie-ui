/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Badge.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart, wrapText } from "./shared.js";
const h = React.createElement;
const BadgeRoot = forwardPart(function BadgeRoot2({ as, className, children, tone, variant, count, ring, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-badge", { "success": "cherrie-badge--success", "warning": "cherrie-badge--warning", "danger": "cherrie-badge--danger", "info": "cherrie-badge--info", "accent": "cherrie-badge--accent", "later": "cherrie-badge--later" }[tone], { "subtle": "cherrie-badge--subtle" }[variant], count && "cherrie-badge--count", ring && "cherrie-badge--ring", className) }, count ? children : wrapText(children, BadgeText));
});
BadgeRoot.displayName = "Badge";
const BadgeDot = forwardPart(function BadgeDot2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-badge__dot", className) }, children);
});
BadgeDot.displayName = "Badge.Dot";
const BadgeText = forwardPart(function BadgeText2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-badge__text", className) }, children);
});
BadgeText.displayName = "Badge.Text";
export const Badge = Object.assign(BadgeRoot, { Dot: BadgeDot, Text: BadgeText });
export { BadgeDot, BadgeText };
