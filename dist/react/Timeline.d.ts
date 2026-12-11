/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timeline.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/timeline.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Timeline: StaticPart<"ol", {  }> & {
  Item: StaticPart<"li", { tone?: "info" | "success" | "warning" | "danger" | undefined }>;
  Dot: StaticPart<"span", {  }>;
  Body: StaticPart<"div", {  }>;
  Time: StaticPart<"time", {  }>;
  Title: StaticPart<"p", {  }>;
  Description: StaticPart<"p", {  }>;
  Who: StaticPart<"span", {  }>;
};
