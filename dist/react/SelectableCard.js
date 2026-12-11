/* 생성물 — 고치지 않는다. 원천: src/react/SelectableCard.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";
const h = React.createElement;
const SelectableCardRoot = forwardPart(
  /**
  * @param {import("./shared.js").PartProps & { check?: boolean }} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardRoot2({ as, className, children, check, ...props }, ref) {
    const tag = as || "label";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card", check && "cherrie-selectable-card--check", className) }, children);
  }
);
SelectableCardRoot.displayName = "SelectableCard";
const SelectableCardList = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardList2({ as, className, children, ...props }, ref) {
    const tag = as || "ul";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__list", className) }, children);
  }
);
SelectableCardList.displayName = "SelectableCard.List";
const SelectableCardInput = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardInput2({ as, className, children, ...props }, ref) {
    const tag = as || "input";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...tag === "input" ? { "type": "radio" } : {}, ...props, ref, className: cx("cherrie-selectable-card__input", className) });
  }
);
SelectableCardInput.displayName = "SelectableCard.Input";
const SelectableCardBody = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardBody2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__body", className) }, children);
  }
);
SelectableCardBody.displayName = "SelectableCard.Body";
const SelectableCardHeader = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardHeader2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__head", className) }, children);
  }
);
SelectableCardHeader.displayName = "SelectableCard.Header";
const SelectableCardPrice = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardPrice2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__price", className) }, children);
  }
);
SelectableCardPrice.displayName = "SelectableCard.Price";
const SelectableCardDescription = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardDescription2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card__desc", className) }, children);
  }
);
SelectableCardDescription.displayName = "SelectableCard.Description";
const SelectableCardMark = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardMark2({ as, className, children, ...props }, ref) {
    const tag = as || "span";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...{ "aria-hidden": "true" }, ...props, ref, className: cx("cherrie-selectable-card__mark", className) }, children);
  }
);
SelectableCardMark.displayName = "SelectableCard.Mark";
const SelectableCardGroup = forwardPart(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<unknown>} ref
  */
  function SelectableCardGroup2({ as, className, children, ...props }, ref) {
    const tag = as || "fieldset";
    return h(tag, { ...tag === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-selectable-card-group", className) }, children);
  }
);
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
