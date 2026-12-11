/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/MetadataList.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/metadata-list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { MetadataListSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const MetadataList: ((props: ProviderProps<SpecApi<MetadataListSpec>, SpecEvents<MetadataListSpec>> & {  }) => React.ReactElement) & {
  Root: StaticPart<"dl", { orientation?: "horizontal" | undefined; columns?: "2" | undefined }>;
  Item: StaticPart<"div", {  }>;
  Key: StaticPart<"dt", {  }>;
  Detail: StaticPart<"dd", {  }>;
  Value: StaticPart<"span", {  }>;
  Empty: StaticPart<"span", {  }>;
  Copy: StaticPart<"button", {  }>;
  useApi(): SpecApi<MetadataListSpec> | null;
  Headless: HeadlessOf<MetadataListSpec>;
};
/** `<MetadataList.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MetadataListRoot: (typeof MetadataList)["Root"];
/** `<MetadataList.Item>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MetadataListItem: (typeof MetadataList)["Item"];
/** `<MetadataList.Key>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MetadataListKey: (typeof MetadataList)["Key"];
/** `<MetadataList.Detail>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MetadataListDetail: (typeof MetadataList)["Detail"];
/** `<MetadataList.Value>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MetadataListValue: (typeof MetadataList)["Value"];
/** `<MetadataList.Empty>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MetadataListEmpty: (typeof MetadataList)["Empty"];
/** `<MetadataList.Copy>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const MetadataListCopy: (typeof MetadataList)["Copy"];
