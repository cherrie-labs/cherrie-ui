/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/StatusBar.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/status-bar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const StatusBar: StaticPart<"div", { size?: "lg" | undefined }> & {
  Segment: StaticPart<"i", { tone?: "success" | "warning" | "danger" | "info" | "later" | undefined }>;
  Legend: StaticPart<"ul", {  }>;
  Key: StaticPart<"li", { tone?: "success" | "warning" | "danger" | "info" | "later" | undefined }>;
  Count: StaticPart<"span", {  }>;
  Field: StaticPart<"div", {  }>;
  FieldValue: StaticPart<"span", {  }>;
};
/** `<StatusBar.Segment>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatusBarSegment: (typeof StatusBar)["Segment"];
/** `<StatusBar.Legend>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatusBarLegend: (typeof StatusBar)["Legend"];
/** `<StatusBar.Key>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatusBarKey: (typeof StatusBar)["Key"];
/** `<StatusBar.Count>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatusBarCount: (typeof StatusBar)["Count"];
/** `<StatusBar.Field>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatusBarField: (typeof StatusBar)["Field"];
/** `<StatusBar.FieldValue>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatusBarFieldValue: (typeof StatusBar)["FieldValue"];
