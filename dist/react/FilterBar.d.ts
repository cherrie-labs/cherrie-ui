/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/FilterBar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/filter-bar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { FilterBarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const FilterBar: ((props: ProviderProps<SpecApi<FilterBarSpec>, SpecEvents<FilterBarSpec>> & { sheet?: string | undefined; sheetFound?: boolean | undefined; sheetMade?: boolean | undefined; sheetBody?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Search: StaticPart<"div", {  }>;
  Group: StaticPart<"div", {  }>;
  Label: StaticPart<"span", {  }>;
  Separator: StaticPart<"hr", {  }>;
  Actions: StaticPart<"div", {  }>;
  ActionLabel: StaticPart<"span", {  }>;
  Reset: StaticPart<"button", {  }>;
  useApi(): SpecApi<FilterBarSpec> | null;
  Headless: HeadlessOf<FilterBarSpec>;
};
/** `<FilterBar.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarRoot: (typeof FilterBar)["Root"];
/** `<FilterBar.Search>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarSearch: (typeof FilterBar)["Search"];
/** `<FilterBar.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarGroup: (typeof FilterBar)["Group"];
/** `<FilterBar.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarLabel: (typeof FilterBar)["Label"];
/** `<FilterBar.Separator>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarSeparator: (typeof FilterBar)["Separator"];
/** `<FilterBar.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarActions: (typeof FilterBar)["Actions"];
/** `<FilterBar.ActionLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarActionLabel: (typeof FilterBar)["ActionLabel"];
/** `<FilterBar.Reset>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const FilterBarReset: (typeof FilterBar)["Reset"];
