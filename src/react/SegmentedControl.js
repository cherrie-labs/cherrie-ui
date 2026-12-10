/* 생성물 — 고치지 않는다. 원천: src/partmap/segmented.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { segmented as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "SegmentedControl" });

/** 헤드리스 부위 thumb. 고른 칸을 따라가는 알약. 헤드리스가 만들어 넣는다 */
const SegmentedControlIndicator = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SegmentedControlIndicator({ className, children, ...props }, ref) {
  return h(H.Thumb, { ...props, ref, className: cx("cherrie-segmented__thumb", className) }, children);
});
SegmentedControlIndicator.displayName = "SegmentedControl.Indicator";

/** 헤드리스 부위 root. 알약 자리(--_x·--_w)는 헤드리스의 measure 효과가 적는다 */
const SegmentedControlRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { size?: "sm", block?: boolean, onSunken?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SegmentedControlRoot({ className, children, size, block, onSunken, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-segmented", {"sm":"cherrie-segmented--sm"}[/** @type {NonNullable<typeof size>} */ (size)], block && "cherrie-segmented--block", onSunken && "cherrie-segmented--on-sunken", className) }, h(SegmentedControlIndicator), children);
});
SegmentedControlRoot.displayName = "SegmentedControl.Root";

/** 헤드리스 부위 item */
const SegmentedControlItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { iconOnly?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SegmentedControlItem({ className, children, iconOnly, ...props }, ref) {
  return h(H.Item, { ...props, ref, className: cx("cherrie-segmented__item", iconOnly && "cherrie-segmented__item--icon", className) }, children);
});
SegmentedControlItem.displayName = "SegmentedControl.Item";

/** 헤드리스 부위 input */
const SegmentedControlInput = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SegmentedControlInput({ className, children, ...props }, ref) {
  return h(H.Input, { "type": "radio", ...props, ref, className: cx("cherrie-segmented__input", className) }, children);
});
SegmentedControlInput.displayName = "SegmentedControl.Input";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function SegmentedControl(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Indicator)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(SegmentedControl, {
  Root: SegmentedControlRoot,
  Item: SegmentedControlItem,
  Input: SegmentedControlInput,
  useApi: H.useApi,
  Headless: H
});
