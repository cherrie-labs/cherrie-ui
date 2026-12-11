/* 생성물 — 고치지 않는다. 원천: src/partmap/page.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Page 자신(div). 틀·폭·밀도는 data-frame·data-width·data-density 로 준다. 본문 영역이면 as="main" */
const PageRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageRoot({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page", className) }, children);
});
PageRoot.displayName = "Page";

/** 부위(div) */
const PageBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageBody({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page__body", className) }, children);
});
PageBody.displayName = "Page.Body";

/** 부위(aside) */
const PageAside = forwardPart(/**
 * @param {import("./shared.js").PartProps & { side?: "end" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageAside({ as, className, children, side, ...props }, ref) {
  const tag = as || "aside";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page__aside", {"end":"cherrie-page__aside--end"}[/** @type {NonNullable<typeof side>} */ (side)], className) }, children);
});
PageAside.displayName = "Page.Aside";

/** 부위(header) */
const PageHeader = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageHeader({ as, className, children, ...props }, ref) {
  const tag = as || "header";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-header", className) }, children);
});
PageHeader.displayName = "Page.Header";

/** 부위(div) */
const PageHeaderRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageHeaderRow({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-header__row", className) }, children);
});
PageHeaderRow.displayName = "Page.HeaderRow";

/** 부위(p) */
const PageLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageLabel({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-header__label", className) }, children);
});
PageLabel.displayName = "Page.Label";

/** 부위(h1) */
const PageTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageTitle({ as, className, children, ...props }, ref) {
  const tag = as || "h1";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-header__title", className) }, children);
});
PageTitle.displayName = "Page.Title";

/** 부위(p) */
const PageDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageDescription({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-header__desc", className) }, children);
});
PageDescription.displayName = "Page.Description";

/** 부위(div) */
const PageMeta = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageMeta({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-header__meta", className) }, children);
});
PageMeta.displayName = "Page.Meta";

/** 부위(div) */
const PageActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageActions({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-header__actions", className) }, children);
});
PageActions.displayName = "Page.Actions";

/** 부위(div). fold="lg" 는 탐색이 서랍으로 접히는 폭을 1023px 이하로 넓힌다 */
const PageShell = forwardPart(/**
 * @param {import("./shared.js").PartProps & { fold?: "lg" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageShell({ as, className, children, fold, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-shell", {"lg":"cherrie-page-shell--fold-lg"}[/** @type {NonNullable<typeof fold>} */ (fold)], className) }, children);
});
PageShell.displayName = "Page.Shell";

/** 부위(nav) */
const PageShellNav = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function PageShellNav({ as, className, children, ...props }, ref) {
  const tag = as || "nav";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-page-shell__nav", className) }, children);
});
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
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Page.Body>) 대신 이 이름을 가져다 쓴다
export { PageBody, PageAside, PageHeader, PageHeaderRow, PageLabel, PageTitle, PageDescription, PageMeta, PageActions, PageShell, PageShellNav };
