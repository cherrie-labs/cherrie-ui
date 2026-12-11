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
