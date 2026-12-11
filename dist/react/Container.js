/* 생성물 — 고치지 않는다. 원천: src/react/Container.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ContainerRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { measure?: "fluid" | "prose" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ContainerRoot2({ as, className, children, measure, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-container", { "fluid": "cherrie-container--fluid", "prose": "cherrie-container--prose" }[
      /** @type {NonNullable<typeof measure>} */
      measure
    ], className) }, children);
  }
);
ContainerRoot.displayName = "Container";
export const Container = ContainerRoot;
