/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Tag.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TagRoot = forwardPart(function TagRoot2({ as, className, children, filter, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag", filter && "cherrie-tag--filter", className) }, children);
});
TagRoot.displayName = "Tag";
const TagCount = forwardPart(function TagCount2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag__n", className) }, children);
});
TagCount.displayName = "Tag.Count";
const TagText = forwardPart(function TagText2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag__text", className) }, children);
});
TagText.displayName = "Tag.Text";
const TagRemove = forwardPart(function TagRemove2({ as, className, children, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag__remove", className) }, children);
});
TagRemove.displayName = "Tag.Remove";
const TagGroup = forwardPart(function TagGroup2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag-group", className) }, children);
});
TagGroup.displayName = "Tag.Group";
export const Tag = Object.assign(TagRoot, { Count: TagCount, Text: TagText, Remove: TagRemove, Group: TagGroup });
export { TagCount, TagText, TagRemove, TagGroup };
