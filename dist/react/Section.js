/* 생성물 — 고치지 않는다. 원천: src/react/Section.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SectionRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { divided?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionRoot2({ as, className, children, divided, ...props }, ref) {
    const tag = as || "section";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section", divided && "cherrie-section--divided", className) }, children);
  }
);
SectionRoot.displayName = "Section";
const SectionHeader = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionHeader2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__header", className) }, children);
  }
);
SectionHeader.displayName = "Section.Header";
const SectionHeading = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionHeading2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__heading", className) }, children);
  }
);
SectionHeading.displayName = "Section.Heading";
const SectionEyebrow = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionEyebrow2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__eyebrow", className) }, children);
  }
);
SectionEyebrow.displayName = "Section.Eyebrow";
const SectionTitleline = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionTitleline2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__titleline", className) }, children);
  }
);
SectionTitleline.displayName = "Section.Titleline";
const SectionTitle = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionTitle2({ as, className, children, ...props }, ref) {
    const tag = as || "h2";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__title", className) }, children);
  }
);
SectionTitle.displayName = "Section.Title";
const SectionCount = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionCount2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__count", className) }, children);
  }
);
SectionCount.displayName = "Section.Count";
const SectionDescription = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionDescription2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__desc", className) }, children);
  }
);
SectionDescription.displayName = "Section.Description";
const SectionActions = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionActions2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__actions", className) }, children);
  }
);
SectionActions.displayName = "Section.Actions";
const SectionNone = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SectionNone2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__none", className) }, children);
  }
);
SectionNone.displayName = "Section.None";
export const Section = Object.assign(SectionRoot, {
  Header: SectionHeader,
  Heading: SectionHeading,
  Eyebrow: SectionEyebrow,
  Titleline: SectionTitleline,
  Title: SectionTitle,
  Count: SectionCount,
  Description: SectionDescription,
  Actions: SectionActions,
  None: SectionNone
});
