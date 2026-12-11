/* Chat — 대화 목록의 따라가기와 메시지 단추. DOM 을 모른다. 메시지를 짓는 일(Cherrie.chat.message·append·setStatus·typing)은 디자인 층이다.
   따라가기: 목록의 스크롤 치수를 효과 observe-overflow 로 받는다. 바닥에서 48px 안이면 「바닥을 보고 있다」(pinned).
   안에 메시지가 더해지면 바닥을 보고 있었으면 끝으로 넘기고, 위를 보고 있었으면 「새 메시지」 단추(jump)만 띄운다. 단추는 끝으로 부드럽게 넘긴다.
   메시지 단추(그리기가 단 부위 이름): retry(다시 보내기) → cherrie-chat:retry { message }, cite(data-cite) → cherrie-chat:cite { cite, message },
   copy(data-chat-copy) → 메시지 글을 복사하고 cherrie-chat:copy { text, message }. 복사가 되면 1.5초 동안 data-copied·check 아이콘, 목록 뒤 알림 칸(live)에 「복사했습니다.」.
   단추 이름(aria-label)은 작성자 것이 원천이라 바꾸지 않는다(옛 스크립트는 「복사했습니다」로 바꿨다. MetadataList 와 같은 규칙으로 고쳤다).
   message 는 단추를 품은 메시지 부위(data-cherrie-part="message"), 글은 그 안의 text 부위(없으면 메시지 전체)다. */

import { createMachine, bundle, iconSlot, flag, VISUALLY_HIDDEN } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

const NEAR = 48;
const RESTORE_MS = 1500;

/**
 * 명령형 API
 * @typedef {{ scrollToEnd: (smooth?: boolean) => void }} ChatApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{
 *   retry: { message: Element | null },
 *   cite: { cite: string | null, message: Element | null },
 *   copy: { text: string, message: Element | null },
 * }} ChatEvents
 */

/** @type {import("./contract").ComponentSpec<ChatApi, ChatEvents>} */
export const chat = {
  name: "chat",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    jump: { generate: { tag: "button", near: "root", where: "append" } },
    retry: { find: [{ part: true }], tag: "button", many: true },
    cite: { find: [{ attr: "data-cite" }], tag: "button", many: true, read: { cite: { attr: "data-cite" } } },
    copy: { find: [{ attr: "data-chat-copy" }], tag: "button", many: true, read: { label: { attr: "aria-label" } } },
    live: { generate: { tag: "span", near: "root", where: "after" } }
  },
  create: init => createChat(init)
};

/** @typedef {{ key: string, cite: string | null, label: string }} ChatItem */
/** @typedef {{ pinned: boolean, jump: boolean, cites: ChatItem[], copies: ChatItem[], copied: Record<string, boolean> }} ChatState */

/** @param {import("./contract").ItemData[] | undefined} list @returns {ChatItem[]} */
const ofItems = list => (list || []).map(i => ({ key: i.key, cite: i.cite == null ? null : String(i.cite), label: i.label == null ? "" : String(i.label) }));

