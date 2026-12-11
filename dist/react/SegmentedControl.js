/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SegmentedControl.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { segmented as spec } from "../headless/core/segmented.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/segmented.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "segmented": classes });
const H = createComponent(spec, { decorate: describe, displayName: "SegmentedControl" });
const SegmentedControlIndicator = forwardPart(function SegmentedControlIndicator2({ className, children, ...props }, ref) {
  return h(H.Thumb, { ...props, ref, className: cx("cherrie-segmented__thumb", className) }, children);
});
SegmentedControlIndicator.displayName = "SegmentedControl.Indicator";
const SegmentedControlRoot = forwardPart(function SegmentedControlRoot2({ className, children, size, block, onSunken, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-segmented", { "sm": "cherrie-segmented--sm" }[size], block && "cherrie-segmented--block", onSunken && "cherrie-segmented--on-sunken", className) }, h(SegmentedControlIndicator), children);
});
SegmentedControlRoot.displayName = "SegmentedControl.Root";
const SegmentedControlItem = forwardPart(function SegmentedControlItem2({ className, children, iconOnly, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-segmented__item", iconOnly && "cherrie-segmented__item--icon", className) }, children);
});
SegmentedControlItem.displayName = "SegmentedControl.Item";
const SegmentedControlInput = forwardPart(function SegmentedControlInput2({ className, children, ...props }, ref) {
  return h(H.Input, { "type": "radio", ...props, ref, className: cx("cherrie-segmented__input", className) }, children);
});
SegmentedControlInput.displayName = "SegmentedControl.Input";
export const SegmentedControl = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "SegmentedControl", Root: SegmentedControlRoot, Item: SegmentedControlItem, Input: SegmentedControlInput, useApi: H.useApi, Headless: H });
export { SegmentedControlRoot, SegmentedControlItem, SegmentedControlInput };
