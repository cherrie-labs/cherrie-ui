/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/InlineConfirm.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { inlineConfirm as spec } from "../headless/core/inline-confirm.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/inline-confirm.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "inline-confirm": classes });
const H = createComponent(spec, { decorate: describe, displayName: "InlineConfirm" });
const InlineConfirmError = forwardPart(function InlineConfirmError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-inline-confirm__error", className) }, children);
});
InlineConfirmError.displayName = "InlineConfirm.Error";
const InlineConfirmRoot = forwardPart(function InlineConfirmRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-inline-confirm", className) }, children);
});
InlineConfirmRoot.displayName = "InlineConfirm.Root";
const InlineConfirmTrigger = forwardPart(function InlineConfirmTrigger2({ className, children, ...props }, ref) {
  return h(H.Start, { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmTrigger.displayName = "InlineConfirm.Trigger";
const InlineConfirmContent = forwardPart(function InlineConfirmContent2({ className, children, ...props }, ref) {
  return h(H.Box, { "role": "group", ...props, ref, className: cx("cherrie-inline-confirm__box", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 1 } }, children), h(H.Slot, { part: "error", rank: 1, render: InlineConfirmError }));
});
InlineConfirmContent.displayName = "InlineConfirm.Content";
const InlineConfirmText = forwardPart(function InlineConfirmText2({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-inline-confirm__text", className) }, children);
});
InlineConfirmText.displayName = "InlineConfirm.Text";
const InlineConfirmActions = forwardPart(function InlineConfirmActions2({ as, className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "error", rank: 0, render: InlineConfirmError }), h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-inline-confirm__actions", className) }, children == null ? children : h(H.Scope, { ranks: { "error": 0 } }, children)));
});
InlineConfirmActions.displayName = "InlineConfirm.Actions";
const InlineConfirmConfirm = forwardPart(function InlineConfirmConfirm2({ className, children, ...props }, ref) {
  return h(H.Confirm, { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmConfirm.displayName = "InlineConfirm.Confirm";
const InlineConfirmCancel = forwardPart(function InlineConfirmCancel2({ className, children, ...props }, ref) {
  return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmCancel.displayName = "InlineConfirm.Cancel";
export const InlineConfirm = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "InlineConfirm", Root: InlineConfirmRoot, Trigger: InlineConfirmTrigger, Content: InlineConfirmContent, Text: InlineConfirmText, Actions: InlineConfirmActions, Confirm: InlineConfirmConfirm, Cancel: InlineConfirmCancel, useApi: H.useApi, Headless: H });
export { InlineConfirmRoot, InlineConfirmTrigger, InlineConfirmContent, InlineConfirmText, InlineConfirmActions, InlineConfirmConfirm, InlineConfirmCancel };
