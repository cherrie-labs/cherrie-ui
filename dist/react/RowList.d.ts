/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/RowList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/row-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { RowListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const RowList: ((props: ProviderProps<SpecApi<RowListSpec>, SpecEvents<RowListSpec>> & {  }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Head: StaticPart<"p", {  }>;
  Rows: StaticPart<"ul", {  }>;
  Row: StaticPart<"li", {  }>;
  Mark: StaticPart<"span", {  }>;
  Title: StaticPart<"span", {  }>;
  Cell: StaticPart<"span", { align?: "end" | undefined }>;
  Action: StaticPart<"a", {  }>;
  useApi(): SpecApi<RowListSpec> | null;
  Headless: HeadlessOf<RowListSpec>;
};
/** `<RowList.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListRoot: (typeof RowList)["Root"];
/** `<RowList.Head>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListHead: (typeof RowList)["Head"];
/** `<RowList.Rows>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListRows: (typeof RowList)["Rows"];
/** `<RowList.Row>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListRow: (typeof RowList)["Row"];
/** `<RowList.Mark>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListMark: (typeof RowList)["Mark"];
/** `<RowList.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListTitle: (typeof RowList)["Title"];
/** `<RowList.Cell>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListCell: (typeof RowList)["Cell"];
/** `<RowList.Action>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const RowListAction: (typeof RowList)["Action"];
