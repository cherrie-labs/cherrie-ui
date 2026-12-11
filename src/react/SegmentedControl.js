/* 생성물 — 고치지 않는다. 원천: src/partmap/segmented.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { segmented as spec } from "../headless/core/segmented.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/segmented.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "segmented": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "thumb" | "item" | "input">} */ (spec), { decorate: describe, displayName: "SegmentedControl" });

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

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ value(...args: unknown[]): unknown; set(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(Indicator)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const SegmentedControl = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "SegmentedControl",
  Root: SegmentedControlRoot,
  Item: SegmentedControlItem,
  Input: SegmentedControlInput,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
