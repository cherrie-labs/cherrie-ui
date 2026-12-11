/* 생성물 — 고치지 않는다. 원천: src/react/Sidebar.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { sidebar as spec } from "../headless/core/sidebar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/sidebar.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "sidebar": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "item" | "toggle" | "sub">} */
  spec,
  { decorate: describe, displayName: "Sidebar" }
);
const SidebarRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-sidebar", className) }, children);
  }
);
SidebarRoot.displayName = "Sidebar.Root";
const SidebarBrand = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarBrand2({ as, className, children, ...props }, ref) {
    return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__brand", className) }, children);
  }
);
SidebarBrand.displayName = "Sidebar.Brand";
const SidebarGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarGroup2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__group", className) }, children);
  }
);
SidebarGroup.displayName = "Sidebar.Group";
const SidebarGroupLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarGroupLabel2({ as, className, children, ...props }, ref) {
    return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__group-title", className) }, children);
  }
);
SidebarGroupLabel.displayName = "Sidebar.GroupLabel";
const SidebarList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarList2({ as, className, children, ...props }, ref) {
    return h(as || "ul", { ...(as || "ul") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__list", className) }, children);
  }
);
SidebarList.displayName = "Sidebar.List";
const SidebarItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarItem2({ className, children, ...props }, ref) {
    return h(H.Item, { ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
  }
);
SidebarItem.displayName = "Sidebar.Item";
const SidebarTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarTrigger2({ className, children, ...props }, ref) {
    return h(H.Toggle, { "type": "button", ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
  }
);
SidebarTrigger.displayName = "Sidebar.Trigger";
const SidebarSub = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarSub2({ className, children, ...props }, ref) {
    return h(H.Sub, { ...props, ref, className: cx("cherrie-sidebar__sub", className) }, children);
  }
);
SidebarSub.displayName = "Sidebar.Sub";
const SidebarSubItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarSubItem2({ className, children, ...props }, ref) {
    return h(H.Item, { ...props, ref, className: cx("cherrie-sidebar__sublink", className) }, children);
  }
);
SidebarSubItem.displayName = "Sidebar.SubItem";
const SidebarLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarLabel2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__label", className) }, children);
  }
);
SidebarLabel.displayName = "Sidebar.Label";
const SidebarCount = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarCount2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-sidebar__count", className) }, children);
  }
);
SidebarCount.displayName = "Sidebar.Count";
const SidebarChevron = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SidebarChevron2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "aria-hidden": "true", ...props, ref, className: cx("cherrie-sidebar__chevron", className) }, children === void 0 ? icon("caret-right") : children);
  }
);
SidebarChevron.displayName = "Sidebar.Chevron";
export const Sidebar = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(select, sync)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { select?: boolean; sync?: string }} props
  * @returns {React.ReactElement}
  */
  function Sidebar2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: SidebarRoot,
    Brand: SidebarBrand,
    Group: SidebarGroup,
    GroupLabel: SidebarGroupLabel,
    List: SidebarList,
    Item: SidebarItem,
    Trigger: SidebarTrigger,
    Sub: SidebarSub,
    SubItem: SidebarSubItem,
    Label: SidebarLabel,
    Count: SidebarCount,
    Chevron: SidebarChevron,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
