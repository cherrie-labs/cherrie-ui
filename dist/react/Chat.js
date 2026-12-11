/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/Chat.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { chat as spec } from "../headless/core/chat.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/chat.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "chat": classes });
const H = createComponent(spec, { decorate: describe, displayName: "Chat" });
const ChatLive = forwardPart(function ChatLive2({ className, children, ...props }, ref) {
  return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
});
ChatLive.displayName = "Chat.Live";
const ChatJump = forwardPart(function ChatJump2({ className, children, ...props }, ref) {
  return h(H.Jump, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-chat__jump", className) }, children);
});
ChatJump.displayName = "Chat.Jump";
const ChatRoot = forwardPart(function ChatRoot2({ className, children, ...props }, ref) {
  return h(React.Fragment, null, h(H.Root, { "role": "log", "aria-live": "polite", ...props, ref, className: cx("cherrie-chat", className) }, children, h(ChatJump)), h(ChatLive));
});
ChatRoot.displayName = "Chat.Root";
const ChatDay = forwardPart(function ChatDay2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__day", className) }, children);
});
ChatDay.displayName = "Chat.Day";
const ChatNote = forwardPart(function ChatNote2({ as, className, children, ...props }, ref) {
  return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__note", className) }, children);
});
ChatNote.displayName = "Chat.Note";
const ChatIntro = forwardPart(function ChatIntro2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__intro", className) }, children);
});
ChatIntro.displayName = "Chat.Intro";
const ChatSuggestions = forwardPart(function ChatSuggestions2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__suggest", className) }, children);
});
ChatSuggestions.displayName = "Chat.Suggestions";
const ChatMessage = forwardPart(function ChatMessage2({ as, className, children, variant, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__msg", { "mine": "cherrie-chat__msg--mine" }[variant], className) }, children);
});
ChatMessage.displayName = "Chat.Message";
const ChatAvatar = forwardPart(function ChatAvatar2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__avatar", className) }, children);
});
ChatAvatar.displayName = "Chat.Avatar";
const ChatHead = forwardPart(function ChatHead2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__head", className) }, children);
});
ChatHead.displayName = "Chat.Head";
const ChatAuthor = forwardPart(function ChatAuthor2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__author", className) }, children);
});
ChatAuthor.displayName = "Chat.Author";
const ChatTime = forwardPart(function ChatTime2({ as, className, children, ...props }, ref) {
  return h(as || "time", { ...(as || "time") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__time", className) }, children);
});
ChatTime.displayName = "Chat.Time";
const ChatText = forwardPart(function ChatText2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__text", className) }, children);
});
ChatText.displayName = "Chat.Text";
const ChatTyping = forwardPart(function ChatTyping2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "role": "status", ...props, ref, className: cx("cherrie-chat__typing", className) }, children);
});
ChatTyping.displayName = "Chat.Typing";
const ChatCaret = forwardPart(function ChatCaret2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__caret", className) }, children);
});
ChatCaret.displayName = "Chat.Caret";
const ChatCites = forwardPart(function ChatCites2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__cites", className) }, children);
});
ChatCites.displayName = "Chat.Cites";
const ChatCite = forwardPart(function ChatCite2({ className, children, ...props }, ref) {
  return h(H.Cite, { "type": "button", ...props, ref, className: cx("cherrie-chat__cite", className) }, children);
});
ChatCite.displayName = "Chat.Cite";
const ChatFoot = forwardPart(function ChatFoot2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__foot", className) }, children);
});
ChatFoot.displayName = "Chat.Foot";
const ChatActions = forwardPart(function ChatActions2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__actions", className) }, children);
});
ChatActions.displayName = "Chat.Actions";
const ChatCopy = forwardPart(function ChatCopy2({ className, children, ...props }, ref) {
  return h(H.Copy, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", className) }, children);
});
ChatCopy.displayName = "Chat.Copy";
const ChatStatus = forwardPart(function ChatStatus2({ as, className, children, tone, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__status", { "failed": "cherrie-chat__status--failed" }[tone], className) }, children);
});
ChatStatus.displayName = "Chat.Status";
const ChatRetry = forwardPart(function ChatRetry2({ className, children, ...props }, ref) {
  return h(H.Retry, { "type": "button", ...props, ref, className: cx("cherrie-chat__retry", className) }, children);
});
ChatRetry.displayName = "Chat.Retry";
export const Chat = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "Chat", Root: ChatRoot, Day: ChatDay, Note: ChatNote, Intro: ChatIntro, Suggestions: ChatSuggestions, Message: ChatMessage, Avatar: ChatAvatar, Head: ChatHead, Author: ChatAuthor, Time: ChatTime, Text: ChatText, Typing: ChatTyping, Caret: ChatCaret, Cites: ChatCites, Cite: ChatCite, Foot: ChatFoot, Actions: ChatActions, Copy: ChatCopy, Status: ChatStatus, Retry: ChatRetry, useApi: H.useApi, Headless: H });
export { ChatRoot, ChatDay, ChatNote, ChatIntro, ChatSuggestions, ChatMessage, ChatAvatar, ChatHead, ChatAuthor, ChatTime, ChatText, ChatTyping, ChatCaret, ChatCites, ChatCite, ChatFoot, ChatActions, ChatCopy, ChatStatus, ChatRetry };
