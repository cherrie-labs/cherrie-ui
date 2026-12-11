/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Skeleton.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SkeletonRoot = forwardPart(function SkeletonRoot2({ as, className, children, shape, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-skeleton", { "circle": "cherrie-skeleton--circle", "title": "cherrie-skeleton--title", "text": "cherrie-skeleton--text", "block": "cherrie-skeleton--block" }[shape], className) }, children);
});
SkeletonRoot.displayName = "Skeleton";
export const Skeleton = SkeletonRoot;
