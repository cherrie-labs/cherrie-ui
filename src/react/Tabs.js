/* 생성물 — 고치지 않는다. 원천: src/partmap/tabs.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { tabs as spec } from "../headless/core/tabs.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tabs.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "tabs": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").TabsSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Tabs" });

/** 헤드리스 부위 indicator. 헤드리스가 목록 맨 앞에 만드는 표시줄 */
const TabsIndicator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TabsIndicator({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Indicator), { ...props, ref, className: cx("cherrie-tabs__indicator", className) }, children);
});
TabsIndicator.displayName = "Tabs.Indicator";

/** 헤드리스 부위 root. 분할 단추. variant="segmented" 는 클래스와 함께 data-variant 를 달아 코어 옵션에 닿는다(표시줄을 탭 끝에서 끝까지 둔다). 바닐라는 뿌리에 data-variant 를 직접 단다 */
const TabsRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "segmented" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TabsRoot({ className, children, variant, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "as": "section", "data-variant": variant, ...props, ref, className: cx({"segmented":"cherrie-tabs--segmented"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
TabsRoot.displayName = "Tabs.Root";

/** 헤드리스 부위 list */
const TabsList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TabsList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.List), { "role": "tablist", ...props, ref, className: cx("cherrie-tabs__list", className) }, h(TabsIndicator), children);
});
TabsList.displayName = "Tabs.List";

/** 헤드리스 부위 tab. value 는 같은 값의 패널과 짝짓고, 공급자의 value·defaultValue·onValueChange 가 이 값으로 탭을 부른다. id·aria-controls 는 주지 않으면 코어가 지어 적는다 */
const TabsTab = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TabsTab({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Tab), { "type": "button", "role": "tab", ...props, ref, className: cx("cherrie-tabs__tab", className) }, children);
});
TabsTab.displayName = "Tabs.Tab";

/** 헤드리스 부위 panel. value 는 같은 값의 탭(<Tabs.Tab value>)과 짝짓는다. 없으면 같은 순번의 탭과 짝짓는다. id·aria-labelledby 는 주지 않으면 코어가 지어 적는다 */
const TabsPanel = forwardPart(/**
 * @param {import("./shared.js").PartProps & { value?: string | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TabsPanel({ className, children, value, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Panel), { "role": "tabpanel", "data-value": value, ...props, ref, className: cx("cherrie-tabs__panel", className) }, children);
});
TabsPanel.displayName = "Tabs.Panel";

// 만들어 넣는 부위(Indicator)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Tabs = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(variant)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { variant?: "line" | "segmented" | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Tabs",
  Root: TabsRoot,
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Tabs.Root>) 대신 이 이름을 가져다 쓴다
export { TabsRoot, TabsList, TabsTab, TabsPanel };
