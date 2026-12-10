/* 생성물 — 고치지 않는다. 원천: src/partmap/menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { menu as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
const H = createComponent(spec, { decorate: describe, displayName: "Menu" });

/** 디자인만의 부위(div). 단추와 메뉴를 감싸는 기준 상자. anchor positioning 이 없는 브라우저에서 자리를 잡는다 */
const MenuAnchor = React.forwardRef(function MenuAnchor({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...props, ref, className: cx("cherrie-menu-anchor", className) }, children);
});
MenuAnchor.displayName = "Menu.Anchor";

/** 헤드리스 부위 root. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const MenuRoot = React.forwardRef(function MenuRoot({ className, children, ...props }, ref) {
  return h(H.Root, { "type": "button", ...props, ref, className: cx(className) }, children);
});
MenuRoot.displayName = "Menu.Root";

/** 헤드리스 부위 content */
const MenuContent = React.forwardRef(function MenuContent({ className, children, align, ...props }, ref) {
  return h(H.Content, { ...props, ref, className: cx("cherrie-menu", {"end":"cherrie-menu--end"}[align], className) }, children);
});
MenuContent.displayName = "Menu.Content";

/** 디자인만의 부위(div) */
const MenuLabel = React.forwardRef(function MenuLabel({ as, className, children, ...props }, ref) {
  return h(as || "div", { "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
});
MenuLabel.displayName = "Menu.Label";

/** 헤드리스 부위 item */
const MenuItem = React.forwardRef(function MenuItem({ className, children, tone, ...props }, ref) {
  return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-menu__item", {"danger":"cherrie-menu__item--danger"}[tone], className) }, children);
});
MenuItem.displayName = "Menu.Item";

/** 디자인만의 부위(span) */
const MenuCheck = React.forwardRef(function MenuCheck({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...props, ref, className: cx("cherrie-menu__check", className) }, children === undefined ? icon("check") : children);
});
MenuCheck.displayName = "Menu.Check";

/** 디자인만의 부위(span) */
const MenuText = React.forwardRef(function MenuText({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...props, ref, className: cx("cherrie-menu__text", className) }, children);
});
MenuText.displayName = "Menu.Text";

/** 디자인만의 부위(hr) */
const MenuSep = React.forwardRef(function MenuSep({ as, className, children, ...props }, ref) {
  return h(as || "hr", { "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
});
MenuSep.displayName = "Menu.Sep";

/** 공급자. DOM 을 그리지 않는다. 옵션(popover)·제어 값(open)·on<사건> 을 prop 으로 받는다 */
export function Menu(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Menu, {
  Anchor: MenuAnchor,
  Root: MenuRoot,
  Content: MenuContent,
  Label: MenuLabel,
  Item: MenuItem,
  Check: MenuCheck,
  Text: MenuText,
  Sep: MenuSep,
  useApi: H.useApi,
  Headless: H
});
