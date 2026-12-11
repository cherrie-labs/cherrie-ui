/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/StatusDot.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/status-dot.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const StatusDot: StaticPart<"span", { tone?: "success" | "warning" | "danger" | "info" | "neutral" | "key" | undefined; size?: "sm" | "lg" | undefined; hollow?: boolean | undefined; live?: boolean | undefined }> & {
  Status: StaticPart<"span", { size?: "sm" | undefined }>;
};
/** `<StatusDot.Status>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const StatusDotStatus: (typeof StatusDot)["Status"];
