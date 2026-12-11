/* 생성물 — 고치지 않는다. 원천: src/partmap/segmented.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { segmented as spec } from "../headless/core/segmented.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/segmented.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "segmented": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").SegmentedSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "SegmentedControl" });

/** 헤드리스 부위 thumb. 고른 칸을 따라가는 알약. 헤드리스가 만들어 넣는다 */
const SegmentedControlIndicator = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SegmentedControlIndicator({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Thumb), { ...props, ref, className: cx("cherrie-segmented__thumb", className) }, children);
});
SegmentedControlIndicator.displayName = "SegmentedControl.Indicator";

/** 헤드리스 부위 root. 알약 자리(--_x·--_w)는 헤드리스의 measure 효과가 적는다 */
const SegmentedControlRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | undefined, block?: boolean | undefined, onSunken?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SegmentedControlRoot({ className, children, size, block, onSunken, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-segmented", {"sm":"cherrie-segmented--sm"}[/** @type {NonNullable<typeof size>} */ (size)], block && "cherrie-segmented--block", onSunken && "cherrie-segmented--on-sunken", className) }, h(SegmentedControlIndicator), children);
});
SegmentedControlRoot.displayName = "SegmentedControl.Root";

/** 헤드리스 부위 item */
const SegmentedControlItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { iconOnly?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SegmentedControlItem({ className, children, iconOnly, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { ...props, ref, className: cx("cherrie-segmented__item", iconOnly && "cherrie-segmented__item--icon", className) }, children);
});
SegmentedControlItem.displayName = "SegmentedControl.Item";

/** 헤드리스 부위 input */
const SegmentedControlInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SegmentedControlInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Input), { "type": "radio", ...props, ref, className: cx("cherrie-segmented__input", className) }, children);
});
SegmentedControlInput.displayName = "SegmentedControl.Input";

// 만들어 넣는 부위(Indicator)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const SegmentedControl = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "SegmentedControl",
  Root: SegmentedControlRoot,
  Item: SegmentedControlItem,
  Input: SegmentedControlInput,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<SegmentedControl.Root>) 대신 이 이름을 가져다 쓴다
export { SegmentedControlRoot, SegmentedControlItem, SegmentedControlInput };
