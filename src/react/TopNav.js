/* 생성물 — 고치지 않는다. 원천: src/partmap/top-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { topNav as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
const H = createComponent(spec, { decorate: describe, displayName: "TopNav" });

/** 헤드리스 부위 root. 스크롤 상자가 창이 아니면 data-scroll-target 에 상자 id */
const TopNavRoot = React.forwardRef(function TopNavRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-top-nav", className) }, children);
});
TopNavRoot.displayName = "TopNav.Root";

/** 헤드리스 부위 scroller. data-scroll-target 이 가리키는 스크롤 상자 */
const TopNavScroller = React.forwardRef(function TopNavScroller({ className, children, ...props }, ref) {
  return h(H.Scroller, { ...props, ref, className: cx(className) }, children);
});
TopNavScroller.displayName = "TopNav.Scroller";

/** 공급자. DOM 을 그리지 않는다. 옵션(target)·제어 값(없음)·on<사건> 을 prop 으로 받는다 */
export function TopNav(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(TopNav, {
  Root: TopNavRoot,
  Scroller: TopNavScroller,
  useApi: H.useApi,
  Headless: H
});
