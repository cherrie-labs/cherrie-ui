/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Calendar.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { calendar as spec } from "../headless/core/calendar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/calendar.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "calendar": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Calendar" });
const CalendarRoot = forwardPart(function CalendarRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-calendar", className) }, children);
});
CalendarRoot.displayName = "Calendar.Root";
export const Calendar = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Calendar", Root: CalendarRoot, useApi: H.useApi, Headless: H });
export { CalendarRoot };
