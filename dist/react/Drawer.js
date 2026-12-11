/* 생성물 — 고치지 않는다. 원천: src/react/Drawer.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { drawer as spec } from "../headless/core/dialog.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/drawer.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "drawer": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back">} */
  spec,
  { decorate: describe, displayName: "Drawer" }
);
const DrawerBack = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerBack2({ className, children, ...props }, ref) {
    return h(H.Back, { ...props, ref, className: cx("cherrie-drawer__back", className) }, children);
  }
);
DrawerBack.displayName = "Drawer.Back";
const DrawerTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerTrigger2({ className, children, ...props }, ref) {
    return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
DrawerTrigger.displayName = "Drawer.Trigger";
const DrawerOverlay = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerOverlay2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-overlay", "cherrie-overlay--drawer", className) }, children);
  }
);
DrawerOverlay.displayName = "Drawer.Overlay";
const DrawerContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { side?: "left" | "bottom" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerContent2({ className, children, side, ...props }, ref) {
    return h(H.Panel, { "as": "section", ...props, ref, className: cx("cherrie-drawer", { "left": "cherrie-drawer--left", "bottom": "cherrie-drawer--bottom" }[
      /** @type {NonNullable<typeof side>} */
      side
    ], className) }, h(H.Slot, { part: "back", rank: 1, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: { "back": 1 } }, children));
  }
);
DrawerContent.displayName = "Drawer.Content";
const DrawerHeader = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerHeader2({ className, children, ...props }, ref) {
    return h(H.Head, { ...props, ref, className: cx("cherrie-drawer__head", className) }, h(H.Slot, { part: "back", rank: 0, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: { "back": 0 } }, children));
  }
);
DrawerHeader.displayName = "Drawer.Header";
const DrawerTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerTitle2({ className, children, ...props }, ref) {
    return h(H.Title, { ...props, ref, className: cx("cherrie-drawer__title", className) }, children);
  }
);
DrawerTitle.displayName = "Drawer.Title";
const DrawerCloseIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerCloseIcon2({ className, children, ...props }, ref) {
    return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-drawer__close", className) }, children === void 0 ? icon("x") : children);
  }
);
DrawerCloseIcon.displayName = "Drawer.CloseIcon";
const DrawerBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerBody2({ className, children, ...props }, ref) {
    return h(H.Body, { ...props, ref, className: cx("cherrie-drawer__body", className) }, children);
  }
);
DrawerBody.displayName = "Drawer.Body";
const DrawerFooter = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerFooter2({ className, children, ...props }, ref) {
    return h(H.Footer, { ...props, ref, className: cx("cherrie-drawer__foot", className) }, children);
  }
);
DrawerFooter.displayName = "Drawer.Footer";
const DrawerCancel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerCancel2({ className, children, ...props }, ref) {
    return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
DrawerCancel.displayName = "Drawer.Cancel";
const DrawerClose = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DrawerClose2({ className, children, ...props }, ref) {
    return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
DrawerClose.displayName = "Drawer.Close";
export const Drawer = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·제어 값(open)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { alert?: boolean; variant?: string; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
  * @returns {React.ReactElement}
  */
  function Drawer2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Trigger: DrawerTrigger,
    Overlay: DrawerOverlay,
    Content: DrawerContent,
    Header: DrawerHeader,
    Title: DrawerTitle,
    CloseIcon: DrawerCloseIcon,
    Body: DrawerBody,
    Footer: DrawerFooter,
    Cancel: DrawerCancel,
    Close: DrawerClose,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
