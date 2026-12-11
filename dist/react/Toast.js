/* 생성물 — 고치지 않는다. 원천: src/react/Toast.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { toast as spec } from "../headless/core/toast.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toast.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toast": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "trigger" | "status" | "alert">} */
  spec,
  { decorate: describe, displayName: "Toast" }
);
const ToastStatusList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToastStatusList2({ className, children, ...props }, ref) {
    return h(H.Status, { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
  }
);
ToastStatusList.displayName = "Toast.StatusList";
const ToastAlertList = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToastAlertList2({ className, children, ...props }, ref) {
    return h(H.Alert, { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
  }
);
ToastAlertList.displayName = "Toast.AlertList";
const ToastRegion = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToastRegion2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-toast-region", className) }, children, h(ToastStatusList), h(ToastAlertList));
  }
);
ToastRegion.displayName = "Toast.Region";
const ToastTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToastTrigger2({ className, children, ...props }, ref) {
    return h(H.Trigger, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
ToastTrigger.displayName = "Toast.Trigger";
export const Toast = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & {  }} props
  * @returns {React.ReactElement}
  */
  function Toast2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Region: ToastRegion,
    Trigger: ToastTrigger,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
