/* 생성물 — 고치지 않는다. 원천: src/partmap/context-menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { contextMenu as spec } from "../headless/core/context-menu.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/context-menu.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "context-menu": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ContextMenuSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "ContextMenu" });

/** 헤드리스 부위 root. 오른쪽 단추·메뉴 키·Shift+F10·길게 누르기를 받는 영역. 모양은 작성자가 고른다(List 등) */
const ContextMenuTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx(className) }, children);
});
ContextMenuTrigger.displayName = "ContextMenu.Trigger";

/** 헤드리스 부위 target. 연 자리의 대상. 고른 사건의 detail.target 이다 */
const ContextMenuTarget = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuTarget({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Target), { ...props, ref, className: cx(className) }, children);
});
ContextMenuTarget.displayName = "ContextMenu.Target";

/** 헤드리스 부위 content */
const ContextMenuContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Content), { "popover": "manual", ...props, ref, className: cx("cherrie-menu", "cherrie-context-menu", className) }, children);
});
ContextMenuContent.displayName = "ContextMenu.Content";

/** 디자인만의 부위(div) */
const ContextMenuLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuLabel({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), "role": "presentation", ...props, ref, className: cx("cherrie-menu__label", className) }, children);
});
ContextMenuLabel.displayName = "ContextMenu.Label";

/** 헤드리스 부위 item. 하위 메뉴를 여는 항목은 aria-haspopup=menu·aria-controls 를 달고, 끝에 「›」 아이콘(svg.cherrie-icon.cherrie-context-menu__next, caret-right)을 작성자가 둔다 */
const ContextMenuItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "danger" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuItem({ className, children, tone, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { "type": "button", ...props, ref, className: cx("cherrie-menu__item", {"danger":"cherrie-menu__item--danger"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
ContextMenuItem.displayName = "ContextMenu.Item";

/** 디자인만의 부위(span) */
const ContextMenuItemText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuItemText({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-menu__text", className) }, children);
});
ContextMenuItemText.displayName = "ContextMenu.ItemText";

/** 디자인만의 부위(div). 하위 메뉴를 여는 항목과 그 하위 메뉴를 감싼다 */
const ContextMenuSub = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuSub({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-context-menu__sub", className) }, children);
});
ContextMenuSub.displayName = "ContextMenu.Sub";

/** 헤드리스 부위 submenu */
const ContextMenuSubContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuSubContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Submenu), { "hidden": true, ...props, ref, className: cx("cherrie-menu", "cherrie-context-menu__submenu", className) }, children);
});
ContextMenuSubContent.displayName = "ContextMenu.SubContent";

/** 디자인만의 부위(hr) */
const ContextMenuSeparator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ContextMenuSeparator({ as, className, children, ...props }, ref) {
  return h(as || "hr", { ...((as || "hr") === "button" ? { "type": "button" } : {}), "role": "separator", ...props, ref, className: cx("cherrie-menu__sep", className) }, children);
});
ContextMenuSeparator.displayName = "ContextMenu.Separator";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const ContextMenu = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(contentId)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { contentId?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "ContextMenu",
  Trigger: ContextMenuTrigger,
  Target: ContextMenuTarget,
  Content: ContextMenuContent,
  Label: ContextMenuLabel,
  Item: ContextMenuItem,
  ItemText: ContextMenuItemText,
  Sub: ContextMenuSub,
  SubContent: ContextMenuSubContent,
  Separator: ContextMenuSeparator,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<ContextMenu.Trigger>) 대신 이 이름을 가져다 쓴다
export { ContextMenuTrigger, ContextMenuTarget, ContextMenuContent, ContextMenuLabel, ContextMenuItem, ContextMenuItemText, ContextMenuSub, ContextMenuSubContent, ContextMenuSeparator };
