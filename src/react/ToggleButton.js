/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-button.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toggleButton as spec } from "../headless/core/toggle-button.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toggle-button.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "toggle-button": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root">} */ (spec), { decorate: describe, displayName: "ToggleButton" });

/** 헤드리스 부위 root. 켜진 모양 아이콘(별·하트·종·눈·자물쇠)을 채운 굵기로 그리는 일은 디자인 묶음(src/design/pressed-icons.js)이 aria-pressed 를 읽고 한다 */
const ToggleButtonRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "outline", size?: "sm", iconOnly?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToggleButtonRoot({ className, children, variant, size, iconOnly, ...props }, ref) {
  return h(H.Root, { "type": "button", ...props, ref, className: cx("cherrie-toggle-button", {"outline":"cherrie-toggle-button--outline"}[/** @type {NonNullable<typeof variant>} */ (variant)], {"sm":"cherrie-toggle-button--sm"}[/** @type {NonNullable<typeof size>} */ (size)], iconOnly && "cherrie-toggle-button--icon", className) }, children);
});
ToggleButtonRoot.displayName = "ToggleButton.Root";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ set(...args: unknown[]): unknown; toggle(...args: unknown[]): unknown; isOn(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const ToggleButton = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(pressed, radio, disabled, managed)·제어 값(pressed)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { radio?: boolean; disabled?: boolean; managed?: boolean; pressed?: boolean; defaultPressed?: boolean; onPressedChange?: (pressed: boolean) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "ToggleButton",
  Root: ToggleButtonRoot,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
