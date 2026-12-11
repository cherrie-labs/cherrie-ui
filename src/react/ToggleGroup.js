/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-group.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toggleGroup as spec } from "../headless/core/toggle-group.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toggle-group.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "toggle-group": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "item">} */ (spec), { decorate: describe, displayName: "ToggleGroup" });

/** 헤드리스 부위 root */
const ToggleGroupRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "outline" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToggleGroupRoot({ className, children, variant, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-toggle-group", {"outline":"cherrie-toggle-group--outline"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
ToggleGroupRoot.displayName = "ToggleGroup.Root";

/** 헤드리스 부위 item */
const ToggleGroupItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "outline", size?: "sm", iconOnly?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ToggleGroupItem({ className, children, variant, size, iconOnly, ...props }, ref) {
  return h(H.Item, { "type": "button", ...props, ref, className: cx("cherrie-toggle-button", {"outline":"cherrie-toggle-button--outline"}[/** @type {NonNullable<typeof variant>} */ (variant)], {"sm":"cherrie-toggle-button--sm"}[/** @type {NonNullable<typeof size>} */ (size)], iconOnly && "cherrie-toggle-button--icon", className) }, children);
});
ToggleGroupItem.displayName = "ToggleGroup.Item";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ value(...args: unknown[]): unknown; set(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const ToggleGroup = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, orientation, inToolbar)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { mode?: string; orientation?: string; inToolbar?: boolean }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "ToggleGroup",
  Root: ToggleGroupRoot,
  Item: ToggleGroupItem,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
