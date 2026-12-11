/* 생성물 — 고치지 않는다. 원천: src/react/MobileMenu.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { mobileMenu as spec } from "../headless/core/mobile-nav.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/mobile-menu.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "mobile-menu": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back" | "link">} */
  spec,
  { decorate: describe, displayName: "MobileMenu" }
);
const MobileMenuBack = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuBack2({ className, children, ...props }, ref) {
    return h(H.Back, { ...props, ref, className: cx(className) }, children);
  }
);
MobileMenuBack.displayName = "MobileMenu.Back";
const MobileMenuTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuTrigger2({ className, children, ...props }, ref) {
    return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
MobileMenuTrigger.displayName = "MobileMenu.Trigger";
const MobileMenuOverlay = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuOverlay2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-mobile-menu", className) }, children);
  }
);
MobileMenuOverlay.displayName = "MobileMenu.Overlay";
const MobileMenuContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuContent2({ className, children, ...props }, ref) {
    return h(H.Panel, { ...props, ref, className: cx("cherrie-mobile-menu__panel", className) }, h(H.Slot, { part: "back", rank: 1, render: MobileMenuBack }), children == null ? children : h(H.Scope, { ranks: { "back": 1 } }, children));
  }
);
MobileMenuContent.displayName = "MobileMenu.Content";
const MobileMenuHeader = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuHeader2({ className, children, ...props }, ref) {
    return h(H.Head, { ...props, ref, className: cx("cherrie-mobile-menu__head", className) }, h(H.Slot, { part: "back", rank: 0, render: MobileMenuBack }), children == null ? children : h(H.Scope, { ranks: { "back": 0 } }, children));
  }
);
MobileMenuHeader.displayName = "MobileMenu.Header";
const MobileMenuTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuTitle2({ className, children, ...props }, ref) {
    return h(H.Title, { "as": "p", ...props, ref, className: cx("cherrie-mobile-menu__title", className) }, children);
  }
);
MobileMenuTitle.displayName = "MobileMenu.Title";
const MobileMenuCloseIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuCloseIcon2({ className, children, ...props }, ref) {
    return h(H.Close, { "type": "button", "aria-label": "메뉴 닫기", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", className) }, children === void 0 ? icon("x") : children);
  }
);
MobileMenuCloseIcon.displayName = "MobileMenu.CloseIcon";
const MobileMenuBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuBody2({ className, children, ...props }, ref) {
    return h(H.Body, { ...props, ref, className: cx("cherrie-mobile-menu__body", className) }, children);
  }
);
MobileMenuBody.displayName = "MobileMenu.Body";
const MobileMenuGroupLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuGroupLabel2({ as, className, children, ...props }, ref) {
    return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-mobile-menu__group-title", className) }, children);
  }
);
MobileMenuGroupLabel.displayName = "MobileMenu.GroupLabel";
const MobileMenuList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuList2({ as, className, children, ...props }, ref) {
    return h(as || "ul", { ...(as || "ul") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-mobile-menu__list", className) }, children);
  }
);
MobileMenuList.displayName = "MobileMenu.List";
const MobileMenuLink = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuLink2({ className, children, ...props }, ref) {
    return h(H.Link, { ...props, ref, className: cx("cherrie-mobile-menu__link", className) }, children);
  }
);
MobileMenuLink.displayName = "MobileMenu.Link";
const MobileMenuFooter = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuFooter2({ className, children, ...props }, ref) {
    return h(H.Footer, { ...props, ref, className: cx("cherrie-mobile-menu__foot", className) }, children);
  }
);
MobileMenuFooter.displayName = "MobileMenu.Footer";
const MobileMenuCancel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuCancel2({ className, children, ...props }, ref) {
    return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
MobileMenuCancel.displayName = "MobileMenu.Cancel";
const MobileMenuClose = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function MobileMenuClose2({ className, children, ...props }, ref) {
    return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
MobileMenuClose.displayName = "MobileMenu.Close";
export const MobileMenu = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·제어 값(open)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { alert?: boolean; variant?: string; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
  * @returns {React.ReactElement}
  */
  function MobileMenu2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Trigger: MobileMenuTrigger,
    Overlay: MobileMenuOverlay,
    Content: MobileMenuContent,
    Header: MobileMenuHeader,
    Title: MobileMenuTitle,
    CloseIcon: MobileMenuCloseIcon,
    Body: MobileMenuBody,
    GroupLabel: MobileMenuGroupLabel,
    List: MobileMenuList,
    Link: MobileMenuLink,
    Footer: MobileMenuFooter,
    Cancel: MobileMenuCancel,
    Close: MobileMenuClose,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
