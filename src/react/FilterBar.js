/* 생성물 — 고치지 않는다. 원천: src/partmap/filter-bar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { filterBar as spec } from "../headless/core/filter-bar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/filter-bar.js";
import { classes as bottomSheetClasses } from "../design/classes/bottom-sheet.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품과 중첩 부품(bottom-sheet)의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "filter-bar": classes, "bottom-sheet": bottomSheetClasses });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").FilterBarSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "FilterBar" });

/** 헤드리스 부위 toggle. 「필터 N」 단추. 접는 묶음이 있으면 헤드리스가 검색 칸 뒤(없으면 바 맨 앞)에 만든다. 넓은 폭에서는 디자인 CSS 가 숨긴다 */
const FilterBarToggle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarToggle({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Toggle), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-filter-bar__sheet-toggle", className) }, children);
});
FilterBarToggle.displayName = "FilterBar.Toggle";

/** 헤드리스 부위 sheet. 「필터」 바닥 시트(<dialog data-cherrie="bottom-sheet">). data-sheet 가 가리키는 시트가 없으면 헤드리스가 문서 body 끝에 만든다(React·Vue 는 body 로 포털). 접은 묶음이 몸으로 옮겨 온다 */
const FilterBarSheet = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarSheet({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Sheet), { ...props, ref, className: cx("cherrie-bottom-sheet", "cherrie-bottom-sheet--adaptive", "cherrie-filter-bar__sheet", className) }, children);
});
FilterBarSheet.displayName = "FilterBar.Sheet";

/** 헤드리스 부위 root. 목록·표 위의 도구 한 줄. 이름(aria-label)은 작성자가 준다. 바 폭이 640px 미만이면 data-narrow="sheet" 묶음을 「필터 N」 단추 뒤 바닥 시트로 접는다 */
const FilterBarRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "role": "group", ...props, ref, className: cx("cherrie-filter-bar", className) }, h(H.Slot, { part: "toggle", rank: 1, render: FilterBarToggle }), children == null ? children : h(H.Scope, { ranks: {"toggle":1} }, children), h(FilterBarSheet));
});
FilterBarRoot.displayName = "FilterBar.Root";

/** 헤드리스 부위 search. 검색 칸(input type=search)을 든 상자. 「필터 N」 단추가 그 뒤에 선다 */
const FilterBarSearch = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarSearch({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Search), { ...props, ref, className: cx("cherrie-input-wrap", "cherrie-filter-bar__search", className) }, children == null ? children : h(H.Scope, { ranks: {"toggle":0} }, children)), h(H.Slot, { part: "toggle", rank: 0, render: FilterBarToggle }));
});
FilterBarSearch.displayName = "FilterBar.Search";

/** 헤드리스 부위 group. 거르기·정렬 묶음. 이름(aria-label)을 준다. data-narrow="sheet" 면 좁은 폭에서 시트로 접힌다. 칩 묶음이면 cherrie-tag-group 을 함께 단다 */
const FilterBarGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarGroup({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Group), { "role": "group", ...props, ref, className: cx("cherrie-filter-bar__group", className) }, children);
});
FilterBarGroup.displayName = "FilterBar.Group";

/** 디자인만의 부위(span). 묶음 이름(「정렬」). 시트 안에서는 칩 위 제목 줄이 된다 */
const FilterBarLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-filter-bar__label", className) }, children);
});
FilterBarLabel.displayName = "FilterBar.Label";

/** 디자인만의 부위(hr) */
const FilterBarSeparator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarSeparator({ as, className, children, ...props }, ref) {
  return h(as || "hr", { ...((as || "hr") === "button" ? { "type": "button" } : {}), "aria-orientation": "vertical", ...props, ref, className: cx("cherrie-filter-bar__sep", className) }, children);
});
FilterBarSeparator.displayName = "FilterBar.Separator";

/** 디자인만의 부위(div). 동작 묶음(내보내기 등). 오른쪽 끝에 붙는다 */
const FilterBarActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-filter-bar__actions", className) }, children);
});
FilterBarActions.displayName = "FilterBar.Actions";

/** 디자인만의 부위(span). 동작 단추의 글자. 좁은 폭에서 단추가 아이콘만 남기고 이 글자는 낭독용 이름으로 남는다 */
const FilterBarActionLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarActionLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-filter-bar__action-label", className) }, children);
});
FilterBarActionLabel.displayName = "FilterBar.ActionLabel";

/** 헤드리스 부위 reset. 작성자가 둔 시트(data-sheet) 안의 「초기화」 단추(data-filter-reset). 헤드리스가 만든 시트에는 이미 있다 */
const FilterBarReset = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function FilterBarReset({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Reset), { ...props, ref, className: cx(className) }, children);
});
FilterBarReset.displayName = "FilterBar.Reset";

// 만들어 넣는 부위(Toggle, Sheet)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const FilterBar = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(sheet, sheetFound, sheetMade, sheetBody)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { sheet?: string | undefined; sheetFound?: boolean | undefined; sheetMade?: boolean | undefined; sheetBody?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "FilterBar",
  Root: FilterBarRoot,
  Search: FilterBarSearch,
  Group: FilterBarGroup,
  Label: FilterBarLabel,
  Separator: FilterBarSeparator,
  Actions: FilterBarActions,
  ActionLabel: FilterBarActionLabel,
  Reset: FilterBarReset,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<FilterBar.Root>) 대신 이 이름을 가져다 쓴다
export { FilterBarRoot, FilterBarSearch, FilterBarGroup, FilterBarLabel, FilterBarSeparator, FilterBarActions, FilterBarActionLabel, FilterBarReset };
