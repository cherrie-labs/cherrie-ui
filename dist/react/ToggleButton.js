/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ToggleButton.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { toggleButton as spec } from "../headless/core/toggle-button.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toggle-button.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toggle-button": classes });
const H = createComponent(spec, { decorate: describe, displayName: "ToggleButton" });
const ToggleButtonRoot = forwardPart(function ToggleButtonRoot2({ className, children, variant, size, iconOnly, ...props }, ref) {
  return h(H.Root, { "type": "button", ...props, ref, className: cx("cherrie-toggle-button", { "outline": "cherrie-toggle-button--outline" }[variant], { "sm": "cherrie-toggle-button--sm" }[size], iconOnly && "cherrie-toggle-button--icon", className) }, children);
});
ToggleButtonRoot.displayName = "ToggleButton.Root";
export const ToggleButton = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "ToggleButton", Root: ToggleButtonRoot, useApi: H.useApi, Headless: H });
export { ToggleButtonRoot };
