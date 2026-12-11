/* 생성물 — 고치지 않는다. 원천: src/react/Menu.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { menu as spec } from "../headless/core/menu.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/menu.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "menu": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "content" | "item">} */
  spec,
  { decorate: describe, displayName: "Menu" }
);
const MenuAnchor = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuAnchor2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-menu-anchor", className) }, children);
  }
);
MenuAnchor.displayName = "Menu.Anchor";
const MenuTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuTrigger2({ className, children, ...props }, ref) {
    return h(H.Root, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
MenuTrigger.displayName = "Menu.Trigger";
const MenuContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { align?: "end" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuContent2({ className, children, align, ...props }, ref) {
    return h(H.Content, { ...props, ref, className: cx("cherrie-menu", { "end": "cherrie-menu--end" }[
      /** @type {NonNullable<typeof align>} */
      align
    ], className) }, children);
  }
);
MenuContent.displayName = "Menu.Content";
const MenuLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuLabel2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
  }
);
MenuLabel.displayName = "Menu.Label";
const MenuItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "danger" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuItem2({ className, children, tone, ...props }, ref) {
    return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-menu__item", { "danger": "cherrie-menu__item--danger" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
MenuItem.displayName = "Menu.Item";
const MenuItemIndicator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuItemIndicator2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-menu__check", className) }, children === void 0 ? icon("check") : children);
  }
);
MenuItemIndicator.displayName = "Menu.ItemIndicator";
const MenuItemText = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuItemText2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-menu__text", className) }, children);
  }
);
MenuItemText.displayName = "Menu.ItemText";
const MenuSeparator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MenuSeparator2({ as, className, children, ...props }, ref) {
    return h(as || "hr", { ...(as || "hr") === "button" ? { "type": "button" } : {}, "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
  }
);
MenuSeparator.displayName = "Menu.Separator";
export const Menu = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(popover)·제어 값(open)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { popover?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
  * @returns {React.ReactElement}
  */
  function Menu2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Anchor: MenuAnchor,
    Trigger: MenuTrigger,
    Content: MenuContent,
    Label: MenuLabel,
    Item: MenuItem,
    ItemIndicator: MenuItemIndicator,
    ItemText: MenuItemText,
    Separator: MenuSeparator,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
