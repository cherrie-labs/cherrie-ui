/* 생성물 — 고치지 않는다. 원천: src/react/Timestamp.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { timestamp as spec } from "../headless/core/timestamp.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/timestamp.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "timestamp": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root">} */
  spec,
  { decorate: describe, displayName: "Timestamp" }
);
const TimestampRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { size?: "body" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TimestampRoot2({ className, children, size, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-timestamp", { "body": "cherrie-timestamp--body" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], className) }, children);
  }
);
TimestampRoot.displayName = "Timestamp.Root";
export const Timestamp = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(datetime, format, now)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { datetime?: string; format?: string; now?: Date | string }} props
  * @returns {React.ReactElement}
  */
  function Timestamp2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: TimestampRoot,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
