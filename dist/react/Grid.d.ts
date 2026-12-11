/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Grid.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/grid.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Grid: StaticPart<"div", { columns?: "2" | 2 | "3" | 3 | "4" | 4 | "6" | 6 | "12" | 12 | "auto" | undefined; gap?: "8" | 8 | "12" | 12 | "16" | 16 | "24" | 24 | "32" | 32 | "section" | undefined; top?: boolean | undefined; alignHeads?: boolean | undefined }> & {
  Item: StaticPart<"div", { columns?: "2" | 2 | "3" | 3 | "4" | 4 | "5" | 5 | "6" | 6 | "7" | 7 | "8" | 8 | "9" | 9 | "10" | 10 | "12" | 12 | undefined; full?: boolean | undefined }>;
};
/** `<Grid.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const GridItem: (typeof Grid)["Item"];
