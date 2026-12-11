/* 생성물 — 고치지 않는다. 원천: src/react/Breadcrumb.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const BreadcrumbRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BreadcrumbRoot2({ as, className, children, ...props }, ref) {
    const tag = as || "nav";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-breadcrumb", className) }, children);
  }
);
BreadcrumbRoot.displayName = "Breadcrumb";
const BreadcrumbList = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BreadcrumbList2({ as, className, children, ...props }, ref) {
    const tag = as || "ol";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-breadcrumb__list", className) }, children);
  }
);
BreadcrumbList.displayName = "Breadcrumb.List";
const BreadcrumbItem = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BreadcrumbItem2({ as, className, children, ...props }, ref) {
    const tag = as || "li";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-breadcrumb__item", className) }, children);
  }
);
BreadcrumbItem.displayName = "Breadcrumb.Item";
const BreadcrumbLink = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BreadcrumbLink2({ as, className, children, ...props }, ref) {
    const tag = as || "a";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-breadcrumb__link", className) }, children);
  }
);
BreadcrumbLink.displayName = "Breadcrumb.Link";
const BreadcrumbSeparator = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BreadcrumbSeparator2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-breadcrumb__sep", className) }, children);
  }
);
BreadcrumbSeparator.displayName = "Breadcrumb.Separator";
const BreadcrumbCurrent = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BreadcrumbCurrent2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-current": "page" }, ...props, ref, className: cx("cherrie-breadcrumb__current", className) }, children);
  }
);
BreadcrumbCurrent.displayName = "Breadcrumb.Current";
const BreadcrumbMore = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function BreadcrumbMore2({ as, className, children, ...props }, ref) {
    const tag = as || "button";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-breadcrumb__more", className) }, children);
  }
);
BreadcrumbMore.displayName = "Breadcrumb.More";
export const Breadcrumb = Object.assign(BreadcrumbRoot, {
  List: BreadcrumbList,
  Item: BreadcrumbItem,
  Link: BreadcrumbLink,
  Separator: BreadcrumbSeparator,
  Current: BreadcrumbCurrent,
  More: BreadcrumbMore
});
