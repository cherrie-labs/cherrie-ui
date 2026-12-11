/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Toolbar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/toolbar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ToolbarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Toolbar: ((props: ProviderProps<SpecApi<ToolbarSpec>, SpecEvents<ToolbarSpec>> & { orientation?: "horizontal" | "vertical" | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Items: StaticPart<"div", {  }>;
  Group: StaticPart<"div", {  }>;
  Separator: StaticPart<"hr", {  }>;
  Item: StaticPart<"button", {  }>;
  useApi(): SpecApi<ToolbarSpec> | null;
  Headless: HeadlessOf<ToolbarSpec>;
};
/** `<Toolbar.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToolbarRoot: (typeof Toolbar)["Root"];
/** `<Toolbar.Items>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToolbarItems: (typeof Toolbar)["Items"];
/** `<Toolbar.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToolbarGroup: (typeof Toolbar)["Group"];
/** `<Toolbar.Separator>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToolbarSeparator: (typeof Toolbar)["Separator"];
/** `<Toolbar.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ToolbarItem: (typeof Toolbar)["Item"];
