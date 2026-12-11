/* 생성물 — 고치지 않는다. 원천: src/react/Kbd.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const KbdRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function KbdRoot2({ as, className, children, size, ...props }, ref) {
    const tag = as || "kbd";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-kbd", { "sm": "cherrie-kbd--sm", "lg": "cherrie-kbd--lg" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) }, children);
  }
);
KbdRoot.displayName = "Kbd";
const KbdCombo = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function KbdCombo2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-kbd-combo", className) }, children);
  }
);
KbdCombo.displayName = "Kbd.Combo";
const KbdSeparator = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function KbdSeparator2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-kbd-combo__sep", className) }, children);
  }
);
KbdSeparator.displayName = "Kbd.Separator";
export const Kbd = Object.assign(KbdRoot, {
  Combo: KbdCombo,
  Separator: KbdSeparator
});
