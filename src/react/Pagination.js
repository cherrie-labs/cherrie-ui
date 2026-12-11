/* 생성물 — 고치지 않는다. 원천: src/partmap/pagination.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { pagination as spec } from "../headless/core/pagination.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/pagination.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "pagination": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root">} */ (spec), { decorate: describe, displayName: "Pagination" });

/** 헤드리스 부위 root. 안은 헤드리스가 그린다(data-total·data-page, 건수형은 data-count·data-size) */
const PaginationRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PaginationRoot({ className, children, ...props }, ref) {
  return h(H.Root, { "aria-label": "쪽 넘김", ...props, ref, className: cx("cherrie-pagination", className) }, children);
});
PaginationRoot.displayName = "Pagination.Root";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ set(...args: unknown[]): unknown; get(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Pagination = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(total, page, count, size)·제어 값(page)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { total?: number; count?: number; size?: number; page?: number | null; defaultPage?: number | null; onPageChange?: (page: number) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Pagination",
  Root: PaginationRoot,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
