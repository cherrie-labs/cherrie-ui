/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Menu.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { menu as spec } from "../headless/core/menu.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/menu.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "menu": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Menu" });
const MenuAnchor = forwardPart(function MenuAnchor2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-menu-anchor", className) }, children);
});
MenuAnchor.displayName = "Menu.Anchor";
const MenuTrigger = forwardPart(function MenuTrigger2({ className, children, ...props }, ref) {
  return h(H.Root, { "type": "button", ...props, ref, className: cx(className) }, children);
});
MenuTrigger.displayName = "Menu.Trigger";
const MenuContent = forwardPart(function MenuContent2({ className, children, align, ...props }, ref) {
  return h(H.Content, { ...props, ref, className: cx("cherrie-menu", { "end": "cherrie-menu--end" }[align], className) }, children);
});
MenuContent.displayName = "Menu.Content";
const MenuLabel = forwardPart(function MenuLabel2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
});
MenuLabel.displayName = "Menu.Label";
const MenuItem = forwardPart(function MenuItem2({ className, children, tone, ...props }, ref) {
  return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-menu__item", { "danger": "cherrie-menu__item--danger" }[tone], className) }, children);
});
MenuItem.displayName = "Menu.Item";
const MenuItemIndicator = forwardPart(function MenuItemIndicator2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-menu__check", className) }, children === void 0 ? icon("check") : children);
});
MenuItemIndicator.displayName = "Menu.ItemIndicator";
const MenuItemText = forwardPart(function MenuItemText2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-menu__text", className) }, children);
});
MenuItemText.displayName = "Menu.ItemText";
const MenuSeparator = forwardPart(function MenuSeparator2({ as, className, children, ...props }, ref) {
  return h(as || "hr", { ...(as || "hr") === "button" ? { "type": "button" } : {}, "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
});
MenuSeparator.displayName = "Menu.Separator";
export const Menu = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Menu", Anchor: MenuAnchor, Trigger: MenuTrigger, Content: MenuContent, Label: MenuLabel, Item: MenuItem, ItemIndicator: MenuItemIndicator, ItemText: MenuItemText, Separator: MenuSeparator, useApi: H.useApi, Headless: H });
export { MenuAnchor, MenuTrigger, MenuContent, MenuLabel, MenuItem, MenuItemIndicator, MenuItemText, MenuSeparator };
