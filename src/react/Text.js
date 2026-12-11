/* 생성물 — 고치지 않는다. 원천: src/partmap/text.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Text 자신(p) */
const TextRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" | "caption" | undefined, tone?: "muted" | "subtle" | "danger" | "success" | undefined, weight?: "medium" | "strong" | undefined, meta?: boolean | undefined, truncate?: boolean | undefined, tabular?: boolean | undefined, prose?: boolean | undefined, clamp?: "2" | 2 | "3" | 3 | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextRoot({ as, className, children, size, tone, weight, meta, truncate, tabular, prose, clamp, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-text", {"sm":"cherrie-text--sm","lg":"cherrie-text--lg","caption":"cherrie-text--caption"}[/** @type {NonNullable<typeof size>} */ (size)], {"muted":"cherrie-text--muted","subtle":"cherrie-text--subtle","danger":"cherrie-text--danger","success":"cherrie-text--success"}[/** @type {NonNullable<typeof tone>} */ (tone)], {"medium":"cherrie-text--medium","strong":"cherrie-text--strong"}[/** @type {NonNullable<typeof weight>} */ (weight)], meta && "cherrie-text--meta", truncate && "cherrie-text--truncate", tabular && "cherrie-text--tabular", prose && "cherrie-text--prose", {"2":"cherrie-text--clamp-2","3":"cherrie-text--clamp-3"}[/** @type {NonNullable<typeof clamp>} */ (clamp)], className) }, children);
});
TextRoot.displayName = "Text";

/** 부위(span). 기본 글꼴 클래스 없이 글자 꾸밈만 입힌다(다른 부품 요소에 얹는 용도) */
const TextStyle = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "muted" | "subtle" | "danger" | "success" | undefined, weight?: "medium" | "strong" | undefined, meta?: boolean | undefined, tabular?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TextStyle({ as, className, children, tone, weight, meta, tabular, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx({"muted":"cherrie-text--muted","subtle":"cherrie-text--subtle","danger":"cherrie-text--danger","success":"cherrie-text--success"}[/** @type {NonNullable<typeof tone>} */ (tone)], {"medium":"cherrie-text--medium","strong":"cherrie-text--strong"}[/** @type {NonNullable<typeof weight>} */ (weight)], meta && "cherrie-text--meta", tabular && "cherrie-text--tabular", className) }, children);
});
TextStyle.displayName = "Text.Style";

export const Text = Object.assign(TextRoot, {
  Style: TextStyle
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Text.Style>) 대신 이 이름을 가져다 쓴다
export { TextStyle };
