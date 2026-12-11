/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Link.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const LinkRoot = forwardPart(function LinkRoot2({ as, className, children, tone, more, external, ...props }, ref) {
  const tag = as || "a";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-link", { "subtle": "cherrie-link--subtle" }[tone], more && "cherrie-link--more", external && "cherrie-link--external", className) }, children);
});
LinkRoot.displayName = "Link";
const LinkExternalMark = forwardPart(function LinkExternalMark2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-link__ext", className) }, children);
});
LinkExternalMark.displayName = "Link.ExternalMark";
export const Link = Object.assign(LinkRoot, { ExternalMark: LinkExternalMark });
export { LinkExternalMark };
