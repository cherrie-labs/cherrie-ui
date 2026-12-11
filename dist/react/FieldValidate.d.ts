/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FieldValidate.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/field-validate.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { FieldValidateSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const FieldValidate: ((props: ProviderProps<SpecApi<FieldValidateSpec>, SpecEvents<FieldValidateSpec>> & {  }) => React.ReactElement) & {
  Form: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"form"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  Control: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  useApi(): SpecApi<FieldValidateSpec> | null;
  Headless: HeadlessOf<FieldValidateSpec>;
};
