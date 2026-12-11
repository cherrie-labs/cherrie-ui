/* 생성물 — 고치지 않는다. 원천: src/react/Calendar.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { calendar as spec } from "../headless/core/calendar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/calendar.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "calendar": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root">} */
  spec,
  { decorate: describe, displayName: "Calendar" }
);
const CalendarRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function CalendarRoot2({ className, children, ...props }, ref) {
    return h(H.Root, { ...props, ref, className: cx("cherrie-calendar", className) }, children);
  }
);
CalendarRoot.displayName = "Calendar.Root";
export const Calendar = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(mode, weekStart, months, min, max, value, start, end, name, nameStart, nameEnd, weekends, marks, markLabel, month, today, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & { mode?: string; weekStart?: string; months?: string; min?: string; max?: string; start?: string; end?: string; name?: string; nameStart?: string; nameEnd?: string; weekends?: boolean; marks?: string; markLabel?: string; month?: string; today?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
  * @returns {React.ReactElement}
  */
  function Calendar2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
    Root: CalendarRoot,
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
