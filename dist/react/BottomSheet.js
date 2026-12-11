/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/BottomSheet.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { bottomSheet as spec } from "../headless/core/bottom-sheet.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/bottom-sheet.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "bottom-sheet": classes });
const H = createComponent(spec, { decorate: describe, displayName: "BottomSheet" });
const BottomSheetBack = forwardPart(function BottomSheetBack2({ className, children, ...props }, ref) {
  return h(H.Back, { ...props, ref, className: cx(className) }, children);
});
BottomSheetBack.displayName = "BottomSheet.Back";
const BottomSheetTrigger = forwardPart(function BottomSheetTrigger2({ className, children, ...props }, ref) {
  return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
});
BottomSheetTrigger.displayName = "BottomSheet.Trigger";
const BottomSheetRoot = forwardPart(function BottomSheetRoot2({ className, children, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-bottom-sheet", { "adaptive": "cherrie-bottom-sheet--adaptive" }[variant], className) }, children);
});
BottomSheetRoot.displayName = "BottomSheet.Root";
const BottomSheetContent = forwardPart(function BottomSheetContent2({ className, children, ...props }, ref) {
  return h(H.Panel, { "as": "section", ...props, ref, className: cx("cherrie-bottom-sheet__panel", className) }, h(H.Slot, { part: "back", rank: 1, render: BottomSheetBack }), children == null ? children : h(H.Scope, { ranks: { "back": 1 } }, children));
});
BottomSheetContent.displayName = "BottomSheet.Content";
const BottomSheetGrabber = forwardPart(function BottomSheetGrabber2({ className, children, ...props }, ref) {
  return h(H.Grabber, { "type": "button", ...props, ref, className: cx("cherrie-bottom-sheet__grabber", className) }, children);
});
BottomSheetGrabber.displayName = "BottomSheet.Grabber";
const BottomSheetHeader = forwardPart(function BottomSheetHeader2({ className, children, ...props }, ref) {
  return h(H.Head, { ...props, ref, className: cx("cherrie-bottom-sheet__head", className) }, h(H.Slot, { part: "back", rank: 0, render: BottomSheetBack }), children == null ? children : h(H.Scope, { ranks: { "back": 0 } }, children));
});
BottomSheetHeader.displayName = "BottomSheet.Header";
const BottomSheetTitle = forwardPart(function BottomSheetTitle2({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-bottom-sheet__title", className) }, children);
});
BottomSheetTitle.displayName = "BottomSheet.Title";
const BottomSheetCloseIcon = forwardPart(function BottomSheetCloseIcon2({ className, children, ...props }, ref) {
  return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-bottom-sheet__close", className) }, children === void 0 ? icon("x") : children);
});
BottomSheetCloseIcon.displayName = "BottomSheet.CloseIcon";
const BottomSheetBody = forwardPart(function BottomSheetBody2({ className, children, ...props }, ref) {
  return h(H.Body, { ...props, ref, className: cx("cherrie-bottom-sheet__body", className) }, children);
});
BottomSheetBody.displayName = "BottomSheet.Body";
const BottomSheetFooter = forwardPart(function BottomSheetFooter2({ className, children, ...props }, ref) {
  return h(H.Footer, { ...props, ref, className: cx("cherrie-bottom-sheet__foot", className) }, children);
});
BottomSheetFooter.displayName = "BottomSheet.Footer";
const BottomSheetCancel = forwardPart(function BottomSheetCancel2({ className, children, ...props }, ref) {
  return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
});
BottomSheetCancel.displayName = "BottomSheet.Cancel";
const BottomSheetClose = forwardPart(function BottomSheetClose2({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
BottomSheetClose.displayName = "BottomSheet.Close";
export const BottomSheet = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "BottomSheet", Trigger: BottomSheetTrigger, Root: BottomSheetRoot, Content: BottomSheetContent, Grabber: BottomSheetGrabber, Header: BottomSheetHeader, Title: BottomSheetTitle, CloseIcon: BottomSheetCloseIcon, Body: BottomSheetBody, Footer: BottomSheetFooter, Cancel: BottomSheetCancel, Close: BottomSheetClose, useApi: H.useApi, Headless: H });
export { BottomSheetTrigger, BottomSheetRoot, BottomSheetContent, BottomSheetGrabber, BottomSheetHeader, BottomSheetTitle, BottomSheetCloseIcon, BottomSheetBody, BottomSheetFooter, BottomSheetCancel, BottomSheetClose };
