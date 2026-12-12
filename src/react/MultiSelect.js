/* 생성물 — 고치지 않는다. 원천: src/partmap/multi-select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { multiSelect as spec } from "../headless/core/multi-select.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/multi-select.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "multi-select": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").MultiSelectSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "MultiSelect" });

/** 헤드리스 부위 tagList. 헤드리스가 입력 칸 앞에 만드는 태그 줄(display: contents) */
const MultiSelectTagList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectTagList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.TagList), { ...props, ref, className: cx(className) }, children);
});
MultiSelectTagList.displayName = "MultiSelect.TagList";

/** 헤드리스 부위 clear */
const MultiSelectClear = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectClear({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Clear), { ...props, ref, className: cx("cherrie-multi-select__clear", className) }, children);
});
MultiSelectClear.displayName = "MultiSelect.Clear";

/** 헤드리스 부위 toggle */
const MultiSelectTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Toggle), { ...props, ref, className: cx("cherrie-multi-select__toggle", className) }, children);
});
MultiSelectTrigger.displayName = "MultiSelect.Trigger";

/** 헤드리스 부위 values. 헤드리스가 만드는 폼 값 칸 묶음(고른 값마다 숨은 칸 하나) */
const MultiSelectHiddenInputs = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectHiddenInputs({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Values), { ...props, ref, className: cx(className) }, children);
});
MultiSelectHiddenInputs.displayName = "MultiSelect.HiddenInputs";

/** 헤드리스 부위 listbox */
const MultiSelectListbox = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectListbox({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Listbox), { ...props, ref, className: cx("cherrie-listbox", className) }, children);
});
MultiSelectListbox.displayName = "MultiSelect.Listbox";

/** 헤드리스 부위 live. 고르기·지우기를 읽어 주는 알림 칸. 화면에서 숨긴 모양은 헤드리스가 준다 */
const MultiSelectLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx(className) }, children);
});
MultiSelectLive.displayName = "MultiSelect.Live";

/** 헤드리스 부위 root */
const MultiSelectField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectField({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-multi-select", className) }, children, h(MultiSelectHiddenInputs), h(MultiSelectListbox), h(MultiSelectLive));
});
MultiSelectField.displayName = "MultiSelect.Field";

/** 디자인만의 부위(div) */
const MultiSelectInputGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectInputGroup({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-multi-select__control", className) }, children == null ? children : h(H.Scope, { ranks: {"clear":0,"toggle":0} }, children), h(H.Slot, { part: "clear", rank: 0, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 0, render: MultiSelectTrigger }));
});
MultiSelectInputGroup.displayName = "MultiSelect.InputGroup";

/** 디자인만의 부위(div). 태그 줄과 입력 칸을 한 줄에 흘리는 상자 */
const MultiSelectTags = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectTags({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-multi-select__tags", className) }, children);
});
MultiSelectTags.displayName = "MultiSelect.Tags";

/** 헤드리스 부위 input. 자리 글자는 공급자 placeholder 로 준다. 고른 것이 있으면 헤드리스가 비운다(입력 칸에 직접 준 값은 작성자 값이라 비우지 않는다) */
const MultiSelectInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectInput({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(MultiSelectTagList), h(/** @type {React.ElementType} */ (H.Input), { "type": "text", ...props, ref, className: cx("cherrie-multi-select__input", className) }, children == null ? children : h(H.Scope, { ranks: {"clear":1,"toggle":1} }, children)), h(H.Slot, { part: "clear", rank: 1, render: MultiSelectClear }), h(H.Slot, { part: "toggle", rank: 1, render: MultiSelectTrigger }));
});
MultiSelectInput.displayName = "MultiSelect.Input";

/** 헤드리스 부위 source */
const MultiSelectSource = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectSource({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Source), { "hidden": true, "multiple": true, ...props, ref, className: cx("cherrie-multi-select__source", className) }, children);
});
MultiSelectSource.displayName = "MultiSelect.Source";

/** 헤드리스 부위 sourceOption */
const MultiSelectOption = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function MultiSelectOption({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.SourceOption), { ...props, ref, className: cx(className) }, children);
});
MultiSelectOption.displayName = "MultiSelect.Option";
// 붙기 전에 공급자가 자식에서 이 부위의 항목을 미리 훑는다(명세의 ahead)
H.alias(MultiSelectOption, "sourceOption");

// 만들어 넣는 부위(TagList, Clear, Trigger, HiddenInputs, Listbox, Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const MultiSelect = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(disabled, readOnly, invalid, name, placeholder, maxVisible, max, emptyText)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { disabled?: boolean | undefined; readOnly?: boolean | undefined; invalid?: boolean | undefined; name?: string | undefined; placeholder?: string | undefined; maxVisible?: number | undefined; max?: number | undefined; emptyText?: string | undefined; value?: readonly string[] | null | undefined; defaultValue?: readonly string[] | null | undefined; onValueChange?: ((value: string[]) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "MultiSelect",
  Field: MultiSelectField,
  InputGroup: MultiSelectInputGroup,
  Tags: MultiSelectTags,
  Input: MultiSelectInput,
  Source: MultiSelectSource,
  Option: MultiSelectOption,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<MultiSelect.Field>) 대신 이 이름을 가져다 쓴다
export { MultiSelectField, MultiSelectInputGroup, MultiSelectTags, MultiSelectInput, MultiSelectSource, MultiSelectOption };
