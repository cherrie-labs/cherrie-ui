/* 생성물 — 고치지 않는다. 원천: src/partmap/toggle-group.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { toggleGroup as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "ToggleGroup" });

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

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, orientation, inToolbar)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function ToggleGroup(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(ToggleGroup, {
  Root: ToggleGroupRoot,
  Item: ToggleGroupItem,
  useApi: H.useApi,
  Headless: H
});
