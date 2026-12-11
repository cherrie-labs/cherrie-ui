/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-group.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toggleGroup as spec } from "../headless/core/toggle-group.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/toggle-group.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "toggle-group": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ToggleGroupSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "ToggleGroup" });

/** 헤드리스 부위 root */
const ToggleGroupRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "outline" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ToggleGroupRoot({ className, children, variant, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-toggle-group", {"outline":"cherrie-toggle-group--outline"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
ToggleGroupRoot.displayName = "ToggleGroup.Root";

/** 헤드리스 부위 item */
const ToggleGroupItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "outline" | undefined, size?: "sm" | undefined, iconOnly?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ToggleGroupItem({ className, children, variant, size, iconOnly, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Item), { "type": "button", ...props, ref, className: cx("cherrie-toggle-button", {"outline":"cherrie-toggle-button--outline"}[/** @type {NonNullable<typeof variant>} */ (variant)], {"sm":"cherrie-toggle-button--sm"}[/** @type {NonNullable<typeof size>} */ (size)], iconOnly && "cherrie-toggle-button--icon", className) }, children);
});
ToggleGroupItem.displayName = "ToggleGroup.Item";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const ToggleGroup = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, orientation, inToolbar)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { mode?: "single" | "multiple" | undefined; orientation?: "horizontal" | "vertical" | undefined; inToolbar?: boolean | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "ToggleGroup",
  Root: ToggleGroupRoot,
  Item: ToggleGroupItem,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<ToggleGroup.Root>) 대신 이 이름을 가져다 쓴다
export { ToggleGroupRoot, ToggleGroupItem };
