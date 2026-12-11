/* 생성물 — 고치지 않는다. 원천: src/partmap/combobox.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { combobox as spec } from "../headless/core/combobox.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/combobox.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "combobox": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ComboboxSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Combobox" });

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸 */
const ComboboxHiddenInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxHiddenInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Hidden), { ...props, ref, className: cx(className) }, children);
});
ComboboxHiddenInput.displayName = "Combobox.HiddenInput";

/** 헤드리스 부위 clear */
const ComboboxClear = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxClear({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Clear), { ...props, ref, className: cx("cherrie-combobox__clear", className) }, children);
});
ComboboxClear.displayName = "Combobox.Clear";

/** 헤드리스 부위 toggle */
const ComboboxTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Toggle), { ...props, ref, className: cx("cherrie-combobox__toggle", className) }, children);
});
ComboboxTrigger.displayName = "Combobox.Trigger";

/** 헤드리스 부위 listbox */
const ComboboxListbox = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxListbox({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Listbox), { ...props, ref, className: cx("cherrie-listbox", className) }, children);
});
ComboboxListbox.displayName = "Combobox.Listbox";

/** 헤드리스 부위 live. 결과 수를 읽어 주는 알림 칸. 화면에서 숨긴 모양은 헤드리스가 준다 */
const ComboboxLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx(className) }, children);
});
ComboboxLive.displayName = "Combobox.Live";

/** 헤드리스 부위 root */
const ComboboxField = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxField({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-combobox", className) }, children, h(ComboboxListbox), h(ComboboxLive));
});
ComboboxField.displayName = "Combobox.Field";

/** 디자인만의 부위(div) */
const ComboboxInputGroup = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxInputGroup({ as, className, children, ...props }, ref) {
  return h(React.Fragment, null, h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-combobox__control", className) }, children == null ? children : h(H.Scope, { ranks: {"hidden":0,"clear":0,"toggle":0} }, children), h(H.Slot, { part: "clear", rank: 0, render: ComboboxClear }), h(H.Slot, { part: "toggle", rank: 0, render: ComboboxTrigger })), h(H.Slot, { part: "hidden", rank: 0, render: ComboboxHiddenInput }));
});
ComboboxInputGroup.displayName = "Combobox.InputGroup";

/** 헤드리스 부위 input */
const ComboboxInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxInput({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Input), { "type": "text", ...props, ref, className: cx("cherrie-combobox__input", className) }, children == null ? children : h(H.Scope, { ranks: {"hidden":1,"clear":1,"toggle":1} }, children)), h(H.Slot, { part: "hidden", rank: 1, render: ComboboxHiddenInput }), h(H.Slot, { part: "clear", rank: 1, render: ComboboxClear }), h(H.Slot, { part: "toggle", rank: 1, render: ComboboxTrigger }));
});
ComboboxInput.displayName = "Combobox.Input";

/** 헤드리스 부위 source */
const ComboboxSource = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxSource({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Source), { "hidden": true, ...props, ref, className: cx("cherrie-combobox__source", className) }, children);
});
ComboboxSource.displayName = "Combobox.Source";

/** 헤드리스 부위 sourceOption */
const ComboboxOption = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ComboboxOption({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.SourceOption), { ...props, ref, className: cx(className) }, children);
});
ComboboxOption.displayName = "Combobox.Option";
// 붙기 전에 공급자가 자식에서 이 부위의 항목을 미리 훑는다(명세의 ahead)
H.alias(ComboboxOption, "sourceOption");

// 만들어 넣는 부위(HiddenInput, Clear, Trigger, Listbox, Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Combobox = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(disabled, readOnly, invalid, async, creatable, debounce, name, emptyText, loadingText, inputValue, hiddenValue)·제어 값(open, value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { disabled?: boolean | undefined; readOnly?: boolean | undefined; invalid?: boolean | undefined; async?: boolean | undefined; creatable?: boolean | undefined; debounce?: number | undefined; name?: string | undefined; emptyText?: string | undefined; loadingText?: string | undefined; inputValue?: string | undefined; hiddenValue?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Combobox",
  Field: ComboboxField,
  InputGroup: ComboboxInputGroup,
  Input: ComboboxInput,
  Source: ComboboxSource,
  Option: ComboboxOption,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Combobox.Field>) 대신 이 이름을 가져다 쓴다
export { ComboboxField, ComboboxInputGroup, ComboboxInput, ComboboxSource, ComboboxOption };
