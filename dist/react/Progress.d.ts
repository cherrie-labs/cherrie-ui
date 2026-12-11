/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Progress.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/progress.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Progress: StaticPart<"div", { tone?: "success" | "warning" | "danger" | undefined; size?: "sm" | undefined; indeterminate?: boolean | undefined }> & {
  Bar: StaticPart<"div", {  }>;
  Field: StaticPart<"div", {  }>;
  FieldHead: StaticPart<"div", {  }>;
  FieldLabel: StaticPart<"span", {  }>;
  FieldValue: StaticPart<"span", {  }>;
  Track: StaticPart<"div", {  }>;
  Mark: StaticPart<"span", {  }>;
  MarkLabel: StaticPart<"span", {  }>;
  Steps: StaticPart<"ol", {  }>;
  Step: StaticPart<"li", {  }>;
};
