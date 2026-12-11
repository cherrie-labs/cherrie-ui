/* 생성물 — 고치지 않는다. 원천: src/react/Blockquote.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const BlockquoteRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { pull?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BlockquoteRoot2({ as, className, children, pull, ...props }, ref) {
    const tag = as || "figure";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-blockquote", pull && "cherrie-blockquote--pull", className) }, children);
  }
);
BlockquoteRoot.displayName = "Blockquote";
const BlockquoteMark = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BlockquoteMark2({ as, className, children, ...props }, ref) {
    return icon("quotes", "fill", { ...props, ref, className: cx("cherrie-blockquote__mark", className) });
  }
);
BlockquoteMark.displayName = "Blockquote.Mark";
const BlockquoteBody = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BlockquoteBody2({ as, className, children, ...props }, ref) {
    const tag = as || "blockquote";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-blockquote__body", className) }, children);
  }
);
BlockquoteBody.displayName = "Blockquote.Body";
const BlockquoteCite = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BlockquoteCite2({ as, className, children, ...props }, ref) {
    const tag = as || "figcaption";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-blockquote__cite", className) }, children);
  }
);
BlockquoteCite.displayName = "Blockquote.Cite";
export const Blockquote = Object.assign(BlockquoteRoot, {
  Mark: BlockquoteMark,
  Body: BlockquoteBody,
  Cite: BlockquoteCite
});
