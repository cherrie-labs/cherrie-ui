/* 생성물 — 고치지 않는다. 원천: src/partmap/table-of-contents.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { tableOfContents as spec } from "../headless/core/table-of-contents.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toc.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "toc": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "title" | "list" | "toggle" | "link" | "target" | "scroller">} */ (spec), { decorate: describe, displayName: "TableOfContents" });

/** 헤드리스 부위 toggle. 접혔을 때만 보이는 단추. 마크업에 없으면 헤드리스가 목록 앞에 만든다 */
const TableOfContentsToggle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableOfContentsToggle({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-toc__toggle", className) }, children);
});
TableOfContentsToggle.displayName = "TableOfContents.Toggle";

/** 헤드리스 부위 root. 이름(aria-label·aria-labelledby)이 없으면 헤드리스가 「이 쪽 목차」를 단다. 스크롤 상자가 창이 아니면 data-scroll-target 에 상자 id, 폭으로 접으려면 data-fold 에 px */
const TableOfContentsRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "sticky" | "fold" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableOfContentsRoot({ className, children, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-toc", {"sticky":"cherrie-toc--sticky","fold":"cherrie-toc--fold"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
TableOfContentsRoot.displayName = "TableOfContents.Root";

/** 헤드리스 부위 title */
const TableOfContentsTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableOfContentsTitle({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-toc__title", className) }, children);
});
TableOfContentsTitle.displayName = "TableOfContents.Title";

/** 헤드리스 부위 list */
const TableOfContentsList = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableOfContentsList({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(TableOfContentsToggle), h(H.List, { ...props, ref, className: cx("cherrie-toc__list", className) }, children));
});
TableOfContentsList.displayName = "TableOfContents.List";

/** 헤드리스 부위 link */
const TableOfContentsLink = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableOfContentsLink({ className, children, ...props }, ref) {
  return h(H.Link, { ...props, ref, className: cx("cherrie-toc__link", className) }, children);
});
TableOfContentsLink.displayName = "TableOfContents.Link";

/** 헤드리스 부위 target. 링크의 href(#id)가 가리키는 절. 목차 밖 본문에 있다 */
const TableOfContentsTarget = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableOfContentsTarget({ className, children, ...props }, ref) {
  return h(H.Target, { ...props, ref, className: cx(className) }, children);
});
TableOfContentsTarget.displayName = "TableOfContents.Target";

/** 헤드리스 부위 scroller. data-scroll-target 이 가리키는 스크롤 상자 */
const TableOfContentsScroller = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TableOfContentsScroller({ className, children, ...props }, ref) {
  return h(H.Scroller, { ...props, ref, className: cx(className) }, children);
});
TableOfContentsScroller.displayName = "TableOfContents.Scroller";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ refresh(...args: unknown[]): unknown; open(...args: unknown[]): unknown; close(...args: unknown[]): unknown; build(...args: unknown[]): unknown; fromHeadings(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(Toggle)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const TableOfContents = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(offset, fold, target, title)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { offset?: number; fold?: number; target?: string; title?: string }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "TableOfContents",
  Root: TableOfContentsRoot,
  Title: TableOfContentsTitle,
  List: TableOfContentsList,
  Link: TableOfContentsLink,
  Target: TableOfContentsTarget,
  Scroller: TableOfContentsScroller,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
