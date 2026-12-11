/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ChatPanel.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/chat-panel.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ChatPanelSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const ChatPanel: ((props: ProviderProps<SpecApi<ChatPanelSpec>, SpecEvents<ChatPanelSpec>> & { hidden?: boolean | undefined }) => React.ReactElement) & {
  Root: StaticPart<"section", {  }>;
  Launcher: StaticPart<"button", {  }>;
  Head: StaticPart<"header", {  }>;
  Title: StaticPart<"h2", {  }>;
  Sub: StaticPart<"span", {  }>;
  Close: StaticPart<"button", {  }>;
  Suggest: StaticPart<"button", {  }>;
  Foot: StaticPart<"div", {  }>;
  Input: StaticPart<"textarea", {  }>;
  Composer: StaticPart<"form", {  }>;
  List: StaticPart<"div", {  }>;
  useApi(): SpecApi<ChatPanelSpec> | null;
  Headless: HeadlessOf<ChatPanelSpec>;
};
/** `<ChatPanel.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelRoot: (typeof ChatPanel)["Root"];
/** `<ChatPanel.Launcher>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelLauncher: (typeof ChatPanel)["Launcher"];
/** `<ChatPanel.Head>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelHead: (typeof ChatPanel)["Head"];
/** `<ChatPanel.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelTitle: (typeof ChatPanel)["Title"];
/** `<ChatPanel.Sub>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelSub: (typeof ChatPanel)["Sub"];
/** `<ChatPanel.Close>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelClose: (typeof ChatPanel)["Close"];
/** `<ChatPanel.Suggest>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelSuggest: (typeof ChatPanel)["Suggest"];
/** `<ChatPanel.Foot>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelFoot: (typeof ChatPanel)["Foot"];
/** `<ChatPanel.Input>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelInput: (typeof ChatPanel)["Input"];
/** `<ChatPanel.Composer>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelComposer: (typeof ChatPanel)["Composer"];
/** `<ChatPanel.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatPanelList: (typeof ChatPanel)["List"];
