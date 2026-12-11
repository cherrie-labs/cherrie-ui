/* 생성물 — 고치지 않는다. 원천: src/react/SegmentedControl.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { segmented as spec } from "../headless/core/segmented.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/segmented.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "segmented": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "thumb" | "item" | "input">} */
  spec,
  { decorate: describe, displayName: "SegmentedControl" }
);
const SegmentedControlIndicator = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SegmentedControlIndicator2({ className, children, ...props }, ref) {
    return h(H.Thumb, { ...props, ref, className: cx("cherrie-segmented__thumb", className) }, children);
  }
);
SegmentedControlIndicator.displayName = "SegmentedControl.Indicator";
const SegmentedControlRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm", block?: boolean, onSunken?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SegmentedControlRoot2({ className, children, size, block, onSunken, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-segmented", { "sm": "cherrie-segmented--sm" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], block && "cherrie-segmented--block", onSunken && "cherrie-segmented--on-sunken", className) }, h(SegmentedControlIndicator), children);
  }
);
SegmentedControlRoot.displayName = "SegmentedControl.Root";
const SegmentedControlItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { iconOnly?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SegmentedControlItem2({ className, children, iconOnly, ...props }, ref) {
    return h(H.Item, { ...props, ref, className: cx("cherrie-segmented__item", iconOnly && "cherrie-segmented__item--icon", className) }, children);
  }
);
SegmentedControlItem.displayName = "SegmentedControl.Item";
const SegmentedControlInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SegmentedControlInput2({ className, children, ...props }, ref) {
    return h(H.Input, { "type": "radio", ...props, ref, className: cx("cherrie-segmented__input", className) }, children);
  }
);
SegmentedControlInput.displayName = "SegmentedControl.Input";
export const SegmentedControl = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function SegmentedControl2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: SegmentedControlRoot,
    Item: SegmentedControlItem,
    Input: SegmentedControlInput,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
