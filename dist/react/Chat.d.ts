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
/** `<Chat.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatRoot: (typeof Chat)["Root"];
/** `<Chat.Day>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatDay: (typeof Chat)["Day"];
/** `<Chat.Note>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatNote: (typeof Chat)["Note"];
/** `<Chat.Intro>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatIntro: (typeof Chat)["Intro"];
/** `<Chat.Suggestions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatSuggestions: (typeof Chat)["Suggestions"];
/** `<Chat.Message>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatMessage: (typeof Chat)["Message"];
/** `<Chat.Avatar>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatAvatar: (typeof Chat)["Avatar"];
/** `<Chat.Head>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatHead: (typeof Chat)["Head"];
/** `<Chat.Author>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatAuthor: (typeof Chat)["Author"];
/** `<Chat.Time>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatTime: (typeof Chat)["Time"];
/** `<Chat.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatText: (typeof Chat)["Text"];
/** `<Chat.Typing>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatTyping: (typeof Chat)["Typing"];
/** `<Chat.Caret>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatCaret: (typeof Chat)["Caret"];
/** `<Chat.Cites>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatCites: (typeof Chat)["Cites"];
/** `<Chat.Cite>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatCite: (typeof Chat)["Cite"];
/** `<Chat.Foot>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatFoot: (typeof Chat)["Foot"];
/** `<Chat.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatActions: (typeof Chat)["Actions"];
/** `<Chat.Copy>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatCopy: (typeof Chat)["Copy"];
/** `<Chat.Status>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatStatus: (typeof Chat)["Status"];
/** `<Chat.Retry>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ChatRetry: (typeof Chat)["Retry"];
