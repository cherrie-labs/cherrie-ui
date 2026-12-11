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
