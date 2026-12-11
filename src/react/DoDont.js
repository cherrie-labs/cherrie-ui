/* 생성물 — 고치지 않는다. 원천: src/partmap/do-dont.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** DoDont 자신(div). 목록으로 쓰면 as="ul" */
const DoDontRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontRoot({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont", className) }, children);
});
DoDontRoot.displayName = "DoDont";

/** 부위(figure). --do 는 표시 클래스(CSS 규칙 없음, 기본이 하기) */
const DoDontItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { verdict?: "do" | "dont" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontItem({ as, className, children, verdict, ...props }, ref) {
  const tag = as || "figure";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont__item", {"do":"cherrie-do-dont__item--do","dont":"cherrie-do-dont__item--dont"}[/** @type {NonNullable<typeof verdict>} */ (verdict)], className) }, children);
});
DoDontItem.displayName = "DoDont.Item";

/** 부위(div) */
const DoDontExample = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontExample({ as, className, children, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont__example", className) }, children);
});
DoDontExample.displayName = "DoDont.Example";

/** 부위(figcaption) */
const DoDontBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontBody({ as, className, children, ...props }, ref) {
  const tag = as || "figcaption";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont__body", className) }, children);
});
DoDontBody.displayName = "DoDont.Body";

/** 부위(p) */
const DoDontVerdict = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontVerdict({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont__verdict", className) }, children);
});
DoDontVerdict.displayName = "DoDont.Verdict";

/** 부위(p) */
const DoDontText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontText({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont__text", className) }, children);
});
DoDontText.displayName = "DoDont.Text";

/** 부위(ul) */
const DoDontList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontList({ as, className, children, ...props }, ref) {
  const tag = as || "ul";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont__list", className) }, children);
});
DoDontList.displayName = "DoDont.List";

/** 부위(p) */
const DoDontContext = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DoDontContext({ as, className, children, ...props }, ref) {
  const tag = as || "p";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-do-dont__context", className) }, children);
});
DoDontContext.displayName = "DoDont.Context";

export const DoDont = Object.assign(DoDontRoot, {
  Item: DoDontItem,
  Example: DoDontExample,
  Body: DoDontBody,
  Verdict: DoDontVerdict,
  Text: DoDontText,
  List: DoDontList,
  Context: DoDontContext
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<DoDont.Item>) 대신 이 이름을 가져다 쓴다
export { DoDontItem, DoDontExample, DoDontBody, DoDontVerdict, DoDontText, DoDontList, DoDontContext };
