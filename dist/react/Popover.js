/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Popover.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { popover as spec } from "../headless/core/popover.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/popover.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "popover": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Popover" });
const PopoverAnchor = forwardPart(function PopoverAnchor2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-popover-anchor", className) }, children);
});
PopoverAnchor.displayName = "Popover.Anchor";
const PopoverTrigger = forwardPart(function PopoverTrigger2({ className, children, ...props }, ref) {
  return h(H.Root, { "type": "button", ...props, ref, className: cx(className) }, children);
});
PopoverTrigger.displayName = "Popover.Trigger";
const PopoverContent = forwardPart(function PopoverContent2({ className, children, side, align, ...props }, ref) {
  return h(H.Content, { ...props, ref, className: cx("cherrie-popover", { "top": "cherrie-popover--top" }[side], { "end": "cherrie-popover--end" }[align], className) }, children);
});
PopoverContent.displayName = "Popover.Content";
const PopoverTitle = forwardPart(function PopoverTitle2({ as, className, children, ...props }, ref) {
  return h(as || "h2", { ...(as || "h2") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-popover__title", className) }, children);
});
PopoverTitle.displayName = "Popover.Title";
const PopoverBody = forwardPart(function PopoverBody2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-popover__body", className) }, children);
});
PopoverBody.displayName = "Popover.Body";
const PopoverFooter = forwardPart(function PopoverFooter2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-popover__foot", className) }, children);
});
PopoverFooter.displayName = "Popover.Footer";
const PopoverClose = forwardPart(function PopoverClose2({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
PopoverClose.displayName = "Popover.Close";
export const Popover = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Popover", Anchor: PopoverAnchor, Trigger: PopoverTrigger, Content: PopoverContent, Title: PopoverTitle, Body: PopoverBody, Footer: PopoverFooter, Close: PopoverClose, useApi: H.useApi, Headless: H });
export { PopoverAnchor, PopoverTrigger, PopoverContent, PopoverTitle, PopoverBody, PopoverFooter, PopoverClose };
