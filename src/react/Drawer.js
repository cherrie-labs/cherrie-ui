/* 생성물 — 고치지 않는다. 원천: src/partmap/drawer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { drawer as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Drawer" });

/** 헤드리스 부위 back. 헤드리스가 둘째 단부터 만드는 「← 아래 단 제목」 단추 */
const DrawerBack = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerBack({ className, children, ...props }, ref) {
  return h(H.Back, { ...props, ref, className: cx("cherrie-drawer__back", className) }, children);
});
DrawerBack.displayName = "Drawer.Back";

/** 헤드리스 부위 opener. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const DrawerTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerTrigger({ className, children, ...props }, ref) {
  return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerTrigger.displayName = "Drawer.Trigger";

/** 헤드리스 부위 root */
const DrawerOverlay = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerOverlay({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-overlay", "cherrie-overlay--drawer", className) }, children);
});
DrawerOverlay.displayName = "Drawer.Overlay";

/** 헤드리스 부위 panel. 폭은 style 의 --_w 로 준다 */
const DrawerContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { side?: "left" | "bottom" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerContent({ className, children, side, ...props }, ref) {
  return h(H.Panel, { "as": "section", ...props, ref, className: cx("cherrie-drawer", {"left":"cherrie-drawer--left","bottom":"cherrie-drawer--bottom"}[/** @type {NonNullable<typeof side>} */ (side)], className) }, h(H.Slot, { part: "back", rank: 1, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: {"back":1} }, children));
});
DrawerContent.displayName = "Drawer.Content";

/** 헤드리스 부위 head */
const DrawerHeader = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerHeader({ className, children, ...props }, ref) {
  return h(H.Head, { ...props, ref, className: cx("cherrie-drawer__head", className) }, h(H.Slot, { part: "back", rank: 0, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: {"back":0} }, children));
});
DrawerHeader.displayName = "Drawer.Header";

/** 헤드리스 부위 title */
const DrawerTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerTitle({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-drawer__title", className) }, children);
});
DrawerTitle.displayName = "Drawer.Title";

/** 헤드리스 부위 close */
const DrawerCloseIcon = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerCloseIcon({ className, children, ...props }, ref) {
  return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-drawer__close", className) }, children === undefined ? icon("x") : children);
});
DrawerCloseIcon.displayName = "Drawer.CloseIcon";

/** 헤드리스 부위 body */
const DrawerBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerBody({ className, children, ...props }, ref) {
  return h(H.Body, { ...props, ref, className: cx("cherrie-drawer__body", className) }, children);
});
DrawerBody.displayName = "Drawer.Body";

/** 헤드리스 부위 footer */
const DrawerFooter = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerFooter({ className, children, ...props }, ref) {
  return h(H.Footer, { ...props, ref, className: cx("cherrie-drawer__foot", className) }, children);
});
DrawerFooter.displayName = "Drawer.Footer";

/** 헤드리스 부위 cancel. 위험 확인의 「취소」 단추. 코어 부위 목록이 대화상자와 같아 둔다. 모양은 Button 을 작성자가 고른다 */
const DrawerCancel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerCancel({ className, children, ...props }, ref) {
  return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerCancel.displayName = "Drawer.Cancel";

/** 헤드리스 부위 closer. 닫는 단추. 모양은 Button 을 작성자가 고른다 */
const DrawerClose = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DrawerClose({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerClose.displayName = "Drawer.Close";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Drawer(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Back)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Drawer, {
  Trigger: DrawerTrigger,
  Overlay: DrawerOverlay,
  Content: DrawerContent,
  Header: DrawerHeader,
  Title: DrawerTitle,
  CloseIcon: DrawerCloseIcon,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Cancel: DrawerCancel,
  Close: DrawerClose,
  useApi: H.useApi,
  Headless: H
});
