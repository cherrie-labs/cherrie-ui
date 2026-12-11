/* 생성물 — 고치지 않는다. 원천: src/partmap/tag-input.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { tagInput as spec } from "../headless/core/tag-input.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/tag-input.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "tag-input": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").TagInputSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "TagInput" });

/** 헤드리스 부위 tags. 헤드리스가 입력 칸 앞에 만드는 태그 자리(display: contents) */
const TagInputTags = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputTags({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Tags), { ...props, ref, className: cx(className) }, children);
});
TagInputTags.displayName = "TagInput.Tags";

/** 헤드리스 부위 values. 헤드리스가 만드는 폼 값 칸 묶음(맞는 태그마다 숨은 input) */
const TagInputHiddenValues = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputHiddenValues({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Values), { ...props, ref, className: cx(className) }, children);
});
TagInputHiddenValues.displayName = "TagInput.HiddenValues";

/** 헤드리스 부위 error. 헤드리스가 만드는 오류 문장 칸 */
const TagInputError = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputError({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Error), { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
TagInputError.displayName = "TagInput.Error";

/** 헤드리스 부위 listbox. 제안이 있을 때만 만든다 */
const TagInputListbox = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputListbox({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Listbox), { ...props, ref, className: cx("cherrie-listbox", className) }, children);
});
TagInputListbox.displayName = "TagInput.Listbox";

/** 헤드리스 부위 live. 결과 수·지운 태그를 읽어 주는 알림 칸. 제안이 있을 때만 만든다 */
const TagInputLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx(className) }, children);
});
TagInputLive.displayName = "TagInput.Live";

/** 디자인만의 부위(div). 필드 묶음. 오류 문장이 이 묶음 끝에 붙는다 */
const TagInputField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputField({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-field", className) }, children == null ? children : h(H.Scope, { ranks: {"error":0} }, children), h(H.Slot, { part: "error", rank: 0, render: TagInputError }));
});
TagInputField.displayName = "TagInput.Field";

/** 헤드리스 부위 root */
const TagInputRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-tag-input", className) }, children, h(TagInputHiddenValues), h(TagInputListbox), h(TagInputLive));
});
TagInputRoot.displayName = "TagInput.Root";

/** 헤드리스 부위 control. 칸 틀. 빈 곳을 누르면 입력 칸에 초점. 중복·상한에 걸리면 흔들린다(data-shake) */
const TagInputControl = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputControl({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Control), { ...props, ref, className: cx("cherrie-tag-input__control", className) }, children == null ? children : h(H.Scope, { ranks: {"error":1} }, children)), h(H.Slot, { part: "error", rank: 1, render: TagInputError }));
});
TagInputControl.displayName = "TagInput.Control";

/** 헤드리스 부위 input */
const TagInputInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputInput({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(TagInputTags), h(/** @type {React.ElementType} */ (H.Input), { "type": "text", ...props, ref, className: cx("cherrie-tag-input__input", className) }, children));
});
TagInputInput.displayName = "TagInput.Input";

/** 헤드리스 부위 source. 제안 목록의 원천 */
const TagInputSource = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputSource({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Source), { "hidden": true, ...props, ref, className: cx("cherrie-tag-input__source", className) }, children);
});
TagInputSource.displayName = "TagInput.Source";

/** 헤드리스 부위 sourceOption */
const TagInputOption = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function TagInputOption({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.SourceOption), { ...props, ref, className: cx(className) }, children);
});
TagInputOption.displayName = "TagInput.Option";

// 만들어 넣는 부위(Tags, HiddenValues, Error, Listbox, Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const TagInput = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(disabled, readOnly, max, validate, pattern, invalidText, initial, name, placeholder, describedBy)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { disabled?: boolean | undefined; readOnly?: boolean | undefined; max?: number | undefined; validate?: "email" | undefined; pattern?: string | undefined; invalidText?: string | undefined; initial?: string | undefined; name?: string | undefined; placeholder?: string | undefined; describedBy?: string | undefined; value?: readonly string[] | null | undefined; defaultValue?: readonly string[] | null | undefined; onValueChange?: ((value: string[]) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "TagInput",
  Field: TagInputField,
  Root: TagInputRoot,
  Control: TagInputControl,
  Input: TagInputInput,
  Source: TagInputSource,
  Option: TagInputOption,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<TagInput.Field>) 대신 이 이름을 가져다 쓴다
export { TagInputField, TagInputRoot, TagInputControl, TagInputInput, TagInputSource, TagInputOption };
