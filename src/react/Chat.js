/* 생성물 — 고치지 않는다. 원천: src/partmap/chat.json + scripts/gen/react.mjs(React 틀). 다시 만들기: node scripts/gen/build.mjs */
import * as React from "react";
import { chat as spec } from "../headless/core/chat.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/chat.js";
import { cx, forwardPart, icon } from "./shared.js";

const h = React.createElement;
/** 이 부품의 클래스 표만 읽는 꾸미기 */
const describe = createDescribe({ "chat": classes });
/** 명세의 타입: 명령형 API, 사건 표, 부위 표, 옵션 표, 제어 값 표 @typedef {import("../headless/core/spec-types.js").ChatSpec} Spec */
// 명세에 타입을 실어 넘긴다(타입 전용. 코어 모듈은 API·사건만 적고 부위·옵션·제어 값 표는 생성기가 실행 값에서 적는다). H.<부위> 가 없는 부위를 가리키면 타입 오류다
const H = createComponent(/** @type {Spec} */ (spec), { decorate: describe, displayName: "Chat" });

/** 헤드리스 부위 live. 목록 바로 뒤에 헤드리스가 만드는 알림 칸. 복사하면 「복사했습니다.」 */
const ChatLive = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatLive({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Live), { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
ChatLive.displayName = "Chat.Live";

/** 헤드리스 부위 jump. 목록 끝에 헤드리스가 만드는 「새 메시지」 단추 */
const ChatJump = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatJump({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Jump), { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-chat__jump", className) }, children);
});
ChatJump.displayName = "Chat.Jump";

/** 헤드리스 부위 root. 메시지 짓기(Cherrie.chat.message·append·setStatus·typing)는 디자인 층이다. 헤드리스는 따라가기·「새 메시지」 단추·메시지 단추만 한다 */
const ChatRoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatRoot({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(/** @type {React.ElementType} */ (H.Root), { "role": "log", "aria-live": "polite", ...props, ref, className: cx("cherrie-chat", className) }, children, h(ChatJump)), h(ChatLive));
});
ChatRoot.displayName = "Chat.Root";

/** 디자인만의 부위(div) */
const ChatDay = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatDay({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__day", className) }, children);
});
ChatDay.displayName = "Chat.Day";

/** 디자인만의 부위(p) */
const ChatNote = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatNote({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...((as || "p") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__note", className) }, children);
});
ChatNote.displayName = "Chat.Note";

/** 디자인만의 부위(div) */
const ChatIntro = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatIntro({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__intro", className) }, children);
});
ChatIntro.displayName = "Chat.Intro";

/** 디자인만의 부위(div) */
const ChatSuggestions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatSuggestions({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__suggest", className) }, children);
});
ChatSuggestions.displayName = "Chat.Suggestions";

/** 디자인만의 부위(div). data-cherrie-part="message". 메시지 단추가 이 부위를 찾아 이벤트의 message 로 넘긴다. data-status(sending·failed)·data-typing */
const ChatMessage = forwardPart(/**
 * @param {import("./shared.js").PartProps & { variant?: "mine" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatMessage({ as, className, children, variant, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__msg", {"mine":"cherrie-chat__msg--mine"}[/** @type {NonNullable<typeof variant>} */ (variant)], className) }, children);
});
ChatMessage.displayName = "Chat.Message";

/** 디자인만의 부위(div) */
const ChatAvatar = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatAvatar({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__avatar", className) }, children);
});
ChatAvatar.displayName = "Chat.Avatar";

/** 디자인만의 부위(div) */
const ChatHead = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatHead({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__head", className) }, children);
});
ChatHead.displayName = "Chat.Head";

/** 디자인만의 부위(span) */
const ChatAuthor = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatAuthor({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__author", className) }, children);
});
ChatAuthor.displayName = "Chat.Author";

/** 디자인만의 부위(time) */
const ChatTime = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatTime({ as, className, children, ...props }, ref) {
  return h(as || "time", { ...((as || "time") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__time", className) }, children);
});
ChatTime.displayName = "Chat.Time";

/** 디자인만의 부위(div). data-cherrie-part="text". 복사는 이 칸의 보이는 글자를 쓴다 */
const ChatText = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatText({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__text", className) }, children);
});
ChatText.displayName = "Chat.Text";

/** 디자인만의 부위(span) */
const ChatTyping = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatTyping({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), "role": "status", ...props, ref, className: cx("cherrie-chat__typing", className) }, children);
});
ChatTyping.displayName = "Chat.Typing";

