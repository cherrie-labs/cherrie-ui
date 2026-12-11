/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Radio.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const RadioRoot = forwardPart(function RadioRoot2({ as, className, children, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-radio", className) }, children);
});
RadioRoot.displayName = "Radio";
const RadioInput = forwardPart(function RadioInput2({ as, className, children, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "input" ? { "type": "radio" } : {}, ...props, ref, className: cx(className) });
});
RadioInput.displayName = "Radio.Input";
const RadioDot = forwardPart(function RadioDot2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-radio__dot", className) }, children);
});
RadioDot.displayName = "Radio.Dot";
export const Radio = Object.assign(RadioRoot, { Input: RadioInput, Dot: RadioDot });
export { RadioInput, RadioDot };
