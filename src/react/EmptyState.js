/* 생성물 — 고치지 않는다. 원천: src/partmap/empty-state.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** EmptyState 자신(section). 불러오기 실패는 tone="danger" + role="alert" */
const EmptyStateRoot = React.forwardRef(function EmptyStateRoot({ as, className, children, tone, density, ...props }, ref) {
  const tag = as || "section";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-empty", {"danger":"cherrie-empty--danger"}[tone], {"compact":"cherrie-empty--compact"}[density], className) }, children);
});
EmptyStateRoot.displayName = "EmptyState";

/** 부위(div) */
const EmptyStateMark = React.forwardRef(function EmptyStateMark({ as, className, children, art, wiggle, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-empty__mark", art && "cherrie-empty__mark--art", wiggle && "cherrie-empty__mark--wiggle", className) }, children);
});
EmptyStateMark.displayName = "EmptyState.Mark";

/** 부위(h3) */
const EmptyStateTitle = React.forwardRef(function EmptyStateTitle({ as, className, children, ...props }, ref) {
  const tag = as || "h3";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-empty__title", className) }, children);
});
EmptyStateTitle.displayName = "EmptyState.Title";

/** 부위(p) */
const EmptyStateText = React.forwardRef(function EmptyStateText({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-empty__text", className) }, children);
});
EmptyStateText.displayName = "EmptyState.Text";

/** 부위(div) */
const EmptyStateActions = React.forwardRef(function EmptyStateActions({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-empty__actions", className) }, children);
});
EmptyStateActions.displayName = "EmptyState.Actions";

export const EmptyState = Object.assign(EmptyStateRoot, {
  Mark: EmptyStateMark,
  Title: EmptyStateTitle,
  Text: EmptyStateText,
  Actions: EmptyStateActions
});
