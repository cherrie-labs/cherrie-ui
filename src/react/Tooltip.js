/* 생성물 — 고치지 않는다. 원천: src/partmap/tooltip.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { tooltip as spec } from "../headless/core/tooltip.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tooltip.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "tooltip": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").TooltipSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Tooltip" });

/** 헤드리스 부위 root. 단추와 말풍선을 감싸는 기준 상자 */
const TooltipAnchor = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TooltipAnchor({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-tooltip-anchor", className) }, children);
});
TooltipAnchor.displayName = "Tooltip.Anchor";

/** 헤드리스 부위 trigger. 말풍선이 설명하는 단추. 모양은 Button 을 작성자가 고른다 */
const TooltipTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TooltipTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Trigger), { "type": "button", ...props, ref, className: cx(className) }, children);
});
TooltipTrigger.displayName = "Tooltip.Trigger";

/** 헤드리스 부위 tip. 놓인 쪽은 data-side(top·bottom)·data-align(start·center·end)이 정한다. 값은 공급자 prop side·align 으로 준다(헤드리스가 말풍선에 적고 디자인 CSS 가 읽는다) */
const TooltipContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TooltipContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Tip), { ...props, ref, className: cx("cherrie-tooltip", className) }, children);
});
TooltipContent.displayName = "Tooltip.Content";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Tooltip = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(side, align, describedby)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { side?: "top" | "bottom" | undefined; align?: "center" | "start" | "end" | undefined; describedby?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Tooltip",
  Anchor: TooltipAnchor,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Tooltip.Anchor>) 대신 이 이름을 가져다 쓴다
export { TooltipAnchor, TooltipTrigger, TooltipContent };
