/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TopNav.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { topNav as spec } from "../headless/core/top-nav.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/top-nav.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "top-nav": classes });
const H = createComponent(spec, { decorate: describe, displayName: "TopNav" });
const TopNavRoot = forwardPart(function TopNavRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-top-nav", className) }, children);
});
TopNavRoot.displayName = "TopNav.Root";
const TopNavScroller = forwardPart(function TopNavScroller2({ className, children, ...props }, ref) {
  return h(H.Scroller, { ...props, ref, className: cx(className) }, children);
});
TopNavScroller.displayName = "TopNav.Scroller";
const TopNavInner = forwardPart(function TopNavInner2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__inner", className) }, children);
});
TopNavInner.displayName = "TopNav.Inner";
const TopNavBrand = forwardPart(function TopNavBrand2({ as, className, children, ...props }, ref) {
  return h(as || "a", { ...(as || "a") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__brand", className) }, children);
});
TopNavBrand.displayName = "TopNav.Brand";
const TopNavLinks = forwardPart(function TopNavLinks2({ as, className, children, ...props }, ref) {
  return h(as || "nav", { ...(as || "nav") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__links", className) }, children);
});
TopNavLinks.displayName = "TopNav.Links";
const TopNavLink = forwardPart(function TopNavLink2({ as, className, children, ...props }, ref) {
  return h(as || "a", { ...(as || "a") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__link", className) }, children);
});
TopNavLink.displayName = "TopNav.Link";
const TopNavActions = forwardPart(function TopNavActions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__actions", className) }, children);
});
TopNavActions.displayName = "TopNav.Actions";
export const TopNav = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "TopNav", Root: TopNavRoot, Scroller: TopNavScroller, Inner: TopNavInner, Brand: TopNavBrand, Links: TopNavLinks, Link: TopNavLink, Actions: TopNavActions, useApi: H.useApi, Headless: H });
export { TopNavRoot, TopNavScroller, TopNavInner, TopNavBrand, TopNavLinks, TopNavLink, TopNavActions };
