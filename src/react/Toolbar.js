/* 생성물 — 고치지 않는다. 원천: src/partmap/toolbar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toolbar as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Toolbar" });

/** 헤드리스 부위 more. 넘친 묶음을 담는 더보기. 헤드리스가 만들어 넣는다 */
const ToolbarMore = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarMore({ className, children, ...props }, ref) {
  return h(H.More, { ...props, ref, className: cx("cherrie-menu-anchor", "cherrie-toolbar__more", className) }, children);
});
ToolbarMore.displayName = "Toolbar.More";

/** 헤드리스 부위 root */
const ToolbarRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarRoot({ className, children, ...props }, ref) {
  return h(H.Root, { "role": "toolbar", ...props, ref, className: cx("cherrie-toolbar", className) }, children, h(ToolbarMore));
});
ToolbarRoot.displayName = "Toolbar.Root";

/** 헤드리스 부위 strip. 넘침을 재는 칸 띠 */
const ToolbarItems = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarItems({ className, children, ...props }, ref) {
  return h(H.Strip, { ...props, ref, className: cx("cherrie-toolbar__items", className) }, children);
});
ToolbarItems.displayName = "Toolbar.Items";

/** 헤드리스 부위 group. 넘치면 뒤에서부터 접히는 단위 */
const ToolbarGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarGroup({ className, children, ...props }, ref) {
  return h(H.Group, { ...props, ref, className: cx("cherrie-toolbar__group", className) }, children);
});
ToolbarGroup.displayName = "Toolbar.Group";

/** 헤드리스 부위 sep */
const ToolbarSeparator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarSeparator({ className, children, ...props }, ref) {
  return h(H.Sep, { "role": "separator", "aria-orientation": "vertical", ...props, ref, className: cx("cherrie-toolbar__sep", className) }, children);
});
ToolbarSeparator.displayName = "Toolbar.Separator";

/** 헤드리스 부위 item. 막대의 칸. 모양은 Button·ToggleButton 을 작성자가 고른다 */
const ToolbarItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarItem({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx(className) }, children);
});
ToolbarItem.displayName = "Toolbar.Item";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(orientation)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Toolbar(props) {
  return h(H, props);
}
// 만들어 넣는 부위(More)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Toolbar, {
  Root: ToolbarRoot,
  Items: ToolbarItems,
  Group: ToolbarGroup,
  Separator: ToolbarSeparator,
  Item: ToolbarItem,
  useApi: H.useApi,
  Headless: H
});
