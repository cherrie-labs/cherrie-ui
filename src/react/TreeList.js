/* 생성물 — 고치지 않는다. 원천: src/partmap/tree-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { treeList as spec } from "../headless/core/tree-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tree-list.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "tree-list": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "item" | "group">} */ (spec), { decorate: describe, displayName: "TreeList" });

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

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ expand(...args: unknown[]): unknown; select(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const TreeList = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(checkable)·제어 값(value, expanded)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { checkable?: boolean; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void; expanded?: readonly string[] | null; defaultExpanded?: readonly string[] | null; onExpandedChange?: (expanded: readonly string[]) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "TreeList",
  Root: TreeListRoot,
  Item: TreeListItem,
  Row: TreeListRow,
  Caret: TreeListCaret,
  Label: TreeListLabel,
  Group: TreeListGroup,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
