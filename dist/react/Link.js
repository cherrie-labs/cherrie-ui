/* 생성물 — 고치지 않는다. 원천: src/react/Link.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const LinkRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "subtle", more?: boolean, external?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function LinkRoot2({ as, className, children, tone, more, external, ...props }, ref) {
    const tag = as || "a";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-link", { "subtle": "cherrie-link--subtle" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], more && "cherrie-link--more", external && "cherrie-link--external", className) }, children);
  }
);
LinkRoot.displayName = "Link";
const LinkExternalMark = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function LinkExternalMark2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-link__ext", className) }, children);
  }
);
LinkExternalMark.displayName = "Link.ExternalMark";
export const Link = Object.assign(LinkRoot, {
  ExternalMark: LinkExternalMark
});
