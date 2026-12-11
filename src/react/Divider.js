/* 생성물 — 고치지 않는다. 원천: src/partmap/divider.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Divider 자신(hr). 가로선은 hr, 세로선은 span(role=separator, aria-orientation=vertical), 글자 든 선(labeled)은 div(role=separator). 변형이 태그를 정한다 */
const DividerRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "strong" | undefined, orientation?: "vertical" | undefined, labeled?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DividerRoot({ as, className, children, variant, orientation, labeled, ...props }, ref) {
  const vt = (orientation === "vertical" && {"tag":"span","props":{"role":"separator","aria-orientation":"vertical"}}) || (labeled && {"tag":"div","props":{"role":"separator"}}) || null;
  const tag = as || (vt && vt.tag) || "hr";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(!as && vt ? vt.props : {}), ...props, ref, className: cx("cherrie-divider", {"strong":"cherrie-divider--strong"}[/** @type {NonNullable<typeof variant>} */ (variant)], {"vertical":"cherrie-divider--vertical"}[/** @type {NonNullable<typeof orientation>} */ (orientation)], labeled && "cherrie-divider--label", className) }, children);
});
DividerRoot.displayName = "Divider";

/** 부위(span) */
const DividerLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DividerLabel({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-divider__label", className) }, children);
});
DividerLabel.displayName = "Divider.Label";

export const Divider = Object.assign(DividerRoot, {
  Label: DividerLabel
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Divider.Label>) 대신 이 이름을 가져다 쓴다
export { DividerLabel };
