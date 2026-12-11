/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Container.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ContainerRoot = forwardPart(function ContainerRoot2({ as, className, children, measure, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-container", { "fluid": "cherrie-container--fluid", "prose": "cherrie-container--prose" }[measure], className) }, children);
});
ContainerRoot.displayName = "Container";
export const Container = ContainerRoot;
