/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ToggleGroup.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { toggleGroup as spec } from "../headless/core/toggle-group.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toggle-group.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toggle-group": classes });
const H = createComponent(spec, { decorate: describe, displayName: "ToggleGroup" });
const ToggleGroupRoot = forwardPart(function ToggleGroupRoot2({ className, children, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-toggle-group", { "outline": "cherrie-toggle-group--outline" }[variant], className) }, children);
});
ToggleGroupRoot.displayName = "ToggleGroup.Root";
const ToggleGroupItem = forwardPart(function ToggleGroupItem2({ className, children, variant, size, iconOnly, ...props }, ref) {
  return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-toggle-button", { "outline": "cherrie-toggle-button--outline" }[variant], { "sm": "cherrie-toggle-button--sm" }[size], iconOnly && "cherrie-toggle-button--icon", className) }, children);
});
ToggleGroupItem.displayName = "ToggleGroup.Item";
export const ToggleGroup = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "ToggleGroup", Root: ToggleGroupRoot, Item: ToggleGroupItem, useApi: H.useApi, Headless: H });
export { ToggleGroupRoot, ToggleGroupItem };
