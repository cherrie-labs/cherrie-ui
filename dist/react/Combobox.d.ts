/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Combobox.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/combobox.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ComboboxSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Combobox: ((props: ProviderProps<SpecApi<ComboboxSpec>, SpecEvents<ComboboxSpec>> & { disabled?: boolean | undefined; readOnly?: boolean | undefined; invalid?: boolean | undefined; async?: boolean | undefined; creatable?: boolean | undefined; debounce?: number | undefined; name?: string | undefined; emptyText?: string | undefined; loadingText?: string | undefined; inputValue?: string | undefined; hiddenValue?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Field: StaticPart<"div", {  }>;
  InputGroup: StaticPart<"div", {  }>;
  Input: StaticPart<"input", {  }>;
  Source: StaticPart<"select", {  }>;
  Option: StaticPart<"option", {  }>;
  useApi(): SpecApi<ComboboxSpec> | null;
  Headless: HeadlessOf<ComboboxSpec>;
};
/** `<Combobox.Field>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComboboxField: (typeof Combobox)["Field"];
/** `<Combobox.InputGroup>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComboboxInputGroup: (typeof Combobox)["InputGroup"];
/** `<Combobox.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComboboxInput: (typeof Combobox)["Input"];
/** `<Combobox.Source>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComboboxSource: (typeof Combobox)["Source"];
/** `<Combobox.Option>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ComboboxOption: (typeof Combobox)["Option"];
