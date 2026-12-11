/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/OverflowList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/overflow-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { OverflowListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const OverflowList: ((props: ProviderProps<SpecApi<OverflowListSpec>, SpecEvents<OverflowListSpec>> & { max?: string | undefined; count?: number | null | undefined; defaultCount?: number | null | undefined; onCountChange?: ((count: number) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Track: StaticPart<"div", {  }>;
  Item: StaticPart<"span", {  }>;
  More: StaticPart<"button", {  }>;
  Panel: StaticPart<"div", {  }>;
  PanelList: StaticPart<"div", {  }>;
  useApi(): SpecApi<OverflowListSpec> | null;
  Headless: HeadlessOf<OverflowListSpec>;
};
/** `<OverflowList.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OverflowListRoot: (typeof OverflowList)["Root"];
/** `<OverflowList.Track>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OverflowListTrack: (typeof OverflowList)["Track"];
/** `<OverflowList.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OverflowListItem: (typeof OverflowList)["Item"];
/** `<OverflowList.More>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OverflowListMore: (typeof OverflowList)["More"];
/** `<OverflowList.Panel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OverflowListPanel: (typeof OverflowList)["Panel"];
/** `<OverflowList.PanelList>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const OverflowListPanelList: (typeof OverflowList)["PanelList"];
