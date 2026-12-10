/* 생성물 — 고치지 않는다. 원천: src/partmap/top-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { topNav as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "TopNav" });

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

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(target)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function TopNav(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(TopNav, {
  Root: TopNavRoot,
  Scroller: TopNavScroller,
  Inner: TopNavInner,
  Brand: TopNavBrand,
  Links: TopNavLinks,
  Link: TopNavLink,
  Actions: TopNavActions,
  useApi: H.useApi,
  Headless: H
});
