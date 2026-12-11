/* 생성물 — 고치지 않는다. 원천: src/react/DoDont.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const DoDontRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontRoot2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont", className) }, children);
  }
);
DoDontRoot.displayName = "DoDont";
const DoDontItem = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { verdict?: "do" | "dont" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontItem2({ as, className, children, verdict, ...props }, ref) {
    const tag = as || "figure";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont__item", { "do": "cherrie-do-dont__item--do", "dont": "cherrie-do-dont__item--dont" }[
      /** @type {NonNullable<typeof verdict>} */
      verdict
    ], className) }, children);
  }
);
DoDontItem.displayName = "DoDont.Item";
const DoDontExample = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontExample2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont__example", className) }, children);
  }
);
DoDontExample.displayName = "DoDont.Example";
const DoDontBody = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontBody2({ as, className, children, ...props }, ref) {
    const tag = as || "figcaption";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont__body", className) }, children);
  }
);
DoDontBody.displayName = "DoDont.Body";
const DoDontVerdict = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontVerdict2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont__verdict", className) }, children);
  }
);
DoDontVerdict.displayName = "DoDont.Verdict";
const DoDontText = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontText2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont__text", className) }, children);
  }
);
DoDontText.displayName = "DoDont.Text";
const DoDontList = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontList2({ as, className, children, ...props }, ref) {
    const tag = as || "ul";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont__list", className) }, children);
  }
);
DoDontList.displayName = "DoDont.List";
const DoDontContext = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function DoDontContext2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-do-dont__context", className) }, children);
  }
);
DoDontContext.displayName = "DoDont.Context";
export const DoDont = Object.assign(DoDontRoot, {
  Item: DoDontItem,
  Example: DoDontExample,
  Body: DoDontBody,
  Verdict: DoDontVerdict,
  Text: DoDontText,
  List: DoDontList,
  Context: DoDontContext
});
