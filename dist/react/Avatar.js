/* 생성물 — 고치지 않는다. 원천: src/react/Avatar.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const AvatarRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" | "xl", more?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AvatarRoot2({ as, className, children, size, more, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "span" && /** @type {Record<string, unknown>} */
    props["aria-label"] != null ? { "role": "img" } : {}, ...props, ref, className: cx("cherrie-avatar", { "sm": "cherrie-avatar--sm", "lg": "cherrie-avatar--lg", "xl": "cherrie-avatar--xl" }[
      /** @type {NonNullable<typeof size>} */
      size
    ], more && "cherrie-avatar--more", className) }, children);
  }
);
AvatarRoot.displayName = "Avatar";
const AvatarStatus = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { status?: "online" | "away" | "busy" }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AvatarStatus2({ as, className, children, status, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "img" }, ...props, ref, className: cx("cherrie-avatar__status", { "online": "cherrie-avatar__status--online", "away": "cherrie-avatar__status--away", "busy": "cherrie-avatar__status--busy" }[
      /** @type {NonNullable<typeof status>} */
      status
    ], className) }, children);
  }
);
AvatarStatus.displayName = "Avatar.Status";
const AvatarGroup = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function AvatarGroup2({ as, className, children, ...props }, ref) {
    const tag = as || "div";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "role": "group" }, ...props, ref, className: cx("cherrie-avatar-stack", className) }, children);
  }
);
AvatarGroup.displayName = "Avatar.Group";
export const Avatar = Object.assign(AvatarRoot, {
  Status: AvatarStatus,
  Group: AvatarGroup
});
