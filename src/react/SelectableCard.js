/* 생성물 — 고치지 않는다. 원천: src/partmap/selectable-card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** SelectableCard 자신(label). 안에 SelectableCard.Input(라디오·체크박스)을 둔다 */
const SelectableCardRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { check?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardRoot({ as, className, children, check, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-selectable-card", check && "cherrie-selectable-card--check", className) }, children);
});
SelectableCardRoot.displayName = "SelectableCard";

/** 부위(ul). 카드 안 짧은 목록 */
const SelectableCardList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardList({ as, className, children, ...props }, ref) {
  const tag = as || "ul";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-selectable-card__list", className) }, children);
});
SelectableCardList.displayName = "SelectableCard.List";

/** 부위(input). 기본은 라디오. 체크박스 카드는 type="checkbox" */
const SelectableCardInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardInput({ as, className, children, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...(tag === "input" ? { "type": "radio" } : {}), ...props, ref, className: cx("cherrie-selectable-card__input", className) });
});
SelectableCardInput.displayName = "SelectableCard.Input";

/** 부위(span) */
const SelectableCardBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardBody({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-selectable-card__body", className) }, children);
});
SelectableCardBody.displayName = "SelectableCard.Body";

/** 부위(span) */
const SelectableCardHeader = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardHeader({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-selectable-card__head", className) }, children);
});
SelectableCardHeader.displayName = "SelectableCard.Header";

/** 부위(span) */
const SelectableCardPrice = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardPrice({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-selectable-card__price", className) }, children);
});
SelectableCardPrice.displayName = "SelectableCard.Price";

/** 부위(span) */
const SelectableCardDescription = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardDescription({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-selectable-card__desc", className) }, children);
});
SelectableCardDescription.displayName = "SelectableCard.Description";

/** 부위(span) */
const SelectableCardMark = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardMark({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-selectable-card__mark", className) }, children);
});
SelectableCardMark.displayName = "SelectableCard.Mark";

/** 부위(fieldset) */
const SelectableCardGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectableCardGroup({ as, className, children, ...props }, ref) {
  const tag = as || "fieldset";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-selectable-card-group", className) }, children);
});
SelectableCardGroup.displayName = "SelectableCard.Group";

export const SelectableCard = Object.assign(SelectableCardRoot, {
  List: SelectableCardList,
  Input: SelectableCardInput,
  Body: SelectableCardBody,
  Header: SelectableCardHeader,
  Price: SelectableCardPrice,
  Description: SelectableCardDescription,
  Mark: SelectableCardMark,
  Group: SelectableCardGroup
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<SelectableCard.List>) 대신 이 이름을 가져다 쓴다
export { SelectableCardList, SelectableCardInput, SelectableCardBody, SelectableCardHeader, SelectableCardPrice, SelectableCardDescription, SelectableCardMark, SelectableCardGroup };
