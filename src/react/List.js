/* 생성물 — 고치지 않는다. 원천: src/partmap/list.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { list as spec } from "../headless/core/list.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/list.js";
import { cx, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "list": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ListSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "List" });

/** 헤드리스 부위 root. 단일 선택 목록. 이름(aria-label·aria-labelledby)은 작성자가 준다 */
const ListRoot = React.forwardRef(/**
 * @param {import("./shared.js").PartProps & { variant?: "card" | "plain", divided?: boolean }} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ListRoot({ className, children, variant, divided, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Root), { "role": "listbox", ...props, ref, className: cx("cherrie-list", {"card":"cherrie-list--card","plain":null}[/** @type {NonNullable<typeof variant>} */ (variant)], divided && "cherrie-list--divided", className) }, children);
});
ListRoot.displayName = "List.Root";

/** 헤드리스 부위 option. 고르는 행. data-value 가 고른 값이다 */
const ListItem = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ListItem({ className, children, ...props }, ref) {
  return h(/** @type {import("../headless/react/types.js").PartComponent} */ (H.Option), { "role": "option", ...props, ref, className: cx("cherrie-list__row", className) }, children);
});
ListItem.displayName = "List.Item";

/** 디자인만의 부위(span) */
const ListLeading = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ListLeading({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-list__leading", className) }, children);
});
ListLeading.displayName = "List.Leading";

/** 디자인만의 부위(span) */
const ListBody = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ListBody({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-list__body", className) }, children);
});
ListBody.displayName = "List.Body";

/** 디자인만의 부위(span) */
const ListTitle = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ListTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-list__title", className) }, children);
});
ListTitle.displayName = "List.Title";

/** 디자인만의 부위(span) */
const ListDescription = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ListDescription({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-list__description", className) }, children);
});
ListDescription.displayName = "List.Description";

/** 디자인만의 부위(span) */
const ListMeta = React.forwardRef(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<Element>} ref
 */ function ListMeta({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-list__meta", className) }, children);
});
ListMeta.displayName = "List.Meta";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const List = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(value)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "List",
  Root: ListRoot,
  Item: ListItem,
  Leading: ListLeading,
  Body: ListBody,
  Title: ListTitle,
  Description: ListDescription,
  Meta: ListMeta,
  useApi: H.useApi,
  Headless: H
});
