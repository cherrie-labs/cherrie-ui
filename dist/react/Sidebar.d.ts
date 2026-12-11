/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Sidebar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/sidebar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { SidebarSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Sidebar: ((props: ProviderProps<SpecApi<SidebarSpec>, SpecEvents<SidebarSpec>> & { select?: boolean | undefined; sync?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"nav", {  }>;
  Brand: StaticPart<"p", {  }>;
  Group: StaticPart<"div", {  }>;
  GroupLabel: StaticPart<"p", {  }>;
  List: StaticPart<"ul", {  }>;
  Item: StaticPart<"a", {  }>;
  Trigger: StaticPart<"button", {  }>;
  Sub: StaticPart<"ul", {  }>;
  SubItem: StaticPart<"a", {  }>;
  Label: StaticPart<"span", {  }>;
  Count: StaticPart<"span", {  }>;
  Chevron: StaticPart<"span", {  }>;
  useApi(): SpecApi<SidebarSpec> | null;
  Headless: HeadlessOf<SidebarSpec>;
};
/** `<Sidebar.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarRoot: (typeof Sidebar)["Root"];
/** `<Sidebar.Brand>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarBrand: (typeof Sidebar)["Brand"];
/** `<Sidebar.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarGroup: (typeof Sidebar)["Group"];
/** `<Sidebar.GroupLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarGroupLabel: (typeof Sidebar)["GroupLabel"];
/** `<Sidebar.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarList: (typeof Sidebar)["List"];
/** `<Sidebar.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarItem: (typeof Sidebar)["Item"];
/** `<Sidebar.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarTrigger: (typeof Sidebar)["Trigger"];
/** `<Sidebar.Sub>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarSub: (typeof Sidebar)["Sub"];
/** `<Sidebar.SubItem>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarSubItem: (typeof Sidebar)["SubItem"];
/** `<Sidebar.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarLabel: (typeof Sidebar)["Label"];
/** `<Sidebar.Count>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarCount: (typeof Sidebar)["Count"];
/** `<Sidebar.Chevron>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SidebarChevron: (typeof Sidebar)["Chevron"];
