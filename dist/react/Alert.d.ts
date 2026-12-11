/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Alert.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/alert.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Alert: StaticPart<"div", { tone?: "success" | "warning" | "danger" | undefined; variant?: "outline" | undefined }> & {
  Body: StaticPart<"div", {  }>;
  Title: StaticPart<"div", {  }>;
  Text: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
};
