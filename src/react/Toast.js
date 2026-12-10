/* 생성물 — 고치지 않는다. 원천: src/partmap/toast.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toast as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Toast" });

/** 헤드리스 부위 status. 헤드리스가 만드는 알림 낭독 칸(role=status) */
const ToastStatusList = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToastStatusList({ className, children, ...props }, ref) {
  return h(H.Status, { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
});
ToastStatusList.displayName = "Toast.StatusList";

/** 헤드리스 부위 alert. 헤드리스가 만드는 오류 낭독 칸(role=alert) */
const ToastAlertList = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToastAlertList({ className, children, ...props }, ref) {
  return h(H.Alert, { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
});
ToastAlertList.displayName = "Toast.AlertList";

/** 헤드리스 부위 root. 알림 영역. 문서에 하나 둔다 */
const ToastRegion = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToastRegion({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-toast-region", className) }, children, h(ToastStatusList), h(ToastAlertList));
});
ToastRegion.displayName = "Toast.Region";

/** 헤드리스 부위 trigger. data-cherrie-toast(JSON)로 띄우는 단추. 문서 어디에 있어도 된다. 모양은 Button 을 작성자가 고른다 */
const ToastTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToastTrigger({ className, children, ...props }, ref) {
  return h(H.Trigger, { "type": "button", ...props, ref, className: cx(className) }, children);
});
ToastTrigger.displayName = "Toast.Trigger";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Toast(props) {
  return h(H, props);
}
// 만들어 넣는 부위(StatusList, AlertList)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Toast, {
  Region: ToastRegion,
  Trigger: ToastTrigger,
  useApi: H.useApi,
  Headless: H
});
