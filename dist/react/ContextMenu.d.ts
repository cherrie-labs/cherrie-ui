/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ContextMenu.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/context-menu.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ContextMenuSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const ContextMenu: ((props: ProviderProps<SpecApi<ContextMenuSpec>, SpecEvents<ContextMenuSpec>> & { contentId?: string | undefined }) => React.ReactElement) & {
  Trigger: StaticPart<"div", {  }>;
  Target: StaticPart<"div", {  }>;
  Content: StaticPart<"div", {  }>;
  Label: StaticPart<"div", {  }>;
  Item: StaticPart<"button", { tone?: "danger" | undefined }>;
  ItemText: StaticPart<"span", {  }>;
  Sub: StaticPart<"div", {  }>;
  SubContent: StaticPart<"div", {  }>;
  Separator: StaticPart<"hr", {  }>;
  useApi(): SpecApi<ContextMenuSpec> | null;
  Headless: HeadlessOf<ContextMenuSpec>;
};
/** `<ContextMenu.Trigger>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuTrigger: (typeof ContextMenu)["Trigger"];
/** `<ContextMenu.Target>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuTarget: (typeof ContextMenu)["Target"];
/** `<ContextMenu.Content>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuContent: (typeof ContextMenu)["Content"];
/** `<ContextMenu.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuLabel: (typeof ContextMenu)["Label"];
/** `<ContextMenu.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuItem: (typeof ContextMenu)["Item"];
/** `<ContextMenu.ItemText>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuItemText: (typeof ContextMenu)["ItemText"];
/** `<ContextMenu.Sub>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuSub: (typeof ContextMenu)["Sub"];
/** `<ContextMenu.SubContent>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuSubContent: (typeof ContextMenu)["SubContent"];
/** `<ContextMenu.Separator>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ContextMenuSeparator: (typeof ContextMenu)["Separator"];
