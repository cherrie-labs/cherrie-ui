/* 생성물 — 고치지 않는다. 원천: src/partmap/skeleton.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Skeleton 자신(span) */
const SkeletonRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { shape?: "circle" | "title" | "text" | "block" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SkeletonRoot({ as, className, children, shape, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-skeleton", {"circle":"cherrie-skeleton--circle","title":"cherrie-skeleton--title","text":"cherrie-skeleton--text","block":"cherrie-skeleton--block"}[/** @type {NonNullable<typeof shape>} */ (shape)], className) }, children);
});
SkeletonRoot.displayName = "Skeleton";

export const Skeleton = SkeletonRoot;
