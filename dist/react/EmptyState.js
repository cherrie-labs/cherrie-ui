/* 생성물 — 고치지 않는다. 원천: src/react/EmptyState.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const EmptyStateRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "danger", density?: "compact" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function EmptyStateRoot2({ as, className, children, tone, density, ...props }, ref) {
    const tag = as || "section";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-empty", { "danger": "cherrie-empty--danger" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], { "compact": "cherrie-empty--compact" }[
      /** @type {NonNullable<typeof density>} */
      density
    ], className) }, children);
  }
);
EmptyStateRoot.displayName = "EmptyState";
const EmptyStateMark = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { art?: boolean, wiggle?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function EmptyStateMark2({ as, className, children, art, wiggle, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-empty__mark", art && "cherrie-empty__mark--art", wiggle && "cherrie-empty__mark--wiggle", className) }, children);
  }
);
EmptyStateMark.displayName = "EmptyState.Mark";
const EmptyStateTitle = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function EmptyStateTitle2({ as, className, children, ...props }, ref) {
    const tag = as || "h3";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-empty__title", className) }, children);
  }
);
EmptyStateTitle.displayName = "EmptyState.Title";
const EmptyStateText = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function EmptyStateText2({ as, className, children, ...props }, ref) {
    const tag = as || "p";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-empty__text", className) }, children);
  }
);
EmptyStateText.displayName = "EmptyState.Text";
const EmptyStateActions = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function EmptyStateActions2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-empty__actions", className) }, children);
  }
);
EmptyStateActions.displayName = "EmptyState.Actions";
export const EmptyState = Object.assign(EmptyStateRoot, {
  Mark: EmptyStateMark,
  Title: EmptyStateTitle,
  Text: EmptyStateText,
  Actions: EmptyStateActions
});
