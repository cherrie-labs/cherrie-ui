/* 생성물 — 고치지 않는다. 원천: src/partmap/section.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Section 자신(section). 작성자가 aria-labelledby 로 제목과 잇는다 */
const SectionRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { divided?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionRoot({ as, className, children, divided, ...props }, ref) {
  const tag = as || "section";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section", divided && "cherrie-section--divided", className) }, children);
});
SectionRoot.displayName = "Section";

/** 부위(div) */
const SectionHeader = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionHeader({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__header", className) }, children);
});
SectionHeader.displayName = "Section.Header";

/** 부위(div) */
const SectionHeading = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionHeading({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__heading", className) }, children);
});
SectionHeading.displayName = "Section.Heading";

/** 부위(p) */
const SectionEyebrow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionEyebrow({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__eyebrow", className) }, children);
});
SectionEyebrow.displayName = "Section.Eyebrow";

/** 부위(div) */
const SectionTitleline = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionTitleline({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__titleline", className) }, children);
});
SectionTitleline.displayName = "Section.Titleline";

/** 부위(h2) */
const SectionTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionTitle({ as, className, children, ...props }, ref) {
  const tag = as || "h2";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__title", className) }, children);
});
SectionTitle.displayName = "Section.Title";

/** 부위(span) */
const SectionCount = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionCount({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__count", className) }, children);
});
SectionCount.displayName = "Section.Count";

/** 부위(p) */
const SectionDescription = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionDescription({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__desc", className) }, children);
});
SectionDescription.displayName = "Section.Description";

/** 부위(div) */
const SectionActions = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionActions({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__actions", className) }, children);
});
SectionActions.displayName = "Section.Actions";

/** 부위(p). 내용이 없을 때의 한 줄 */
const SectionNone = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SectionNone({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-section__none", className) }, children);
});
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
