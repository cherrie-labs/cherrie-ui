/* 생성물 — 고치지 않는다. 원천: src/partmap/inline-confirm.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { inlineConfirm as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "InlineConfirm" });

/** 헤드리스 부위 error. 헤드리스가 만드는 실패 문장(role=alert) */
const InlineConfirmError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-inline-confirm__error", className) }, children);
});
InlineConfirmError.displayName = "InlineConfirm.Error";

/** 헤드리스 부위 root */
const InlineConfirmRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-inline-confirm", className) }, children);
});
InlineConfirmRoot.displayName = "InlineConfirm.Root";

/** 헤드리스 부위 start. 처음 보이는 단추. 모양은 Button 을 작성자가 고른다 */
const InlineConfirmTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmTrigger({ className, children, ...props }, ref) {
  return h(H.Start, { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmTrigger.displayName = "InlineConfirm.Trigger";

/** 헤드리스 부위 box */
const InlineConfirmContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmContent({ className, children, ...props }, ref) {
  return h(H.Box, { "role": "group", ...props, ref, className: cx("cherrie-inline-confirm__box", className) }, children == null ? children : h(H.Scope, { ranks: {"error":1} }, children), h(H.Slot, { part: "error", rank: 1, render: InlineConfirmError }));
});
InlineConfirmContent.displayName = "InlineConfirm.Content";

/** 디자인만의 부위(p) */
const InlineConfirmText = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmText({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-inline-confirm__text", className) }, children);
});
InlineConfirmText.displayName = "InlineConfirm.Text";

/** 디자인만의 부위(div) */
const InlineConfirmActions = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmActions({ as, className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Slot, { part: "error", rank: 0, render: InlineConfirmError }), h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-inline-confirm__actions", className) }, children == null ? children : h(H.Scope, { ranks: {"error":0} }, children)));
});
InlineConfirmActions.displayName = "InlineConfirm.Actions";

/** 헤드리스 부위 confirm. 되돌릴 수 없는 일을 하는 단추. 모양은 Button(위험)을 작성자가 고른다 */
const InlineConfirmConfirm = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmConfirm({ className, children, ...props }, ref) {
  return h(H.Confirm, { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmConfirm.displayName = "InlineConfirm.Confirm";

/** 헤드리스 부위 cancel. 모양은 Button(글자)을 작성자가 고른다 */
const InlineConfirmCancel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function InlineConfirmCancel({ className, children, ...props }, ref) {
  return h(H.Cancel, { "type": "button", ...props, ref, className: cx(className) }, children);
});
InlineConfirmCancel.displayName = "InlineConfirm.Cancel";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(async, busyLabel, idleLabel)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function InlineConfirm(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(InlineConfirm, {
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
