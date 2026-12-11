/* 생성물 — 고치지 않는다. 원천: src/partmap/select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { select as spec } from "../headless/core/select.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe, createElementDecorator } from "../design/describe.js";
import { classes } from "../design/classes/select.js";
import { classes as bottomSheetClasses } from "../design/classes/bottom-sheet.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품과 중첩 부품(bottom-sheet)의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "select": classes, "bottom-sheet": bottomSheetClasses });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").SelectSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, decorateElement: createElementDecorator(describe), displayName: "Select" });

/** 헤드리스 부위 trigger. 헤드리스가 원본 뒤에 만드는 트리거 단추(role=combobox) */
const SelectTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Trigger), { ...props, ref, className: cx("cherrie-select", "cherrie-select__trigger", className) }, children);
});
SelectTrigger.displayName = "Select.Trigger";

/** 헤드리스 부위 listbox */
const SelectListbox = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectListbox({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Listbox), { ...props, ref, className: cx("cherrie-menu", "cherrie-select__list", className) }, children);
});
SelectListbox.displayName = "Select.Listbox";

/** 헤드리스 부위 sheet. 좁은 손가락 화면(639.98px 이하, pointer coarse)에서 같은 목록을 여는 바닥 시트(<dialog data-cherrie="bottom-sheet">). 헤드리스가 뿌리 끝에 만들어 넣고, 끌기·높이 맞춤은 바닥 시트 부품이 맡는다 */
const SelectSheet = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectSheet({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Sheet), { ...props, ref, className: cx("cherrie-bottom-sheet", "cherrie-select__sheet", className) }, children);
});
SelectSheet.displayName = "Select.Sheet";

/** 헤드리스 부위 root. 원본 select 를 감싸는 상자. 화살표 아이콘(svg, caret-down)은 작성자가 원본 뒤에 둔다 */
const SelectRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-select-wrap", className) }, children, h(SelectListbox), h(SelectSheet));
});
SelectRoot.displayName = "Select.Root";

/** 헤드리스 부위 source. 값·폼 제출·required·disabled 의 원천인 원본 select. 헤드리스가 탭 순서와 낭독에서 뺀다. 크기 변형(size)은 트리거가 디자인 CSS(:has)로 따른다 */
const SelectSource = forwardPart(/**
 * @param {import("./shared.js").PartProps & { size?: "sm" | "lg" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectSource({ className, children, size, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Source), { ...props, ref, className: cx("cherrie-select", {"sm":"cherrie-select--sm","lg":"cherrie-select--lg"}[/** @type {NonNullable<typeof size>} */ (size)], className) }, children), h(SelectTrigger));
});
SelectSource.displayName = "Select.Source";

/** 헤드리스 부위 sourceOption */
const SelectOption = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectOption({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.SourceOption), { ...props, ref, className: cx(className) }, children);
});
SelectOption.displayName = "Select.Option";

/** 헤드리스 부위 label. 원본 select 의 이름표(<label for>). 트리거가 aria-labelledby 로 가리킨다 */
const SelectLabel = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function SelectLabel({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Label), { ...props, ref, className: cx(className) }, children);
});
SelectLabel.displayName = "Select.Label";

// 만들어 넣는 부위(Trigger, Listbox, Sheet)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Select = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(disabled, invalid, describedby, required, ariaLabel, labelledby, inSheet, snap)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { disabled?: boolean | undefined; invalid?: string | undefined; describedby?: string | undefined; required?: boolean | undefined; ariaLabel?: string | undefined; labelledby?: string | undefined; inSheet?: boolean | undefined; snap?: string | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Select",
  Root: SelectRoot,
  Source: SelectSource,
  Option: SelectOption,
  Label: SelectLabel,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Select.Root>) 대신 이 이름을 가져다 쓴다
export { SelectRoot, SelectSource, SelectOption, SelectLabel };
