/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/List.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { ListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const List: ((props: ProviderProps<SpecApi<ListSpec>, SpecEvents<ListSpec>> & { value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string | null) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", { variant?: "card" | "plain" | undefined; divided?: boolean | undefined }>;
  Item: StaticPart<"div", {  }>;
  Leading: StaticPart<"span", {  }>;
  Body: StaticPart<"span", {  }>;
  Title: StaticPart<"span", {  }>;
  Description: StaticPart<"span", {  }>;
  Meta: StaticPart<"span", {  }>;
  useApi(): SpecApi<ListSpec> | null;
  Headless: HeadlessOf<ListSpec>;
};
/** `<List.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ListRoot: (typeof List)["Root"];
/** `<List.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ListItem: (typeof List)["Item"];
/** `<List.Leading>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ListLeading: (typeof List)["Leading"];
/** `<List.Body>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ListBody: (typeof List)["Body"];
/** `<List.Title>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ListTitle: (typeof List)["Title"];
/** `<List.Description>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ListDescription: (typeof List)["Description"];
/** `<List.Meta>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const ListMeta: (typeof List)["Meta"];
