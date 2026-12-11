/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FormLayout.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/form-layout.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const FormLayout: ((props: ProviderProps<{ showSummary(...args: unknown[]): unknown; hideSummary(...args: unknown[]): unknown; focusField(...args: unknown[]): unknown }> & {  }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<Omit<React.ComponentPropsWithoutRef<"form">, "orientation"> & { as?: React.ElementType; orientation?: "horizontal" } & React.RefAttributes<HTMLElementTagNameMap["form"]>>;
  Summary: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SummaryBody: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SummaryTitle: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  SummaryList: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Control: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Group: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"fieldset"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["fieldset"]>>;
  Legend: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"legend"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["legend"]>>;
  Description: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"p"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["p"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Actions: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { showSummary(...args: unknown[]): unknown; hideSummary(...args: unknown[]): unknown; focusField(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "summary" | "title" | "list" | "control">;
};
