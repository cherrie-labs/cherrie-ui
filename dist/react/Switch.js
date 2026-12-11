/* 생성물 — 고치지 않는다. 원천: src/react/Switch.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SwitchRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SwitchRoot2({ as, className, children, ...props }, ref) {
    const tag = as || "label";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-switch", className) }, children);
  }
);
SwitchRoot.displayName = "Switch";
const SwitchInput = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SwitchInput2({ as, className, children, ...props }, ref) {
    const tag = as || "input";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "input" ? { "type": "checkbox" } : {}, ...{ "role": "switch" }, ...props, ref, className: cx(className) });
  }
);
SwitchInput.displayName = "Switch.Input";
const SwitchTrack = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SwitchTrack2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-switch__track", className) }, children);
  }
);
SwitchTrack.displayName = "Switch.Track";
export const Switch = Object.assign(SwitchRoot, {
  Input: SwitchInput,
  Track: SwitchTrack
});
