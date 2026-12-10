/* 생성물 — 고치지 않는다. 원천: src/partmap/context-menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { contextMenu as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "ContextMenu" });

/** 헤드리스 부위 root. 오른쪽 단추·메뉴 키·Shift+F10·길게 누르기를 받는 영역. 모양은 작성자가 고른다(List 등) */
const ContextMenuTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuTrigger({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx(className) }, children);
});
ContextMenuTrigger.displayName = "ContextMenu.Trigger";

/** 헤드리스 부위 target. 연 자리의 대상. 고른 사건의 detail.target 이다 */
const ContextMenuTarget = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuTarget({ className, children, ...props }, ref) {
  return h(H.Target, { ...props, ref, className: cx(className) }, children);
});
ContextMenuTarget.displayName = "ContextMenu.Target";

/** 헤드리스 부위 content */
const ContextMenuContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuContent({ className, children, ...props }, ref) {
  return h(H.Content, { "popover": "manual", ...props, ref, className: cx("cherrie-menu", "cherrie-context-menu", className) }, children);
});
ContextMenuContent.displayName = "ContextMenu.Content";

/** 디자인만의 부위(div) */
const ContextMenuLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuLabel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
});
ContextMenuLabel.displayName = "ContextMenu.Label";

/** 헤드리스 부위 item. 하위 메뉴를 여는 항목은 aria-haspopup=menu·aria-controls 를 달고, 끝에 「›」 아이콘(svg.cherrie-icon.cherrie-context-menu__next, caret-right)을 작성자가 둔다 */
const ContextMenuItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { tone?: "danger" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuItem({ className, children, tone, ...props }, ref) {
  return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-menu__item", {"danger":"cherrie-menu__item--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
ContextMenuItem.displayName = "ContextMenu.Item";

/** 디자인만의 부위(span) */
const ContextMenuItemText = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuItemText({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu__text", className) }, children);
});
ContextMenuItemText.displayName = "ContextMenu.ItemText";

/** 디자인만의 부위(div). 하위 메뉴를 여는 항목과 그 하위 메뉴를 감싼다 */
const ContextMenuSub = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuSub({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-context-menu__sub", className) }, children);
});
ContextMenuSub.displayName = "ContextMenu.Sub";

/** 헤드리스 부위 submenu */
const ContextMenuSubContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuSubContent({ className, children, ...props }, ref) {
  return h(H.Submenu, { "hidden": true, ...props, ref, className: cx("cherrie-menu", "cherrie-context-menu__submenu", className) }, children);
});
ContextMenuSubContent.displayName = "ContextMenu.SubContent";

/** 디자인만의 부위(hr) */
const ContextMenuSeparator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ContextMenuSeparator({ as, className, children, ...props }, ref) {
  return h(as || "hr", { ...((as || "hr") === "button" ? { "type": "button" } : {}), "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
});
ContextMenuSeparator.displayName = "ContextMenu.Separator";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(contentId)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function ContextMenu(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(ContextMenu, {
  Trigger: ContextMenuTrigger,
  Target: ContextMenuTarget,
  Content: ContextMenuContent,
  Label: ContextMenuLabel,
  Item: ContextMenuItem,
  ItemText: ContextMenuItemText,
  Sub: ContextMenuSub,
  SubContent: ContextMenuSubContent,
  Separator: ContextMenuSeparator,
  useApi: H.useApi,
  Headless: H
});
