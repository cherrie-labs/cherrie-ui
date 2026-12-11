/* 생성물 — 고치지 않는다. 원천: src/partmap/hover-card.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { hoverCard as spec } from "../headless/core/hover-card.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/hover-card.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "hover-card": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").HoverCardSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "HoverCard" });

/** 헤드리스 부위 root. 트리거와 카드를 감싸는 기준 상자 */
const HoverCardAnchor = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardAnchor({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { ...props, ref, className: cx("cherrie-hover-card-anchor", className) }, children);
});
HoverCardAnchor.displayName = "HoverCard.Anchor";

/** 헤드리스 부위 trigger. 링크·아바타. 모양은 Link·Avatar 를 작성자가 고른다 */
const HoverCardTrigger = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardTrigger({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Trigger), { ...props, ref, className: cx(className) }, children);
});
HoverCardTrigger.displayName = "HoverCard.Trigger";

/** 헤드리스 부위 card */
const HoverCardContent = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardContent({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Card), { ...props, ref, className: cx("cherrie-hover-card", className) }, children);
});
HoverCardContent.displayName = "HoverCard.Content";

/** 디자인만의 부위(span) */
const HoverCardHeader = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardHeader({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-hover-card__head", className) }, children);
});
HoverCardHeader.displayName = "HoverCard.Header";

/** 디자인만의 부위(span) */
const HoverCardWho = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardWho({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-hover-card__who", className) }, children);
});
HoverCardWho.displayName = "HoverCard.Who";

/** 디자인만의 부위(span) */
const HoverCardName = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardName({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-hover-card__name", className) }, children);
});
HoverCardName.displayName = "HoverCard.Name";

/** 디자인만의 부위(span) */
const HoverCardMeta = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardMeta({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-hover-card__meta", className) }, children);
});
HoverCardMeta.displayName = "HoverCard.Meta";

/** 디자인만의 부위(span) */
const HoverCardBody = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardBody({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-hover-card__body", className) }, children);
});
HoverCardBody.displayName = "HoverCard.Body";

/** 디자인만의 부위(span) */
const HoverCardFooter = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function HoverCardFooter({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-hover-card__foot", className) }, children);
});
HoverCardFooter.displayName = "HoverCard.Footer";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const HoverCard = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(openDelay, closeDelay, popover, role)·제어 값(open)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { openDelay?: number | undefined; closeDelay?: number | undefined; popover?: string | undefined; role?: string | undefined; open?: boolean | undefined; defaultOpen?: boolean | undefined; onOpenChange?: ((open: boolean) => void) | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "HoverCard",
  Anchor: HoverCardAnchor,
  Trigger: HoverCardTrigger,
  Content: HoverCardContent,
  Header: HoverCardHeader,
  Who: HoverCardWho,
  Name: HoverCardName,
  Meta: HoverCardMeta,
  Body: HoverCardBody,
  Footer: HoverCardFooter,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<HoverCard.Anchor>) 대신 이 이름을 가져다 쓴다
export { HoverCardAnchor, HoverCardTrigger, HoverCardContent, HoverCardHeader, HoverCardWho, HoverCardName, HoverCardMeta, HoverCardBody, HoverCardFooter };
