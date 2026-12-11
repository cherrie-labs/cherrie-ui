/* 생성물 — 고치지 않는다. 원천: src/partmap/link.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Link 자신(a). 바깥 링크는 external + target="_blank" rel="noopener" */
const LinkRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "subtle" | undefined, more?: boolean | undefined, external?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function LinkRoot({ as, className, children, tone, more, external, ...props }, ref) {
  const tag = as || "a";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-link", {"subtle":"cherrie-link--subtle"}[/** @type {NonNullable<typeof tone>} */ (tone)], more && "cherrie-link--more", external && "cherrie-link--external", className) }, children);
});
LinkRoot.displayName = "Link";

/** 부위(span) */
const LinkExternalMark = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function LinkExternalMark({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-link__ext", className) }, children);
});
LinkExternalMark.displayName = "Link.ExternalMark";

export const Link = Object.assign(LinkRoot, {
  ExternalMark: LinkExternalMark
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Link.ExternalMark>) 대신 이 이름을 가져다 쓴다
export { LinkExternalMark };
