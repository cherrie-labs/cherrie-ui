/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Chat.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/chat.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ChatSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Chat: ((props: ProviderProps<SpecApi<ChatSpec>, SpecEvents<ChatSpec>> & {  }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Day: StaticPart<"div", {  }>;
  Note: StaticPart<"p", {  }>;
  Intro: StaticPart<"div", {  }>;
  Suggestions: StaticPart<"div", {  }>;
  Message: StaticPart<"div", { variant?: "mine" | undefined }>;
  Avatar: StaticPart<"div", {  }>;
  Head: StaticPart<"div", {  }>;
  Author: StaticPart<"span", {  }>;
  Time: StaticPart<"time", {  }>;
  Text: StaticPart<"div", {  }>;
  Typing: StaticPart<"span", {  }>;
  Caret: StaticPart<"span", {  }>;
  Cites: StaticPart<"div", {  }>;
  Cite: StaticPart<"button", {  }>;
  Foot: StaticPart<"div", {  }>;
  Actions: StaticPart<"span", {  }>;
  Copy: StaticPart<"button", {  }>;
  Status: StaticPart<"span", { tone?: "failed" | undefined }>;
  Retry: StaticPart<"button", {  }>;
  useApi(): SpecApi<ChatSpec> | null;
  Headless: HeadlessOf<ChatSpec>;
};
