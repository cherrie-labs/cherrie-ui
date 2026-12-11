/* 생성물 — 고치지 않는다. 원천: src/react/Stat.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { stat as spec } from "../headless/core/stat.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/stat.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "stat": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root">} */
  spec,
  { decorate: describe, displayName: "Stat" }
);
const StatGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "joined" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatGroup2({ as, className, children, variant, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat-group", { "joined": "cherrie-stat-group--joined" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
StatGroup.displayName = "Stat.Group";
const StatItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { interactive?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatItem2({ as, className, children, interactive, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat", interactive && "cherrie-stat--interactive", className) }, children);
  }
);
StatItem.displayName = "Stat.Item";
const StatLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatLabel2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__label", className) }, children);
  }
);
StatLabel.displayName = "Stat.Label";
const StatValue = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatValue2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__value", className) }, children);
  }
);
StatValue.displayName = "Stat.Value";
const StatNumber = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatNumber2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-stat__number", className) }, children);
  }
);
StatNumber.displayName = "Stat.Number";
const StatUnit = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatUnit2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__unit", className) }, children);
  }
);
StatUnit.displayName = "Stat.Unit";
const StatDelta = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "success" | "danger" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatDelta2({ as, className, children, tone, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__delta", { "success": "cherrie-stat__delta--success", "danger": "cherrie-stat__delta--danger" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
StatDelta.displayName = "Stat.Delta";
const StatVs = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatVs2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__vs", className) }, children);
  }
);
StatVs.displayName = "Stat.Vs";
const StatSpark = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function StatSpark2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-stat__spark", className) }, children);
  }
);
StatSpark.displayName = "Stat.Spark";
export const Stat = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(text, format, decimals, locale)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { text?: string; format?: string; decimals?: string; locale?: string }} props
  * @returns {React.ReactElement}
  */
  function Stat2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Group: StatGroup,
    Item: StatItem,
    Label: StatLabel,
    Value: StatValue,
    Number: StatNumber,
    Unit: StatUnit,
    Delta: StatDelta,
    Vs: StatVs,
    Spark: StatSpark,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
