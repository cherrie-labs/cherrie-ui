/* 생성물 — 고치지 않는다. 원천: src/react/FieldValidate.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { fieldValidate as spec } from "../headless/core/field-validate.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/field-validate.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "field-validate": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "control" | "error">} */
  spec,
  { decorate: describe, displayName: "FieldValidate" }
);
const FieldValidateError = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FieldValidateError2({ className, children, ...props }, ref) {
    return h(H.Error, { ...props, ref, className: cx("cherrie-field__error", className) }, children);
  }
);
FieldValidateError.displayName = "FieldValidate.Error";
const FieldValidateForm = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FieldValidateForm2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx(className) }, children);
  }
);
FieldValidateForm.displayName = "FieldValidate.Form";
const FieldValidateControl = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function FieldValidateControl2({ className, children, ...props }, ref) {
    return h(H.Control, { ...props, ref, className: cx(className) }, children);
  }
);
FieldValidateControl.displayName = "FieldValidate.Control";
export const FieldValidate = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & {  }} props
  * @returns {React.ReactElement}
  */
  function FieldValidate2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Form: FieldValidateForm,
    Control: FieldValidateControl,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
