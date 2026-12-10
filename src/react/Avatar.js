/* 생성물 — 고치지 않는다. 원천: src/partmap/avatar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx } from "./shared.js";

const h = React.createElement;

/** Avatar 자신(span). 글자 아바타는 aria-label 이 있을 때만 role=img 가 붙는다. 꾸밈이면 aria-hidden="true" 를 단다 */
const AvatarRoot = React.forwardRef(function AvatarRoot({ as, className, children, size, more, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "span" && props["aria-label"] != null ? { "role": "img" } : {}), ...props, ref, className: cx("cherrie-avatar", {"sm":"cherrie-avatar--sm","lg":"cherrie-avatar--lg","xl":"cherrie-avatar--xl"}[size], more && "cherrie-avatar--more", className) }, children);
});
AvatarRoot.displayName = "Avatar";

/** 부위(span) */
const AvatarStatus = React.forwardRef(function AvatarStatus({ as, className, children, status, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "img" }, ...props, ref, className: cx("cherrie-avatar__status", {"online":"cherrie-avatar__status--online","away":"cherrie-avatar__status--away","busy":"cherrie-avatar__status--busy"}[status], className) }, children);
});
AvatarStatus.displayName = "Avatar.Status";

/** 부위(div) */
const AvatarGroup = React.forwardRef(function AvatarGroup({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "role": "group" }, ...props, ref, className: cx("cherrie-avatar-stack", className) }, children);
});
AvatarGroup.displayName = "Avatar.Group";

export const Avatar = Object.assign(AvatarRoot, {
  Status: AvatarStatus,
  Group: AvatarGroup
});
