/* 생성물 — 고치지 않는다. 원천: src/partmap/section-summary.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** SectionSummary 자신(nav). 작성자가 aria-label 을 단다 */
const SectionSummaryRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SectionSummaryRoot({ as, className, children, ...props }, ref) {
  const tag = as || "nav";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section-summary", className) }, children);
});
SectionSummaryRoot.displayName = "SectionSummary";

/** 부위(ul) */
const SectionSummaryList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SectionSummaryList({ as, className, children, ...props }, ref) {
  const tag = as || "ul";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section-summary__list", className) }, children);
});
SectionSummaryList.displayName = "SectionSummary.List";

/** 부위(a) */
const SectionSummaryItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "danger" | "warning" | "info" | "success" | undefined, empty?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SectionSummaryItem({ as, className, children, tone, empty, ...props }, ref) {
  const tag = as || "a";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section-summary__item", {"danger":"cherrie-section-summary__item--danger","warning":"cherrie-section-summary__item--warning","info":"cherrie-section-summary__item--info","success":"cherrie-section-summary__item--success"}[/** @type {NonNullable<typeof tone>} */ (tone)], empty && "cherrie-section-summary__item--empty", className) }, children);
});
SectionSummaryItem.displayName = "SectionSummary.Item";

/** 부위(span) */
const SectionSummaryCount = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SectionSummaryCount({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section-summary__count", className) }, children);
});
SectionSummaryCount.displayName = "SectionSummary.Count";

/** 부위(span) */
const SectionSummaryLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SectionSummaryLabel({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section-summary__label", className) }, children);
});
SectionSummaryLabel.displayName = "SectionSummary.Label";

export const SectionSummary = Object.assign(SectionSummaryRoot, {
  List: SectionSummaryList,
  Item: SectionSummaryItem,
  Count: SectionSummaryCount,
  Label: SectionSummaryLabel
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<SectionSummary.List>) 대신 이 이름을 가져다 쓴다
export { SectionSummaryList, SectionSummaryItem, SectionSummaryCount, SectionSummaryLabel };
