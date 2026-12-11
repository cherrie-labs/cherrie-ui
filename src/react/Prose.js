/* 생성물 — 고치지 않는다. 원천: src/partmap/prose.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Prose 자신(div). 마크다운이 바꾼 HTML 이나 글 덩어리를 읽는 글 스타일로 감싼다 */
const ProseRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | undefined, nested?: boolean | undefined, raw?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ProseRoot({ as, className, children, size, nested, raw, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-prose", {"sm":"cherrie-prose--sm"}[/** @type {NonNullable<typeof size>} */ (size)], nested && "cherrie-prose--nested", raw && "cherrie-prose--raw", className) }, children);
});
ProseRoot.displayName = "Prose";

/** 부위(a) */
const ProseAnchor = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ProseAnchor({ as, className, children, ...props }, ref) {
  const tag = as || "a";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-prose__anchor", className) }, children);
});
ProseAnchor.displayName = "Prose.Anchor";

/** 부위(span). 따옴표 제목을 요소 뒤 「(설명)」 글자로 붙인다 */
const ProseTitleNote = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ProseTitleNote({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-prose__title-note", className) }, children);
});
ProseTitleNote.displayName = "Prose.TitleNote";

/** 부위(div) */
const ProseScroll = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ProseScroll({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-prose__scroll", className) }, children);
});
ProseScroll.displayName = "Prose.Scroll";

export const Prose = Object.assign(ProseRoot, {
  Anchor: ProseAnchor,
  TitleNote: ProseTitleNote,
  Scroll: ProseScroll
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Prose.Anchor>) 대신 이 이름을 가져다 쓴다
export { ProseAnchor, ProseTitleNote, ProseScroll };
