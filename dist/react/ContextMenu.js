/* 생성물 — 고치지 않는다. 원천: src/react/ContextMenu.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { contextMenu as spec } from "../headless/core/context-menu.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/context-menu.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "context-menu": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "target" | "content" | "submenu" | "item">} */
  spec,
  { decorate: describe, displayName: "ContextMenu" }
);
const ContextMenuTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuTrigger2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx(className) }, children);
  }
);
ContextMenuTrigger.displayName = "ContextMenu.Trigger";
const ContextMenuTarget = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuTarget2({ className, children, ...props }, ref) {
    return h(H.Target, { ...props, ref, className: cx(className) }, children);
  }
);
ContextMenuTarget.displayName = "ContextMenu.Target";
const ContextMenuContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuContent2({ className, children, ...props }, ref) {
    return h(H.Content, { "popover": "manual", ...props, ref, className: cx("cherrie-menu", "cherrie-context-menu", className) }, children);
  }
);
ContextMenuContent.displayName = "ContextMenu.Content";
const ContextMenuLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuLabel2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
  }
);
ContextMenuLabel.displayName = "ContextMenu.Label";
const ContextMenuItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "danger" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuItem2({ className, children, tone, ...props }, ref) {
    return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-menu__item", { "danger": "cherrie-menu__item--danger" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
ContextMenuItem.displayName = "ContextMenu.Item";
const ContextMenuItemText = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuItemText2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-menu__text", className) }, children);
  }
);
ContextMenuItemText.displayName = "ContextMenu.ItemText";
const ContextMenuSub = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuSub2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-context-menu__sub", className) }, children);
  }
);
ContextMenuSub.displayName = "ContextMenu.Sub";
const ContextMenuSubContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuSubContent2({ className, children, ...props }, ref) {
    return h(H.Submenu, { "hidden": true, ...props, ref, className: cx("cherrie-menu", "cherrie-context-menu__submenu", className) }, children);
  }
);
ContextMenuSubContent.displayName = "ContextMenu.SubContent";
const ContextMenuSeparator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ContextMenuSeparator2({ as, className, children, ...props }, ref) {
    return h(as || "hr", { ...(as || "hr") === "button" ? { "type": "button" } : {}, "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
  }
);
ContextMenuSeparator.displayName = "ContextMenu.Separator";
export const ContextMenu = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(contentId)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { contentId?: string }} props
  * @returns {React.ReactElement}
  */
  function ContextMenu2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Trigger: ContextMenuTrigger,
    Target: ContextMenuTarget,
    Content: ContextMenuContent,
    Label: ContextMenuLabel,
    Item: ContextMenuItem,
    ItemText: ContextMenuItemText,
    Sub: ContextMenuSub,
    SubContent: ContextMenuSubContent,
    Separator: ContextMenuSeparator,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
