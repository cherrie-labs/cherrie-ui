/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Avatar.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const AvatarRoot = forwardPart(function AvatarRoot2({ as, className, children, size, more, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "span" && props["aria-label"] != null ? { "role": "img" } : {}, ...props, ref, className: cx("cherrie-avatar", { "sm": "cherrie-avatar--sm", "lg": "cherrie-avatar--lg", "xl": "cherrie-avatar--xl" }[size], more && "cherrie-avatar--more", className) }, children);
});
AvatarRoot.displayName = "Avatar";
const AvatarStatus = forwardPart(function AvatarStatus2({ as, className, children, status, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "img" }, ...props, ref, className: cx("cherrie-avatar__status", { "online": "cherrie-avatar__status--online", "away": "cherrie-avatar__status--away", "busy": "cherrie-avatar__status--busy" }[status], className) }, children);
});
AvatarStatus.displayName = "Avatar.Status";
const AvatarGroup = forwardPart(function AvatarGroup2({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "group" }, ...props, ref, className: cx("cherrie-avatar-stack", className) }, children);
});
AvatarGroup.displayName = "Avatar.Group";
export const Avatar = Object.assign(AvatarRoot, { Status: AvatarStatus, Group: AvatarGroup });
export { AvatarStatus, AvatarGroup };
