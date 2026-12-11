/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Section.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SectionRoot = forwardPart(function SectionRoot2({ as, className, children, divided, ...props }, ref) {
  const tag = as || "section";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section", divided && "cherrie-section--divided", className) }, children);
});
SectionRoot.displayName = "Section";
const SectionHeader = forwardPart(function SectionHeader2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__header", className) }, children);
});
SectionHeader.displayName = "Section.Header";
const SectionHeading = forwardPart(function SectionHeading2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__heading", className) }, children);
});
SectionHeading.displayName = "Section.Heading";
const SectionEyebrow = forwardPart(function SectionEyebrow2({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__eyebrow", className) }, children);
});
SectionEyebrow.displayName = "Section.Eyebrow";
const SectionTitleline = forwardPart(function SectionTitleline2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__titleline", className) }, children);
});
SectionTitleline.displayName = "Section.Titleline";
const SectionTitle = forwardPart(function SectionTitle2({ as, className, children, ...props }, ref) {
  const tag = as || "h2";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__title", className) }, children);
});
SectionTitle.displayName = "Section.Title";
const SectionCount = forwardPart(function SectionCount2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__count", className) }, children);
});
SectionCount.displayName = "Section.Count";
const SectionDescription = forwardPart(function SectionDescription2({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__desc", className) }, children);
});
SectionDescription.displayName = "Section.Description";
const SectionActions = forwardPart(function SectionActions2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__actions", className) }, children);
});
SectionActions.displayName = "Section.Actions";
const SectionNone = forwardPart(function SectionNone2({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-section__none", className) }, children);
});
SectionNone.displayName = "Section.None";
export const Section = Object.assign(SectionRoot, { Header: SectionHeader, Heading: SectionHeading, Eyebrow: SectionEyebrow, Titleline: SectionTitleline, Title: SectionTitle, Count: SectionCount, Description: SectionDescription, Actions: SectionActions, None: SectionNone });
export { SectionHeader, SectionHeading, SectionEyebrow, SectionTitleline, SectionTitle, SectionCount, SectionDescription, SectionActions, SectionNone };
