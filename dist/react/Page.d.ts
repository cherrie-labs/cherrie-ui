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
/** `<Page.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageBody: (typeof Page)["Body"];
/** `<Page.Aside>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageAside: (typeof Page)["Aside"];
/** `<Page.Header>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageHeader: (typeof Page)["Header"];
/** `<Page.HeaderRow>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageHeaderRow: (typeof Page)["HeaderRow"];
/** `<Page.Label>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageLabel: (typeof Page)["Label"];
/** `<Page.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageTitle: (typeof Page)["Title"];
/** `<Page.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageDescription: (typeof Page)["Description"];
/** `<Page.Meta>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageMeta: (typeof Page)["Meta"];
/** `<Page.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageActions: (typeof Page)["Actions"];
/** `<Page.Shell>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageShell: (typeof Page)["Shell"];
/** `<Page.ShellNav>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PageShellNav: (typeof Page)["ShellNav"];
