/* 생성물 — 고치지 않는다. 원천: src/react/BottomSheet.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { bottomSheet as spec } from "../headless/core/bottom-sheet.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/bottom-sheet.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "bottom-sheet": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back" | "grabber">} */
  spec,
  { decorate: describe, displayName: "BottomSheet" }
);
const BottomSheetBack = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetBack2({ className, children, ...props }, ref) {
    return h(H.Back, { ...props, ref, className: cx(className) }, children);
  }
);
BottomSheetBack.displayName = "BottomSheet.Back";
const BottomSheetTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetTrigger2({ className, children, ...props }, ref) {
    return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
BottomSheetTrigger.displayName = "BottomSheet.Trigger";
const BottomSheetRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "adaptive" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetRoot2({ className, children, variant, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-bottom-sheet", { "adaptive": "cherrie-bottom-sheet--adaptive" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
BottomSheetRoot.displayName = "BottomSheet.Root";
const BottomSheetContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetContent2({ className, children, ...props }, ref) {
    return h(H.Panel, { "as": "section", ...props, ref, className: cx("cherrie-bottom-sheet__panel", className) }, h(H.Slot, { part: "back", rank: 1, render: BottomSheetBack }), children == null ? children : h(H.Scope, { ranks: { "back": 1 } }, children));
  }
);
BottomSheetContent.displayName = "BottomSheet.Content";
const BottomSheetGrabber = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetGrabber2({ className, children, ...props }, ref) {
    return h(H.Grabber, { "type": "button", ...props, ref, className: cx("cherrie-bottom-sheet__grabber", className) }, children);
  }
);
BottomSheetGrabber.displayName = "BottomSheet.Grabber";
const BottomSheetHeader = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetHeader2({ className, children, ...props }, ref) {
    return h(H.Head, { ...props, ref, className: cx("cherrie-bottom-sheet__head", className) }, h(H.Slot, { part: "back", rank: 0, render: BottomSheetBack }), children == null ? children : h(H.Scope, { ranks: { "back": 0 } }, children));
  }
);
BottomSheetHeader.displayName = "BottomSheet.Header";
const BottomSheetTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetTitle2({ className, children, ...props }, ref) {
    return h(H.Title, { ...props, ref, className: cx("cherrie-bottom-sheet__title", className) }, children);
  }
);
BottomSheetTitle.displayName = "BottomSheet.Title";
const BottomSheetCloseIcon = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetCloseIcon2({ className, children, ...props }, ref) {
    return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-bottom-sheet__close", className) }, children === void 0 ? icon("x") : children);
  }
);
BottomSheetCloseIcon.displayName = "BottomSheet.CloseIcon";
const BottomSheetBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetBody2({ className, children, ...props }, ref) {
    return h(H.Body, { ...props, ref, className: cx("cherrie-bottom-sheet__body", className) }, children);
  }
);
BottomSheetBody.displayName = "BottomSheet.Body";
const BottomSheetFooter = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetFooter2({ className, children, ...props }, ref) {
    return h(H.Footer, { ...props, ref, className: cx("cherrie-bottom-sheet__foot", className) }, children);
  }
);
BottomSheetFooter.displayName = "BottomSheet.Footer";
const BottomSheetCancel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetCancel2({ className, children, ...props }, ref) {
    return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
BottomSheetCancel.displayName = "BottomSheet.Cancel";
const BottomSheetClose = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function BottomSheetClose2({ className, children, ...props }, ref) {
    return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
BottomSheetClose.displayName = "BottomSheet.Close";
export const BottomSheet = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(alert, open, snap, dismissible, grabberLabel)·제어 값(open, snap)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { alert?: boolean; dismissible?: string; grabberLabel?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; snap?: string | null; defaultSnap?: string | null; onSnapChange?: (snap: string) => void }} props
  * @returns {React.ReactElement}
  */
  function BottomSheet2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Trigger: BottomSheetTrigger,
    Root: BottomSheetRoot,
    Content: BottomSheetContent,
    Grabber: BottomSheetGrabber,
    Header: BottomSheetHeader,
    Title: BottomSheetTitle,
    CloseIcon: BottomSheetCloseIcon,
    Body: BottomSheetBody,
    Footer: BottomSheetFooter,
    Cancel: BottomSheetCancel,
    Close: BottomSheetClose,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
