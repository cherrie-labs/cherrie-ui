/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FieldValidate.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/field-validate.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { FieldValidateSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const FieldValidate: ((props: ProviderProps<SpecApi<FieldValidateSpec>, SpecEvents<FieldValidateSpec>> & {  }) => React.ReactElement) & {
  Form: StaticPart<"form", {  }>;
  Control: StaticPart<"input", {  }>;
  useApi(): SpecApi<FieldValidateSpec> | null;
  Headless: HeadlessOf<FieldValidateSpec>;
};
/** `<FieldValidate.Form>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FieldValidateForm: (typeof FieldValidate)["Form"];
/** `<FieldValidate.Control>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FieldValidateControl: (typeof FieldValidate)["Control"];
