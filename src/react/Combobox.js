/* 생성물 — 고치지 않는다. 원천: src/partmap/combobox.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { combobox as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
const H = createComponent(spec, { decorate: describe, displayName: "Combobox" });

/** 헤드리스 부위 hidden. 헤드리스가 만드는 폼 값 칸 */
const ComboboxHidden = React.forwardRef(function ComboboxHidden({ className, children, ...props }, ref) {
  return h(H.Hidden, { ...props, ref, className: cx(className) }, children);
});
ComboboxHidden.displayName = "Combobox.Hidden";

/** 헤드리스 부위 clear */
const ComboboxClear = React.forwardRef(function ComboboxClear({ className, children, ...props }, ref) {
  return h(H.Clear, { ...props, ref, className: cx("cherrie-combobox__clear", className) }, children);
});
ComboboxClear.displayName = "Combobox.Clear";

/** 헤드리스 부위 toggle */
const ComboboxToggle = React.forwardRef(function ComboboxToggle({ className, children, ...props }, ref) {
  return h(H.Toggle, { ...props, ref, className: cx("cherrie-combobox__toggle", className) }, children);
});
ComboboxToggle.displayName = "Combobox.Toggle";

/** 헤드리스 부위 listbox */
const ComboboxListbox = React.forwardRef(function ComboboxListbox({ className, children, ...props }, ref) {
  return h(H.Listbox, { ...props, ref, className: cx("cherrie-listbox", className) }, children);
});
ComboboxListbox.displayName = "Combobox.Listbox";

/** 헤드리스 부위 live. 결과 수를 읽어 주는 알림 칸. 화면에서 숨긴 모양은 헤드리스가 준다 */
const ComboboxLive = React.forwardRef(function ComboboxLive({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx(className) }, children);
});
ComboboxLive.displayName = "Combobox.Live";

/** 헤드리스 부위 root */
const ComboboxRoot = React.forwardRef(function ComboboxRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-combobox", className) }, children, h(ComboboxListbox), h(ComboboxLive));
});
ComboboxRoot.displayName = "Combobox.Root";

/** 디자인만의 부위(div) */
const ComboboxControl = React.forwardRef(function ComboboxControl({ as, className, children, ...props }, ref) {
  return h(React.Fragment, null, h(as || "div", { ...props, ref, className: cx("cherrie-combobox__control", className) }, children == null ? children : h(H.Scope, { ranks: {"hidden":0,"clear":0,"toggle":0} }, children), h(H.Slot, { part: "clear", rank: 0, render: ComboboxClear }), h(H.Slot, { part: "toggle", rank: 0, render: ComboboxToggle })), h(H.Slot, { part: "hidden", rank: 0, render: ComboboxHidden }));
});
ComboboxControl.displayName = "Combobox.Control";

/** 헤드리스 부위 input */
const ComboboxInput = React.forwardRef(function ComboboxInput({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Input, { "type": "text", ...props, ref, className: cx("cherrie-combobox__input", className) }, children == null ? children : h(H.Scope, { ranks: {"hidden":1,"clear":1,"toggle":1} }, children)), h(H.Slot, { part: "hidden", rank: 1, render: ComboboxHidden }), h(H.Slot, { part: "clear", rank: 1, render: ComboboxClear }), h(H.Slot, { part: "toggle", rank: 1, render: ComboboxToggle }));
});
ComboboxInput.displayName = "Combobox.Input";

/** 헤드리스 부위 source */
const ComboboxSource = React.forwardRef(function ComboboxSource({ className, children, ...props }, ref) {
  return h(H.Source, { "hidden": true, ...props, ref, className: cx("cherrie-combobox__source", className) }, children);
});
ComboboxSource.displayName = "Combobox.Source";

/** 헤드리스 부위 sourceOption */
const ComboboxSourceOption = React.forwardRef(function ComboboxSourceOption({ className, children, ...props }, ref) {
  return h(H.SourceOption, { ...props, ref, className: cx(className) }, children);
});
ComboboxSourceOption.displayName = "Combobox.SourceOption";

/** 공급자. DOM 을 그리지 않는다. 옵션(disabled, readOnly, invalid, async, creatable, debounce, name, emptyText, loadingText, inputValue, hiddenValue)·제어 값(open, value)·on<사건> 을 prop 으로 받는다 */
export function Combobox(props) {
  return h(H, props);
}
// 만들어 넣는 부위(Hidden, Clear, Toggle, Listbox, Live)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Combobox, {
  Root: ComboboxRoot,
  Control: ComboboxControl,
  Input: ComboboxInput,
  Source: ComboboxSource,
  SourceOption: ComboboxSourceOption,
  useApi: H.useApi,
  Headless: H
});
