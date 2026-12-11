/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CopyButton.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { copyButton as spec } from "../headless/core/copy-button.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/copy.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "copy": classes });
const H = createComponent(spec, { decorate: describe, displayName: "CopyButton" });
const CopyButtonIcon = React.forwardRef(function CopyButtonIcon2({ className, children, ...props }, ref) {
  return h(H.Icon, { ...props, ref, className: cx("cherrie-copy__icon", className) }, children);
});
CopyButtonIcon.displayName = "CopyButton.Icon";
const CopyButtonBubble = React.forwardRef(function CopyButtonBubble2({ className, children, ...props }, ref) {
  return h(H.Bubble, { ...props, ref, className: cx("cherrie-copy__bubble", className) }, children);
});
CopyButtonBubble.displayName = "CopyButton.Bubble";
const CopyButtonLive = React.forwardRef(function CopyButtonLive2({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
CopyButtonLive.displayName = "CopyButton.Live";
const CopyButtonText = React.forwardRef(function CopyButtonText2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-copy-text", className) }, children);
});
CopyButtonText.displayName = "CopyButton.Text";
const CopyButtonTarget = React.forwardRef(function CopyButtonTarget2({ className, children, ...props }, ref) {
  return h(H.Target, { ...props, ref, className: cx(className) }, children);
});
CopyButtonTarget.displayName = "CopyButton.Target";
const CopyButtonButton = React.forwardRef(function CopyButtonButton2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Root, { "type": "button", ...props, ref, className: cx("cherrie-copy", className) }, h(CopyButtonIcon), children), h(CopyButtonBubble), h(CopyButtonLive));
});
CopyButtonButton.displayName = "CopyButton.Button";
export const CopyButton = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "CopyButton", Text: CopyButtonText, Target: CopyButtonTarget, Button: CopyButtonButton, useApi: H.useApi, Headless: H });
