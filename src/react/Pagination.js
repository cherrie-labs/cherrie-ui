/* 생성물 — 고치지 않는다. 원천: src/partmap/pagination.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { pagination as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Pagination" });

/** 헤드리스 부위 root. 안은 헤드리스가 그린다(data-total·data-page, 건수형은 data-count·data-size) */
const PaginationRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function PaginationRoot({ className, children, ...props }, ref) {
  return h(H.Root, { "aria-label": "쪽 넘김", ...props, ref, className: cx("cherrie-pagination", className) }, children);
});
PaginationRoot.displayName = "Pagination.Root";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(total, page, count, size)·제어 값(page)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Pagination(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Pagination, {
  Root: PaginationRoot,
  useApi: H.useApi,
  Headless: H
});
