/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/EmptyState.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/empty-state.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const EmptyState: StaticPart<"section", { tone?: "danger" | undefined; density?: "compact" | undefined }> & {
  Mark: StaticPart<"div", { art?: boolean | undefined; wiggle?: boolean | undefined }>;
  Title: StaticPart<"h3", {  }>;
  Text: StaticPart<"p", {  }>;
  Actions: StaticPart<"div", {  }>;
};
/** `<EmptyState.Mark>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const EmptyStateMark: (typeof EmptyState)["Mark"];
/** `<EmptyState.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const EmptyStateTitle: (typeof EmptyState)["Title"];
/** `<EmptyState.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const EmptyStateText: (typeof EmptyState)["Text"];
/** `<EmptyState.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const EmptyStateActions: (typeof EmptyState)["Actions"];
