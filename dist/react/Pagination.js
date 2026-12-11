/* 생성물 — 고치지 않는다. 원천: src/react/Pagination.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { pagination as spec } from "../headless/core/pagination.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/pagination.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "pagination": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root">} */
  spec,
  { decorate: describe, displayName: "Pagination" }
);
const PaginationRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function PaginationRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { "aria-label": "쪽 넘김", ...props, ref, className: cx("cherrie-pagination", className) }, children);
  }
);
PaginationRoot.displayName = "Pagination.Root";
export const Pagination = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(total, page, count, size)·제어 값(page)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { total?: number; count?: number; size?: number; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }} props
  * @returns {React.ReactElement}
  */
  function Pagination2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: PaginationRoot,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
