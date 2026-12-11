/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Drawer.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { drawer as spec } from "../headless/core/dialog.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/drawer.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "drawer": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Drawer" });
const DrawerBack = forwardPart(function DrawerBack2({ className, children, ...props }, ref) {
  return h(H.Back, { ...props, ref, className: cx("cherrie-drawer__back", className) }, children);
});
DrawerBack.displayName = "Drawer.Back";
const DrawerTrigger = forwardPart(function DrawerTrigger2({ className, children, ...props }, ref) {
  return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerTrigger.displayName = "Drawer.Trigger";
const DrawerOverlay = forwardPart(function DrawerOverlay2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-overlay", "cherrie-overlay--drawer", className) }, children);
});
DrawerOverlay.displayName = "Drawer.Overlay";
const DrawerContent = forwardPart(function DrawerContent2({ className, children, side, ...props }, ref) {
  return h(H.Panel, { "as": "section", ...props, ref, className: cx("cherrie-drawer", { "left": "cherrie-drawer--left", "bottom": "cherrie-drawer--bottom" }[side], className) }, h(H.Slot, { part: "back", rank: 1, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: { "back": 1 } }, children));
});
DrawerContent.displayName = "Drawer.Content";
const DrawerHeader = forwardPart(function DrawerHeader2({ className, children, ...props }, ref) {
  return h(H.Head, { ...props, ref, className: cx("cherrie-drawer__head", className) }, h(H.Slot, { part: "back", rank: 0, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: { "back": 0 } }, children));
});
DrawerHeader.displayName = "Drawer.Header";
const DrawerTitle = forwardPart(function DrawerTitle2({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-drawer__title", className) }, children);
});
DrawerTitle.displayName = "Drawer.Title";
const DrawerCloseIcon = forwardPart(function DrawerCloseIcon2({ className, children, ...props }, ref) {
  return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-drawer__close", className) }, children === void 0 ? icon("x") : children);
});
DrawerCloseIcon.displayName = "Drawer.CloseIcon";
const DrawerBody = forwardPart(function DrawerBody2({ className, children, ...props }, ref) {
  return h(H.Body, { ...props, ref, className: cx("cherrie-drawer__body", className) }, children);
});
DrawerBody.displayName = "Drawer.Body";
const DrawerFooter = forwardPart(function DrawerFooter2({ className, children, ...props }, ref) {
  return h(H.Footer, { ...props, ref, className: cx("cherrie-drawer__foot", className) }, children);
});
DrawerFooter.displayName = "Drawer.Footer";
const DrawerCancel = forwardPart(function DrawerCancel2({ className, children, ...props }, ref) {
  return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerCancel.displayName = "Drawer.Cancel";
const DrawerClose = forwardPart(function DrawerClose2({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerClose.displayName = "Drawer.Close";
export const Drawer = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Drawer", Trigger: DrawerTrigger, Overlay: DrawerOverlay, Content: DrawerContent, Header: DrawerHeader, Title: DrawerTitle, CloseIcon: DrawerCloseIcon, Body: DrawerBody, Footer: DrawerFooter, Cancel: DrawerCancel, Close: DrawerClose, useApi: H.useApi, Headless: H });
export { DrawerTrigger, DrawerOverlay, DrawerContent, DrawerHeader, DrawerTitle, DrawerCloseIcon, DrawerBody, DrawerFooter, DrawerCancel, DrawerClose };
