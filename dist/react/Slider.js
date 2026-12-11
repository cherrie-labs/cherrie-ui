/* 생성물 — 고치지 않는다. 원천: src/react/Slider.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { slider as spec } from "../headless/core/slider.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/slider.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "slider": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "input" | "output">} */
  spec,
  { decorate: describe, displayName: "Slider" }
);
const SliderRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SliderRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-slider", className) }, children);
  }
);
SliderRoot.displayName = "Slider.Root";
const SliderHeader = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SliderHeader2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-slider__head", className) }, children);
  }
);
SliderHeader.displayName = "Slider.Header";
const SliderLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SliderLabel2({ as, className, children, ...props }, ref) {
    return h(as || "label", { ...(as || "label") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-slider__label", className) }, children);
  }
);
SliderLabel.displayName = "Slider.Label";
const SliderValue = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SliderValue2({ className, children, ...props }, ref) {
    return h(H.Output, { ...props, ref, className: cx("cherrie-slider__value", className) }, children);
  }
);
SliderValue.displayName = "Slider.Value";
const SliderInput = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SliderInput2({ className, children, ...props }, ref) {
    return h(H.Input, { "type": "range", ...props, ref, className: cx("cherrie-slider__input", className) }, children);
  }
);
SliderInput.displayName = "Slider.Input";
const SliderScale = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function SliderScale2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-slider__scale", className) }, children);
  }
);
SliderScale.displayName = "Slider.Scale";
export const Slider = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(unit, format, value, min, max, step, disabled)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { unit?: string; format?: string; min?: string; max?: string; step?: string; disabled?: boolean; value?: number | null; defaultValue?: number | null; onValueChange?: (value: number) => void }} props
  * @returns {React.ReactElement}
  */
  function Slider2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: SliderRoot,
    Header: SliderHeader,
    Label: SliderLabel,
    Value: SliderValue,
    Input: SliderInput,
    Scale: SliderScale,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
