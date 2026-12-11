/* 생성물 — 고치지 않는다. 원천: src/react/Heading.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const HeadingRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "1" | 1 | "2" | 2 | "3" | 3 | "4" | 4 | "display" | "display-lg" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function HeadingRoot2({ as, className, children, size, ...props }, ref) {
    const tag = as || "h2";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-heading", { "1": "cherrie-heading--1", "2": "cherrie-heading--2", "3": "cherrie-heading--3", "4": "cherrie-heading--4", "display": "cherrie-heading--display", "display-lg": "cherrie-heading--display-lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) }, children);
  }
);
HeadingRoot.displayName = "Heading";
const HeadingEyebrow = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function HeadingEyebrow2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-heading__eyebrow", className) }, children);
  }
);
HeadingEyebrow.displayName = "Heading.Eyebrow";
const HeadingDescription = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function HeadingDescription2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-heading__desc", className) }, children);
  }
);
HeadingDescription.displayName = "Heading.Description";
const HeadingGroup = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function HeadingGroup2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-heading-group", className) }, children);
  }
);
HeadingGroup.displayName = "Heading.Group";
const HeadingRow = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function HeadingRow2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-heading-row", className) }, children);
  }
);
HeadingRow.displayName = "Heading.Row";
const HeadingActions = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function HeadingActions2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-heading-row__actions", className) }, children);
  }
);
HeadingActions.displayName = "Heading.Actions";
export const Heading = Object.assign(HeadingRoot, {
  Eyebrow: HeadingEyebrow,
  Description: HeadingDescription,
  Group: HeadingGroup,
  Row: HeadingRow,
  Actions: HeadingActions
});
