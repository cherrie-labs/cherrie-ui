/* 생성물 — 고치지 않는다. 원천: src/react/MobileNav.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { mobileNav as spec } from "../headless/core/sidebar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/mobile-nav.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "mobile-nav": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "item" | "toggle" | "sub">} */
  spec,
  { decorate: describe, displayName: "MobileNav" }
);
const MobileNavRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileNavRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-mobile-nav", className) }, children);
  }
);
MobileNavRoot.displayName = "MobileNav.Root";
const MobileNavItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileNavItem2({ className, children, ...props }, ref) {
    return h(H.Item, { ...props, ref, className: cx("cherrie-mobile-nav__item", className) }, children);
  }
);
MobileNavItem.displayName = "MobileNav.Item";
const MobileNavIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileNavIcon2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-mobile-nav__icon", className) }, children);
  }
);
MobileNavIcon.displayName = "MobileNav.Icon";
const MobileNavLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileNavLabel2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-mobile-nav__label", className) }, children);
  }
);
MobileNavLabel.displayName = "MobileNav.Label";
const MobileNavTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileNavTrigger2({ className, children, ...props }, ref) {
    return h(H.Toggle, { ...props, ref, className: cx(className) }, children);
  }
);
MobileNavTrigger.displayName = "MobileNav.Trigger";
const MobileNavSub = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileNavSub2({ className, children, ...props }, ref) {
    return h(H.Sub, { ...props, ref, className: cx(className) }, children);
  }
);
MobileNavSub.displayName = "MobileNav.Sub";
export const MobileNav = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(select, sync)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { select?: boolean; sync?: string }} props
  * @returns {React.ReactElement}
  */
  function MobileNav2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: MobileNavRoot,
    Item: MobileNavItem,
    Icon: MobileNavIcon,
    Label: MobileNavLabel,
    Trigger: MobileNavTrigger,
    Sub: MobileNavSub,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
