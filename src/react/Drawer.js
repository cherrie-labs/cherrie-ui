/* 생성물 — 고치지 않는다. 원천: src/partmap/drawer.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { drawer as spec } from "../headless/core/dialog.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/drawer.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "drawer": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").DrawerSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Drawer" });

/** 헤드리스 부위 back. 헤드리스가 둘째 단부터 만드는 「← 아래 단 제목」 단추 */
const DrawerBack = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerBack({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Back), { ...props, ref, className: cx("cherrie-drawer__back", className) }, children);
});
DrawerBack.displayName = "Drawer.Back";

/** 헤드리스 부위 opener. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const DrawerTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Opener), { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerTrigger.displayName = "Drawer.Trigger";

/** 헤드리스 부위 root */
const DrawerOverlay = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerOverlay({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-overlay", "cherrie-overlay--drawer", className) }, children);
});
DrawerOverlay.displayName = "Drawer.Overlay";

/** 헤드리스 부위 panel. 폭은 style 의 --_w 로 준다 */
const DrawerContent = forwardPart(/**
 * @param {import("./shared.js").PartProps & { side?: "left" | "bottom" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerContent({ className, children, side, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Panel), { "as": "section", ...props, ref, className: cx("cherrie-drawer", {"left":"cherrie-drawer--left","bottom":"cherrie-drawer--bottom"}[/** @type {NonNullable<typeof side>} */ (side)], className) }, h(H.Slot, { part: "back", rank: 1, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: {"back":1} }, children));
});
DrawerContent.displayName = "Drawer.Content";

/** 헤드리스 부위 head */
const DrawerHeader = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerHeader({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Head), { ...props, ref, className: cx("cherrie-drawer__head", className) }, h(H.Slot, { part: "back", rank: 0, render: DrawerBack }), children == null ? children : h(H.Scope, { ranks: {"back":0} }, children));
});
DrawerHeader.displayName = "Drawer.Header";

/** 헤드리스 부위 title */
const DrawerTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerTitle({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Title), { ...props, ref, className: cx("cherrie-drawer__title", className) }, children);
});
DrawerTitle.displayName = "Drawer.Title";

/** 헤드리스 부위 close */
const DrawerCloseIcon = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerCloseIcon({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Close), { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-drawer__close", className) }, children === undefined ? icon("x") : children);
});
DrawerCloseIcon.displayName = "Drawer.CloseIcon";

/** 헤드리스 부위 body */
const DrawerBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerBody({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Body), { ...props, ref, className: cx("cherrie-drawer__body", className) }, children);
});
DrawerBody.displayName = "Drawer.Body";

/** 헤드리스 부위 footer */
const DrawerFooter = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerFooter({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Footer), { ...props, ref, className: cx("cherrie-drawer__foot", className) }, children);
});
DrawerFooter.displayName = "Drawer.Footer";

/** 헤드리스 부위 cancel. 위험 확인의 「취소」 단추. 코어 부위 목록이 대화상자와 같아 둔다. 모양은 Button 을 작성자가 고른다 */
const DrawerCancel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerCancel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Cancel), { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerCancel.displayName = "Drawer.Cancel";

/** 헤드리스 부위 closer. 닫는 단추. 모양은 Button 을 작성자가 고른다 */
const DrawerClose = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function DrawerClose({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Closer), { "type": "button", ...props, ref, className: cx(className) }, children);
});
DrawerClose.displayName = "Drawer.Close";

// 만들어 넣는 부위(Back)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Drawer = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { alert?: boolean | undefined; variant?: "dialog" | "drawer" | undefined; sheet?: boolean | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Drawer",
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
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Drawer.Trigger>) 대신 이 이름을 가져다 쓴다
export { DrawerTrigger, DrawerOverlay, DrawerContent, DrawerHeader, DrawerTitle, DrawerCloseIcon, DrawerBody, DrawerFooter, DrawerCancel, DrawerClose };
