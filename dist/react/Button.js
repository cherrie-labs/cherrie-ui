/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Button.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ButtonRoot = forwardPart(function ButtonRoot2({ as, className, children, variant, size, block, iconOnly, pill, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-btn", { "primary": "cherrie-btn--primary", "key": "cherrie-btn--key", "secondary": "cherrie-btn--secondary", "text": "cherrie-btn--text", "danger": "cherrie-btn--danger", "ghost": "cherrie-btn--ghost" }[variant], { "xs": "cherrie-btn--xs", "sm": "cherrie-btn--sm", "lg": "cherrie-btn--lg" }[size], block && "cherrie-btn--block", iconOnly && "cherrie-btn--icon", pill && "cherrie-btn--pill", className) }, children);
});
ButtonRoot.displayName = "Button";
const ButtonLabel = forwardPart(function ButtonLabel2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-btn__label", className) }, children);
});
ButtonLabel.displayName = "Button.Label";
export const Button = Object.assign(ButtonRoot, { Label: ButtonLabel });
export { ButtonLabel };
