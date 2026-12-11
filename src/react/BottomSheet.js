/* 생성물 — 고치지 않는다. 원천: src/partmap/bottom-sheet.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { bottomSheet as spec } from "../headless/core/bottom-sheet.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/bottom-sheet.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "bottom-sheet": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").BottomSheetSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "BottomSheet" });

/** 헤드리스 부위 back. 대화상자와 같은 부위 목록이라 둔다. 하단 시트는 쌓지 않으므로 만들지 않는다 */
const BottomSheetBack = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetBack({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Back), { ...props, ref, className: cx(className) }, children);
});
BottomSheetBack.displayName = "BottomSheet.Back";

/** 헤드리스 부위 opener. 여는 단추. 모양은 Button 을 작성자가 고른다 */
const BottomSheetTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Opener), { "type": "button", ...props, ref, className: cx(className) }, children);
});
BottomSheetTrigger.displayName = "BottomSheet.Trigger";

/** 헤드리스 부위 root. <dialog>. adaptive 는 768px 이상에서 가운데 상자로 보인다 */
const BottomSheetRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "adaptive" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetRoot({ className, children, variant, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-bottom-sheet", {"adaptive":"cherrie-bottom-sheet--adaptive"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
BottomSheetRoot.displayName = "BottomSheet.Root";

/** 헤드리스 부위 panel */
const BottomSheetContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Panel), { "as": "section", ...props, ref, className: cx("cherrie-bottom-sheet__panel", className) }, h(H.Slot, { part: "back", rank: 1, render: BottomSheetBack }), children == null ? children : h(H.Scope, { ranks: {"back":1} }, children));
});
BottomSheetContent.displayName = "BottomSheet.Content";

/** 헤드리스 부위 grabber. 끌기 손잡이. 누르면 반 높이 ↔ 전체 */
const BottomSheetGrabber = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetGrabber({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Grabber), { "type": "button", ...props, ref, className: cx("cherrie-bottom-sheet__grabber", className) }, children);
});
BottomSheetGrabber.displayName = "BottomSheet.Grabber";

/** 헤드리스 부위 head */
const BottomSheetHeader = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetHeader({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Head), { ...props, ref, className: cx("cherrie-bottom-sheet__head", className) }, h(H.Slot, { part: "back", rank: 0, render: BottomSheetBack }), children == null ? children : h(H.Scope, { ranks: {"back":0} }, children));
});
BottomSheetHeader.displayName = "BottomSheet.Header";

/** 헤드리스 부위 title */
const BottomSheetTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetTitle({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Title), { ...props, ref, className: cx("cherrie-bottom-sheet__title", className) }, children);
});
BottomSheetTitle.displayName = "BottomSheet.Title";

/** 헤드리스 부위 close */
const BottomSheetCloseIcon = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetCloseIcon({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Close), { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-bottom-sheet__close", className) }, children === undefined ? icon("x") : children);
});
BottomSheetCloseIcon.displayName = "BottomSheet.CloseIcon";

/** 헤드리스 부위 body */
const BottomSheetBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetBody({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Body), { ...props, ref, className: cx("cherrie-bottom-sheet__body", className) }, children);
});
BottomSheetBody.displayName = "BottomSheet.Body";

/** 헤드리스 부위 footer */
const BottomSheetFooter = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetFooter({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Footer), { ...props, ref, className: cx("cherrie-bottom-sheet__foot", className) }, children);
});
BottomSheetFooter.displayName = "BottomSheet.Footer";

/** 헤드리스 부위 cancel. 위험 확인의 「취소」 단추. 코어 부위 목록이 대화상자와 같아 둔다. 모양은 Button 을 작성자가 고른다 */
const BottomSheetCancel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetCancel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Cancel), { "type": "button", ...props, ref, className: cx(className) }, children);
});
BottomSheetCancel.displayName = "BottomSheet.Cancel";

/** 헤드리스 부위 closer. 닫는 단추. 모양은 Button 을 작성자가 고른다 */
const BottomSheetClose = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BottomSheetClose({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Closer), { "type": "button", ...props, ref, className: cx(className) }, children);
});
BottomSheetClose.displayName = "BottomSheet.Close";

// 만들어 넣는 부위(Back)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const BottomSheet = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(alert, open, snap, dismissible, grabberLabel)·제어 값(open, snap)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { alert?: boolean | undefined; dismissible?: string | undefined; grabberLabel?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined; snap?: string | null | undefined; defaultSnap?: string | null | undefined; onSnapChange?: ((snap: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "BottomSheet",
  Trigger: BottomSheetTrigger,
  Root: BottomSheetRoot,
  Content: BottomSheetContent,
  Grabber: BottomSheetGrabber,
  Header: BottomSheetHeader,
  Title: BottomSheetTitle,
  CloseIcon: BottomSheetCloseIcon,
  Body: BottomSheetBody,
  Footer: BottomSheetFooter,
  Cancel: BottomSheetCancel,
  Close: BottomSheetClose,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<BottomSheet.Trigger>) 대신 이 이름을 가져다 쓴다
export { BottomSheetTrigger, BottomSheetRoot, BottomSheetContent, BottomSheetGrabber, BottomSheetHeader, BottomSheetTitle, BottomSheetCloseIcon, BottomSheetBody, BottomSheetFooter, BottomSheetCancel, BottomSheetClose };
