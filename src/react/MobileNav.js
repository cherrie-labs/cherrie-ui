/* 생성물 — 고치지 않는다. 원천: src/partmap/mobile-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { mobileNav as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "MobileNav" });

/** 헤드리스 부위 root. data-select 를 주면(시연용) 누른 탭이 지금 쪽이 된다 */
const MobileNavRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MobileNavRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-mobile-nav", className) }, children);
});
MobileNavRoot.displayName = "MobileNav.Root";

/** 헤드리스 부위 item */
const MobileNavItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MobileNavItem({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-mobile-nav__item", className) }, children);
});
MobileNavItem.displayName = "MobileNav.Item";

/** 디자인만의 부위(span) */
const MobileNavIcon = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MobileNavIcon({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mobile-nav__icon", className) }, children);
});
MobileNavIcon.displayName = "MobileNav.Icon";

/** 디자인만의 부위(span) */
const MobileNavLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MobileNavLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mobile-nav__label", className) }, children);
});
MobileNavLabel.displayName = "MobileNav.Label";

/** 헤드리스 부위 toggle. 하위 목록 단추(아래 탭 막대에는 보통 없다) */
const MobileNavTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MobileNavTrigger({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx(className) }, children);
});
MobileNavTrigger.displayName = "MobileNav.Trigger";

/** 헤드리스 부위 sub */
const MobileNavSub = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MobileNavSub({ className, children, ...props }, ref) {
  return h(H.Sub, { ...props, ref, className: cx(className) }, children);
});
MobileNavSub.displayName = "MobileNav.Sub";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(select, sync)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function MobileNav(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(MobileNav, {
  Root: MobileNavRoot,
  Item: MobileNavItem,
  Icon: MobileNavIcon,
  Label: MobileNavLabel,
  Trigger: MobileNavTrigger,
  Sub: MobileNavSub,
  useApi: H.useApi,
  Headless: H
});
