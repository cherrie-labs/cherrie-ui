/* 생성물 — 고치지 않는다. 원천: src/react/Toolbar.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { toolbar as spec } from "../headless/core/toolbar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/toolbar.js";
import { classes as menuClasses } from "../design/classes/menu.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toolbar": classes, "menu": menuClasses });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "strip" | "group" | "sep" | "item" | "more">} */
  spec,
  { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "Toolbar" }
);
const ToolbarMore = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToolbarMore2({ className, children, ...props }, ref) {
    return h(H.More, { ...props, ref, className: cx("cherrie-menu-anchor", "cherrie-toolbar__more", className) }, children);
  }
);
ToolbarMore.displayName = "Toolbar.More";
const ToolbarRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToolbarRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { "role": "toolbar", ...props, ref, className: cx("cherrie-toolbar", className) }, children, h(ToolbarMore));
  }
);
ToolbarRoot.displayName = "Toolbar.Root";
const ToolbarItems = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToolbarItems2({ className, children, ...props }, ref) {
    return h(H.Strip, { ...props, ref, className: cx("cherrie-toolbar__items", className) }, children);
  }
);
ToolbarItems.displayName = "Toolbar.Items";
const ToolbarGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToolbarGroup2({ className, children, ...props }, ref) {
    return h(H.Group, { ...props, ref, className: cx("cherrie-toolbar__group", className) }, children);
  }
);
ToolbarGroup.displayName = "Toolbar.Group";
const ToolbarSeparator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToolbarSeparator2({ className, children, ...props }, ref) {
    return h(H.Sep, { "role": "separator", "aria-orientation": "vertical", ...props, ref, className: cx("cherrie-toolbar__sep", className) }, children);
  }
);
ToolbarSeparator.displayName = "Toolbar.Separator";
const ToolbarItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToolbarItem2({ className, children, ...props }, ref) {
    return h(H.Item, { ...props, ref, className: cx(className) }, children);
  }
);
ToolbarItem.displayName = "Toolbar.Item";
export const Toolbar = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(orientation)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { orientation?: string }} props
  * @returns {React.ReactElement}
  */
  function Toolbar2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: ToolbarRoot,
    Items: ToolbarItems,
    Group: ToolbarGroup,
    Separator: ToolbarSeparator,
    Item: ToolbarItem,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
