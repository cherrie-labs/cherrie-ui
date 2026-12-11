/* 생성물 — 고치지 않는다. 원천: src/react/Timeline.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TimelineRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineRoot2({ as, className, children, ...props }, ref) {
    const tag = as || "ol";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline", className) }, children);
  }
);
TimelineRoot.displayName = "Timeline";
const TimelineItem = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "info" | "success" | "warning" | "danger" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineItem2({ as, className, children, tone, ...props }, ref) {
    const tag = as || "li";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__item", { "info": "cherrie-timeline__item--info", "success": "cherrie-timeline__item--success", "warning": "cherrie-timeline__item--warning", "danger": "cherrie-timeline__item--danger" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
TimelineItem.displayName = "Timeline.Item";
const TimelineDot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineDot2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__dot", className) }, children);
  }
);
TimelineDot.displayName = "Timeline.Dot";
const TimelineBody = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineBody2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__body", className) }, children);
  }
);
TimelineBody.displayName = "Timeline.Body";
const TimelineTime = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineTime2({ as, className, children, ...props }, ref) {
    const tag = as || "time";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__time", className) }, children);
  }
);
TimelineTime.displayName = "Timeline.Time";
const TimelineTitle = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineTitle2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__title", className) }, children);
  }
);
TimelineTitle.displayName = "Timeline.Title";
const TimelineDescription = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineDescription2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__desc", className) }, children);
  }
);
TimelineDescription.displayName = "Timeline.Description";
const TimelineWho = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TimelineWho2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-timeline__who", className) }, children);
  }
);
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
