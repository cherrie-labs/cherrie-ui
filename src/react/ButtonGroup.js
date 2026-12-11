/* 생성물 — 고치지 않는다. 원천: src/partmap/button-group.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** ButtonGroup 자신(div). 작성자가 aria-label 을 단다 */
const ButtonGroupRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { orientation?: "vertical" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ButtonGroupRoot({ as, className, children, orientation, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "group" }, ...props, ref, className: cx("cherrie-button-group", {"vertical":"cherrie-button-group--vertical"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], className) }, children);
});
ButtonGroupRoot.displayName = "ButtonGroup";

export const ButtonGroup = ButtonGroupRoot;
