/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/List.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { list as spec } from "../headless/core/list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/list.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "list": classes });
const H = createComponent(spec, { decorate: describe, displayName: "List" });
const ListRoot = forwardPart(function ListRoot2({ className, children, variant, divided, ...props }, ref) {
  return h(H.Root, { "role": "listbox", ...props, ref, className: cx("cherrie-list", { "card": "cherrie-list--card", "plain": null }[variant], divided && "cherrie-list--divided", className) }, children);
});
ListRoot.displayName = "List.Root";
const ListItem = forwardPart(function ListItem2({ className, children, ...props }, ref) {
  return h(H.Option, { "role": "option", ...props, ref, className: cx("cherrie-list__row", className) }, children);
});
ListItem.displayName = "List.Item";
const ListLeading = forwardPart(function ListLeading2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__leading", className) }, children);
});
ListLeading.displayName = "List.Leading";
const ListBody = forwardPart(function ListBody2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__body", className) }, children);
});
ListBody.displayName = "List.Body";
const ListTitle = forwardPart(function ListTitle2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__title", className) }, children);
});
ListTitle.displayName = "List.Title";
const ListDescription = forwardPart(function ListDescription2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__description", className) }, children);
});
ListDescription.displayName = "List.Description";
const ListMeta = forwardPart(function ListMeta2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__meta", className) }, children);
});
ListMeta.displayName = "List.Meta";
export const List = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "List", Root: ListRoot, Item: ListItem, Leading: ListLeading, Body: ListBody, Title: ListTitle, Description: ListDescription, Meta: ListMeta, useApi: H.useApi, Headless: H });
export { ListRoot, ListItem, ListLeading, ListBody, ListTitle, ListDescription, ListMeta };
