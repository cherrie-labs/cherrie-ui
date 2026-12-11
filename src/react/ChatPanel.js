/* 생성물 — 고치지 않는다. 원천: src/partmap/chat-panel.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { chatPanel as spec } from "../headless/core/chat-panel.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/chat-panel.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "chat-panel": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ChatPanelSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "ChatPanel" });

/** 헤드리스 부위 root. 모달이 아니다. Esc 는 창 안에 초점이 있을 때만 닫는다 */
const ChatPanelRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelRoot({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Root), { "role": "dialog", "aria-modal": "false", ...props, ref, className: cx("cherrie-chat-panel", className) }, children);
});
ChatPanelRoot.displayName = "ChatPanel.Root";

/** 헤드리스 부위 launcher. aria-controls 로 창 id 를 가리킨다. 열림은 aria-expanded */
const ChatPanelLauncher = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelLauncher({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Launcher), { "type": "button", ...props, ref, className: cx("cherrie-chat-launcher", className) }, children);
});
ChatPanelLauncher.displayName = "ChatPanel.Launcher";

/** 디자인만의 부위(header) */
const ChatPanelHead = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelHead({ as, className, children, ...props }, ref) {
  return h(as || "header", { ...((as || "header") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat-panel__head", className) }, children);
});
ChatPanelHead.displayName = "ChatPanel.Head";

/** 디자인만의 부위(h2) */
const ChatPanelTitle = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelTitle({ as, className, children, ...props }, ref) {
  return h(as || "h2", { ...((as || "h2") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat-panel__title", className) }, children);
});
ChatPanelTitle.displayName = "ChatPanel.Title";

/** 디자인만의 부위(span) */
const ChatPanelSub = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelSub({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat-panel__sub", className) }, children);
});
ChatPanelSub.displayName = "ChatPanel.Sub";

/** 헤드리스 부위 close. data-cherrie-close 를 단다 */
const ChatPanelClose = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelClose({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Close), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--sm", "cherrie-btn--icon", className) }, children);
});
ChatPanelClose.displayName = "ChatPanel.Close";

/** 헤드리스 부위 suggest. data-chat-suggest(값이 없으면 단추 글자)를 쓰는 칸에 넣고 보낸다. 대화 목록의 Suggestions 안에 둔다 */
const ChatPanelSuggest = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelSuggest({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Suggest), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", className) }, children);
});
ChatPanelSuggest.displayName = "ChatPanel.Suggest";

/** 디자인만의 부위(div) */
const ChatPanelFoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelFoot({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat-panel__foot", className) }, children);
});
ChatPanelFoot.displayName = "ChatPanel.Foot";

/** 헤드리스 부위 input. 안의 Composer 쓰는 칸. 열 때 첫 초점 */
const ChatPanelInput = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelInput({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Input), { ...props, ref, className: cx(className) }, children);
});
ChatPanelInput.displayName = "ChatPanel.Input";

/** 헤드리스 부위 composer. 안의 Composer form. 제안 단추가 보낸다 */
const ChatPanelComposer = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelComposer({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Composer), { ...props, ref, className: cx(className) }, children);
});
ChatPanelComposer.displayName = "ChatPanel.Composer";

/** 헤드리스 부위 list. 안의 Chat 목록(role=log). 열 때 끝으로 넘긴다 */
const ChatPanelList = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatPanelList({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.List), { ...props, ref, className: cx(className) }, children);
});
ChatPanelList.displayName = "ChatPanel.List";

// 만들어 넣는 부위(없음)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const ChatPanel = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(hidden)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & { hidden?: boolean | undefined }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "ChatPanel",
  Root: ChatPanelRoot,
  Launcher: ChatPanelLauncher,
  Head: ChatPanelHead,
  Title: ChatPanelTitle,
  Sub: ChatPanelSub,
  Close: ChatPanelClose,
  Suggest: ChatPanelSuggest,
  Foot: ChatPanelFoot,
  Input: ChatPanelInput,
  Composer: ChatPanelComposer,
  List: ChatPanelList,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<ChatPanel.Root>) 대신 이 이름을 가져다 쓴다
export { ChatPanelRoot, ChatPanelLauncher, ChatPanelHead, ChatPanelTitle, ChatPanelSub, ChatPanelClose, ChatPanelSuggest, ChatPanelFoot, ChatPanelInput, ChatPanelComposer, ChatPanelList };
