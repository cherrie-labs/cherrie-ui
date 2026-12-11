/* 생성물 — 고치지 않는다. 원천: src/react/ToggleButton.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { toggleButton as spec } from "../headless/core/toggle-button.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toggle-button.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "toggle-button": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root">} */
  spec,
  { decorate: describe, displayName: "ToggleButton" }
);
const ToggleButtonRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "outline", size?: "sm", iconOnly?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ToggleButtonRoot2({ className, children, variant, size, iconOnly, ...props }, ref) {
    return h(H.Root, { "type": "button", ...props, ref, className: cx("cherrie-toggle-button", { "outline": "cherrie-toggle-button--outline" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], { "sm": "cherrie-toggle-button--sm" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], iconOnly && "cherrie-toggle-button--icon", className) }, children);
  }
);
ToggleButtonRoot.displayName = "ToggleButton.Root";
export const ToggleButton = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(pressed, radio, disabled, managed)·제어 값(pressed)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { radio?: boolean; disabled?: boolean; managed?: boolean; pressed?: boolean; defaultPressed?: boolean; onPressedChange?: (pressed: boolean) => void }} props
  * @returns {React.ReactElement}
  */
  function ToggleButton2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: ToggleButtonRoot,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
