/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Pagination.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { pagination as spec } from "../headless/core/pagination.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/pagination.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "pagination": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Pagination" });
const PaginationRoot = forwardPart(function PaginationRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { "aria-label": "쪽 넘김", ...props, ref, className: cx("cherrie-pagination", className) }, children);
});
PaginationRoot.displayName = "Pagination.Root";
export const Pagination = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Pagination", Root: PaginationRoot, useApi: H.useApi, Headless: H });
export { PaginationRoot };
