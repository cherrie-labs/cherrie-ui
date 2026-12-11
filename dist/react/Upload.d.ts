/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Upload.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/upload.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { HeadlessComponent } from "../headless/react/index.js";
import type { ProviderProps } from "./types.js";

export declare const Upload: ((props: ProviderProps<{ progress(...args: unknown[]): unknown; fail(...args: unknown[]): unknown; remove(...args: unknown[]): unknown; rows(...args: unknown[]): unknown }> & { required?: boolean; disabled?: boolean; maxSize?: number; errorMissing?: string }) => React.ReactElement) & {
  Root: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  Dropzone: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"label"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["label"]>>;
  Input: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"input"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["input"]>>;
  Icon: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"svg"> & { as?: React.ElementType } & React.RefAttributes<SVGElementTagNameMap["svg"]>>;
  Title: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  Hint: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"span"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["span"]>>;
  List: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"ul"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["ul"]>>;
  Row: React.ForwardRefExoticComponent<React.ComponentPropsWithoutRef<"div"> & { as?: React.ElementType } & React.RefAttributes<HTMLElementTagNameMap["div"]>>;
  useApi(): { progress(...args: unknown[]): unknown; fail(...args: unknown[]): unknown; remove(...args: unknown[]): unknown; rows(...args: unknown[]): unknown } | null;
  Headless: HeadlessComponent<"root" | "drop" | "input" | "list" | "row">;
};
