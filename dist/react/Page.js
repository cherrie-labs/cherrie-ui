/* 생성물 — 고치지 않는다. 원천: src/react/Page.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const PageRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageRoot2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page", className) }, children);
  }
);
PageRoot.displayName = "Page";
const PageBody = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageBody2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page__body", className) }, children);
  }
);
PageBody.displayName = "Page.Body";
const PageAside = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { side?: "end" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageAside2({ as, className, children, side, ...props }, ref) {
    const tag = as || "aside";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page__aside", { "end": "cherrie-page__aside--end" }[
      /** @type {NonNullable<typeof side>} */
      side
    ], className) }, children);
  }
);
PageAside.displayName = "Page.Aside";
const PageHeader = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageHeader2({ as, className, children, ...props }, ref) {
    const tag = as || "header";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-header", className) }, children);
  }
);
PageHeader.displayName = "Page.Header";
const PageHeaderRow = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageHeaderRow2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-header__row", className) }, children);
  }
);
PageHeaderRow.displayName = "Page.HeaderRow";
const PageLabel = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageLabel2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-header__label", className) }, children);
  }
);
PageLabel.displayName = "Page.Label";
const PageTitle = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageTitle2({ as, className, children, ...props }, ref) {
    const tag = as || "h1";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-header__title", className) }, children);
  }
);
PageTitle.displayName = "Page.Title";
const PageDescription = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageDescription2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-header__desc", className) }, children);
  }
);
PageDescription.displayName = "Page.Description";
const PageMeta = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageMeta2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-header__meta", className) }, children);
  }
);
PageMeta.displayName = "Page.Meta";
const PageActions = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageActions2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-header__actions", className) }, children);
  }
);
PageActions.displayName = "Page.Actions";
const PageShell = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { fold?: "lg" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageShell2({ as, className, children, fold, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-shell", { "lg": "cherrie-page-shell--fold-lg" }[
      /** @type {NonNullable<typeof fold>} */
      fold
    ], className) }, children);
  }
);
PageShell.displayName = "Page.Shell";
const PageShellNav = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function PageShellNav2({ as, className, children, ...props }, ref) {
    const tag = as || "nav";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-page-shell__nav", className) }, children);
  }
);
PageShellNav.displayName = "Page.ShellNav";
export const Page = Object.assign(PageRoot, {
  Body: PageBody,
  Aside: PageAside,
  Header: PageHeader,
  HeaderRow: PageHeaderRow,
  Label: PageLabel,
  Title: PageTitle,
  Description: PageDescription,
  Meta: PageMeta,
  Actions: PageActions,
  Shell: PageShell,
  ShellNav: PageShellNav
});
