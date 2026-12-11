/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Grid.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const GridRoot = forwardPart(function GridRoot2({ as, className, children, columns, gap, top, alignHeads, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-grid", { "2": "cherrie-grid--2", "3": "cherrie-grid--3", "4": "cherrie-grid--4", "6": "cherrie-grid--6", "12": "cherrie-grid--12", "auto": "cherrie-grid--auto" }[columns], { "8": "cherrie-grid--gap-8", "12": "cherrie-grid--gap-12", "16": "cherrie-grid--gap-16", "24": "cherrie-grid--gap-24", "32": "cherrie-grid--gap-32", "section": "cherrie-grid--gap-section" }[gap], top && "cherrie-grid--top", alignHeads && "cherrie-grid--align-heads", className) }, children);
});
GridRoot.displayName = "Grid";
const GridItem = forwardPart(function GridItem2({ as, className, children, columns, full, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx({ "2": "cherrie-grid__span-2", "3": "cherrie-grid__span-3", "4": "cherrie-grid__span-4", "5": "cherrie-grid__span-5", "6": "cherrie-grid__span-6", "7": "cherrie-grid__span-7", "8": "cherrie-grid__span-8", "9": "cherrie-grid__span-9", "10": "cherrie-grid__span-10", "12": "cherrie-grid__span-12" }[columns], full && "cherrie-grid__full", className) }, children);
});
GridItem.displayName = "Grid.Item";
export const Grid = Object.assign(GridRoot, { Item: GridItem });
export { GridItem };
