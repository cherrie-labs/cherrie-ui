/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Switch.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SwitchRoot = forwardPart(function SwitchRoot2({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-switch", className) }, children);
});
SwitchRoot.displayName = "Switch";
const SwitchInput = forwardPart(function SwitchInput2({ as, className, children, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "input" ? { "type": "checkbox" } : {}, ...{ "role": "switch" }, ...props, ref, className: cx(className) });
});
SwitchInput.displayName = "Switch.Input";
const SwitchTrack = forwardPart(function SwitchTrack2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-switch__track", className) }, children);
});
SwitchTrack.displayName = "Switch.Track";
export const Switch = Object.assign(SwitchRoot, { Input: SwitchInput, Track: SwitchTrack });
export { SwitchInput, SwitchTrack };
