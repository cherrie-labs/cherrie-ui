/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SectionSummary.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SectionSummaryRoot = forwardPart(function SectionSummaryRoot2({ as, className, children, ...props }, ref) {
  const tag = as || "nav";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section-summary", className) }, children);
});
SectionSummaryRoot.displayName = "SectionSummary";
const SectionSummaryList = forwardPart(function SectionSummaryList2({ as, className, children, ...props }, ref) {
  const tag = as || "ul";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section-summary__list", className) }, children);
});
SectionSummaryList.displayName = "SectionSummary.List";
const SectionSummaryItem = forwardPart(function SectionSummaryItem2({ as, className, children, tone, empty, ...props }, ref) {
  const tag = as || "a";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section-summary__item", { "danger": "cherrie-section-summary__item--danger", "warning": "cherrie-section-summary__item--warning", "info": "cherrie-section-summary__item--info", "success": "cherrie-section-summary__item--success" }[tone], empty && "cherrie-section-summary__item--empty", className) }, children);
});
SectionSummaryItem.displayName = "SectionSummary.Item";
const SectionSummaryCount = forwardPart(function SectionSummaryCount2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section-summary__count", className) }, children);
});
SectionSummaryCount.displayName = "SectionSummary.Count";
const SectionSummaryLabel = forwardPart(function SectionSummaryLabel2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section-summary__label", className) }, children);
});
SectionSummaryLabel.displayName = "SectionSummary.Label";
export const SectionSummary = Object.assign(SectionSummaryRoot, { List: SectionSummaryList, Item: SectionSummaryItem, Count: SectionSummaryCount, Label: SectionSummaryLabel });
export { SectionSummaryList, SectionSummaryItem, SectionSummaryCount, SectionSummaryLabel };
