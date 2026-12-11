/* 생성물 — 고치지 않는다. 원천: src/partmap/toast.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toast as spec } from "../headless/core/toast.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toast.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "toast": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ToastSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Toast" });

/** 헤드리스 부위 status. 헤드리스가 만드는 알림 낭독 칸(role=status) */
const ToastStatusList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ToastStatusList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Status), { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
});
ToastStatusList.displayName = "Toast.StatusList";

/** 헤드리스 부위 alert. 헤드리스가 만드는 오류 낭독 칸(role=alert) */
const ToastAlertList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ToastAlertList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Alert), { ...props, ref, className: cx("cherrie-toast-region__list", className) }, children);
});
ToastAlertList.displayName = "Toast.AlertList";

/** 헤드리스 부위 root. 알림 영역. 문서에 하나 둔다 */
const ToastRegion = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ToastRegion({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-toast-region", className) }, children, h(ToastStatusList), h(ToastAlertList));
});
ToastRegion.displayName = "Toast.Region";

/** 헤드리스 부위 trigger. data-cherrie-toast(JSON)로 띄우는 단추. 문서 어디에 있어도 된다. 모양은 Button 을 작성자가 고른다 */
const ToastTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ToastTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Trigger), { "type": "button", ...props, ref, className: cx(className) }, children);
});
ToastTrigger.displayName = "Toast.Trigger";

// 만들어 넣는 부위(StatusList, AlertList)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Toast = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Toast",
  Region: ToastRegion,
  Trigger: ToastTrigger,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Toast.Region>) 대신 이 이름을 가져다 쓴다
export { ToastRegion, ToastTrigger };
