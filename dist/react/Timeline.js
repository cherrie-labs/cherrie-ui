/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timeline.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TimelineRoot = forwardPart(function TimelineRoot2({ as, className, children, ...props }, ref) {
  const tag = as || "ol";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline", className) }, children);
});
TimelineRoot.displayName = "Timeline";
const TimelineItem = forwardPart(function TimelineItem2({ as, className, children, tone, ...props }, ref) {
  const tag = as || "li";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__item", { "info": "cherrie-timeline__item--info", "success": "cherrie-timeline__item--success", "warning": "cherrie-timeline__item--warning", "danger": "cherrie-timeline__item--danger" }[tone], className) }, children);
});
TimelineItem.displayName = "Timeline.Item";
const TimelineDot = forwardPart(function TimelineDot2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__dot", className) }, children);
});
TimelineDot.displayName = "Timeline.Dot";
const TimelineBody = forwardPart(function TimelineBody2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__body", className) }, children);
});
TimelineBody.displayName = "Timeline.Body";
const TimelineTime = forwardPart(function TimelineTime2({ as, className, children, ...props }, ref) {
  const tag = as || "time";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__time", className) }, children);
});
TimelineTime.displayName = "Timeline.Time";
const TimelineTitle = forwardPart(function TimelineTitle2({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__title", className) }, children);
});
TimelineTitle.displayName = "Timeline.Title";
const TimelineDescription = forwardPart(function TimelineDescription2({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__desc", className) }, children);
});
TimelineDescription.displayName = "Timeline.Description";
const TimelineWho = forwardPart(function TimelineWho2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__who", className) }, children);
});
TimelineWho.displayName = "Timeline.Who";
export const Timeline = Object.assign(TimelineRoot, { Item: TimelineItem, Dot: TimelineDot, Body: TimelineBody, Time: TimelineTime, Title: TimelineTitle, Description: TimelineDescription, Who: TimelineWho });
export { TimelineItem, TimelineDot, TimelineBody, TimelineTime, TimelineTitle, TimelineDescription, TimelineWho };
