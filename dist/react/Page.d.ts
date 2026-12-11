/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Page.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/page.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Page: StaticPart<"div", {  }> & {
  Body: StaticPart<"div", {  }>;
  Aside: StaticPart<"aside", { side?: "end" | undefined }>;
  Header: StaticPart<"header", {  }>;
  HeaderRow: StaticPart<"div", {  }>;
  Label: StaticPart<"p", {  }>;
  Title: StaticPart<"h1", {  }>;
  Description: StaticPart<"p", {  }>;
  Meta: StaticPart<"div", {  }>;
  Actions: StaticPart<"div", {  }>;
  Shell: StaticPart<"div", { fold?: "lg" | undefined }>;
  ShellNav: StaticPart<"nav", {  }>;
};
