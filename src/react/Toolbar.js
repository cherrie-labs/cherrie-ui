/* 생성물 — 고치지 않는다. 원천: src/partmap/toolbar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toolbar as spec } from "../headless/core/toolbar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/toolbar.js";
import { classes as menuClasses } from "../design/classes/menu.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품과 중첩 부품(menu)의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "toolbar": classes, "menu": menuClasses });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ToolbarSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "Toolbar" });

/** 헤드리스 부위 more. 넘친 묶음을 담는 더보기. 헤드리스가 만들어 넣는다 */
const ToolbarMore = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function ToolbarMore({ className, children, ...props }, ref) {
  return h(H.More, { ...props, ref, className: cx("cherrie-menu-anchor", "cherrie-toolbar__more", className) }, children);
});
ToolbarMore.displayName = "Toolbar.More";

/** 헤드리스 부위 root */
const ToolbarRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarRoot({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Root), { "role": "toolbar", ...props, ref, className: cx("cherrie-toolbar", className) }, children, h(ToolbarMore));
});
ToolbarRoot.displayName = "Toolbar.Root";

/** 헤드리스 부위 strip. 넘침을 재는 칸 띠 */
const ToolbarItems = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function ToolbarItems({ className, children, ...props }, ref) {
  return h(H.Strip, { ...props, ref, className: cx("cherrie-toolbar__items", className) }, children);
});
ToolbarItems.displayName = "Toolbar.Items";

/** 헤드리스 부위 group. 넘치면 뒤에서부터 접히는 단위 */
const ToolbarGroup = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["div"]>} ref
 */ function ToolbarGroup({ className, children, ...props }, ref) {
  return h(H.Group, { ...props, ref, className: cx("cherrie-toolbar__group", className) }, children);
});
ToolbarGroup.displayName = "Toolbar.Group";

/** 헤드리스 부위 sep */
const ToolbarSeparator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToolbarSeparator({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Sep), { "role": "separator", "aria-orientation": "vertical", ...props, ref, className: cx("cherrie-toolbar__sep", className) }, children);
});
ToolbarSeparator.displayName = "Toolbar.Separator";

/** 헤드리스 부위 item. 막대의 칸. 모양은 Button·ToggleButton 을 작성자가 고른다 */
const ToolbarItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<HTMLElementTagNameMap["button"]>} ref
 */ function ToolbarItem({ className, children, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx(className) }, children);
});
ToolbarItem.displayName = "Toolbar.Item";

// 만들어 넣는 부위(More)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Toolbar = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(orientation)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { orientation?: "horizontal" | "vertical" }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Toolbar",
  Root: ToolbarRoot,
  Items: ToolbarItems,
  Group: ToolbarGroup,
  Separator: ToolbarSeparator,
  Item: ToolbarItem,
  useApi: H.useApi,
  Headless: H
});
