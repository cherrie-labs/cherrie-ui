/* 생성물 — 고치지 않는다. 원천: src/partmap/mobile-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { mobileNav as spec } from "../headless/core/sidebar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/mobile-nav.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "mobile-nav": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "item" | "toggle" | "sub">} */ (spec), { decorate: describe, displayName: "MobileNav" });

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

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ toggle(...args: unknown[]): unknown; select(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const MobileNav = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(select, sync)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { select?: boolean; sync?: string }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "MobileNav",
  Root: MobileNavRoot,
  Item: MobileNavItem,
  Icon: MobileNavIcon,
  Label: MobileNavLabel,
  Trigger: MobileNavTrigger,
  Sub: MobileNavSub,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
