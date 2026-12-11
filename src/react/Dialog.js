/* 생성물 — 고치지 않는다. 원천: src/partmap/dialog.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { dialog as spec } from "../headless/core/dialog.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/dialog.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "dialog": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "opener" | "closer" | "panel" | "title" | "cancel" | "close" | "body" | "footer" | "head" | "back">} */ (spec), { decorate: describe, displayName: "Dialog" });

/** 헤드리스 부위 back. 헤드리스가 만드는 부위. 대화상자는 쌓이지 않아 늘 비어 있다 */
const DialogBack = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogBack({ className, children, ...props }, ref) {
  return h(H.Back, { ...props, ref, className: cx(className) }, children);
});
DialogBack.displayName = "Dialog.Back";

/** 헤드리스 부위 opener. 여는 단추. 모양은 Button(cherrie-btn …)을 작성자가 고른다 */
const DialogTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogTrigger({ className, children, ...props }, ref) {
  return h(H.Opener, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DialogTrigger.displayName = "Dialog.Trigger";

/** 헤드리스 부위 root. 시트 꼴은 공급자 <Dialog sheet> 가 정한다. 코어가 뿌리에 data-sheet-form 을 적고 CSS 가 그 표지로 시트 꼴을 그린다(바닐라는 cherrie-overlay--sheet 와 data-sheet-form 을 함께 단다) */
const DialogOverlay = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogOverlay({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-overlay", className) }, children);
});
DialogOverlay.displayName = "Dialog.Overlay";

/** 헤드리스 부위 panel */
const DialogContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { size?: "lg" | "full" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogContent({ className, children, size, ...props }, ref) {
  return h(H.Panel, { ...props, ref, className: cx("cherrie-dialog", {"lg":"cherrie-dialog--lg","full":"cherrie-dialog--full"}[/** @type {NonNullable<typeof size>} */ (size)], className) }, h(H.Slot, { part: "back", rank: 1, render: DialogBack }), children == null ? children : h(H.Scope, { ranks: {"back":1} }, children));
});
DialogContent.displayName = "Dialog.Content";

/** 헤드리스 부위 head */
const DialogHeader = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogHeader({ className, children, ...props }, ref) {
  return h(H.Head, { ...props, ref, className: cx("cherrie-dialog__head", className) }, h(H.Slot, { part: "back", rank: 0, render: DialogBack }), children == null ? children : h(H.Scope, { ranks: {"back":0} }, children));
});
DialogHeader.displayName = "Dialog.Header";

/** 헤드리스 부위 title */
const DialogTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogTitle({ className, children, ...props }, ref) {
  return h(H.Title, { ...props, ref, className: cx("cherrie-dialog__title", className) }, children);
});
DialogTitle.displayName = "Dialog.Title";

/** 디자인만의 부위(div) */
const DialogTools = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogTools({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-dialog__tools", className) }, children);
});
DialogTools.displayName = "Dialog.Tools";

/** 헤드리스 부위 close */
const DialogCloseIcon = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogCloseIcon({ className, children, ...props }, ref) {
  return h(H.Close, { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-dialog__close", className) }, children === undefined ? icon("x") : children);
});
DialogCloseIcon.displayName = "Dialog.CloseIcon";

/** 헤드리스 부위 body */
const DialogBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogBody({ className, children, ...props }, ref) {
  return h(H.Body, { ...props, ref, className: cx("cherrie-dialog__body", className) }, children);
});
DialogBody.displayName = "Dialog.Body";

/** 헤드리스 부위 footer */
const DialogFooter = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogFooter({ className, children, ...props }, ref) {
  return h(H.Footer, { ...props, ref, className: cx("cherrie-dialog__foot", className) }, children);
});
DialogFooter.displayName = "Dialog.Footer";

/** 헤드리스 부위 cancel. 위험 확인의 「취소」 단추. 첫 초점이 간다(data-autofocus 다음). 모양은 Button 을 작성자가 고른다 */
const DialogCancel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogCancel({ className, children, ...props }, ref) {
  return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DialogCancel.displayName = "Dialog.Cancel";

/** 헤드리스 부위 closer. 발의 취소·확인처럼 닫는 단추. 모양은 Button 을 작성자가 고른다 */
const DialogClose = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function DialogClose({ className, children, ...props }, ref) {
  return h(H.Closer, { "type": "button", ...props, ref, className: cx(className) }, children);
});
DialogClose.displayName = "Dialog.Close";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ open(...args: unknown[]): unknown; close(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(Back)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Dialog = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(alert, variant, sheet, open)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { alert?: boolean; variant?: string; sheet?: boolean; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Dialog",
  Trigger: DialogTrigger,
  Overlay: DialogOverlay,
  Content: DialogContent,
  Header: DialogHeader,
  Title: DialogTitle,
  Tools: DialogTools,
  CloseIcon: DialogCloseIcon,
  Body: DialogBody,
  Footer: DialogFooter,
  Cancel: DialogCancel,
  Close: DialogClose,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
