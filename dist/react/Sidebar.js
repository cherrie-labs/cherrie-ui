/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Sidebar.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { sidebar as spec } from "../headless/core/sidebar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/sidebar.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "sidebar": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Sidebar" });
const SidebarRoot = forwardPart(function SidebarRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-sidebar", className) }, children);
});
SidebarRoot.displayName = "Sidebar.Root";
const SidebarBrand = forwardPart(function SidebarBrand2({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__brand", className) }, children);
});
SidebarBrand.displayName = "Sidebar.Brand";
const SidebarGroup = forwardPart(function SidebarGroup2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__group", className) }, children);
});
SidebarGroup.displayName = "Sidebar.Group";
const SidebarGroupLabel = forwardPart(function SidebarGroupLabel2({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__group-title", className) }, children);
});
SidebarGroupLabel.displayName = "Sidebar.GroupLabel";
const SidebarList = forwardPart(function SidebarList2({ as, className, children, ...props }, ref) {
  return h(as || "ul", { ...(as || "ul") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__list", className) }, children);
});
SidebarList.displayName = "Sidebar.List";
const SidebarItem = forwardPart(function SidebarItem2({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
});
SidebarItem.displayName = "Sidebar.Item";
const SidebarTrigger = forwardPart(function SidebarTrigger2({ className, children, ...props }, ref) {
  return h(H.Toggle, { "type": "button", ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
});
SidebarTrigger.displayName = "Sidebar.Trigger";
const SidebarSub = forwardPart(function SidebarSub2({ className, children, ...props }, ref) {
  return h(H.Sub, { ...props, ref, className: cx("cherrie-sidebar__sub", className) }, children);
});
SidebarSub.displayName = "Sidebar.Sub";
const SidebarSubItem = forwardPart(function SidebarSubItem2({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-sidebar__sublink", className) }, children);
});
SidebarSubItem.displayName = "Sidebar.SubItem";
const SidebarLabel = forwardPart(function SidebarLabel2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__label", className) }, children);
});
SidebarLabel.displayName = "Sidebar.Label";
const SidebarCount = forwardPart(function SidebarCount2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__count", className) }, children);
});
SidebarCount.displayName = "Sidebar.Count";
const SidebarChevron = forwardPart(function SidebarChevron2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "aria-hidden": "true", ...props, ref, className: cx("cherrie-sidebar__chevron", className) }, children === void 0 ? icon("caret-right") : children);
});
SidebarChevron.displayName = "Sidebar.Chevron";
export const Sidebar = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Sidebar", Root: SidebarRoot, Brand: SidebarBrand, Group: SidebarGroup, GroupLabel: SidebarGroupLabel, List: SidebarList, Item: SidebarItem, Trigger: SidebarTrigger, Sub: SidebarSub, SubItem: SidebarSubItem, Label: SidebarLabel, Count: SidebarCount, Chevron: SidebarChevron, useApi: H.useApi, Headless: H });
export { SidebarRoot, SidebarBrand, SidebarGroup, SidebarGroupLabel, SidebarList, SidebarItem, SidebarTrigger, SidebarSub, SidebarSubItem, SidebarLabel, SidebarCount, SidebarChevron };
