/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Tooltip.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { tooltip as spec } from "../headless/core/tooltip.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tooltip.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tooltip": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Tooltip" });
const TooltipAnchor = forwardPart(function TooltipAnchor2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-tooltip-anchor", className) }, children);
});
TooltipAnchor.displayName = "Tooltip.Anchor";
const TooltipTrigger = forwardPart(function TooltipTrigger2({ className, children, ...props }, ref) {
  return h(H.Trigger, { "type": "button", ...props, ref, className: cx(className) }, children);
});
TooltipTrigger.displayName = "Tooltip.Trigger";
const TooltipContent = forwardPart(function TooltipContent2({ className, children, ...props }, ref) {
  return h(H.Tip, { ...props, ref, className: cx("cherrie-tooltip", className) }, children);
});
TooltipContent.displayName = "Tooltip.Content";
export const Tooltip = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Tooltip", Anchor: TooltipAnchor, Trigger: TooltipTrigger, Content: TooltipContent, useApi: H.useApi, Headless: H });
export { TooltipAnchor, TooltipTrigger, TooltipContent };
