/* 생성물 — 고치지 않는다. 원천: src/react/Tooltip.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { tooltip as spec } from "../headless/core/tooltip.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tooltip.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tooltip": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "tip" | "trigger">} */
  spec,
  { decorate: describe, displayName: "Tooltip" }
);
const TooltipAnchor = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TooltipAnchor2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-tooltip-anchor", className) }, children);
  }
);
TooltipAnchor.displayName = "Tooltip.Anchor";
const TooltipTrigger = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TooltipTrigger2({ className, children, ...props }, ref) {
    return h(H.Trigger, { "type": "button", ...props, ref, className: cx(className) }, children);
  }
);
TooltipTrigger.displayName = "Tooltip.Trigger";
const TooltipContent = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TooltipContent2({ className, children, ...props }, ref) {
    return h(H.Tip, { ...props, ref, className: cx("cherrie-tooltip", className) }, children);
  }
);
TooltipContent.displayName = "Tooltip.Content";
export const Tooltip = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(side, align, describedby)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { side?: string; align?: string; describedby?: string }} props
  * @returns {React.ReactElement}
  */
  function Tooltip2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Anchor: TooltipAnchor,
    Trigger: TooltipTrigger,
    Content: TooltipContent,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
