/* 생성물 — 고치지 않는다. 원천: src/partmap/tooltip.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { tooltip as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Tooltip" });

/** 헤드리스 부위 root. 단추와 말풍선을 감싸는 기준 상자 */
const TooltipAnchor = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TooltipAnchor({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-tooltip-anchor", className) }, children);
});
TooltipAnchor.displayName = "Tooltip.Anchor";

/** 헤드리스 부위 trigger. 말풍선이 설명하는 단추. 모양은 Button 을 작성자가 고른다 */
const TooltipTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TooltipTrigger({ className, children, ...props }, ref) {
  return h(H.Trigger, { "type": "button", ...props, ref, className: cx(className) }, children);
});
TooltipTrigger.displayName = "Tooltip.Trigger";

/** 헤드리스 부위 tip. 놓인 쪽은 data-side(top·bottom)·data-align(start·center·end)이 정한다. 값은 공급자 prop side·align 으로 준다(헤드리스가 말풍선에 적고 디자인 CSS 가 읽는다) */
const TooltipContent = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function TooltipContent({ className, children, ...props }, ref) {
  return h(H.Tip, { ...props, ref, className: cx("cherrie-tooltip", className) }, children);
});
TooltipContent.displayName = "Tooltip.Content";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(side, align, describedby)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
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
