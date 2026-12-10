/* 생성물 — 고치지 않는다. 원천: src/partmap/kbd.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Kbd 자신(kbd) */
const KbdRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function KbdRoot({ as, className, children, size, ...props }, ref) {
  const tag = as || "kbd";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-kbd", {"sm":"cherrie-kbd--sm","lg":"cherrie-kbd--lg"}[/** @type {NonNullable<typeof size>} */ (size)], className) }, children);
});
KbdRoot.displayName = "Kbd";

/** 부위(span) */
const KbdCombo = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function KbdCombo({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-kbd-combo", className) }, children);
});
KbdCombo.displayName = "Kbd.Combo";

/** 부위(span) */
const KbdSeparator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function KbdSeparator({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-kbd-combo__sep", className) }, children);
});
KbdSeparator.displayName = "Kbd.Separator";

export const Kbd = Object.assign(KbdRoot, {
  Combo: KbdCombo,
  Separator: KbdSeparator
});
