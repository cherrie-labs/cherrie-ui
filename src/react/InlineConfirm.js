/* 생성물 — 고치지 않는다. 원천: src/partmap/inline-confirm.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { inlineConfirm as spec } from "../headless/core/inline-confirm.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/inline-confirm.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "inline-confirm": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").InlineConfirmSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "InlineConfirm" });

/** 헤드리스 부위 error. 헤드리스가 만드는 실패 문장(role=alert) */
const InlineConfirmError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-inline-confirm__error", className) }, children);
});
InlineConfirmError.displayName = "InlineConfirm.Error";

/** 헤드리스 부위 root */
const InlineConfirmRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-inline-confirm", className) }, children);
});
InlineConfirmRoot.displayName = "InlineConfirm.Root";

/** 헤드리스 부위 start. 처음 보이는 단추. 모양은 Button 을 작성자가 고른다 */
const InlineConfirmTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Start), { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmTrigger.displayName = "InlineConfirm.Trigger";

/** 헤드리스 부위 box */
const InlineConfirmContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Box), { "role": "group", ...props, ref, className: cx("cherrie-inline-confirm__box", className) }, children == null ? children : h(H.Scope, { ranks: {"error":1} }, children), h(H.Slot, { part: "error", rank: 1, render: InlineConfirmError }));
});
InlineConfirmContent.displayName = "InlineConfirm.Content";

/** 디자인만의 부위(p) */
const InlineConfirmText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmText({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-inline-confirm__text", className) }, children);
});
InlineConfirmText.displayName = "InlineConfirm.Text";

/** 디자인만의 부위(div) */
const InlineConfirmActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmActions({ as, className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "error", rank: 0, render: InlineConfirmError }), h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-inline-confirm__actions", className) }, children == null ? children : h(H.Scope, { ranks: {"error":0} }, children)));
});
InlineConfirmActions.displayName = "InlineConfirm.Actions";

/** 헤드리스 부위 confirm. 되돌릴 수 없는 일을 하는 단추. 모양은 Button(위험)을 작성자가 고른다 */
const InlineConfirmConfirm = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmConfirm({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Confirm), { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmConfirm.displayName = "InlineConfirm.Confirm";

/** 헤드리스 부위 cancel. 모양은 Button(글자)을 작성자가 고른다 */
const InlineConfirmCancel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function InlineConfirmCancel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Cancel), { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmCancel.displayName = "InlineConfirm.Cancel";

// 만들어 넣는 부위(Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const InlineConfirm = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(async, busyLabel, idleLabel)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { async?: boolean | undefined; busyLabel?: string | undefined; idleLabel?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "InlineConfirm",
  Root: InlineConfirmRoot,
  Trigger: InlineConfirmTrigger,
  Content: InlineConfirmContent,
  Text: InlineConfirmText,
  Actions: InlineConfirmActions,
  Confirm: InlineConfirmConfirm,
  Cancel: InlineConfirmCancel,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<InlineConfirm.Root>) 대신 이 이름을 가져다 쓴다
export { InlineConfirmRoot, InlineConfirmTrigger, InlineConfirmContent, InlineConfirmText, InlineConfirmActions, InlineConfirmConfirm, InlineConfirmCancel };
