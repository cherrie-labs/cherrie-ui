/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Text.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const TextRoot = forwardPart(function TextRoot2({ as, className, children, size, tone, weight, meta, truncate, tabular, prose, clamp, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-text", { "sm": "cherrie-text--sm", "lg": "cherrie-text--lg", "caption": "cherrie-text--caption" }[size], { "muted": "cherrie-text--muted", "subtle": "cherrie-text--subtle", "danger": "cherrie-text--danger", "success": "cherrie-text--success" }[tone], { "medium": "cherrie-text--medium", "strong": "cherrie-text--strong" }[weight], meta && "cherrie-text--meta", truncate && "cherrie-text--truncate", tabular && "cherrie-text--tabular", prose && "cherrie-text--prose", { "2": "cherrie-text--clamp-2", "3": "cherrie-text--clamp-3" }[clamp], className) }, children);
});
TextRoot.displayName = "Text";
const TextStyle = forwardPart(function TextStyle2({ as, className, children, tone, weight, meta, tabular, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx({ "muted": "cherrie-text--muted", "subtle": "cherrie-text--subtle", "danger": "cherrie-text--danger", "success": "cherrie-text--success" }[tone], { "medium": "cherrie-text--medium", "strong": "cherrie-text--strong" }[weight], meta && "cherrie-text--meta", tabular && "cherrie-text--tabular", className) }, children);
});
TextStyle.displayName = "Text.Style";
export const Text = Object.assign(TextRoot, { Style: TextStyle });
export { TextStyle };
