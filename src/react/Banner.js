/* 생성물 — 고치지 않는다. 원천: src/partmap/banner.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { banner as spec } from "../headless/core/banner.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/banner.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "banner": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").BannerSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Banner" });

/** 디자인만의 부위(div). 여러 띠를 쌓는 상자 */
const BannerStack = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerStack({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-banner-stack", className) }, children);
});
BannerStack.displayName = "Banner.Stack";

/** 헤드리스 부위 root */
const BannerRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "success" | "warning" | "danger" | "brand" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerRoot({ className, children, tone, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-banner", {"success":"cherrie-banner--success","warning":"cherrie-banner--warning","danger":"cherrie-banner--danger","brand":"cherrie-banner--brand"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
BannerRoot.displayName = "Banner.Root";

/** 디자인만의 부위(i). 앞머리 아이콘. 작성자가 data-icon 으로 그림을 고른다 */
const BannerIcon = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerIcon({ as, className, children, ...props }, ref) {
  return h(as || "i", { ...((as || "i") === "button" ? { "type": "button" } : {}), "aria-hidden": "true", ...props, ref, className: cx("cherrie-icon", "cherrie-banner__icon", className) }, children);
});
BannerIcon.displayName = "Banner.Icon";

/** 디자인만의 부위(p) */
const BannerText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerText({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-banner__text", className) }, children);
});
BannerText.displayName = "Banner.Text";

/** 디자인만의 부위(span) */
const BannerTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerTitle({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-banner__title", className) }, children);
});
BannerTitle.displayName = "Banner.Title";

/** 디자인만의 부위(a) */
const BannerLink = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerLink({ as, className, children, ...props }, ref) {
  return h(as || "a", { ...((as || "a") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-banner__link", className) }, children);
});
BannerLink.displayName = "Banner.Link";

/** 디자인만의 부위(div) */
const BannerActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerActions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-banner__actions", className) }, children);
});
BannerActions.displayName = "Banner.Actions";

/** 헤드리스 부위 closer */
const BannerClose = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function BannerClose({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Closer), { "type": "button", "aria-label": "닫기", ...props, ref, className: cx("cherrie-banner__close", className) }, children === undefined ? icon("x") : children);
});
BannerClose.displayName = "Banner.Close";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Banner = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(hidden)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { hidden?: boolean | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Banner",
  Stack: BannerStack,
  Root: BannerRoot,
  Icon: BannerIcon,
  Text: BannerText,
  Title: BannerTitle,
  Link: BannerLink,
  Actions: BannerActions,
  Close: BannerClose,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Banner.Stack>) 대신 이 이름을 가져다 쓴다
export { BannerStack, BannerRoot, BannerIcon, BannerText, BannerTitle, BannerLink, BannerActions, BannerClose };
