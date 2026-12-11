/* 생성물 — 고치지 않는다. 원천: src/react/Tag.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TagRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { filter?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TagRoot2({ as, className, children, filter, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag", filter && "cherrie-tag--filter", className) }, children);
  }
);
TagRoot.displayName = "Tag";
const TagCount = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TagCount2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag__n", className) }, children);
  }
);
TagCount.displayName = "Tag.Count";
const TagText = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TagText2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag__text", className) }, children);
  }
);
TagText.displayName = "Tag.Text";
const TagRemove = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TagRemove2({ as, className, children, ...props }, ref) {
    const tag = as || "button";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag__remove", className) }, children);
  }
);
TagRemove.displayName = "Tag.Remove";
const TagGroup = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TagGroup2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tag-group", className) }, children);
  }
);
TagGroup.displayName = "Tag.Group";
export const Tag = Object.assign(TagRoot, {
  Count: TagCount,
  Text: TagText,
  Remove: TagRemove,
  Group: TagGroup
});
