/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Stack.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const StackRoot = forwardPart(function StackRoot2({ as, className, children, gap, align, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stack", { "2": "cherrie-stack--2", "4": "cherrie-stack--4", "8": "cherrie-stack--8", "12": "cherrie-stack--12", "16": "cherrie-stack--16", "24": "cherrie-stack--24", "32": "cherrie-stack--32", "tight": "cherrie-stack--tight", "item": "cherrie-stack--item", "group": "cherrie-stack--group", "block": "cherrie-stack--block", "section": "cherrie-stack--section" }[gap], { "start": "cherrie-stack--start", "center": "cherrie-stack--center", "end": "cherrie-stack--end", "stretch": "cherrie-stack--stretch" }[align], className) }, children);
});
StackRoot.displayName = "Stack";
export const Stack = StackRoot;
