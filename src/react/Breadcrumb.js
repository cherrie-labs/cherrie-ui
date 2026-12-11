/* 생성물 — 고치지 않는다. 원천: src/partmap/breadcrumb.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Breadcrumb 자신(nav). 작성자가 aria-label 을 단다 */
const BreadcrumbRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BreadcrumbRoot({ as, className, children, ...props }, ref) {
  const tag = as || "nav";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-breadcrumb", className) }, children);
});
BreadcrumbRoot.displayName = "Breadcrumb";

/** 부위(ol) */
const BreadcrumbList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BreadcrumbList({ as, className, children, ...props }, ref) {
  const tag = as || "ol";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-breadcrumb__list", className) }, children);
});
BreadcrumbList.displayName = "Breadcrumb.List";

/** 부위(li) */
const BreadcrumbItem = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BreadcrumbItem({ as, className, children, ...props }, ref) {
  const tag = as || "li";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-breadcrumb__item", className) }, children);
});
BreadcrumbItem.displayName = "Breadcrumb.Item";

/** 부위(a) */
const BreadcrumbLink = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BreadcrumbLink({ as, className, children, ...props }, ref) {
  const tag = as || "a";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-breadcrumb__link", className) }, children);
});
BreadcrumbLink.displayName = "Breadcrumb.Link";

/** 부위(span) */
const BreadcrumbSeparator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BreadcrumbSeparator({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-breadcrumb__sep", className) }, children);
});
BreadcrumbSeparator.displayName = "Breadcrumb.Separator";

/** 부위(span) */
const BreadcrumbCurrent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BreadcrumbCurrent({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-current": "page" }, ...props, ref, className: cx("cherrie-breadcrumb__current", className) }, children);
});
BreadcrumbCurrent.displayName = "Breadcrumb.Current";

/** 부위(button) */
const BreadcrumbMore = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BreadcrumbMore({ as, className, children, ...props }, ref) {
  const tag = as || "button";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-breadcrumb__more", className) }, children);
});
BreadcrumbMore.displayName = "Breadcrumb.More";

export const Breadcrumb = Object.assign(BreadcrumbRoot, {
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Link: BreadcrumbLink,
  Separator: BreadcrumbSeparator,
  Current: BreadcrumbCurrent,
  More: BreadcrumbMore
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Breadcrumb.List>) 대신 이 이름을 가져다 쓴다
export { BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbCurrent, BreadcrumbMore };
