/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Toolbar.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { toolbar as spec } from "../headless/core/toolbar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/toolbar.js";
import { classes as menuClasses } from "../design/classes/menu.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toolbar": classes, "menu": menuClasses });
const H = createComponent(spec, { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "Toolbar" });
const ToolbarMore = forwardPart(function ToolbarMore2({ className, children, ...props }, ref) {
  return h(H.More, { ...props, ref, className: cx("cherrie-menu-anchor", "cherrie-toolbar__more", className) }, children);
});
ToolbarMore.displayName = "Toolbar.More";
const ToolbarRoot = forwardPart(function ToolbarRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { "role": "toolbar", ...props, ref, className: cx("cherrie-toolbar", className) }, children, h(ToolbarMore));
});
ToolbarRoot.displayName = "Toolbar.Root";
const ToolbarItems = forwardPart(function ToolbarItems2({ className, children, ...props }, ref) {
  return h(H.Strip, { ...props, ref, className: cx("cherrie-toolbar__items", className) }, children);
});
ToolbarItems.displayName = "Toolbar.Items";
const ToolbarGroup = forwardPart(function ToolbarGroup2({ className, children, ...props }, ref) {
  return h(H.Group, { ...props, ref, className: cx("cherrie-toolbar__group", className) }, children);
});
ToolbarGroup.displayName = "Toolbar.Group";
const ToolbarSeparator = forwardPart(function ToolbarSeparator2({ className, children, ...props }, ref) {
  return h(H.Sep, { "role": "separator", "aria-orientation": "vertical", ...props, ref, className: cx("cherrie-toolbar__sep", className) }, children);
});
ToolbarSeparator.displayName = "Toolbar.Separator";
const ToolbarItem = forwardPart(function ToolbarItem2({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx(className) }, children);
});
ToolbarItem.displayName = "Toolbar.Item";
export const Toolbar = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Toolbar", Root: ToolbarRoot, Items: ToolbarItems, Group: ToolbarGroup, Separator: ToolbarSeparator, Item: ToolbarItem, useApi: H.useApi, Headless: H });
export { ToolbarRoot, ToolbarItems, ToolbarGroup, ToolbarSeparator, ToolbarItem };
