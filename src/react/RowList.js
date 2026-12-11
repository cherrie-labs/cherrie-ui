/* 생성물 — 고치지 않는다. 원천: src/partmap/row-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { rowList as spec } from "../headless/core/row-list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/row-list.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "row-list": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").RowListSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "RowList" });

/** 헤드리스 부위 root. 행 전체가 눌리는 목록. 열 폭은 --_cols 로 준다 */
const RowListRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-row-list", className) }, children);
});
RowListRoot.displayName = "RowList.Root";

/** 디자인만의 부위(p) */
const RowListHead = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListHead({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-row-list__head", className) }, children);
});
RowListHead.displayName = "RowList.Head";

/** 디자인만의 부위(ul) */
const RowListRows = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListRows({ as, className, children, ...props }, ref) {
  return h(as || "ul", { ...((as || "ul") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-row-list__rows", className) }, children);
});
RowListRows.displayName = "RowList.Rows";

/** 헤드리스 부위 row. 누르면 onOpen({ key, row }). data-key 가 열쇠다 */
const RowListRow = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListRow({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Row), { "role": "button", "tabIndex": 0, ...props, ref, className: cx("cherrie-row-list__row", className) }, children);
});
RowListRow.displayName = "RowList.Row";

/** 디자인만의 부위(span) */
const RowListMark = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListMark({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-row-list__mark", className) }, children);
});
RowListMark.displayName = "RowList.Mark";

/** 디자인만의 부위(span) */
const RowListTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-row-list__title", className) }, children);
});
RowListTitle.displayName = "RowList.Title";

/** 디자인만의 부위(span) */
const RowListCell = forwardPart(/**
 * @param {import("./shared.js").PartProps & { align?: "end" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListCell({ as, className, children, align, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-row-list__cell", {"end":"cherrie-row-list__cell--end"}[/** @type {NonNullable<typeof align>} */ (align)], className) }, children);
});
RowListCell.displayName = "RowList.Cell";

/** 헤드리스 부위 action. 행 안의 링크·단추. 이것을 누르면 행이 열리지 않는다(바닐라는 a[href]·button·input 을 저절로 찾는다) */
const RowListAction = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function RowListAction({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Action), { ...props, ref, className: cx(className) }, children);
});
RowListAction.displayName = "RowList.Action";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const RowList = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "RowList",
  Root: RowListRoot,
  Head: RowListHead,
  Rows: RowListRows,
  Row: RowListRow,
  Mark: RowListMark,
  Title: RowListTitle,
  Cell: RowListCell,
  Action: RowListAction,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<RowList.Root>) 대신 이 이름을 가져다 쓴다
export { RowListRoot, RowListHead, RowListRows, RowListRow, RowListMark, RowListTitle, RowListCell, RowListAction };
