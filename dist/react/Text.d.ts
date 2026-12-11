/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Text.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/text.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Text: StaticPart<"p", { size?: "sm" | "lg" | "caption" | undefined; tone?: "muted" | "subtle" | "danger" | "success" | undefined; weight?: "medium" | "strong" | undefined; meta?: boolean | undefined; truncate?: boolean | undefined; tabular?: boolean | undefined; prose?: boolean | undefined; clamp?: "2" | 2 | "3" | 3 | undefined }> & {
  Style: StaticPart<"span", { tone?: "muted" | "subtle" | "danger" | "success" | undefined; weight?: "medium" | "strong" | undefined; meta?: boolean | undefined; tabular?: boolean | undefined }>;
};
