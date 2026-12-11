/* 생성물 — 고치지 않는다. 원천: src/partmap/tag.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Tag 자신(span). 거르개 태그는 as="button" + filter + aria-pressed */
const TagRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { filter?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagRoot({ as, className, children, filter, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag", filter && "cherrie-tag--filter", className) }, children);
});
TagRoot.displayName = "Tag";

/** 부위(span) */
const TagCount = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagCount({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag__n", className) }, children);
});
TagCount.displayName = "Tag.Count";

/** 부위(span). 긴 글을 말줄임하는 감싸개 */
const TagText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagText({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag__text", className) }, children);
});
TagText.displayName = "Tag.Text";

/** 부위(button). 작성자가 aria-label 을 단다 */
const TagRemove = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagRemove({ as, className, children, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tag__remove", className) }, children);
});
TagRemove.displayName = "Tag.Remove";

/** 부위(div) */
const TagGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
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
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Tag.Count>) 대신 이 이름을 가져다 쓴다
export { TagCount, TagText, TagRemove, TagGroup };
