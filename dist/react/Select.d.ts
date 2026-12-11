/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Select.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/select.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SelectSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Select: ((props: ProviderProps<SpecApi<SelectSpec>, SpecEvents<SelectSpec>> & { disabled?: boolean | undefined; invalid?: string | undefined; describedby?: string | undefined; required?: boolean | undefined; ariaLabel?: string | undefined; labelledby?: string | undefined; inSheet?: boolean | undefined; snap?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Source: StaticPart<"select", { size?: "sm" | "lg" | undefined }>;
  Option: StaticPart<"option", {  }>;
  Label: StaticPart<"label", {  }>;
  useApi(): SpecApi<SelectSpec> | null;
  Headless: HeadlessOf<SelectSpec>;
};
/** `<Select.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectRoot: (typeof Select)["Root"];
/** `<Select.Source>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectSource: (typeof Select)["Source"];
/** `<Select.Option>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectOption: (typeof Select)["Option"];
/** `<Select.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SelectLabel: (typeof Select)["Label"];
