/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Breadcrumb.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/breadcrumb.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { StaticPart } from "./types.js";

export declare const Breadcrumb: StaticPart<"nav", {  }> & {
  List: StaticPart<"ol", {  }>;
  Item: StaticPart<"li", {  }>;
  Link: StaticPart<"a", {  }>;
  Separator: StaticPart<"span", {  }>;
  Current: StaticPart<"span", {  }>;
  More: StaticPart<"button", {  }>;
};
/** `<Breadcrumb.List>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BreadcrumbList: (typeof Breadcrumb)["List"];
/** `<Breadcrumb.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BreadcrumbItem: (typeof Breadcrumb)["Item"];
/** `<Breadcrumb.Link>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BreadcrumbLink: (typeof Breadcrumb)["Link"];
/** `<Breadcrumb.Separator>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BreadcrumbSeparator: (typeof Breadcrumb)["Separator"];
/** `<Breadcrumb.Current>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BreadcrumbCurrent: (typeof Breadcrumb)["Current"];
/** `<Breadcrumb.More>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BreadcrumbMore: (typeof Breadcrumb)["More"];
