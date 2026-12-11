/* 생성물 — 고치지 않는다. 원천: src/react/Text.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TextRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" | "caption", tone?: "muted" | "subtle" | "danger" | "success", weight?: "medium" | "strong", meta?: boolean, truncate?: boolean, tabular?: boolean, prose?: boolean, clamp?: "2" | 2 | "3" | 3 }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextRoot2({ as, className, children, size, tone, weight, meta, truncate, tabular, prose, clamp, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-text", { "sm": "cherrie-text--sm", "lg": "cherrie-text--lg", "caption": "cherrie-text--caption" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], { "muted": "cherrie-text--muted", "subtle": "cherrie-text--subtle", "danger": "cherrie-text--danger", "success": "cherrie-text--success" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], { "medium": "cherrie-text--medium", "strong": "cherrie-text--strong" }[
      /** @type {NonNullable<typeof weight>} */
      weight
    ], meta && "cherrie-text--meta", truncate && "cherrie-text--truncate", tabular && "cherrie-text--tabular", prose && "cherrie-text--prose", { "2": "cherrie-text--clamp-2", "3": "cherrie-text--clamp-3" }[
      /** @type {NonNullable<typeof clamp>} */
      clamp
    ], className) }, children);
  }
);
TextRoot.displayName = "Text";
const TextStyle = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "muted" | "subtle" | "danger" | "success", weight?: "medium" | "strong", meta?: boolean, tabular?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function TextStyle2({ as, className, children, tone, weight, meta, tabular, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx({ "muted": "cherrie-text--muted", "subtle": "cherrie-text--subtle", "danger": "cherrie-text--danger", "success": "cherrie-text--success" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], { "medium": "cherrie-text--medium", "strong": "cherrie-text--strong" }[
      /** @type {NonNullable<typeof weight>} */
      weight
    ], meta && "cherrie-text--meta", tabular && "cherrie-text--tabular", className) }, children);
  }
);
TextStyle.displayName = "Text.Style";
export const Text = Object.assign(TextRoot, {
  Style: TextStyle
});
