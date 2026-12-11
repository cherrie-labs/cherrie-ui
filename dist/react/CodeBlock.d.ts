/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/CodeBlock.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/code-block.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { CodeBlockSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const CodeBlock: ((props: ProviderProps<SpecApi<CodeBlockSpec>, SpecEvents<CodeBlockSpec>> & { collapsible?: boolean | undefined }) => React.ReactElement) & {
  Root: StaticPart<"figure", { numbered?: boolean | undefined; wrapLines?: boolean | undefined }>;
  Head: StaticPart<"figcaption", {  }>;
  File: StaticPart<"span", {  }>;
  Lang: StaticPart<"span", {  }>;
  Copy: StaticPart<"button", {  }>;
  CopyIcon: StaticPart<"span", {  }>;
  CopyLabel: StaticPart<"span", {  }>;
  Body: StaticPart<"div", {  }>;
  Code: StaticPart<"pre", {  }>;
  Line: StaticPart<"span", {  }>;
  Sign: StaticPart<"span", {  }>;
  Status: StaticPart<"span", {  }>;
  More: StaticPart<"div", {  }>;
  Expand: StaticPart<"button", {  }>;
  ExpandLabel: StaticPart<"span", {  }>;
  useApi(): SpecApi<CodeBlockSpec> | null;
  Headless: HeadlessOf<CodeBlockSpec>;
};
