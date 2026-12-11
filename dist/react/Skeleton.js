/* 생성물 — 고치지 않는다. 원천: src/react/Skeleton.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SkeletonRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { shape?: "circle" | "title" | "text" | "block" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SkeletonRoot2({ as, className, children, shape, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-skeleton", { "circle": "cherrie-skeleton--circle", "title": "cherrie-skeleton--title", "text": "cherrie-skeleton--text", "block": "cherrie-skeleton--block" }[
      /** @type {NonNullable<typeof shape>} */
      shape
    ], className) }, children);
  }
);
SkeletonRoot.displayName = "Skeleton";
export const Skeleton = SkeletonRoot;
