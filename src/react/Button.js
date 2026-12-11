/* 생성물 — 고치지 않는다. 원천: src/partmap/button.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Button 자신(button). 모양은 variant·size. 꺼짐은 disabled, 불러오는 중은 aria-busy */
const ButtonRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "primary" | "key" | "secondary" | "text" | "danger" | "ghost" | undefined, size?: "xs" | "sm" | "lg" | undefined, block?: boolean | undefined, iconOnly?: boolean | undefined, pill?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ButtonRoot({ as, className, children, variant, size, block, iconOnly, pill, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-btn", {"primary":"cherrie-btn--primary","key":"cherrie-btn--key","secondary":"cherrie-btn--secondary","text":"cherrie-btn--text","danger":"cherrie-btn--danger","ghost":"cherrie-btn--ghost"}[/** @type {NonNullable<typeof variant>} */ (variant)], {"xs":"cherrie-btn--xs","sm":"cherrie-btn--sm","lg":"cherrie-btn--lg"}[/** @type {NonNullable<typeof size>} */ (size)], block && "cherrie-btn--block", iconOnly && "cherrie-btn--icon", pill && "cherrie-btn--pill", className) }, children);
});
ButtonRoot.displayName = "Button";

/** 부위(span). 불러오는 중 단추의 글자. 표시 클래스(CSS 규칙 없음) */
const ButtonLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ButtonLabel({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-btn__label", className) }, children);
});
ButtonLabel.displayName = "Button.Label";

export const Button = Object.assign(ButtonRoot, {
  Label: ButtonLabel
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Button.Label>) 대신 이 이름을 가져다 쓴다
export { ButtonLabel };
