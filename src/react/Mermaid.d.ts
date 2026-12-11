/* 생성물 — 고치지 않는다. 원천: src/partmap/mermaid.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MermaidSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Mermaid: ((props: ProviderProps<SpecApi<MermaidSpec>, SpecEvents<MermaidSpec>> & { view?: "diagram" | "source" | undefined; zoom?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"figure", {  }>;
  Head: StaticPart<"div", {  }>;
  Title: StaticPart<"span", {  }>;
  TabList: StaticPart<"div", {  }>;
  Tab: StaticPart<"button", {  }>;
  Tools: StaticPart<"div", {  }>;
  ZoomOut: StaticPart<"button", {  }>;
  ZoomLabel: StaticPart<"span", {  }>;
  ZoomIn: StaticPart<"button", {  }>;
  Fit: StaticPart<"button", {  }>;
  Copy: StaticPart<"button", {  }>;
  Body: StaticPart<"div", {  }>;
  Viewport: StaticPart<"div", {  }>;
  Stage: StaticPart<"div", {  }>;
  Source: StaticPart<"pre", {  }>;
  Caption: StaticPart<"figcaption", {  }>;
  Status: StaticPart<"span", {  }>;
  useApi(): SpecApi<MermaidSpec> | null;
  Headless: HeadlessOf<MermaidSpec>;
};
/** `<Mermaid.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidRoot: (typeof Mermaid)["Root"];
/** `<Mermaid.Head>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidHead: (typeof Mermaid)["Head"];
/** `<Mermaid.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidTitle: (typeof Mermaid)["Title"];
/** `<Mermaid.TabList>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidTabList: (typeof Mermaid)["TabList"];
/** `<Mermaid.Tab>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidTab: (typeof Mermaid)["Tab"];
/** `<Mermaid.Tools>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidTools: (typeof Mermaid)["Tools"];
/** `<Mermaid.ZoomOut>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidZoomOut: (typeof Mermaid)["ZoomOut"];
/** `<Mermaid.ZoomLabel>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidZoomLabel: (typeof Mermaid)["ZoomLabel"];
/** `<Mermaid.ZoomIn>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidZoomIn: (typeof Mermaid)["ZoomIn"];
/** `<Mermaid.Fit>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidFit: (typeof Mermaid)["Fit"];
/** `<Mermaid.Copy>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidCopy: (typeof Mermaid)["Copy"];
/** `<Mermaid.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidBody: (typeof Mermaid)["Body"];
/** `<Mermaid.Viewport>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidViewport: (typeof Mermaid)["Viewport"];
/** `<Mermaid.Stage>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidStage: (typeof Mermaid)["Stage"];
/** `<Mermaid.Source>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidSource: (typeof Mermaid)["Source"];
/** `<Mermaid.Caption>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidCaption: (typeof Mermaid)["Caption"];
/** `<Mermaid.Status>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MermaidStatus: (typeof Mermaid)["Status"];
