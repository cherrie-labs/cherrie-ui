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
/** `<CodeBlock.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockRoot: (typeof CodeBlock)["Root"];
/** `<CodeBlock.Head>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockHead: (typeof CodeBlock)["Head"];
/** `<CodeBlock.File>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockFile: (typeof CodeBlock)["File"];
/** `<CodeBlock.Lang>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockLang: (typeof CodeBlock)["Lang"];
/** `<CodeBlock.Copy>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockCopy: (typeof CodeBlock)["Copy"];
/** `<CodeBlock.CopyIcon>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockCopyIcon: (typeof CodeBlock)["CopyIcon"];
/** `<CodeBlock.CopyLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockCopyLabel: (typeof CodeBlock)["CopyLabel"];
/** `<CodeBlock.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockBody: (typeof CodeBlock)["Body"];
/** `<CodeBlock.Code>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockCode: (typeof CodeBlock)["Code"];
/** `<CodeBlock.Line>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockLine: (typeof CodeBlock)["Line"];
/** `<CodeBlock.Sign>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockSign: (typeof CodeBlock)["Sign"];
/** `<CodeBlock.Status>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockStatus: (typeof CodeBlock)["Status"];
/** `<CodeBlock.More>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockMore: (typeof CodeBlock)["More"];
/** `<CodeBlock.Expand>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockExpand: (typeof CodeBlock)["Expand"];
/** `<CodeBlock.ExpandLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const CodeBlockExpandLabel: (typeof CodeBlock)["ExpandLabel"];
