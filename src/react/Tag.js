/* 생성물 — 고치지 않는다. 원천: src/partmap/tag.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Tag 자신(span). 거르개 태그는 as="button" + filter + aria-pressed */
const TagRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { filter?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TagRoot({ as, className, children, filter, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag", filter && "cherrie-tag--filter", className) }, children);
});
TagRoot.displayName = "Tag";

/** 부위(span) */
const TagCount = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TagCount({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag__n", className) }, children);
});
TagCount.displayName = "Tag.Count";

/** 부위(span). 긴 글을 말줄임하는 감싸개 */
const TagText = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TagText({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag__text", className) }, children);
});
TagText.displayName = "Tag.Text";

/** 부위(button). 작성자가 aria-label 을 단다 */
const TagRemove = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TagRemove({ as, className, children, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag__remove", className) }, children);
});
TagRemove.displayName = "Tag.Remove";

/** 부위(div) */
const TagGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TagGroup({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag-group", className) }, children);
});
TagGroup.displayName = "Tag.Group";

export const Tag = Object.assign(TagRoot, {
  Count: TagCount,
  Text: TagText,
  Remove: TagRemove,
  Group: TagGroup
});
