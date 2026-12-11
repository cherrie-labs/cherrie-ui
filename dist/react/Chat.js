/* 생성물 — 고치지 않는다. 원천: src/react/Chat.js. 다시 만들기: node scripts/build_packages.mjs */
import * as React from "react";
import { chat as spec } from "../headless/core/chat.js";
import { createComponent } from "../headless/react/index.js";
import { createDescribe } from "../design/describe.js";
import { classes } from "../design/classes/chat.js";
import { cx, icon } from "./shared.js";
const h = React.createElement;
const describe = createDescribe({ "chat": classes });
const H = createComponent(
  /** @type {import("../headless/core/contract").ComponentSpec<"root" | "jump" | "retry" | "cite" | "copy" | "live">} */
  spec,
  { decorate: describe, displayName: "Chat" }
);
const ChatLive = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatLive2({ className, children, ...props }, ref) {
    return h(H.Live, { ...props, ref, className: cx("cherrie-sr-only", className) }, children);
  }
);
ChatLive.displayName = "Chat.Live";
const ChatJump = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatJump2({ className, children, ...props }, ref) {
    return h(H.Jump, { ...props, ref, className: cx("cherrie-btn", "cherrie-btn--secondary", "cherrie-btn--sm", "cherrie-chat__jump", className) }, children);
  }
);
ChatJump.displayName = "Chat.Jump";
const ChatRoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatRoot2({ className, children, ...props }, ref) {
    return h(React.Fragment, null, h(H.Root, { "role": "log", "aria-live": "polite", ...props, ref, className: cx("cherrie-chat", className) }, children, h(ChatJump)), h(ChatLive));
  }
);
ChatRoot.displayName = "Chat.Root";
const ChatDay = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatDay2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__day", className) }, children);
  }
);
ChatDay.displayName = "Chat.Day";
const ChatNote = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatNote2({ as, className, children, ...props }, ref) {
    return h(as || "p", { ...(as || "p") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__note", className) }, children);
  }
);
ChatNote.displayName = "Chat.Note";
const ChatIntro = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatIntro2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__intro", className) }, children);
  }
);
ChatIntro.displayName = "Chat.Intro";
const ChatSuggestions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatSuggestions2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__suggest", className) }, children);
  }
);
ChatSuggestions.displayName = "Chat.Suggestions";
const ChatMessage = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { variant?: "mine" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatMessage2({ as, className, children, variant, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__msg", { "mine": "cherrie-chat__msg--mine" }[
      /** @type {NonNullable<typeof variant>} */
      variant
    ], className) }, children);
  }
);
ChatMessage.displayName = "Chat.Message";
const ChatAvatar = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatAvatar2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__avatar", className) }, children);
  }
);
ChatAvatar.displayName = "Chat.Avatar";
const ChatHead = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatHead2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__head", className) }, children);
  }
);
ChatHead.displayName = "Chat.Head";
const ChatAuthor = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatAuthor2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__author", className) }, children);
  }
);
ChatAuthor.displayName = "Chat.Author";
const ChatTime = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatTime2({ as, className, children, ...props }, ref) {
    return h(as || "time", { ...(as || "time") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__time", className) }, children);
  }
);
ChatTime.displayName = "Chat.Time";
const ChatText = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatText2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__text", className) }, children);
  }
);
ChatText.displayName = "Chat.Text";
const ChatTyping = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatTyping2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, "role": "status", ...props, ref, className: cx("cherrie-chat__typing", className) }, children);
  }
);
ChatTyping.displayName = "Chat.Typing";
const ChatCaret = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatCaret2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__caret", className) }, children);
  }
);
ChatCaret.displayName = "Chat.Caret";
const ChatCites = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatCites2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__cites", className) }, children);
  }
);
ChatCites.displayName = "Chat.Cites";
const ChatCite = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatCite2({ className, children, ...props }, ref) {
    return h(H.Cite, { "type": "button", ...props, ref, className: cx("cherrie-chat__cite", className) }, children);
  }
);
ChatCite.displayName = "Chat.Cite";
const ChatFoot = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatFoot2({ as, className, children, ...props }, ref) {
    return h(as || "div", { ...(as || "div") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__foot", className) }, children);
  }
);
ChatFoot.displayName = "Chat.Foot";
const ChatActions = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatActions2({ as, className, children, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__actions", className) }, children);
  }
);
ChatActions.displayName = "Chat.Actions";
const ChatCopy = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatCopy2({ className, children, ...props }, ref) {
    return h(H.Copy, { "type": "button", ...props, ref, className: cx("cherrie-btn", "cherrie-btn--ghost", "cherrie-btn--icon", className) }, children);
  }
);
ChatCopy.displayName = "Chat.Copy";
const ChatStatus = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps & { tone?: "failed" }} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatStatus2({ as, className, children, tone, ...props }, ref) {
    return h(as || "span", { ...(as || "span") === "button" ? { "type": "button" } : {}, ...props, ref, className: cx("cherrie-chat__status", { "failed": "cherrie-chat__status--failed" }[
      /** @type {NonNullable<typeof tone>} */
      tone
    ], className) }, children);
  }
);
ChatStatus.displayName = "Chat.Status";
const ChatRetry = React.forwardRef(
  /**
  * @param {import("./shared.js").PartProps} props
  * @param {React.ForwardedRef<Element>} ref
  */
  function ChatRetry2({ className, children, ...props }, ref) {
    return h(H.Retry, { "type": "button", ...props, ref, className: cx("cherrie-chat__retry", className) }, children);
  }
);
ChatRetry.displayName = "Chat.Retry";
export const Chat = Object.assign(
  /**
  * 공급자. DOM 을 그리지 않는다. 옵션(없음)·제어 값(없음)·on<사건> 을 prop 으로 받는다
  * @param {import("./types.js").ProviderProps<Api> & {  }} props
  * @returns {React.ReactElement}
  */
  function Chat2(props) {
    return h(
      H,
      /** @type {import("../headless/react/types.js").ProviderProps} */
      props
    );
  },
  {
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
    useApi: (
      /** @type {() => Api | null} */
      H.useApi
    ),
    Headless: H
  }
);
