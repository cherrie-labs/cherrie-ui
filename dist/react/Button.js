/* 생성물 — 고치지 않는다. 원천: src/react/Button.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ButtonRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "primary" | "key" | "secondary" | "text" | "danger" | "ghost", size?: "xs" | "sm" | "lg", block?: boolean, iconOnly?: boolean, pill?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ButtonRoot2({ as, className, children, variant, size, block, iconOnly, pill, ...props }, ref) {
    const tag = as || "button";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-btn", { "primary": "cherrie-btn--primary", "key": "cherrie-btn--key", "secondary": "cherrie-btn--secondary", "text": "cherrie-btn--text", "danger": "cherrie-btn--danger", "ghost": "cherrie-btn--ghost" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], { "xs": "cherrie-btn--xs", "sm": "cherrie-btn--sm", "lg": "cherrie-btn--lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], block && "cherrie-btn--block", iconOnly && "cherrie-btn--icon", pill && "cherrie-btn--pill", className) }, children);
  }
);
ButtonRoot.displayName = "Button";
const ButtonLabel = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ButtonLabel2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-btn__label", className) }, children);
  }
);
ButtonLabel.displayName = "Button.Label";
export const Button = Object.assign(ButtonRoot, {
  Label: ButtonLabel
});
