/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/HoverCard.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { hoverCard as spec } from "../headless/core/hover-card.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/hover-card.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "hover-card": classes });
const H = createComponent(spec, { decorate: describe, displayName: "HoverCard" });
const HoverCardAnchor = React.forwardRef(function HoverCardAnchor2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-hover-card-anchor", className) }, children);
});
HoverCardAnchor.displayName = "HoverCard.Anchor";
const HoverCardTrigger = React.forwardRef(function HoverCardTrigger2({ className, children, ...props }, ref) {
  return h(H.Trigger, { ...props, ref, className: cx(className) }, children);
});
HoverCardTrigger.displayName = "HoverCard.Trigger";
const HoverCardContent = React.forwardRef(function HoverCardContent2({ className, children, ...props }, ref) {
  return h(H.Card, { ...props, ref, className: cx("cherrie-hover-card", className) }, children);
});
HoverCardContent.displayName = "HoverCard.Content";
const HoverCardHeader = React.forwardRef(function HoverCardHeader2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-hover-card__head", className) }, children);
});
HoverCardHeader.displayName = "HoverCard.Header";
const HoverCardWho = React.forwardRef(function HoverCardWho2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-hover-card__who", className) }, children);
});
HoverCardWho.displayName = "HoverCard.Who";
const HoverCardName = React.forwardRef(function HoverCardName2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-hover-card__name", className) }, children);
});
HoverCardName.displayName = "HoverCard.Name";
const HoverCardMeta = React.forwardRef(function HoverCardMeta2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-hover-card__meta", className) }, children);
});
HoverCardMeta.displayName = "HoverCard.Meta";
const HoverCardBody = React.forwardRef(function HoverCardBody2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-hover-card__body", className) }, children);
});
HoverCardBody.displayName = "HoverCard.Body";
const HoverCardFooter = React.forwardRef(function HoverCardFooter2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-hover-card__foot", className) }, children);
});
HoverCardFooter.displayName = "HoverCard.Footer";
export const HoverCard = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "HoverCard", Anchor: HoverCardAnchor, Trigger: HoverCardTrigger, Content: HoverCardContent, Header: HoverCardHeader, Who: HoverCardWho, Name: HoverCardName, Meta: HoverCardMeta, Body: HoverCardBody, Footer: HoverCardFooter, useApi: H.useApi, Headless: H });
