/* 생성물 — 고치지 않는다. 원천: src/partmap/timeline.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Timeline 자신(ol) */
const TimelineRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineRoot({ as, className, children, ...props }, ref) {
  const tag = as || "ol";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline", className) }, children);
});
TimelineRoot.displayName = "Timeline";

/** 부위(li) */
const TimelineItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "info" | "success" | "warning" | "danger" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineItem({ as, className, children, tone, ...props }, ref) {
  const tag = as || "li";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline__item", {"info":"cherrie-timeline__item--info","success":"cherrie-timeline__item--success","warning":"cherrie-timeline__item--warning","danger":"cherrie-timeline__item--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
TimelineItem.displayName = "Timeline.Item";

/** 부위(span) */
const TimelineDot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineDot({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline__dot", className) }, children);
});
TimelineDot.displayName = "Timeline.Dot";

/** 부위(div) */
const TimelineBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineBody({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline__body", className) }, children);
});
TimelineBody.displayName = "Timeline.Body";

/** 부위(time) */
const TimelineTime = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineTime({ as, className, children, ...props }, ref) {
  const tag = as || "time";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline__time", className) }, children);
});
TimelineTime.displayName = "Timeline.Time";

/** 부위(p) */
const TimelineTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineTitle({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline__title", className) }, children);
});
TimelineTitle.displayName = "Timeline.Title";

/** 부위(p) */
const TimelineDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineDescription({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline__desc", className) }, children);
});
TimelineDescription.displayName = "Timeline.Description";

/** 부위(span) */
const TimelineWho = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TimelineWho({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-timeline__who", className) }, children);
});
TimelineWho.displayName = "Timeline.Who";

export const Timeline = Object.assign(TimelineRoot, {
  Item: TimelineItem,
  Dot: TimelineDot,
  Body: TimelineBody,
  Time: TimelineTime,
  Title: TimelineTitle,
  Description: TimelineDescription,
  Who: TimelineWho
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Timeline.Item>) 대신 이 이름을 가져다 쓴다
export { TimelineItem, TimelineDot, TimelineBody, TimelineTime, TimelineTitle, TimelineDescription, TimelineWho };
