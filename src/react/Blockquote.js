/* 생성물 — 고치지 않는다. 원천: src/partmap/blockquote.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;

/** Blockquote 자신(figure) */
const BlockquoteRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { pull?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BlockquoteRoot({ as, className, children, pull, ...props }, ref) {
  const tag = as || "figure";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-blockquote", pull && "cherrie-blockquote--pull", className) }, children);
});
BlockquoteRoot.displayName = "Blockquote";

/** 부위(svg). 부위 자신이 아이콘(svg)이다 */
const BlockquoteMark = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BlockquoteMark({ as, className, children, ...props }, ref) {
  return icon("quotes", "fill", { ...props, ref, className: cx("cherrie-blockquote__mark", className) });
});
BlockquoteMark.displayName = "Blockquote.Mark";

/** 부위(blockquote) */
const BlockquoteBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BlockquoteBody({ as, className, children, ...props }, ref) {
  const tag = as || "blockquote";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-blockquote__body", className) }, children);
});
BlockquoteBody.displayName = "Blockquote.Body";

/** 부위(figcaption) */
const BlockquoteCite = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BlockquoteCite({ as, className, children, ...props }, ref) {
  const tag = as || "figcaption";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-blockquote__cite", className) }, children);
});
BlockquoteCite.displayName = "Blockquote.Cite";

export const Blockquote = Object.assign(BlockquoteRoot, {
  Mark: BlockquoteMark,
  Body: BlockquoteBody,
  Cite: BlockquoteCite
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Blockquote.Mark>) 대신 이 이름을 가져다 쓴다
export { BlockquoteMark, BlockquoteBody, BlockquoteCite };
