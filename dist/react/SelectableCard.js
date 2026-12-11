/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SelectableCard.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SelectableCardRoot = forwardPart(function SelectableCardRoot2({ as, className, children, check, ...props }, ref) {
  const tag = as || "label";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card", check && "cherrie-selectable-card--check", className) }, children);
});
SelectableCardRoot.displayName = "SelectableCard";
const SelectableCardList = forwardPart(function SelectableCardList2({ as, className, children, ...props }, ref) {
  const tag = as || "ul";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__list", className) }, children);
});
SelectableCardList.displayName = "SelectableCard.List";
const SelectableCardInput = forwardPart(function SelectableCardInput2({ as, className, children, ...props }, ref) {
  const tag = as || "input";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "input" ? { "type": "radio" } : {}, ...props, ref, className: cx("cherrie-selectable-card__input", className) });
});
SelectableCardInput.displayName = "SelectableCard.Input";
const SelectableCardBody = forwardPart(function SelectableCardBody2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__body", className) }, children);
});
SelectableCardBody.displayName = "SelectableCard.Body";
const SelectableCardHeader = forwardPart(function SelectableCardHeader2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__head", className) }, children);
});
SelectableCardHeader.displayName = "SelectableCard.Header";
const SelectableCardPrice = forwardPart(function SelectableCardPrice2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__price", className) }, children);
});
SelectableCardPrice.displayName = "SelectableCard.Price";
const SelectableCardDescription = forwardPart(function SelectableCardDescription2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__desc", className) }, children);
});
SelectableCardDescription.displayName = "SelectableCard.Description";
const SelectableCardMark = forwardPart(function SelectableCardMark2({ as, className, children, ...props }, ref) {
  const tag = as || "span";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-selectable-card__mark", className) }, children);
});
SelectableCardMark.displayName = "SelectableCard.Mark";
const SelectableCardGroup = forwardPart(function SelectableCardGroup2({ as, className, children, ...props }, ref) {
  const tag = as || "fieldset";
  return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card-group", className) }, children);
});
SelectableCardGroup.displayName = "SelectableCard.Group";
export const SelectableCard = Object.assign(SelectableCardRoot, { List: SelectableCardList, Input: SelectableCardInput, Body: SelectableCardBody, Header: SelectableCardHeader, Price: SelectableCardPrice, Description: SelectableCardDescription, Mark: SelectableCardMark, Group: SelectableCardGroup });
export { SelectableCardList, SelectableCardInput, SelectableCardBody, SelectableCardHeader, SelectableCardPrice, SelectableCardDescription, SelectableCardMark, SelectableCardGroup };
