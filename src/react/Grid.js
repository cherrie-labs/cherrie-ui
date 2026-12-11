/* 생성물 — 고치지 않는다. 원천: src/partmap/grid.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { cx, forwardPart } from "./shared.js";

const h = React.createElement;

/** Grid 자신(div) */
const GridRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { columns?: "2" | 2 | "3" | 3 | "4" | 4 | "6" | 6 | "12" | 12 | "auto" | undefined, gap?: "8" | 8 | "12" | 12 | "16" | 16 | "24" | 24 | "32" | 32 | "section" | undefined, top?: boolean | undefined, alignHeads?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function GridRoot({ as, className, children, columns, gap, top, alignHeads, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-grid", {"2":"cherrie-grid--2","3":"cherrie-grid--3","4":"cherrie-grid--4","6":"cherrie-grid--6","12":"cherrie-grid--12","auto":"cherrie-grid--auto"}[/** @type {NonNullable<typeof columns>} */ (columns)], {"8":"cherrie-grid--gap-8","12":"cherrie-grid--gap-12","16":"cherrie-grid--gap-16","24":"cherrie-grid--gap-24","32":"cherrie-grid--gap-32","section":"cherrie-grid--gap-section"}[/** @type {NonNullable<typeof gap>} */ (gap)], top && "cherrie-grid--top", alignHeads && "cherrie-grid--align-heads", className) }, children);
});
GridRoot.displayName = "Grid";

/** 부위(div) */
const GridItem = forwardPart(/**
 * @param {import("./shared.js").PartProps & { columns?: "2" | 2 | "3" | 3 | "4" | 4 | "5" | 5 | "6" | 6 | "7" | 7 | "8" | 8 | "9" | 9 | "10" | 10 | "12" | 12 | undefined, full?: boolean | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function GridItem({ as, className, children, columns, full, ...props }, ref) {
  const tag = as || "div";
  return h(tag, { ...(tag === "button" ? { "type": "button" } : {}), ...props, ref, className: cx({"2":"cherrie-grid__span-2","3":"cherrie-grid__span-3","4":"cherrie-grid__span-4","5":"cherrie-grid__span-5","6":"cherrie-grid__span-6","7":"cherrie-grid__span-7","8":"cherrie-grid__span-8","9":"cherrie-grid__span-9","10":"cherrie-grid__span-10","12":"cherrie-grid__span-12"}[/** @type {NonNullable<typeof columns>} */ (columns)], full && "cherrie-grid__full", className) }, children);
});
GridItem.displayName = "Grid.Item";

export const Grid = Object.assign(GridRoot, {
  Item: GridItem
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Grid.Item>) 대신 이 이름을 가져다 쓴다
export { GridItem };
