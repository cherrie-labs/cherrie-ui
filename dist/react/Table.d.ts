/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Table.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/table.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Table: StaticPart<"table", { density?: "compact" | "comfortable" | undefined; fixed?: boolean | undefined; single?: boolean | undefined; stack?: boolean | undefined }> & {
  Wrap: StaticPart<"div", { scroll?: boolean | undefined; stack?: boolean | undefined }>;
  Head: StaticPart<"thead", {  }>;
  Body: StaticPart<"tbody", {  }>;
  Row: StaticPart<"tr", { interactive?: boolean | undefined }>;
  HeaderCell: StaticPart<"th", { column?: "primary" | "num" | "select" | "actions" | "nowrap" | undefined; sticky?: boolean | undefined }>;
  Cell: StaticPart<"td", { column?: "primary" | "num" | "select" | "actions" | "nowrap" | "muted" | "danger" | undefined; sticky?: boolean | undefined }>;
  Sort: StaticPart<"button", {  }>;
  Expand: StaticPart<"button", {  }>;
  Primary: StaticPart<"span", {  }>;
  Sub: StaticPart<"span", {  }>;
  Truncate: StaticPart<"span", {  }>;
  SortUp: StaticPart<"polyline", {  }>;
  SortDown: StaticPart<"polyline", {  }>;
  Detail: StaticPart<"tr", {  }>;
  Empty: StaticPart<"tr", {  }>;
  Loading: StaticPart<"tr", {  }>;
  Group: StaticPart<"tr", {  }>;
  GroupName: StaticPart<"span", {  }>;
};
/** `<Table.Wrap>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableWrap: (typeof Table)["Wrap"];
/** `<Table.Head>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableHead: (typeof Table)["Head"];
/** `<Table.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableBody: (typeof Table)["Body"];
/** `<Table.Row>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableRow: (typeof Table)["Row"];
/** `<Table.HeaderCell>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableHeaderCell: (typeof Table)["HeaderCell"];
/** `<Table.Cell>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableCell: (typeof Table)["Cell"];
/** `<Table.Sort>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableSort: (typeof Table)["Sort"];
/** `<Table.Expand>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableExpand: (typeof Table)["Expand"];
/** `<Table.Primary>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TablePrimary: (typeof Table)["Primary"];
/** `<Table.Sub>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableSub: (typeof Table)["Sub"];
/** `<Table.Truncate>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableTruncate: (typeof Table)["Truncate"];
/** `<Table.SortUp>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableSortUp: (typeof Table)["SortUp"];
/** `<Table.SortDown>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableSortDown: (typeof Table)["SortDown"];
/** `<Table.Detail>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableDetail: (typeof Table)["Detail"];
/** `<Table.Empty>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableEmpty: (typeof Table)["Empty"];
/** `<Table.Loading>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableLoading: (typeof Table)["Loading"];
/** `<Table.Group>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableGroup: (typeof Table)["Group"];
/** `<Table.GroupName>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TableGroupName: (typeof Table)["GroupName"];
