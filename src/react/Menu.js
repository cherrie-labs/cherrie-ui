/* 생성물 — 고치지 않는다. 원천: src/partmap/menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { menu as spec } from "../headless/core/menu.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/menu.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "menu": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").MenuSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Menu" });

/** 디자인만의 부위(div). 단추와 메뉴를 감싸는 기준 상자. anchor positioning 이 없는 브라우저에서 자리를 잡는다 */
const MenuAnchor = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuAnchor({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu-anchor", className) }, children);
});
MenuAnchor.displayName = "Menu.Anchor";

/** 헤드리스 부위 root. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const MenuTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "type": "button", ...props, ref, className: cx(className) }, children);
});
MenuTrigger.displayName = "Menu.Trigger";

/** 헤드리스 부위 content */
const MenuContent = forwardPart(/**
 * @param {import("./shared.js").PartProps & { align?: "end" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuContent({ className, children, align, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Content), { ...props, ref, className: cx("cherrie-menu", {"end":"cherrie-menu--end"}[/** @type {NonNullable<typeof align>} */ (align)], className) }, children);
});
MenuContent.displayName = "Menu.Content";

/** 디자인만의 부위(div) */
const MenuLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuLabel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
});
MenuLabel.displayName = "Menu.Label";

/** 헤드리스 부위 item */
const MenuItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "danger" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuItem({ className, children, tone, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { "type": "button", ...props, ref, className: cx("cherrie-menu__item", {"danger":"cherrie-menu__item--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
MenuItem.displayName = "Menu.Item";

/** 디자인만의 부위(span) */
const MenuItemIndicator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuItemIndicator({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu__check", className) }, children === undefined ? icon("check") : children);
});
MenuItemIndicator.displayName = "Menu.ItemIndicator";

/** 디자인만의 부위(span) */
const MenuItemText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuItemText({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu__text", className) }, children);
});
MenuItemText.displayName = "Menu.ItemText";

/** 디자인만의 부위(hr) */
const MenuSeparator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MenuSeparator({ as, className, children, ...props }, ref) {
  return h(as || "hr", { ...((as || "hr") === "button" ? { "type": "button" } : {}), "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
});
MenuSeparator.displayName = "Menu.Separator";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Menu = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(popover)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { popover?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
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
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Menu.Anchor>) 대신 이 이름을 가져다 쓴다
export { MenuAnchor, MenuTrigger, MenuContent, MenuLabel, MenuItem, MenuItemIndicator, MenuItemText, MenuSeparator };
