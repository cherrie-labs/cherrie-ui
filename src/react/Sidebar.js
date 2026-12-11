/* 생성물 — 고치지 않는다. 원천: src/partmap/sidebar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { sidebar as spec } from "../headless/core/sidebar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/sidebar.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "sidebar": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").SidebarSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Sidebar" });

/** 헤드리스 부위 root. data-select 를 주면(시연용) 누른 항목이 지금 쪽이 된다 */
const SidebarRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-sidebar", className) }, children);
});
SidebarRoot.displayName = "Sidebar.Root";

/** 디자인만의 부위(p) */
const SidebarBrand = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarBrand({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__brand", className) }, children);
});
SidebarBrand.displayName = "Sidebar.Brand";

/** 디자인만의 부위(div) */
const SidebarGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarGroup({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__group", className) }, children);
});
SidebarGroup.displayName = "Sidebar.Group";

/** 디자인만의 부위(p) */
const SidebarGroupLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarGroupLabel({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__group-title", className) }, children);
});
SidebarGroupLabel.displayName = "Sidebar.GroupLabel";

/** 디자인만의 부위(ul) */
const SidebarList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarList({ as, className, children, ...props }, ref) {
  return h(as || "ul", { ...((as || "ul") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__list", className) }, children);
});
SidebarList.displayName = "Sidebar.List";

/** 헤드리스 부위 item. 하위 목록 안의 링크는 SubItem */
const SidebarItem = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarItem({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
});
SidebarItem.displayName = "Sidebar.Item";

/** 헤드리스 부위 toggle */
const SidebarTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Toggle), { "type": "button", ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
});
SidebarTrigger.displayName = "Sidebar.Trigger";

/** 헤드리스 부위 sub */
const SidebarSub = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarSub({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Sub), { ...props, ref, className: cx("cherrie-sidebar__sub", className) }, children);
});
SidebarSub.displayName = "Sidebar.Sub";

/** 헤드리스 부위 sublink. 하위 목록 안의 링크(코어 부위 item) */
const SidebarSubItem = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarSubItem({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { ...props, ref, className: cx("cherrie-sidebar__sublink", className) }, children);
});
SidebarSubItem.displayName = "Sidebar.SubItem";

/** 디자인만의 부위(span) */
const SidebarLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__label", className) }, children);
});
SidebarLabel.displayName = "Sidebar.Label";

/** 디자인만의 부위(span) */
const SidebarCount = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarCount({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__count", className) }, children);
});
SidebarCount.displayName = "Sidebar.Count";

/** 디자인만의 부위(span) */
const SidebarChevron = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SidebarChevron({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "aria-hidden": "true", ...props, ref, className: cx("cherrie-sidebar__chevron", className) }, children === undefined ? icon("caret-right") : children);
});
SidebarChevron.displayName = "Sidebar.Chevron";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Sidebar = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(select, sync)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { select?: boolean | undefined; sync?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Sidebar",
  Root: SidebarRoot,
  Brand: SidebarBrand,
  Group: SidebarGroup,
  GroupLabel: SidebarGroupLabel,
  List: SidebarList,
  Item: SidebarItem,
  Trigger: SidebarTrigger,
  Sub: SidebarSub,
  SubItem: SidebarSubItem,
  Label: SidebarLabel,
  Count: SidebarCount,
  Chevron: SidebarChevron,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Sidebar.Root>) 대신 이 이름을 가져다 쓴다
export { SidebarRoot, SidebarBrand, SidebarGroup, SidebarGroupLabel, SidebarList, SidebarItem, SidebarTrigger, SidebarSub, SidebarSubItem, SidebarLabel, SidebarCount, SidebarChevron };
