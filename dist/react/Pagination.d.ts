/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Pagination.d.ts. 다시 만들기: node scripts/build_packages.mjs */
/* 생성물 — 고치지 않는다. 원천: src/partmap/pagination.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import type * as React from "react";
import type { SpecApi, SpecEvents } from "../headless/core/contract.js";
import type { PaginationSpec } from "../headless/core/spec-types.js";
import type { HeadlessOf } from "../headless/react/index.js";
import type { ProviderProps, StaticPart } from "./types.js";

export declare const Pagination: ((props: ProviderProps<SpecApi<PaginationSpec>, SpecEvents<PaginationSpec>> & { total?: number | undefined; count?: number | undefined; size?: number | undefined; page?: number | null | undefined; defaultPage?: number | null | undefined; onPageChange?: ((page: number) => void) | undefined }) => React.ReactElement) & {
  Root: StaticPart<"nav", {  }>;
  useApi(): SpecApi<PaginationSpec> | null;
  Headless: HeadlessOf<PaginationSpec>;
};
/** `<Pagination.Root>` 와 같다. 서버 구성요소 파일에서는 이 이름으로 가져온다 */
export declare const PaginationRoot: (typeof Pagination)["Root"];
