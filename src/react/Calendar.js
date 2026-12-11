/* 생성물 — 고치지 않는다. 원천: src/partmap/calendar.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { calendar as spec } from "../headless/core/calendar.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/calendar.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "calendar": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").CalendarSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Calendar" });

/** 헤드리스 부위 root. 안은 헤드리스가 그린다(머리·몸·숨은 값 칸) */
const CalendarRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function CalendarRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-calendar", className) }, children);
});
CalendarRoot.displayName = "Calendar.Root";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Calendar = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(mode, weekStart, months, min, max, value, start, end, name, nameStart, nameEnd, weekends, marks, markLabel, month, today, now)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { mode?: "single" | "range" | undefined; weekStart?: string | undefined; months?: string | undefined; min?: string | undefined; max?: string | undefined; start?: string | undefined; end?: string | undefined; name?: string | undefined; nameStart?: string | undefined; nameEnd?: string | undefined; weekends?: boolean | undefined; marks?: string | undefined; markLabel?: string | undefined; month?: string | undefined; today?: string | undefined; now?: string | undefined; value?: string | null | undefined; defaultValue?: string | null | undefined; onValueChange?: ((value: string) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Calendar",
  Root: CalendarRoot,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Calendar.Root>) 대신 이 이름을 가져다 쓴다
export { CalendarRoot };
