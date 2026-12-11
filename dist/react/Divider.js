/* 생성물 — 고치지 않는다. 원천: src/react/Divider.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const DividerRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "strong", orientation?: "vertical", labeled?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DividerRoot2({ as, className, children, variant, orientation, labeled, ...props }, ref) {
    const vt = orientation === "vertical" && { "tag": "span", "props": { "role": "separator", "aria-orientation": "vertical" } } || labeled && { "tag": "div", "props": { "role": "separator" } } || null;
    const tag = as || vt && vt.tag || "hr";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...!as && vt ? vt.props : {}, ...props, ref, className: cx("cherrie-divider", { "strong": "cherrie-divider--strong" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], { "vertical": "cherrie-divider--vertical" }[
      /** @type {NonNullable<typeof orientation>} */
      orientation
    ], labeled && "cherrie-divider--label", className) }, children);
  }
);
DividerRoot.displayName = "Divider";
const DividerLabel = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DividerLabel2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-divider__label", className) }, children);
  }
);
DividerLabel.displayName = "Divider.Label";
export const Divider = Object.assign(DividerRoot, {
  Label: DividerLabel
});
