/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Card.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const CardRoot = forwardPart(function CardRoot2({ as, className, children, interactive, density, variant, product, ...props }, ref) {
  const tag = as || "article";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card", interactive && "cherrie-card--interactive", { "compact": "cherrie-card--compact" }[density], { "sunken": "cherrie-card--sunken" }[variant], product && "cherrie-card--product", className) }, children);
});
CardRoot.displayName = "Card";
const CardHeader = forwardPart(function CardHeader2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card__head", className) }, children);
});
CardHeader.displayName = "Card.Header";
const CardTitle = forwardPart(function CardTitle2({ as, className, children, ...props }, ref) {
  const tag = as || "h3";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card__title", className) }, children);
});
CardTitle.displayName = "Card.Title";
const CardMeta = forwardPart(function CardMeta2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card__meta", className) }, children);
});
CardMeta.displayName = "Card.Meta";
const CardEnd = forwardPart(function CardEnd2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card__end", className) }, children);
});
CardEnd.displayName = "Card.End";
const CardBody = forwardPart(function CardBody2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card__body", className) }, children);
});
CardBody.displayName = "Card.Body";
const CardPrice = forwardPart(function CardPrice2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card__price", className) }, children);
});
CardPrice.displayName = "Card.Price";
const CardFooter = forwardPart(function CardFooter2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-card__foot", className) }, children);
});
CardFooter.displayName = "Card.Footer";
export const Card = Object.assign(CardRoot, { Header: CardHeader, Title: CardTitle, Meta: CardMeta, End: CardEnd, Body: CardBody, Price: CardPrice, Footer: CardFooter });
export { CardHeader, CardTitle, CardMeta, CardEnd, CardBody, CardPrice, CardFooter };
