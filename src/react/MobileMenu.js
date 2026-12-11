/* 생성물 — 고치지 않는다. 원천: src/partmap/mobile-menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { mobileMenu as spec } from "../headless/core/mobile-nav.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/mobile-menu.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "mobile-menu": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").MobileMenuSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "MobileMenu" });

/** 헤드리스 부위 back. 헤드리스가 만드는 부위. 전체 화면 메뉴는 쌓이지 않아 늘 비어 있다 */
const MobileMenuBack = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuBack({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Back), { ...props, ref, className: cx(className) }, children);
});
MobileMenuBack.displayName = "MobileMenu.Back";

/** 헤드리스 부위 opener. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const MobileMenuTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Opener), { "type": "button", ...props, ref, className: cx(className) }, children);
});
MobileMenuTrigger.displayName = "MobileMenu.Trigger";

/** 헤드리스 부위 root */
const MobileMenuOverlay = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuOverlay({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-mobile-menu", className) }, children);
});
MobileMenuOverlay.displayName = "MobileMenu.Overlay";

/** 헤드리스 부위 panel */
const MobileMenuContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Panel), { ...props, ref, className: cx("cherrie-mobile-menu__panel", className) }, h(H.Slot, { part: "back", rank: 1, render: MobileMenuBack }), children == null ? children : h(H.Scope, { ranks: {"back":1} }, children));
});
MobileMenuContent.displayName = "MobileMenu.Content";

/** 헤드리스 부위 head */
const MobileMenuHeader = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuHeader({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Head), { ...props, ref, className: cx("cherrie-mobile-menu__head", className) }, h(H.Slot, { part: "back", rank: 0, render: MobileMenuBack }), children == null ? children : h(H.Scope, { ranks: {"back":0} }, children));
});
MobileMenuHeader.displayName = "MobileMenu.Header";

/** 헤드리스 부위 title */
const MobileMenuTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuTitle({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Title), { "as": "p", ...props, ref, className: cx("cherrie-mobile-menu__title", className) }, children);
});
MobileMenuTitle.displayName = "MobileMenu.Title";

/** 헤드리스 부위 close */
const MobileMenuCloseIcon = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuCloseIcon({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Close), { "type": "button", "aria-label": "메뉴 닫기", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", className) }, children === undefined ? icon("x") : children);
});
MobileMenuCloseIcon.displayName = "MobileMenu.CloseIcon";

/** 헤드리스 부위 body */
const MobileMenuBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuBody({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Body), { ...props, ref, className: cx("cherrie-mobile-menu__body", className) }, children);
});
MobileMenuBody.displayName = "MobileMenu.Body";

/** 디자인만의 부위(p) */
const MobileMenuGroupLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuGroupLabel({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mobile-menu__group-title", className) }, children);
});
MobileMenuGroupLabel.displayName = "MobileMenu.GroupLabel";

/** 디자인만의 부위(ul) */
const MobileMenuList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuList({ as, className, children, ...props }, ref) {
  return h(as || "ul", { ...((as || "ul") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-mobile-menu__list", className) }, children);
});
MobileMenuList.displayName = "MobileMenu.List";

/** 헤드리스 부위 link. 누르면 메뉴가 닫힌다. 첫 초점이 간다 */
const MobileMenuLink = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuLink({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Link), { ...props, ref, className: cx("cherrie-mobile-menu__link", className) }, children);
});
MobileMenuLink.displayName = "MobileMenu.Link";

/** 헤드리스 부위 footer */
const MobileMenuFooter = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuFooter({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Footer), { ...props, ref, className: cx("cherrie-mobile-menu__foot", className) }, children);
});
MobileMenuFooter.displayName = "MobileMenu.Footer";

/** 헤드리스 부위 cancel */
const MobileMenuCancel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuCancel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Cancel), { "type": "button", ...props, ref, className: cx(className) }, children);
});
MobileMenuCancel.displayName = "MobileMenu.Cancel";

/** 헤드리스 부위 closer. 닫는 단추. 모양은 Button 을 작성자가 고른다 */
const MobileMenuClose = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MobileMenuClose({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Closer), { "type": "button", ...props, ref, className: cx(className) }, children);
});
MobileMenuClose.displayName = "MobileMenu.Close";

// 만들어 넣는 부위(Back)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const MobileMenu = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { alert?: boolean | undefined; variant?: "dialog" | "drawer" | undefined; sheet?: boolean | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "MobileMenu",
  Trigger: MobileMenuTrigger,
  Overlay: MobileMenuOverlay,
  Content: MobileMenuContent,
  Header: MobileMenuHeader,
  Title: MobileMenuTitle,
  CloseIcon: MobileMenuCloseIcon,
  Body: MobileMenuBody,
  GroupLabel: MobileMenuGroupLabel,
  List: MobileMenuList,
  Link: MobileMenuLink,
  Footer: MobileMenuFooter,
  Cancel: MobileMenuCancel,
  Close: MobileMenuClose,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<MobileMenu.Trigger>) 대신 이 이름을 가져다 쓴다
export { MobileMenuTrigger, MobileMenuOverlay, MobileMenuContent, MobileMenuHeader, MobileMenuTitle, MobileMenuCloseIcon, MobileMenuBody, MobileMenuGroupLabel, MobileMenuList, MobileMenuLink, MobileMenuFooter, MobileMenuCancel, MobileMenuClose };
