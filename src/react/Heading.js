/* 생성물 — 고치지 않는다. 원천: src/partmap/heading.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Heading 자신(h2). 글자 크기는 size, 문서 개요 단계는 as("h1" …)로 정한다 */
const HeadingRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "1" | 1 | "2" | 2 | "3" | 3 | "4" | 4 | "display" | "display-lg" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HeadingRoot({ as, className, children, size, ...props }, ref) {
  const tag = as || "h2";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-heading", {"1":"cherrie-heading--1","2":"cherrie-heading--2","3":"cherrie-heading--3","4":"cherrie-heading--4","display":"cherrie-heading--display","display-lg":"cherrie-heading--display-lg"}[/** @type {NonNullable<typeof size>} */ (size)], className) }, children);
});
HeadingRoot.displayName = "Heading";

/** 부위(p) */
const HeadingEyebrow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HeadingEyebrow({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-heading__eyebrow", className) }, children);
});
HeadingEyebrow.displayName = "Heading.Eyebrow";

/** 부위(p) */
const HeadingDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HeadingDescription({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-heading__desc", className) }, children);
});
HeadingDescription.displayName = "Heading.Description";

/** 부위(div) */
const HeadingGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HeadingGroup({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-heading-group", className) }, children);
});
HeadingGroup.displayName = "Heading.Group";

/** 부위(div) */
const HeadingRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HeadingRow({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-heading-row", className) }, children);
});
HeadingRow.displayName = "Heading.Row";

/** 부위(div) */
const HeadingActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HeadingActions({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-heading-row__actions", className) }, children);
});
HeadingActions.displayName = "Heading.Actions";

export const Heading = Object.assign(HeadingRoot, {
  Eyebrow: HeadingEyebrow,
  Description: HeadingDescription,
  Group: HeadingGroup,
  Row: HeadingRow,
  Actions: HeadingActions
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Heading.Eyebrow>) 대신 이 이름을 가져다 쓴다
export { HeadingEyebrow, HeadingDescription, HeadingGroup, HeadingRow, HeadingActions };
