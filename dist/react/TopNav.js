/* 생성물 — 고치지 않는다. 원천: src/react/TopNav.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { topNav as spec } from "../headless/core/top-nav.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/top-nav.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "top-nav": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "scroller">} */
  spec,
  { decorate: describe, displayName: "TopNav" }
);
const TopNavRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TopNavRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-top-nav", className) }, children);
  }
);
TopNavRoot.displayName = "TopNav.Root";
const TopNavScroller = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TopNavScroller2({ className, children, ...props }, ref) {
    return h(H.Scroller, { ...props, ref, className: cx(className) }, children);
  }
);
TopNavScroller.displayName = "TopNav.Scroller";
const TopNavInner = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TopNavInner2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__inner", className) }, children);
  }
);
TopNavInner.displayName = "TopNav.Inner";
const TopNavBrand = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TopNavBrand2({ as, className, children, ...props }, ref) {
    return h(as || "a", { ...(as || "a") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__brand", className) }, children);
  }
);
TopNavBrand.displayName = "TopNav.Brand";
const TopNavLinks = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TopNavLinks2({ as, className, children, ...props }, ref) {
    return h(as || "nav", { ...(as || "nav") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__links", className) }, children);
  }
);
TopNavLinks.displayName = "TopNav.Links";
const TopNavLink = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TopNavLink2({ as, className, children, ...props }, ref) {
    return h(as || "a", { ...(as || "a") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__link", className) }, children);
  }
);
TopNavLink.displayName = "TopNav.Link";
const TopNavActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TopNavActions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-top-nav__actions", className) }, children);
  }
);
TopNavActions.displayName = "TopNav.Actions";
export const TopNav = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(target)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { target?: string }} props
  * @returns {React.ReactElement}
  */
  function TopNav2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: TopNavRoot,
    Scroller: TopNavScroller,
    Inner: TopNavInner,
    Brand: TopNavBrand,
    Links: TopNavLinks,
    Link: TopNavLink,
    Actions: TopNavActions,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
