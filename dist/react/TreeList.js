/* 생성물 — 고치지 않는다. 원천: src/react/TreeList.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { treeList as spec } from "../headless/core/tree-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tree-list.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "tree-list": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "item" | "group">} */
  spec,
  { decorate: describe, displayName: "TreeList" }
);
const TreeListRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { wrap?: boolean }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TreeListRoot2({ className, children, wrap, ...props }, ref) {
    return h(H.Root, { "role": "tree", ...props, ref, className: cx("cherrie-tree", wrap && "cherrie-tree--wrap", className) }, children);
  }
);
TreeListRoot.displayName = "TreeList.Root";
const TreeListItem = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TreeListItem2({ className, children, ...props }, ref) {
    return h(H.Item, { "role": "treeitem", ...props, ref, className: cx(className) }, children);
  }
);
TreeListItem.displayName = "TreeList.Item";
const TreeListRow = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TreeListRow2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-tree__row", className) }, children);
  }
);
TreeListRow.displayName = "TreeList.Row";
const TreeListCaret = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TreeListCaret2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "data-cherrie-part": "caret", "aria-hidden": "true", ...props, ref, className: cx("cherrie-tree__caret", className) }, children);
  }
);
TreeListCaret.displayName = "TreeList.Caret";
const TreeListLabel = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TreeListLabel2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "data-cherrie-part": "label", ...props, ref, className: cx("cherrie-tree__label", className) }, children);
  }
);
TreeListLabel.displayName = "TreeList.Label";
const TreeListGroup = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function TreeListGroup2({ className, children, ...props }, ref) {
    return h(H.Group, { "role": "group", ...props, ref, className: cx(className) }, children);
  }
);
TreeListGroup.displayName = "TreeList.Group";
export const TreeList = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(checkable)·제어 값(value, expanded)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { checkable?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void }} props
  * @returns {React.ReactElement}
  */
  function TreeList2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: TreeListRoot,
    Item: TreeListItem,
    Row: TreeListRow,
    Caret: TreeListCaret,
    Label: TreeListLabel,
    Group: TreeListGroup,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
