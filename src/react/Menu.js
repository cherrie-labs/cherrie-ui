/* 생성물 — 고치지 않는다. 원천: src/partmap/menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { menu as spec } from "../headless/core/menu.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/menu.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "menu": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "content" | "item">} */ (spec), { decorate: describe, displayName: "Menu" });

/** 디자인만의 부위(div). 단추와 메뉴를 감싸는 기준 상자. anchor positioning 이 없는 브라우저에서 자리를 잡는다 */
const MenuAnchor = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuAnchor({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu-anchor", className) }, children);
});
MenuAnchor.displayName = "Menu.Anchor";

/** 헤드리스 부위 root. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const MenuTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuTrigger({ className, children, ...props }, ref) {
  return h(H.Root, { "type": "button", ...props, ref, className: cx(className) }, children);
});
MenuTrigger.displayName = "Menu.Trigger";

/** 헤드리스 부위 content */
const MenuContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { align?: "end" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuContent({ className, children, align, ...props }, ref) {
  return h(H.Content, { ...props, ref, className: cx("cherrie-menu", {"end":"cherrie-menu--end"}[/** @type {NonNullable<typeof align>} */ (align)], className) }, children);
});
MenuContent.displayName = "Menu.Content";

/** 디자인만의 부위(div) */
const MenuLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuLabel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
});
MenuLabel.displayName = "Menu.Label";

/** 헤드리스 부위 item */
const MenuItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { tone?: "danger" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuItem({ className, children, tone, ...props }, ref) {
  return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-menu__item", {"danger":"cherrie-menu__item--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
MenuItem.displayName = "Menu.Item";

/** 디자인만의 부위(span) */
const MenuItemIndicator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuItemIndicator({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu__check", className) }, children === undefined ? icon("check") : children);
});
MenuItemIndicator.displayName = "Menu.ItemIndicator";

/** 디자인만의 부위(span) */
const MenuItemText = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuItemText({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu__text", className) }, children);
});
MenuItemText.displayName = "Menu.ItemText";

/** 디자인만의 부위(hr) */
const MenuSeparator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function MenuSeparator({ as, className, children, ...props }, ref) {
  return h(as || "hr", { ...((as || "hr") === "button" ? { "type": "button" } : {}), "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
});
MenuSeparator.displayName = "Menu.Separator";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Menu = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(popover)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { popover?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Menu",
  Anchor: MenuAnchor,
  Trigger: MenuTrigger,
  Content: MenuContent,
  Label: MenuLabel,
  Item: MenuItem,
  ItemIndicator: MenuItemIndicator,
  ItemText: MenuItemText,
  Separator: MenuSeparator,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
