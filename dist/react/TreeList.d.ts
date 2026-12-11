/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TreeList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/tree-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TreeListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const TreeList: ((props: ProviderProps<SpecApi<TreeListSpec>, SpecEvents<TreeListSpec>> & { checkable?: boolean | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string | null) => void) | undefined; expanded?: readonly string[] | null | undefined; defaultExpanded?: readonly string[] | null | undefined; onExpandedChange?: ((expanded: string[]) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"ul", { wrap?: boolean | undefined }>;
  Item: StaticPart<"li", {  }>;
  Row: StaticPart<"div", {  }>;
  Caret: StaticPart<"span", {  }>;
  Label: StaticPart<"span", {  }>;
  Group: StaticPart<"ul", {  }>;
  useApi(): SpecApi<TreeListSpec> | null;
  Headless: HeadlessOf<TreeListSpec>;
};
/** `<TreeList.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TreeListRoot: (typeof TreeList)["Root"];
/** `<TreeList.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TreeListItem: (typeof TreeList)["Item"];
/** `<TreeList.Row>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TreeListRow: (typeof TreeList)["Row"];
/** `<TreeList.Caret>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TreeListCaret: (typeof TreeList)["Caret"];
/** `<TreeList.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TreeListLabel: (typeof TreeList)["Label"];
/** `<TreeList.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TreeListGroup: (typeof TreeList)["Group"];
