/* 생성물 — 고치지 않는다. 원천: src/react/TableOfContents.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { tableOfContents as spec } from "../headless/core/table-of-contents.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toc.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toc": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "title" | "list" | "toggle" | "link" | "target" | "scroller">} */
  spec,
  { decorate: describe, displayName: "TableOfContents" }
);
const TableOfContentsToggle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TableOfContentsToggle2({ className, children, ...props }, ref) {
    return h(H.Toggle, { ...props, ref, className: cx("cherrie-toc__toggle", className) }, children);
  }
);
TableOfContentsToggle.displayName = "TableOfContents.Toggle";
const TableOfContentsRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "sticky" | "fold" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TableOfContentsRoot2({ className, children, variant, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-toc", { "sticky": "cherrie-toc--sticky", "fold": "cherrie-toc--fold" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
TableOfContentsRoot.displayName = "TableOfContents.Root";
const TableOfContentsTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TableOfContentsTitle2({ className, children, ...props }, ref) {
    return h(H.Title, { ...props, ref, className: cx("cherrie-toc__title", className) }, children);
  }
);
TableOfContentsTitle.displayName = "TableOfContents.Title";
const TableOfContentsList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TableOfContentsList2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(TableOfContentsToggle), h(H.List, { ...props, ref, className: cx("cherrie-toc__list", className) }, children));
  }
);
TableOfContentsList.displayName = "TableOfContents.List";
const TableOfContentsLink = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TableOfContentsLink2({ className, children, ...props }, ref) {
    return h(H.Link, { ...props, ref, className: cx("cherrie-toc__link", className) }, children);
  }
);
TableOfContentsLink.displayName = "TableOfContents.Link";
const TableOfContentsTarget = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TableOfContentsTarget2({ className, children, ...props }, ref) {
    return h(H.Target, { ...props, ref, className: cx(className) }, children);
  }
);
TableOfContentsTarget.displayName = "TableOfContents.Target";
const TableOfContentsScroller = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TableOfContentsScroller2({ className, children, ...props }, ref) {
    return h(H.Scroller, { ...props, ref, className: cx(className) }, children);
  }
);
TableOfContentsScroller.displayName = "TableOfContents.Scroller";
export const TableOfContents = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(offset, fold, target, title)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { offset?: number; fold?: number; target?: string; title?: string }} props
  * @returns {React.ReactElement}
  */
  function TableOfContents2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: TableOfContentsRoot,
    Title: TableOfContentsTitle,
    List: TableOfContentsList,
    Link: TableOfContentsLink,
    Target: TableOfContentsTarget,
    Scroller: TableOfContentsScroller,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
