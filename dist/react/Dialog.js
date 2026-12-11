/* 생성물 — 고치지 않는다. 원천: src/react/Dialog.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { dialog as spec } from "../headless/core/dialog.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/dialog.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "dialog": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back">} */
  spec,
  { decorate: describe, displayName: "Dialog" }
);
const DialogBack = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogBack2({ className, children, ...props }, ref) {
    return h(H.Back, { ...props, ref, className: cx(className) }, children);
  }
);
DialogBack.displayName = "Dialog.Back";
const DialogTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogTrigger2({ className, children, ...props }, ref) {
    return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
DialogTrigger.displayName = "Dialog.Trigger";
const DialogOverlay = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogOverlay2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-overlay", className) }, children);
  }
);
DialogOverlay.displayName = "Dialog.Overlay";
const DialogContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { size?: "lg" | "full" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogContent2({ className, children, size, ...props }, ref) {
    return h(H.Panel, { ...props, ref, className: cx("cherrie-dialog", { "lg": "cherrie-dialog--lg", "full": "cherrie-dialog--full" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) }, h(H.Slot, { part: "back", rank: 1, render: DialogBack }), children == null ? children : h(H.Scope, { ranks: { "back": 1 } }, children));
  }
);
DialogContent.displayName = "Dialog.Content";
const DialogHeader = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogHeader2({ className, children, ...props }, ref) {
    return h(H.Head, { ...props, ref, className: cx("cherrie-dialog__head", className) }, h(H.Slot, { part: "back", rank: 0, render: DialogBack }), children == null ? children : h(H.Scope, { ranks: { "back": 0 } }, children));
  }
);
DialogHeader.displayName = "Dialog.Header";
const DialogTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogTitle2({ className, children, ...props }, ref) {
    return h(H.Title, { ...props, ref, className: cx("cherrie-dialog__title", className) }, children);
  }
);
DialogTitle.displayName = "Dialog.Title";
const DialogTools = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogTools2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-dialog__tools", className) }, children);
  }
);
DialogTools.displayName = "Dialog.Tools";
const DialogCloseIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogCloseIcon2({ className, children, ...props }, ref) {
    return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-dialog__close", className) }, children === void 0 ? icon("x") : children);
  }
);
DialogCloseIcon.displayName = "Dialog.CloseIcon";
const DialogBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogBody2({ className, children, ...props }, ref) {
    return h(H.Body, { ...props, ref, className: cx("cherrie-dialog__body", className) }, children);
  }
);
DialogBody.displayName = "Dialog.Body";
const DialogFooter = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogFooter2({ className, children, ...props }, ref) {
    return h(H.Footer, { ...props, ref, className: cx("cherrie-dialog__foot", className) }, children);
  }
);
DialogFooter.displayName = "Dialog.Footer";
const DialogCancel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogCancel2({ className, children, ...props }, ref) {
    return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
DialogCancel.displayName = "Dialog.Cancel";
const DialogClose = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function DialogClose2({ className, children, ...props }, ref) {
    return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
DialogClose.displayName = "Dialog.Close";
export const Dialog = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·제어 값(open)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { alert?: boolean; variant?: string; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
  * @returns {React.ReactElement}
  */
  function Dialog2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Trigger: DialogTrigger,
    Overlay: DialogOverlay,
    Content: DialogContent,
    Header: DialogHeader,
    Title: DialogTitle,
    Tools: DialogTools,
    CloseIcon: DialogCloseIcon,
    Body: DialogBody,
    Footer: DialogFooter,
    Cancel: DialogCancel,
    Close: DialogClose,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
