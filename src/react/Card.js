/* 생성물 — 고치지 않는다. 원천: src/partmap/card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Card 자신(article). 눌리는 카드는 as="a" + interactive */
const CardRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { interactive?: boolean | undefined, density?: "compact" | undefined, variant?: "sunken" | undefined, product?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardRoot({ as, className, children, interactive, density, variant, product, ...props }, ref) {
  const tag = as || "article";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card", interactive && "cherrie-card--interactive", {"compact":"cherrie-card--compact"}[/** @type {NonNullable<typeof density>} */ (density)], {"sunken":"cherrie-card--sunken"}[/** @type {NonNullable<typeof variant>} */ (variant)], product && "cherrie-card--product", className) }, children);
});
CardRoot.displayName = "Card";

/** 부위(div) */
const CardHeader = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardHeader({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__head", className) }, children);
});
CardHeader.displayName = "Card.Header";

/** 부위(h3) */
const CardTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardTitle({ as, className, children, ...props }, ref) {
  const tag = as || "h3";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__title", className) }, children);
});
CardTitle.displayName = "Card.Title";

/** 부위(div) */
const CardMeta = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardMeta({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__meta", className) }, children);
});
CardMeta.displayName = "Card.Meta";

/** 부위(div) */
const CardEnd = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardEnd({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__end", className) }, children);
});
CardEnd.displayName = "Card.End";

/** 부위(div) */
const CardBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardBody({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__body", className) }, children);
});
CardBody.displayName = "Card.Body";

/** 부위(span) */
const CardPrice = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardPrice({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__price", className) }, children);
});
CardPrice.displayName = "Card.Price";

/** 부위(div) */
const CardFooter = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CardFooter({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__foot", className) }, children);
});
CardFooter.displayName = "Card.Footer";

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Meta: CardMeta,
  End: CardEnd,
  Body: CardBody,
  Price: CardPrice,
  Footer: CardFooter
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Card.Header>) 대신 이 이름을 가져다 쓴다
export { CardHeader, CardTitle, CardMeta, CardEnd, CardBody, CardPrice, CardFooter };
