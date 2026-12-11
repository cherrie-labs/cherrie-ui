/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/react/ChatPanel.js. 다시 만들기: node scripts/build_packages.mjs */
"use client";
import * as React from "react";
import { chatPanel as spec } from "../headless/core/chat-panel.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/chat-panel.js";
import { cx, forwardPart, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "chat-panel": classes });
const H = createComponent(spec, { decorate: describe, displayName: "ChatPanel" });
const ChatPanelRoot = forwardPart(function ChatPanelRoot2({ className, children, ...props }, ref) {
  return h(H.Root, { "role": "dialog", "aria-modal": "false", ...props, ref, className: cx("cherrie-chat-panel", className) }, children);
});
ChatPanelRoot.displayName = "ChatPanel.Root";
const ChatPanelLauncher = forwardPart(function ChatPanelLauncher2({ className, children, ...props }, ref) {
  return h(H.Launcher, { "type": "button", ...props, ref, className: cx("cherrie-chat-launcher", className) }, children);
});
ChatPanelLauncher.displayName = "ChatPanel.Launcher";
const ChatPanelHead = forwardPart(function ChatPanelHead2({ as, className, children, ...props }, ref) {
  return h(as || "header", { ...(as || "header") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat-panel__head", className) }, children);
});
ChatPanelHead.displayName = "ChatPanel.Head";
const ChatPanelTitle = forwardPart(function ChatPanelTitle2({ as, className, children, ...props }, ref) {
  return h(as || "h2", { ...(as || "h2") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat-panel__title", className) }, children);
});
ChatPanelTitle.displayName = "ChatPanel.Title";
const ChatPanelSub = forwardPart(function ChatPanelSub2({ as, className, children, ...props }, ref) {
  return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat-panel__sub", className) }, children);
});
ChatPanelSub.displayName = "ChatPanel.Sub";
const ChatPanelClose = forwardPart(function ChatPanelClose2({ className, children, ...props }, ref) {
  return h(H.Close, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--sm", "cherrie-btn--icon", className) }, children);
});
ChatPanelClose.displayName = "ChatPanel.Close";
const ChatPanelSuggest = forwardPart(function ChatPanelSuggest2({ className, children, ...props }, ref) {
  return h(H.Suggest, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", className) }, children);
});
ChatPanelSuggest.displayName = "ChatPanel.Suggest";
const ChatPanelFoot = forwardPart(function ChatPanelFoot2({ as, className, children, ...props }, ref) {
  return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat-panel__foot", className) }, children);
});
ChatPanelFoot.displayName = "ChatPanel.Foot";
const ChatPanelInput = forwardPart(function ChatPanelInput2({ className, children, ...props }, ref) {
  return h(H.Input, { ...props, ref, className: cx(className) }, children);
});
ChatPanelInput.displayName = "ChatPanel.Input";
const ChatPanelComposer = forwardPart(function ChatPanelComposer2({ className, children, ...props }, ref) {
  return h(H.Composer, { ...props, ref, className: cx(className) }, children);
});
ChatPanelComposer.displayName = "ChatPanel.Composer";
const ChatPanelList = forwardPart(function ChatPanelList2({ className, children, ...props }, ref) {
  return h(H.List, { ...props, ref, className: cx(className) }, children);
});
ChatPanelList.displayName = "ChatPanel.List";
export const ChatPanel = Object.assign(function Provider(props) {
  return h(H, props);
}, { displayName: "ChatPanel", Root: ChatPanelRoot, Launcher: ChatPanelLauncher, Head: ChatPanelHead, Title: ChatPanelTitle, Sub: ChatPanelSub, Close: ChatPanelClose, Suggest: ChatPanelSuggest, Foot: ChatPanelFoot, Input: ChatPanelInput, Composer: ChatPanelComposer, List: ChatPanelList, useApi: H.useApi, Headless: H });
export { ChatPanelRoot, ChatPanelLauncher, ChatPanelHead, ChatPanelTitle, ChatPanelSub, ChatPanelClose, ChatPanelSuggest, ChatPanelFoot, ChatPanelInput, ChatPanelComposer, ChatPanelList };
