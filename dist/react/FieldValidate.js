/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FieldValidate.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { fieldValidate as spec } from "../headless/core/field-validate.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/field-validate.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "field-validate": classes });
const H = createComponent(spec, { decorate: describe, displayName: "FieldValidate" });
const FieldValidateError = forwardPart(function FieldValidateError2({ className, children, ...props }, ref) {
  return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
});
FieldValidateError.displayName = "FieldValidate.Error";
const FieldValidateForm = forwardPart(function FieldValidateForm2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx(className) }, children);
});
FieldValidateForm.displayName = "FieldValidate.Form";
const FieldValidateControl = forwardPart(function FieldValidateControl2({ className, children, ...props }, ref) {
  return h(H.Control, { ...props, ref, className: cx(className) }, children);
});
FieldValidateControl.displayName = "FieldValidate.Control";
export const FieldValidate = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "FieldValidate", Form: FieldValidateForm, Control: FieldValidateControl, useApi: H.useApi, Headless: H });
export { FieldValidateForm, FieldValidateControl };
