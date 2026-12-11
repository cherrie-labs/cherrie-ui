/* 생성물 — 고치지 않는다. 원천: src/react/ButtonGroup.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ButtonGroupRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { orientation?: "vertical" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ButtonGroupRoot2({ as, className, children, orientation, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "group" }, ...props, ref, className: cx("cherrie-button-group", { "vertical": "cherrie-button-group--vertical" }[
      /** @type {NonNullable<typeof orientation>} */
      orientation
    ], className) }, children);
  }
);
ButtonGroupRoot.displayName = "ButtonGroup";
export const ButtonGroup = ButtonGroupRoot;
