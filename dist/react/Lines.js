/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Lines.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const LinesRoot = forwardPart(function LinesRoot2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-lines", className) }, children);
});
LinesRoot.displayName = "Lines";
export const Lines = LinesRoot;
