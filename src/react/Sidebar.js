/* 생성물 — 고치지 않는다. 원천: src/partmap/sidebar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { sidebar as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Sidebar" });

/** 헤드리스 부위 root. data-select 를 주면(시연용) 누른 항목이 지금 쪽이 된다 */
const SidebarRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-sidebar", className) }, children);
});
SidebarRoot.displayName = "Sidebar.Root";

/** 디자인만의 부위(p) */
const SidebarBrand = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarBrand({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__brand", className) }, children);
});
SidebarBrand.displayName = "Sidebar.Brand";

/** 디자인만의 부위(div) */
const SidebarGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarGroup({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__group", className) }, children);
});
SidebarGroup.displayName = "Sidebar.Group";

/** 디자인만의 부위(p) */
const SidebarGroupLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarGroupLabel({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__group-title", className) }, children);
});
SidebarGroupLabel.displayName = "Sidebar.GroupLabel";

/** 디자인만의 부위(ul) */
const SidebarList = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarList({ as, className, children, ...props }, ref) {
  return h(as || "ul", { ...((as || "ul") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__list", className) }, children);
});
SidebarList.displayName = "Sidebar.List";

/** 헤드리스 부위 item. 하위 목록 안의 링크는 SubItem */
const SidebarItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarItem({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
});
SidebarItem.displayName = "Sidebar.Item";

/** 헤드리스 부위 toggle */
const SidebarTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarTrigger({ className, children, ...props }, ref) {
  return h(H.Toggle, { "type": "button", ...props, ref, className: cx("cherrie-sidebar__item", className) }, children);
});
SidebarTrigger.displayName = "Sidebar.Trigger";

/** 헤드리스 부위 sub */
const SidebarSub = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarSub({ className, children, ...props }, ref) {
  return h(H.Sub, { ...props, ref, className: cx("cherrie-sidebar__sub", className) }, children);
});
SidebarSub.displayName = "Sidebar.Sub";

/** 헤드리스 부위 sublink. 하위 목록 안의 링크(코어 부위 item) */
const SidebarSubItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarSubItem({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-sidebar__sublink", className) }, children);
});
SidebarSubItem.displayName = "Sidebar.SubItem";

/** 디자인만의 부위(span) */
const SidebarLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarLabel({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__label", className) }, children);
});
SidebarLabel.displayName = "Sidebar.Label";

/** 디자인만의 부위(span) */
const SidebarCount = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarCount({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-sidebar__count", className) }, children);
});
SidebarCount.displayName = "Sidebar.Count";

/** 디자인만의 부위(span) */
const SidebarChevron = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SidebarChevron({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "aria-hidden": "true", ...props, ref, className: cx("cherrie-sidebar__chevron", className) }, children === undefined ? icon("caret-right") : children);
});
SidebarChevron.displayName = "Sidebar.Chevron";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(select, sync)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Sidebar(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Sidebar, {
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