/** 디자인만의 부위(span) */
const ChatCaret = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatCaret({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__caret", className) }, children);
});
ChatCaret.displayName = "Chat.Caret";

/** 디자인만의 부위(div) */
const ChatCites = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatCites({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__cites", className) }, children);
});
ChatCites.displayName = "Chat.Cites";

/** 헤드리스 부위 cite. data-cite 에 근거 id. 누르면 cherrie-chat:cite { cite, message } */
const ChatCite = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatCite({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Cite), { "type": "button", ...props, ref, className: cx("cherrie-chat__cite", className) }, children);
});
ChatCite.displayName = "Chat.Cite";

/** 디자인만의 부위(div) */
const ChatFoot = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatFoot({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...((as || "div") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__foot", className) }, children);
});
ChatFoot.displayName = "Chat.Foot";

/** 디자인만의 부위(span) */
const ChatActions = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatActions({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__actions", className) }, children);
});
ChatActions.displayName = "Chat.Actions";

/** 헤드리스 부위 copy. data-chat-copy 를 단다. aria-label 은 작성자 것 그대로. 메시지 글을 복사하고 cherrie-chat:copy { text, message }. 안의 아이콘은 헤드리스가 copy·check 로 갈아 끼운다 */
const ChatCopy = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatCopy({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Copy), { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", className) }, children);
});
ChatCopy.displayName = "Chat.Copy";

/** 디자인만의 부위(span) */
const ChatStatus = forwardPart(/**
 * @param {import("./shared.js").PartProps & { tone?: "failed" | undefined }} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatStatus({ as, className, children, tone, ...props }, ref) {
  return h(as || "span", { ...((as || "span") === "button" ? { "type": "button" } : {}), ...props, ref, className: cx("cherrie-chat__status", {"failed":"cherrie-chat__status--failed"}[/** @type {NonNullable<typeof tone>} */ (tone)], className) }, children);
});
ChatStatus.displayName = "Chat.Status";

/** 헤드리스 부위 retry. data-cherrie-part="retry". 누르면 cherrie-chat:retry { message } */
const ChatRetry = forwardPart(/**
 * @param {import("./shared.js").PartProps} props
 * @param {React.ForwardedRef<unknown>} ref
 */ function ChatRetry({ className, children, ...props }, ref) {
  return h(/** @type {React.ElementType} */ (H.Retry), { "type": "button", ...props, ref, className: cx("cherrie-chat__retry", className) }, children);
});
ChatRetry.displayName = "Chat.Retry";

// 만들어 넣는 부위(Live, Jump)는 내보내지 않는다. 생성 부품이 자리를 찾아 스스로 그린다(id 가 겹치지 않는다)
export const Chat = Object.assign(/**
 * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
 * @param {import("./types.js").ProviderProps<import("../headless/core/contract").SpecApi<Spec>, import("../headless/core/contract").SpecEvents<Spec>> & {  }} props
 * @returns {React.ReactElement}
 */ function Provider(props) {
  return h(H, props);
}, {
  // 함수 이름을 부품 이름으로 두면 내보낸 이름과 겹쳐 빌드 도구가 이름을 바꾼다(Dialog2). 보이는 이름은 displayName 으로 준다
  displayName: "Chat",
  Root: ChatRoot,
  Day: ChatDay,
  Note: ChatNote,
  Intro: ChatIntro,
  Suggestions: ChatSuggestions,
  Message: ChatMessage,
  Avatar: ChatAvatar,
  Head: ChatHead,
  Author: ChatAuthor,
  Time: ChatTime,
  Text: ChatText,
  Typing: ChatTyping,
  Caret: ChatCaret,
  Cites: ChatCites,
  Cite: ChatCite,
  Foot: ChatFoot,
  Actions: ChatActions,
  Copy: ChatCopy,
  Status: ChatStatus,
  Retry: ChatRetry,
  useApi: H.useApi,
  Headless: H
});
// 이름 붙은 내보내기: 서버 구성요소 파일은 점 표기(<Chat.Root>) 대신 이 이름을 가져다 쓴다
export { ChatRoot, ChatDay, ChatNote, ChatIntro, ChatSuggestions, ChatMessage, ChatAvatar, ChatHead, ChatAuthor, ChatTime, ChatText, ChatTyping, ChatCaret, ChatCites, ChatCite, ChatFoot, ChatActions, ChatCopy, ChatStatus, ChatRetry };
