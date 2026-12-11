/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Upload.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/upload.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { UploadSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Upload: ((props: ProviderProps<SpecApi<UploadSpec>, SpecEvents<UploadSpec>> & { required?: boolean | undefined; disabled?: boolean | undefined; maxSize?: number | undefined; errorMissing?: string | undefined }) => React.ReactElement) & {
  Root: StaticPart<"div", {  }>;
  Dropzone: StaticPart<"label", {  }>;
  Input: StaticPart<"input", {  }>;
  Icon: StaticPart<"svg", {  }>;
  Title: StaticPart<"span", {  }>;
  Hint: StaticPart<"span", {  }>;
  List: StaticPart<"ul", {  }>;
  Row: StaticPart<"div", {  }>;
  useApi(): SpecApi<UploadSpec> | null;
  Headless: HeadlessOf<UploadSpec>;
};
