/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Dialog.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { dialog as spec } from "../headless/core/dialog.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/dialog.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "dialog": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Dialog" });
const DialogBack = React.forwardRef(function DialogBack2({ className, children, ...props }, ref) {
  return h(H.Back, { ...props, ref, className: cx(className) }, children);
});
DialogBack.displayName = "Dialog.Back";
const DialogTrigger = React.forwardRef(function DialogTrigger2({ className, children, ...props }, ref) {
  return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DialogTrigger.displayName = "Dialog.Trigger";
const DialogOverlay = React.forwardRef(function DialogOverlay2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-overlay", className) }, children);
});
DialogOverlay.displayName = "Dialog.Overlay";
const DialogContent = React.forwardRef(function DialogContent2({ className, children, size, ...props }, ref) {
  return h(H.Panel, { ...props, ref, className: cx("cherrie-dialog", { "lg": "cherrie-dialog--lg", "full": "cherrie-dialog--full" }[size], className) }, h(H.Slot, { part: "back", rank: 1, render: DialogBack }), children == null ? children : h(H.Scope, { ranks: { "back": 1 } }, children));
});
DialogContent.displayName = "Dialog.Content";
const DialogHeader = React.forwardRef(function DialogHeader2({ className, children, ...props }, ref) {
  return h(H.Head, { ...props, ref, className: cx("cherrie-dialog__head", className) }, h(H.Slot, { part: "back", rank: 0, render: DialogBack }), children == null ? children : h(H.Scope, { ranks: { "back": 0 } }, children));
});
DialogHeader.displayName = "Dialog.Header";
const DialogTitle = React.forwardRef(function DialogTitle2({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-dialog__title", className) }, children);
});
DialogTitle.displayName = "Dialog.Title";
const DialogTools = React.forwardRef(function DialogTools2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-dialog__tools", className) }, children);
});
DialogTools.displayName = "Dialog.Tools";
const DialogCloseIcon = React.forwardRef(function DialogCloseIcon2({ className, children, ...props }, ref) {
  return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-dialog__close", className) }, children === void 0 ? icon("x") : children);
});
DialogCloseIcon.displayName = "Dialog.CloseIcon";
const DialogBody = React.forwardRef(function DialogBody2({ className, children, ...props }, ref) {
  return h(H.Body, { ...props, ref, className: cx("cherrie-dialog__body", className) }, children);
});
DialogBody.displayName = "Dialog.Body";
const DialogFooter = React.forwardRef(function DialogFooter2({ className, children, ...props }, ref) {
  return h(H.Footer, { ...props, ref, className: cx("cherrie-dialog__foot", className) }, children);
});
DialogFooter.displayName = "Dialog.Footer";
const DialogCancel = React.forwardRef(function DialogCancel2({ className, children, ...props }, ref) {
  return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DialogCancel.displayName = "Dialog.Cancel";
const DialogClose = React.forwardRef(function DialogClose2({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DialogClose.displayName = "Dialog.Close";
export const Dialog = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Dialog", Trigger: DialogTrigger, Overlay: DialogOverlay, Content: DialogContent, Header: DialogHeader, Title: DialogTitle, Tools: DialogTools, CloseIcon: DialogCloseIcon, Body: DialogBody, Footer: DialogFooter, Cancel: DialogCancel, Close: DialogClose, useApi: H.useApi, Headless: H });
