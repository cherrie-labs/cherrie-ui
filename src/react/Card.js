/* 생성물 — 고치지 않는다. 원천: src/partmap/card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Card 자신(article). 눌리는 카드는 as="a" + interactive */
const CardRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { interactive?: boolean, density?: "compact", variant?: "sunken", product?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CardRoot({ as, className, children, interactive, density, variant, product, ...props }, ref) {
  const tag = as || "article";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card", interactive && "cherrie-card--interactive", {"compact":"cherrie-card--compact"}[/** @type {NonNullable<typeof density>} */ (density)], {"sunken":"cherrie-card--sunken"}[/** @type {NonNullable<typeof variant>} */ (variant)], product && "cherrie-card--product", className) }, children);
});
CardRoot.displayName = "Card";

/** 부위(div) */
const CardHeader = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CardHeader({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__head", className) }, children);
});
CardHeader.displayName = "Card.Header";

/** 부위(h3) */
const CardTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CardTitle({ as, className, children, ...props }, ref) {
  const tag = as || "h3";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__title", className) }, children);
});
CardTitle.displayName = "Card.Title";

/** 부위(div) */
const CardMeta = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CardMeta({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__meta", className) }, children);
});
CardMeta.displayName = "Card.Meta";

/** 부위(div) */
const CardEnd = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CardEnd({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__end", className) }, children);
});
CardEnd.displayName = "Card.End";

/** 부위(div) */
const CardBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CardBody({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__body", className) }, children);
});
CardBody.displayName = "Card.Body";

/** 부위(span) */
const CardPrice = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CardPrice({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-card__price", className) }, children);
});
CardPrice.displayName = "Card.Price";

/** 부위(div) */
const CardFooter = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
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
