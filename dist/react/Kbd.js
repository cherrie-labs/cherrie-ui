/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Kbd.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const KbdRoot = forwardPart(function KbdRoot2({ as, className, children, size, ...props }, ref) {
  const tag = as || "kbd";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-kbd", { "sm": "cherrie-kbd--sm", "lg": "cherrie-kbd--lg" }[size], className) }, children);
});
KbdRoot.displayName = "Kbd";
const KbdCombo = forwardPart(function KbdCombo2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-kbd-combo", className) }, children);
});
KbdCombo.displayName = "Kbd.Combo";
const KbdSeparator = forwardPart(function KbdSeparator2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-kbd-combo__sep", className) }, children);
});
KbdSeparator.displayName = "Kbd.Separator";
export const Kbd = Object.assign(KbdRoot, { Combo: KbdCombo, Separator: KbdSeparator });
export { KbdCombo, KbdSeparator };
