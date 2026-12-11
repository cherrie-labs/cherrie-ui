/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ScrollArea.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { scrollArea as spec } from "../headless/core/scroll-area.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/scroll-area.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "scroll-area": classes });
const H = createComponent(spec, { decorate: describe, displayName: "ScrollArea" });
const ScrollAreaRoot = forwardPart(function ScrollAreaRoot2({ className, children, orientation, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-scroll-area", { "horizontal": "cherrie-scroll-area--horizontal" }[orientation], className) }, children);
});
ScrollAreaRoot.displayName = "ScrollArea.Root";
export const ScrollArea = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "ScrollArea", Root: ScrollAreaRoot, useApi: H.useApi, Headless: H });
export { ScrollAreaRoot };
