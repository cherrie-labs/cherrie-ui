/* 생성물 — 고치지 않는다. 원천: src/partmap/top-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { topNav as spec } from "../headless/core/top-nav.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/top-nav.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "top-nav": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "scroller">} */ (spec), { decorate: describe, displayName: "TopNav" });

/** 헤드리스 부위 root. 스크롤 상자가 창이 아니면 data-scroll-target 에 상자 id */
const TopNavRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TopNavRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-top-nav", className) }, children);
});
TopNavRoot.displayName = "TopNav.Root";

/** 헤드리스 부위 scroller. data-scroll-target 이 가리키는 스크롤 상자 */
const TopNavScroller = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TopNavScroller({ className, children, ...props }, ref) {
  return h(H.Scroller, { ...props, ref, className: cx(className) }, children);
});
TopNavScroller.displayName = "TopNav.Scroller";

/** 디자인만의 부위(div) */
const TopNavInner = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TopNavInner({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-top-nav__inner", className) }, children);
});
TopNavInner.displayName = "TopNav.Inner";

/** 디자인만의 부위(a) */
const TopNavBrand = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TopNavBrand({ as, className, children, ...props }, ref) {
  return h(as || "a", { ...((as || "a") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-top-nav__brand", className) }, children);
});
TopNavBrand.displayName = "TopNav.Brand";

/** 디자인만의 부위(nav) */
const TopNavLinks = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TopNavLinks({ as, className, children, ...props }, ref) {
  return h(as || "nav", { ...((as || "nav") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-top-nav__links", className) }, children);
});
TopNavLinks.displayName = "TopNav.Links";

/** 디자인만의 부위(a). 메뉴를 여는 단추로 쓸 때는 Menu.Trigger 에 같은 클래스(cherrie-top-nav__link)를 단다 */
const TopNavLink = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TopNavLink({ as, className, children, ...props }, ref) {
  return h(as || "a", { ...((as || "a") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-top-nav__link", className) }, children);
});
TopNavLink.displayName = "TopNav.Link";

/** 디자인만의 부위(div) */
const TopNavActions = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TopNavActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-top-nav__actions", className) }, children);
});
TopNavActions.displayName = "TopNav.Actions";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ refresh(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const TopNav = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(target)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { target?: string }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "TopNav",
  Root: TopNavRoot,
  Scroller: TopNavScroller,
  Inner: TopNavInner,
  Brand: TopNavBrand,
  Links: TopNavLinks,
  Link: TopNavLink,
  Actions: TopNavActions,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
