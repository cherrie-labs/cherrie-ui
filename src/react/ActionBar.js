/* 생성물 — 고치지 않는다. 원천: src/partmap/action-bar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** ActionBar 자신(div). 화면 아래에 붙이려면 data-sticky-bottom */
const ActionBarRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ActionBarRoot({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-action-bar", className) }, children);
});
ActionBarRoot.displayName = "ActionBar";

export const ActionBar = ActionBarRoot;
