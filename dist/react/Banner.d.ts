/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Banner.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/banner.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { BannerSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Banner: ((props: ProviderProps<SpecApi<BannerSpec>, SpecEvents<BannerSpec>> & { hidden?: boolean | undefined }) => React.ReactElement) & {
  Stack: StaticPart<"div", {  }>;
  Root: StaticPart<"div", { tone?: "success" | "warning" | "danger" | "brand" | undefined }>;
  Icon: StaticPart<"i", {  }>;
  Text: StaticPart<"p", {  }>;
  Title: StaticPart<"span", {  }>;
  Link: StaticPart<"a", {  }>;
  Actions: StaticPart<"div", {  }>;
  Close: StaticPart<"button", {  }>;
  useApi(): SpecApi<BannerSpec> | null;
  Headless: HeadlessOf<BannerSpec>;
};
/** `<Banner.Stack>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerStack: (typeof Banner)["Stack"];
/** `<Banner.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerRoot: (typeof Banner)["Root"];
/** `<Banner.Icon>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerIcon: (typeof Banner)["Icon"];
/** `<Banner.Text>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerText: (typeof Banner)["Text"];
/** `<Banner.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerTitle: (typeof Banner)["Title"];
/** `<Banner.Link>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerLink: (typeof Banner)["Link"];
/** `<Banner.Actions>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerActions: (typeof Banner)["Actions"];
/** `<Banner.Close>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const BannerClose: (typeof Banner)["Close"];
