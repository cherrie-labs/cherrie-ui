/* 생성물 — 고치지 않는다. 원천: src/react/ScrollArea.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { scrollArea as spec } from "../headless/core/scroll-area.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/scroll-area.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "scroll-area": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root">} */
  spec,
  { decorate: describe, displayName: "ScrollArea" }
);
const ScrollAreaRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { orientation?: "horizontal" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ScrollAreaRoot2({ className, children, orientation, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-scroll-area", { "horizontal": "cherrie-scroll-area--horizontal" }[
      /** @type {NonNullable<typeof orientation>} */
      orientation
    ], className) }, children);
  }
);
ScrollAreaRoot.displayName = "ScrollArea.Root";
export const ScrollArea = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(tabindex)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { tabindex?: string }} props
  * @returns {React.ReactElement}
  */
  function ScrollArea2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: ScrollAreaRoot,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
