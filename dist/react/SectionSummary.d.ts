/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/SectionSummary.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/section-summary.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const SectionSummary: StaticPart<"nav", {  }> & {
  List: StaticPart<"ul", {  }>;
  Item: StaticPart<"a", { tone?: "danger" | "warning" | "info" | "success" | undefined; empty?: boolean | undefined }>;
  Count: StaticPart<"span", {  }>;
  Label: StaticPart<"span", {  }>;
};
/** `<SectionSummary.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionSummaryList: (typeof SectionSummary)["List"];
/** `<SectionSummary.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionSummaryItem: (typeof SectionSummary)["Item"];
/** `<SectionSummary.Count>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionSummaryCount: (typeof SectionSummary)["Count"];
/** `<SectionSummary.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const SectionSummaryLabel: (typeof SectionSummary)["Label"];
