/* 생성물 — 고치지 않는다. 원천: src/partmap/select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { select as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Select" });

/** 헤드리스 부위 trigger. 헤드리스가 원본 뒤에 만드는 트리거 단추(role=combobox) */
const SelectTrigger = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SelectTrigger({ className, children, ...props }, ref) {
  return h(H.Trigger, { ...props, ref, className: cx("cherrie-select", "cherrie-select__trigger", className) }, children);
});
SelectTrigger.displayName = "Select.Trigger";

/** 헤드리스 부위 listbox */
const SelectListbox = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SelectListbox({ className, children, ...props }, ref) {
  return h(H.Listbox, { ...props, ref, className: cx("cherrie-menu", "cherrie-select__list", className) }, children);
});
SelectListbox.displayName = "Select.Listbox";

/** 헤드리스 부위 sheet. 좁은 손가락 화면(639.98px 이하, pointer coarse)에서 같은 목록을 여는 바닥 시트(<dialog data-cherrie="bottom-sheet">). 헤드리스가 뿌리 끝에 만들어 넣고, 끌기·높이 맞춤은 바닥 시트 부품이 맡는다 */
const SelectSheet = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SelectSheet({ className, children, ...props }, ref) {
  return h(H.Sheet, { ...props, ref, className: cx("cherrie-bottom-sheet", "cherrie-select__sheet", className) }, children);
});
SelectSheet.displayName = "Select.Sheet";

/** 헤드리스 부위 root. 원본 select 를 감싸는 상자. 화살표 아이콘(svg, caret-down)은 작성자가 원본 뒤에 둔다 */
const SelectRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SelectRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-select-wrap", className) }, children, h(SelectListbox), h(SelectSheet));
});
SelectRoot.displayName = "Select.Root";

/** 헤드리스 부위 source. 값·폼 제출·required·disabled 의 원천인 원본 select. 헤드리스가 탭 순서와 낭독에서 뺀다. 크기 변형(size)은 트리거가 디자인 CSS(:has)로 따른다 */
const SelectSource = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SelectSource({ className, children, size, ...props }, ref) {
  return h(React.Fragment, null, h(H.Source, { ...props, ref, className: cx("cherrie-select", {"sm":"cherrie-select--sm","lg":"cherrie-select--lg"}[/** @type {NonNullable<typeof size>} */ (size)], className) }, children), h(SelectTrigger));
});
SelectSource.displayName = "Select.Source";

/** 헤드리스 부위 sourceOption */
const SelectOption = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SelectOption({ className, children, ...props }, ref) {
  return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
});
SelectOption.displayName = "Select.Option";

/** 헤드리스 부위 label. 원본 select 의 이름표(<label for>). 트리거가 aria-labelledby 로 가리킨다 */
const SelectLabel = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function SelectLabel({ className, children, ...props }, ref) {
  return h(H.Label, { ...props, ref, className: cx(className) }, children);
});
SelectLabel.displayName = "Select.Label";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(disabled, invalid, describedby, required, ariaLabel, labelledby, inSheet, snap)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Select(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Trigger, Listbox, Sheet)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Select, {
  Root: SelectRoot,
  Source: SelectSource,
  Option: SelectOption,
  Label: SelectLabel,
  useApi: H.useApi,
  Headless: H
});
