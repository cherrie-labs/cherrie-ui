/* 생성물 — 고치지 않는다. 원천: src/react/Checkbox.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const CheckboxRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function CheckboxRoot2({ as, className, children, ...props }, ref) {
    const tag = as || "label";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-check", className) }, children);
  }
);
CheckboxRoot.displayName = "Checkbox";
const CheckboxInput = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function CheckboxInput2({ as, className, children, ...props }, ref) {
    const tag = as || "input";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "input" ? { "type": "checkbox" } : {}, ...props, ref, className: cx(className) });
  }
);
CheckboxInput.displayName = "Checkbox.Input";
const CheckboxBox = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function CheckboxBox2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-check__box", className) }, children);
  }
);
CheckboxBox.displayName = "Checkbox.Box";
const CheckboxTick = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function CheckboxTick2({ as, className, children, ...props }, ref) {
    const tag = as || "svg";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "strokeWidth": "2", "strokeLinecap": "round", "strokeLinejoin": "round", "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-check__tick", className) }, children);
  }
);
CheckboxTick.displayName = "Checkbox.Tick";
const CheckboxDash = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function CheckboxDash2({ as, className, children, ...props }, ref) {
    const tag = as || "svg";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "viewBox": "0 0 24 24", "fill": "none", "stroke": "currentColor", "strokeWidth": "2", "strokeLinecap": "round", "strokeLinejoin": "round", "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-check__dash", className) }, children);
  }
);
CheckboxDash.displayName = "Checkbox.Dash";
const CheckboxText = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function CheckboxText2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-check__text", className) }, children);
  }
);
CheckboxText.displayName = "Checkbox.Text";
const CheckboxDescription = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function CheckboxDescription2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-check__desc", className) }, children);
  }
);
CheckboxDescription.displayName = "Checkbox.Description";
export const Checkbox = Object.assign(CheckboxRoot, {
  Input: CheckboxInput,
  Box: CheckboxBox,
  Tick: CheckboxTick,
  Dash: CheckboxDash,
  Text: CheckboxText,
  Description: CheckboxDescription
});
