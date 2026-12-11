/* 생성물 — 고치지 않는다. 원천: src/react/Spinner.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SpinnerRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "md" | "lg" | "xl", accent?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SpinnerRoot2({ as, className, children, size, accent, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-spinner", { "md": "cherrie-spinner--md", "lg": "cherrie-spinner--lg", "xl": "cherrie-spinner--xl" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], accent && "cherrie-spinner--accent", className) }, children);
  }
);
SpinnerRoot.displayName = "Spinner";
export const Spinner = SpinnerRoot;
