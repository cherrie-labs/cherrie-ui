/* 생성물 — 고치지 않는다. 원천: src/react/RowList.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { rowList as spec } from "../headless/core/row-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/row-list.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "row-list": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "row" | "action">} */
  spec,
  { decorate: describe, displayName: "RowList" }
);
const RowListRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-row-list", className) }, children);
  }
);
RowListRoot.displayName = "RowList.Root";
const RowListHead = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListHead2({ as, className, children, ...props }, ref) {
    return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__head", className) }, children);
  }
);
RowListHead.displayName = "RowList.Head";
const RowListRows = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListRows2({ as, className, children, ...props }, ref) {
    return h(as || "ul", { ...(as || "ul") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__rows", className) }, children);
  }
);
RowListRows.displayName = "RowList.Rows";
const RowListRow = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListRow2({ className, children, ...props }, ref) {
    return h(H.Row, { "role": "button", "tabIndex": 0, ...props, ref, className: cx("cherrie-row-list__row", className) }, children);
  }
);
RowListRow.displayName = "RowList.Row";
const RowListMark = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListMark2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__mark", className) }, children);
  }
);
RowListMark.displayName = "RowList.Mark";
const RowListTitle = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListTitle2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__title", className) }, children);
  }
);
RowListTitle.displayName = "RowList.Title";
const RowListCell = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { align?: "end" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListCell2({ as, className, children, align, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-row-list__cell", { "end": "cherrie-row-list__cell--end" }[
      /** @type {NonNullable<typeof align>} */
      align
    ], className) }, children);
  }
);
RowListCell.displayName = "RowList.Cell";
const RowListAction = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function RowListAction2({ className, children, ...props }, ref) {
    return h(H.Action, { ...props, ref, className: cx(className) }, children);
  }
);
RowListAction.displayName = "RowList.Action";
export const RowList = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & {  }} props
  * @returns {React.ReactElement}
  */
  function RowList2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: RowListRoot,
    Head: RowListHead,
    Rows: RowListRows,
    Row: RowListRow,
    Mark: RowListMark,
    Title: RowListTitle,
    Cell: RowListCell,
    Action: RowListAction,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
