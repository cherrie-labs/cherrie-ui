/* 생성물 — 고치지 않는다. 원천: src/react/List.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { list as spec } from "../headless/core/list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/list.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "list": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "option">} */
  spec,
  { decorate: describe, displayName: "List" }
);
const ListRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "card" | "plain", divided?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ListRoot2({ className, children, variant, divided, ...props }, ref) {
    return h(H.Root, { "role": "listbox", ...props, ref, className: cx("cherrie-list", { "card": "cherrie-list--card", "plain": null }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], divided && "cherrie-list--divided", className) }, children);
  }
);
ListRoot.displayName = "List.Root";
const ListItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ListItem2({ className, children, ...props }, ref) {
    return h(H.Option, { "role": "option", ...props, ref, className: cx("cherrie-list__row", className) }, children);
  }
);
ListItem.displayName = "List.Item";
const ListLeading = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ListLeading2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__leading", className) }, children);
  }
);
ListLeading.displayName = "List.Leading";
const ListBody = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ListBody2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__body", className) }, children);
  }
);
ListBody.displayName = "List.Body";
const ListTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ListTitle2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__title", className) }, children);
  }
);
ListTitle.displayName = "List.Title";
const ListDescription = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ListDescription2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__description", className) }, children);
  }
);
ListDescription.displayName = "List.Description";
const ListMeta = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ListMeta2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-list__meta", className) }, children);
  }
);
ListMeta.displayName = "List.Meta";
export const List = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void }} props
  * @returns {React.ReactElement}
  */
  function List2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: ListRoot,
    Item: ListItem,
    Leading: ListLeading,
    Body: ListBody,
    Title: ListTitle,
    Description: ListDescription,
    Meta: ListMeta,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
