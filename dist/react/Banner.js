/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Banner.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { banner as spec } from "../headless/core/banner.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/banner.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "banner": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Banner" });
const BannerStack = forwardPart(function BannerStack2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner-stack", className) }, children);
});
BannerStack.displayName = "Banner.Stack";
const BannerRoot = forwardPart(function BannerRoot2({ className, children, tone, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-banner", { "success": "cherrie-banner--success", "warning": "cherrie-banner--warning", "danger": "cherrie-banner--danger", "brand": "cherrie-banner--brand" }[tone], className) }, children);
});
BannerRoot.displayName = "Banner.Root";
const BannerIcon = forwardPart(function BannerIcon2({ as, className, children, ...props }, ref) {
  return h(as || "i", { ...(as || "i") === "button" ? { "type": "button" } : {}, "aria-hidden": "true", ...props, ref, className: cx("cherrie-icon", "cherrie-banner__icon", className) }, children);
});
BannerIcon.displayName = "Banner.Icon";
const BannerText = forwardPart(function BannerText2({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__text", className) }, children);
});
BannerText.displayName = "Banner.Text";
const BannerTitle = forwardPart(function BannerTitle2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__title", className) }, children);
});
BannerTitle.displayName = "Banner.Title";
const BannerLink = forwardPart(function BannerLink2({ as, className, children, ...props }, ref) {
  return h(as || "a", { ...(as || "a") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__link", className) }, children);
});
BannerLink.displayName = "Banner.Link";
const BannerActions = forwardPart(function BannerActions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-banner__actions", className) }, children);
});
BannerActions.displayName = "Banner.Actions";
const BannerClose = forwardPart(function BannerClose2({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-banner__close", className) }, children === void 0 ? icon("x") : children);
});
BannerClose.displayName = "Banner.Close";
export const Banner = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Banner", Stack: BannerStack, Root: BannerRoot, Icon: BannerIcon, Text: BannerText, Title: BannerTitle, Link: BannerLink, Actions: BannerActions, Close: BannerClose, useApi: H.useApi, Headless: H });
export { BannerStack, BannerRoot, BannerIcon, BannerText, BannerTitle, BannerLink, BannerActions, BannerClose };
