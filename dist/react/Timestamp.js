/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Timestamp.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { timestamp as spec } from "../headless/core/timestamp.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/timestamp.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "timestamp": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Timestamp" });
const TimestampRoot = forwardPart(function TimestampRoot2({ className, children, size, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-timestamp", { "body": "cherrie-timestamp--body" }[size], className) }, children);
});
TimestampRoot.displayName = "Timestamp.Root";
export const Timestamp = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Timestamp", Root: TimestampRoot, useApi: H.useApi, Headless: H });
export { TimestampRoot };
