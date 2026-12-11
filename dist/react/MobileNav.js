/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MobileNav.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { mobileNav as spec } from "../headless/core/sidebar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/mobile-nav.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "mobile-nav": classes });
const H = createComponent(spec, { decorate: describe, displayName: "MobileNav" });
const MobileNavRoot = forwardPart(function MobileNavRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-mobile-nav", className) }, children);
});
MobileNavRoot.displayName = "MobileNav.Root";
const MobileNavItem = forwardPart(function MobileNavItem2({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-mobile-nav__item", className) }, children);
});
MobileNavItem.displayName = "MobileNav.Item";
const MobileNavIcon = forwardPart(function MobileNavIcon2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-mobile-nav__icon", className) }, children);
});
MobileNavIcon.displayName = "MobileNav.Icon";
const MobileNavLabel = forwardPart(function MobileNavLabel2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-mobile-nav__label", className) }, children);
});
MobileNavLabel.displayName = "MobileNav.Label";
const MobileNavTrigger = forwardPart(function MobileNavTrigger2({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx(className) }, children);
});
MobileNavTrigger.displayName = "MobileNav.Trigger";
const MobileNavSub = forwardPart(function MobileNavSub2({ className, children, ...props }, ref) {
  return h(H.Sub, { ...props, ref, className: cx(className) }, children);
});
MobileNavSub.displayName = "MobileNav.Sub";
export const MobileNav = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "MobileNav", Root: MobileNavRoot, Item: MobileNavItem, Icon: MobileNavIcon, Label: MobileNavLabel, Trigger: MobileNavTrigger, Sub: MobileNavSub, useApi: H.useApi, Headless: H });
export { MobileNavRoot, MobileNavItem, MobileNavIcon, MobileNavLabel, MobileNavTrigger, MobileNavSub };
