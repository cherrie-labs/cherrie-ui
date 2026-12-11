/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TableOfContents.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { tableOfContents as spec } from "../headless/core/table-of-contents.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toc.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toc": classes });
const H = createComponent(spec, { decorate: describe, displayName: "TableOfContents" });
const TableOfContentsToggle = forwardPart(function TableOfContentsToggle2({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-toc__toggle", className) }, children);
});
TableOfContentsToggle.displayName = "TableOfContents.Toggle";
const TableOfContentsRoot = forwardPart(function TableOfContentsRoot2({ className, children, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-toc", { "sticky": "cherrie-toc--sticky", "fold": "cherrie-toc--fold" }[variant], className) }, children);
});
TableOfContentsRoot.displayName = "TableOfContents.Root";
const TableOfContentsTitle = forwardPart(function TableOfContentsTitle2({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-toc__title", className) }, children);
});
TableOfContentsTitle.displayName = "TableOfContents.Title";
const TableOfContentsList = forwardPart(function TableOfContentsList2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(TableOfContentsToggle), h(H.List, { ...props, ref, className: cx("cherrie-toc__list", className) }, children));
});
TableOfContentsList.displayName = "TableOfContents.List";
const TableOfContentsLink = forwardPart(function TableOfContentsLink2({ className, children, ...props }, ref) {
  return h(H.Link, { ...props, ref, className: cx("cherrie-toc__link", className) }, children);
});
TableOfContentsLink.displayName = "TableOfContents.Link";
const TableOfContentsTarget = forwardPart(function TableOfContentsTarget2({ className, children, ...props }, ref) {
  return h(H.Target, { ...props, ref, className: cx(className) }, children);
});
TableOfContentsTarget.displayName = "TableOfContents.Target";
const TableOfContentsScroller = forwardPart(function TableOfContentsScroller2({ className, children, ...props }, ref) {
  return h(H.Scroller, { ...props, ref, className: cx(className) }, children);
});
TableOfContentsScroller.displayName = "TableOfContents.Scroller";
export const TableOfContents = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "TableOfContents", Root: TableOfContentsRoot, Title: TableOfContentsTitle, List: TableOfContentsList, Link: TableOfContentsLink, Target: TableOfContentsTarget, Scroller: TableOfContentsScroller, useApi: H.useApi, Headless: H });
export { TableOfContentsRoot, TableOfContentsTitle, TableOfContentsList, TableOfContentsLink, TableOfContentsTarget, TableOfContentsScroller };
