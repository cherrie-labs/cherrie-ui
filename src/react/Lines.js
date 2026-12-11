/* 생성물 — 고치지 않는다. 원천: src/partmap/lines.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Lines 자신(div). 쪽 여백과 본문 폭은 data-pad·data-gap 으로 준다 */
const LinesRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function LinesRoot({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-lines", className) }, children);
});
LinesRoot.displayName = "Lines";

export const Lines = LinesRoot;
