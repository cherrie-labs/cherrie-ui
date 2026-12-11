/* 생성물 — 고치지 않는다. 원천: src/partmap/field-validate.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { fieldValidate as spec } from "../headless/core/field-validate.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/field-validate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "field-validate": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root" | "control" | "error">} */ (spec), { decorate: describe, displayName: "FieldValidate" });

/** 헤드리스 부위 error. 헤드리스가 칸마다 처음 틀릴 때 만드는 오류 문장 칸. 칸을 감싼 [data-cherrie-part="field"] 끝(도움말 아래), 없으면 칸 바로 뒤. 스크립트 태그 묶음은 제출 때 표지 없는 칸 묶음(cherrie-field)에 이 표지를 달아 준다(src/js/00-core.js). React·Vue 는 늘 칸 바로 뒤에 그린다(칸이 묶음의 마지막이면 같은 자리) */
const FieldValidateError = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FieldValidateError({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
FieldValidateError.displayName = "FieldValidate.Error";

/** 헤드리스 부위 root. 검사할 폼. 모양 클래스는 작성자가 고른다(cherrie-stack 등) */
const FieldValidateForm = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FieldValidateForm({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx(className) }, children);
});
FieldValidateForm.displayName = "FieldValidate.Form";

/** 헤드리스 부위 control. 폼 안의 입력 칸(input·select·textarea). 헤드리스가 제출 때마다 다시 찾고 validity 를 읽는다. 모양은 TextField 등 각 부품의 클래스 */
const FieldValidateControl = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function FieldValidateControl({ className, children, ...props }, ref) {
  return h(H.Control, { ...props, ref, className: cx(className) }, children);
});
FieldValidateControl.displayName = "FieldValidate.Control";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ invalid(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(Error)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const FieldValidate = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "FieldValidate",
  Form: FieldValidateForm,
  Control: FieldValidateControl,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
