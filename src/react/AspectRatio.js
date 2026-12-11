/* 생성물 — 고치지 않는다. 원천: src/partmap/aspect-ratio.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** AspectRatio 자신(div) */
const AspectRatioRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { ratio?: "1:1" | "4:3" | "16:9" | "21:9" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AspectRatioRoot({ as, className, children, ratio, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-aspect", {"1:1":"cherrie-aspect--1-1","4:3":"cherrie-aspect--4-3","16:9":"cherrie-aspect--16-9","21:9":"cherrie-aspect--21-9"}[/** @type {NonNullable<typeof ratio>} */ (ratio)], className) }, children);
});
AspectRatioRoot.displayName = "AspectRatio";

/** 부위(span) */
const AspectRatioPlaceholder = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function AspectRatioPlaceholder({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-aspect__placeholder", className) }, children);
});
AspectRatioPlaceholder.displayName = "AspectRatio.Placeholder";

export const AspectRatio = Object.assign(AspectRatioRoot, {
  Placeholder: AspectRatioPlaceholder
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<AspectRatio.Placeholder>) 대신 이 이름을 가져다 쓴다
export { AspectRatioPlaceholder };
