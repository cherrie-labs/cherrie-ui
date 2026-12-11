/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Composer.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { composer as spec } from "../headless/core/composer.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/composer.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "composer": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Composer" });
const ComposerRoot = forwardPart(function ComposerRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-composer", className) }, children);
});
ComposerRoot.displayName = "Composer.Root";
const ComposerInput = forwardPart(function ComposerInput2({ className, children, ...props }, ref) {
  return h(H.Input, { "rows": "1", ...props, ref, className: cx("cherrie-composer__input", className) }, children);
});
ComposerInput.displayName = "Composer.Input";
const ComposerBar = forwardPart(function ComposerBar2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-composer__bar", className) }, children);
});
ComposerBar.displayName = "Composer.Bar";
const ComposerTools = forwardPart(function ComposerTools2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-composer__tools", className) }, children);
});
ComposerTools.displayName = "Composer.Tools";
const ComposerHint = forwardPart(function ComposerHint2({ as, className, children, variant, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-composer__hint", { "keys": "cherrie-composer__hint--keys" }[variant], className) }, children);
});
ComposerHint.displayName = "Composer.Hint";
const ComposerSend = forwardPart(function ComposerSend2({ className, children, ...props }, ref) {
  return h(H.Send, { "type": "submit", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--primary", "cherrie-btn--sm", "cherrie-btn--icon", "cherrie-composer__send", className) }, children);
});
ComposerSend.displayName = "Composer.Send";
const ComposerStop = forwardPart(function ComposerStop2({ className, children, ...props }, ref) {
  return h(H.Stop, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-composer__stop", className) }, children);
});
ComposerStop.displayName = "Composer.Stop";
export const Composer = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Composer", Root: ComposerRoot, Input: ComposerInput, Bar: ComposerBar, Tools: ComposerTools, Hint: ComposerHint, Send: ComposerSend, Stop: ComposerStop, useApi: H.useApi, Headless: H });
export { ComposerRoot, ComposerInput, ComposerBar, ComposerTools, ComposerHint, ComposerSend, ComposerStop };
