/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/TopNav.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/top-nav.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { TopNavSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const TopNav: ((props: ProviderProps<SpecApi<TopNavSpec>, SpecEvents<TopNavSpec>> & { target?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"header", {  }>;
  Scroller: StaticPart<"div", {  }>;
  Inner: StaticPart<"div", {  }>;
  Brand: StaticPart<"a", {  }>;
  Links: StaticPart<"nav", {  }>;
  Link: StaticPart<"a", {  }>;
  Actions: StaticPart<"div", {  }>;
  useApi(): SpecApi<TopNavSpec> | null;
  Headless: HeadlessOf<TopNavSpec>;
};
/** `<TopNav.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TopNavRoot: (typeof TopNav)["Root"];
/** `<TopNav.Scroller>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TopNavScroller: (typeof TopNav)["Scroller"];
/** `<TopNav.Inner>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TopNavInner: (typeof TopNav)["Inner"];
/** `<TopNav.Brand>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TopNavBrand: (typeof TopNav)["Brand"];
/** `<TopNav.Links>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TopNavLinks: (typeof TopNav)["Links"];
/** `<TopNav.Link>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TopNavLink: (typeof TopNav)["Link"];
/** `<TopNav.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const TopNavActions: (typeof TopNav)["Actions"];
