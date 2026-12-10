/* 생성물 — 고치지 않는다. 원천: src/partmap/tree-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { treeList as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "TreeList" });

/** 헤드리스 부위 root. 체크 트리는 checkable 옵션(바닐라 data-checkable) */
const TreeListRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { wrap?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TreeListRoot({ className, children, wrap, ...props }, ref) {
  return h(H.Root, { "role": "tree", ...props, ref, className: cx("cherrie-tree", wrap && "cherrie-tree--wrap", className) }, children);
});
TreeListRoot.displayName = "TreeList.Root";

/** 헤드리스 부위 item. 가지 항목은 aria-expanded 를 달고 바로 안에 Group 하나를 둔다 */
const TreeListItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TreeListItem({ className, children, ...props }, ref) {
  return h(H.Item, { "role": "treeitem", ...props, ref, className: cx(className) }, children);
});
TreeListItem.displayName = "TreeList.Item";

/** 디자인만의 부위(div) */
const TreeListRow = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TreeListRow({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tree__row", className) }, children);
});
TreeListRow.displayName = "TreeList.Row";

/** 디자인만의 부위(span). 누르면 펼침만 바꾸는 갈매기 자리. 안에 caret-right 아이콘을 둔다 */
const TreeListCaret = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TreeListCaret({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "data-cherrie-part": "caret", "aria-hidden": "true", ...props, ref, className: cx("cherrie-tree__caret", className) }, children);
});
TreeListCaret.displayName = "TreeList.Caret";

/** 디자인만의 부위(span). 항목 이름. 헤드리스가 aria-label 과 글자 찾기에 쓴다 */
const TreeListLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TreeListLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "data-cherrie-part": "label", ...props, ref, className: cx("cherrie-tree__label", className) }, children);
});
TreeListLabel.displayName = "TreeList.Label";

/** 헤드리스 부위 group */
const TreeListGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TreeListGroup({ className, children, ...props }, ref) {
  return h(H.Group, { "role": "group", ...props, ref, className: cx(className) }, children);
});
TreeListGroup.displayName = "TreeList.Group";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(checkable)·제어 값(value, expanded)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function TreeList(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(TreeList, {
  Root: TreeListRoot,
  Item: TreeListItem,
  Row: TreeListRow,
  Caret: TreeListCaret,
  Label: TreeListLabel,
  Group: TreeListGroup,
  useApi: H.useApi,
  Headless: H
});