/** @param {import("./contract").MachineInit} init */
function createChat(init) {
  /** @type {ChatState} */
  const initial = {
    pinned: true,
    jump: false,
    cites: ofItems(init.items.cite),
    copies: ofItems(init.items.copy),
    copied: /** @type {Record<string, boolean>} */ ({})
  };

  /** @param {ChatState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {ChatState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
        fx.push({ type: "observe-overflow", id: "list", target: { $part: "root" }, then: "metrics", content: true });
        fx.push({ type: "scroll-end", target: { $part: "root" } });
        return s;
      case "metrics": {
        const m = /** @type {any} */ (e);
        const atBottom = m.scrollHeight - m.scrollTop - m.clientHeight < NEAR;
        if (m.reason === "content") {
          if (s.pinned) { fx.push({ type: "scroll-end", target: { $part: "root" } }); return s.jump ? { ...s, jump: false } : s; }
          return s.jump ? s : { ...s, jump: true };
        }
        if (m.reason !== "scroll") return s;
        if (atBottom) return s.pinned && !s.jump ? s : { ...s, pinned: true, jump: false };
        return s.pinned ? { ...s, pinned: false } : s;
      }
      case "jump":
        fx.push({ type: "scroll-end", target: { $part: "root" }, smooth: true });
        return { ...s, jump: false };
      case "scroll-to-end":
        fx.push({ type: "scroll-end", target: { $part: "root" }, smooth: e.smooth !== false });
        return s.jump ? { ...s, jump: false } : s;
      case "retry":
        fx.push(/** @satisfies {import("./contract").Emit<ChatEvents, "retry">} */ ({ type: "emit", target: { $part: "root" }, name: "cherrie-chat:retry", detail: { message: { $part: "retry", key: e.key, closest: "message" } } }));
        return s;
      case "cite": {
        const it = s.cites.find(/** @param {ChatItem} x */ x => x.key === e.key);
        fx.push(/** @satisfies {import("./contract").Emit<ChatEvents, "cite">} */ ({ type: "emit", target: { $part: "root" }, name: "cherrie-chat:cite", detail: { cite: it ? it.cite : null, message: { $part: "cite", key: e.key, closest: "message" } } }));
        return s;
      }
      case "copy": {
        const msg = { $part: "copy", key: e.key, closest: "message" };
        fx.push({ type: "clipboard", from: { ...msg, inner: "text" }, then: { type: "copied", key: e.key } });
        fx.push(/** @satisfies {import("./contract").Emit<ChatEvents, "copy">} */ ({ type: "emit", target: { $part: "root" }, name: "cherrie-chat:copy", detail: { text: { ...msg, inner: "text", text: true }, message: msg } }));
        return s;
      }
      case "copied":
        fx.push({ type: "cancel-timer", id: `restore-${e.key}` });
        fx.push({ type: "timer", id: `restore-${e.key}`, ms: RESTORE_MS, then: { type: "restore", key: e.key } });
        return { ...s, copied: { ...s.copied, [/** @type {string} */ (e.key)]: true } };
      case "restore": {
        const copied = { ...s.copied };
        delete copied[/** @type {string} */ (e.key)];
        return { ...s, copied };
      }
      case "$items":
        if (e.part === "cite") return { ...s, cites: ofItems(e.items) };
        if (e.part === "copy") return { ...s, copies: ofItems(e.items) };
        return s;
      default:
        return s;
    }
  }

  /** @param {ChatState} s @param {string} part @param {string | undefined} key @param {(e: import("./contract").MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "jump":
        return bundle({ type: "button", hidden: !s.jump }, { click: () => send({ type: "jump" }) });
      case "retry":
        return bundle({}, { click: () => send({ type: "retry", key }) });
      case "cite":
        return bundle({}, { click: () => send({ type: "cite", key }) });
      case "copy": {
        const it = s.copies.find(/** @param {ChatItem} x */ x => x.key === key);
        // 작성자 이름을 그대로 다시 적는다
        return bundle({ "aria-label": (it && it.label) || null, "data-copied": flag(!!s.copied[/** @type {string} */ (key)]) }, { click: () => send({ type: "copy", key }) });
      }
      case "live":
        // 알릴 것(복사 단추)이 있을 때만 만든다. 첫 알림 전에 있어야 읽히므로 복사 전에 미리 둔다. 단추가 없는 대화에는 두지 않는다
        return s.copies.length ? bundle({ role: "status" }, {}, { ...VISUALLY_HIDDEN }) : null;
      default:
        return bundle();
    }
  }

  /** @param {ChatState} s @param {string} part @param {unknown} _send @param {string} [key] */
  function children(s, part, _send, key) {
    if (part === "jump") return [iconSlot("arrow-down"), "새 메시지"];
    if (part === "live") return Object.keys(s.copied).length ? ["복사했습니다."] : [];
    if (part === "copy" && key !== undefined) return [iconSlot(s.copied[key] ? "check" : "copy")];
    return undefined;
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    onConnect: send => { send({ type: "connect" }); return () => {}; },
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {ChatApi} */ ({
      /** 끝으로 넘긴다(옛 Cherrie.chat.scrollToEnd). smooth=false 면 바로 */
      scrollToEnd: (/** @type {boolean | undefined} */ smooth) => send({ type: "scroll-to-end", smooth })
    })
  });
}
