/* 생성물 — 고치지 않는다. 원천: src/react/AspectRatio.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const AspectRatioRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { ratio?: "1:1" | "4:3" | "16:9" | "21:9" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AspectRatioRoot2({ as, className, children, ratio, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-aspect", { "1:1": "cherrie-aspect--1-1", "4:3": "cherrie-aspect--4-3", "16:9": "cherrie-aspect--16-9", "21:9": "cherrie-aspect--21-9" }[
      /** @type {NonNullable<typeof ratio>} */
      ratio
    ], className) }, children);
  }
);
AspectRatioRoot.displayName = "AspectRatio";
const AspectRatioPlaceholder = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AspectRatioPlaceholder2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-aspect__placeholder", className) }, children);
  }
);
AspectRatioPlaceholder.displayName = "AspectRatio.Placeholder";
export const AspectRatio = Object.assign(AspectRatioRoot, {
  Placeholder: AspectRatioPlaceholder
});
