/* 생성물 — 고치지 않는다. 원천: src/partmap/tooltip.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { tooltip as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
const H = createComponent(spec, { decorate: describe, displayName: "Tooltip" });

/** 헤드리스 부위 root. 단추와 말풍선을 감싸는 기준 상자 */
const TooltipAnchor = React.forwardRef(function TooltipAnchor({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-tooltip-anchor", className) }, children);
});
TooltipAnchor.displayName = "Tooltip.Anchor";

/** 헤드리스 부위 trigger. 말풍선이 설명하는 단추. 모양은 Button 을 작성자가 고른다 */
const TooltipTrigger = React.forwardRef(function TooltipTrigger({ className, children, ...props }, ref) {
  return h(H.Trigger, { "type": "button", ...props, ref, className: cx(className) }, children);
});
TooltipTrigger.displayName = "Tooltip.Trigger";

/** 헤드리스 부위 tip. 놓인 쪽은 클래스 변형(디자인)과 data-side·data-align(헤드리스)이 함께 맡는다 */
const TooltipContent = React.forwardRef(function TooltipContent({ className, children, side, align, ...props }, ref) {
  return h(H.Tip, { ...props, ref, className: cx("cherrie-tooltip", {"bottom":"cherrie-tooltip--bottom"}[side], {"start":"cherrie-tooltip--start","end":"cherrie-tooltip--end"}[align], className) }, children);
});
TooltipContent.displayName = "Tooltip.Content";

/** 공급자. DOM 을 그리지 않는다. 옵션(side, align, describedby)·제어 값(없음)·on<사건> 을 prop 으로 받는다 */
export function Tooltip(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Tooltip, {
  Anchor: TooltipAnchor,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
  useApi: H.useApi,
  Headless: H
});
