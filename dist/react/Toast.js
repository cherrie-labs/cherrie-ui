/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Toast.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { toast as spec } from "../headless/core/toast.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toast.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toast": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Toast" });
const ToastStatusList = React.forwardRef(function ToastStatusList2({ className, children, ...props }, ref) {
  return h(H.Status, { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
});
ToastStatusList.displayName = "Toast.StatusList";
const ToastAlertList = React.forwardRef(function ToastAlertList2({ className, children, ...props }, ref) {
  return h(H.Alert, { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
});
ToastAlertList.displayName = "Toast.AlertList";
const ToastRegion = React.forwardRef(function ToastRegion2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-toast-region", className) }, children, h(ToastStatusList), h(ToastAlertList));
});
ToastRegion.displayName = "Toast.Region";
const ToastTrigger = React.forwardRef(function ToastTrigger2({ className, children, ...props }, ref) {
  return h(H.Trigger, { "type": "button", ...props, ref, className: cx(className) }, children);
});
ToastTrigger.displayName = "Toast.Trigger";
export const Toast = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Toast", Region: ToastRegion, Trigger: ToastTrigger, useApi: H.useApi, Headless: H });
