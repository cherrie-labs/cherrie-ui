/* 생성물 — 고치지 않는다. 원천: src/partmap/tree-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { treeList as spec } from "../headless/core/tree-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tree-list.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "tree-list": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").TreeListSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "TreeList" });

/** 헤드리스 부위 root. 체크 트리는 checkable 옵션(바닐라 data-checkable) */
const TreeListRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { wrap?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TreeListRoot({ className, children, wrap, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "role": "tree", ...props, ref, className: cx("cherrie-tree", wrap && "cherrie-tree--wrap", className) }, children);
});
TreeListRoot.displayName = "TreeList.Root";

/** 헤드리스 부위 item. 가지 항목은 aria-expanded 를 달고 바로 안에 Group 하나를 둔다 */
const TreeListItem = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TreeListItem({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { "role": "treeitem", ...props, ref, className: cx(className) }, children);
});
TreeListItem.displayName = "TreeList.Item";

/** 디자인만의 부위(div) */
const TreeListRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TreeListRow({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-tree__row", className) }, children);
});
TreeListRow.displayName = "TreeList.Row";

/** 디자인만의 부위(span). 누르면 펼침만 바꾸는 갈매기 자리. 안에 caret-right 아이콘을 둔다 */
const TreeListCaret = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TreeListCaret({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "data-cherrie-part": "caret", "aria-hidden": "true", ...props, ref, className: cx("cherrie-tree__caret", className) }, children);
});
TreeListCaret.displayName = "TreeList.Caret";

/** 디자인만의 부위(span). 항목 이름. 헤드리스가 aria-label 과 글자 찾기에 쓴다 */
const TreeListLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TreeListLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "data-cherrie-part": "label", ...props, ref, className: cx("cherrie-tree__label", className) }, children);
});
TreeListLabel.displayName = "TreeList.Label";

/** 헤드리스 부위 group */
const TreeListGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TreeListGroup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Group), { "role": "group", ...props, ref, className: cx(className) }, children);
});
TreeListGroup.displayName = "TreeList.Group";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const TreeList = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(checkable)·제어 값(value, expanded)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { checkable?: boolean | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string | null) => void) | undefined; expanded?: readonly string[] | null | undefined; defaultExpanded?: readonly string[] | null | undefined; onExpandedChange?: ((expanded: string[]) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "TreeList",
  Root: TreeListRoot,
  Item: TreeListItem,
  Row: TreeListRow,
  Caret: TreeListCaret,
  Label: TreeListLabel,
  Group: TreeListGroup,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<TreeList.Root>) 대신 이 이름을 가져다 쓴다
export { TreeListRoot, TreeListItem, TreeListRow, TreeListCaret, TreeListLabel, TreeListGroup };
