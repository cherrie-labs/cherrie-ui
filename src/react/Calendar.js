/* 생성물 — 고치지 않는다. 원천: src/partmap/calendar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { calendar as spec } from "../headless/core/index.js";
import { createComponent } from "../headless/react/index.js";
import { describe, createDecorator } from "../design/decorate.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
// decorateElement: 중첩 부품(명세의 nested, 예: Toolbar 더보기의 Menu)이 만들어 넣는 요소에 디자인을 적는다
const H = createComponent(spec, { decorate: describe, decorateElement: createDecorator(), displayName: "Calendar" });

/** 헤드리스 부위 root. 안은 헤드리스가 그린다(머리·몸·숨은 값 칸) */
const CalendarRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CalendarRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-calendar", className) }, children);
});
CalendarRoot.displayName = "Calendar.Root";

/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, weekStart, months, min, max, value, start, end, name, nameStart, nameEnd, weekends, marks, markLabel, month, today, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("../headless/react/index.js").ProviderProps} props
 */
export function Calendar(props) {
  return h(H, props);
}
// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
Object.assign(Calendar, {
  Root: CalendarRoot,
  useApi: H.useApi,
  Headless: H
});
