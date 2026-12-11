/* 생성물 — 고치지 않는다. 원천: src/partmap/calendar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { calendar as spec } from "../headless/core/calendar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/calendar.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "calendar": classes });
// 명세에 부위 이름을 실어 넘긴다(타입 전용). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {import("../headless/core/contract").ComponentSpec<"root">} */ (spec), { decorate: describe, displayName: "Calendar" });

/** 헤드리스 부위 root. 안은 헤드리스가 그린다(머리·몸·숨은 값 칸) */
const CalendarRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function CalendarRoot({ className, children, ...props }, ref) {
  return h(H.Root, { ...props, ref, className: cx("cherrie-calendar", className) }, children);
});
CalendarRoot.displayName = "Calendar.Root";

/** 명령형 API. 이름은 코어 명세에서 읽는다 @typedef {{ getValue(...args: unknown[]): unknown; getRange(...args: unknown[]): unknown; setValue(...args: unknown[]): unknown; setRange(...args: unknown[]): unknown; setMarks(...args: unknown[]): unknown; mark(...args: unknown[]): unknown; setView(...args: unknown[]): unknown; setOptions(...args: unknown[]): unknown; reset(...args: unknown[]): unknown; focus(...args: unknown[]): unknown }} Api */

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Calendar = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, weekStart, months, min, max, value, start, end, name, nameStart, nameEnd, weekends, marks, markLabel, month, today, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<Api> & { mode?: string; weekStart?: string; months?: string; min?: string; max?: string; start?: string; end?: string; name?: string; nameStart?: string; nameEnd?: string; weekends?: boolean; marks?: string; markLabel?: string; month?: string; today?: string; now?: string; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, /** @type {import("../headless/react/types.js").ProviderProps} */ (props));
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Calendar",
  Root: CalendarRoot,
  useApi: /** @type {() => Api | null} */ (H.useApi),
  Headless: H
});
