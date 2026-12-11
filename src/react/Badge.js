/* 생성물 — 고치지 않는다. 원천: src/partmap/badge.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart, wrapText } from "./shared.js";

const h = React.createElement;

/** Badge 자신(span). 글자 덩어리가 하나뿐이면 Badge.Text 로 감싼다(count 변형은 제외). 말줄임은 이 감싸개가 맡는다 */
const BadgeRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "info" | "accent" | "later" | undefined, variant?: "subtle" | undefined, count?: boolean | undefined, ring?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BadgeRoot({ as, className, children, tone, variant, count, ring, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-badge", {"success":"cherrie-badge--success","warning":"cherrie-badge--warning","danger":"cherrie-badge--danger","info":"cherrie-badge--info","accent":"cherrie-badge--accent","later":"cherrie-badge--later"}[/** @type {NonNullable<typeof tone>} */ (tone)], {"subtle":"cherrie-badge--subtle"}[/** @type {NonNullable<typeof variant>} */ (variant)], count && "cherrie-badge--count", ring && "cherrie-badge--ring", className) }, count ? children : wrapText(children, BadgeText));
});
BadgeRoot.displayName = "Badge";

/** 부위(span) */
const BadgeDot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BadgeDot({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-badge__dot", className) }, children);
});
BadgeDot.displayName = "Badge.Dot";

/** 부위(span) */
const BadgeText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BadgeText({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-badge__text", className) }, children);
});
BadgeText.displayName = "Badge.Text";

export const Badge = Object.assign(BadgeRoot, {
  Dot: BadgeDot,
  Text: BadgeText
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Badge.Dot>) 대신 이 이름을 가져다 쓴다
export { BadgeDot, BadgeText };
