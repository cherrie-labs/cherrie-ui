/* 생성물 — 고치지 않는다. 원천: src/react/Prose.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const ProseRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm", nested?: boolean, raw?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProseRoot2({ as, className, children, size, nested, raw, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-prose", { "sm": "cherrie-prose--sm" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], nested && "cherrie-prose--nested", raw && "cherrie-prose--raw", className) }, children);
  }
);
ProseRoot.displayName = "Prose";
const ProseAnchor = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProseAnchor2({ as, className, children, ...props }, ref) {
    const tag = as || "a";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-prose__anchor", className) }, children);
  }
);
ProseAnchor.displayName = "Prose.Anchor";
const ProseTitleNote = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProseTitleNote2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-prose__title-note", className) }, children);
  }
);
ProseTitleNote.displayName = "Prose.TitleNote";
const ProseScroll = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function ProseScroll2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-prose__scroll", className) }, children);
  }
);
ProseScroll.displayName = "Prose.Scroll";
export const Prose = Object.assign(ProseRoot, {
  Anchor: ProseAnchor,
  TitleNote: ProseTitleNote,
  Scroll: ProseScroll
});
