/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Tabs.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/tabs.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TabsSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Tabs: ((props: ProviderProps<SpecApi<TabsSpec>, SpecEvents<TabsSpec>> & { variant?: "line" | "segmented" | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"section", { variant?: "segmented" | undefined }>;
  List: StaticPart<"div", {  }>;
  Tab: StaticPart<"button", {  }>;
  Panel: StaticPart<"div", { value?: string | undefined }>;
  useApi(): SpecApi<TabsSpec> | null;
  Headless: HeadlessOf<TabsSpec>;
};
/** `<Tabs.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TabsRoot: (typeof Tabs)["Root"];
/** `<Tabs.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TabsList: (typeof Tabs)["List"];
/** `<Tabs.Tab>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TabsTab: (typeof Tabs)["Tab"];
/** `<Tabs.Panel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TabsPanel: (typeof Tabs)["Panel"];
