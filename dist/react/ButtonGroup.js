/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ButtonGroup.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ButtonGroupRoot = forwardPart(function ButtonGroupRoot2({ as, className, children, orientation, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "group" }, ...props, ref, className: cx("cherrie-button-group", { "vertical": "cherrie-button-group--vertical" }[orientation], className) }, children);
});
ButtonGroupRoot.displayName = "ButtonGroup";
export const ButtonGroup = ButtonGroupRoot;
