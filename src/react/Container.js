/* 생성물 — 고치지 않는다. 원천: src/partmap/container.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Container 자신(div) */
const ContainerRoot = React.forwardRef(function ContainerRoot({ as, className, children, measure, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-container", {"fluid":"cherrie-container--fluid","prose":"cherrie-container--prose"}[measure], className) }, children);
});
ContainerRoot.displayName = "Container";

export const Container = ContainerRoot;
