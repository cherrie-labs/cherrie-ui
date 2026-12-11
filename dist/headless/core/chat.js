/* 생성물 — 고치지 않는다. 원천: src/headless/core/chat.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, iconSlot, flag, VISUALLY_HIDDEN } from "./machine.js";
const NEAR = 48;
const RESTORE_MS = 1500;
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
  create: (init) => createChat(init)
};
const ofItems = (list) => (list || []).map((i) => ({ key: i.key, cite: i.cite == null ? null : String(i.cite), label: i.label == null ? "" : String(i.label) }));
function createChat(init) {
  const initial = {
    pinned: true,
    jump: false,
    cites: ofItems(init.items.cite),
    copies: ofItems(init.items.copy),
    copied: (
      /** @type {Record<string, boolean>} */
      {}
    )
  };
  function transition(s, e, fx) {
    switch (e.type) {
      case "connect":
        fx.push({ type: "observe-overflow", id: "list", target: { $part: "root" }, then: "metrics", content: true });
        fx.push({ type: "scroll-end", target: { $part: "root" } });
        return s;
      case "metrics": {
        const m = (
          /** @type {any} */
          e
        );
        const atBottom = m.scrollHeight - m.scrollTop - m.clientHeight < NEAR;
        if (m.reason === "content") {
          if (s.pinned) {
            fx.push({ type: "scroll-end", target: { $part: "root" } });
            return s.jump ? { ...s, jump: false } : s;
          }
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
        fx.push({ type: "emit", target: { $part: "root" }, name: "cherrie-chat:retry", detail: { message: { $part: "retry", key: e.key, closest: "message" } } });
        return s;
      case "cite": {
        const it = s.cites.find(
          /** @param {ChatItem} x */
          (x) => x.key === e.key
        );
        fx.push({ type: "emit", target: { $part: "root" }, name: "cherrie-chat:cite", detail: { cite: it ? it.cite : null, message: { $part: "cite", key: e.key, closest: "message" } } });
        return s;
      }
      case "copy": {
        const msg = { $part: "copy", key: e.key, closest: "message" };
        fx.push({ type: "clipboard", from: { ...msg, inner: "text" }, then: { type: "copied", key: e.key } });
        fx.push({ type: "emit", target: { $part: "root" }, name: "cherrie-chat:copy", detail: { text: { ...msg, inner: "text", text: true }, message: msg } });
        return s;
      }
      case "copied":
        fx.push({ type: "cancel-timer", id: `restore-${e.key}` });
        fx.push({ type: "timer", id: `restore-${e.key}`, ms: RESTORE_MS, then: { type: "restore", key: e.key } });
        return { ...s, copied: { ...s.copied, [
          /** @type {string} */
          e.key
        ]: true } };
      case "restore": {
        const copied = { ...s.copied };
        delete copied[
          /** @type {string} */
          e.key
        ];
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
  function props(s, part, key, send) {
    switch (part) {
      case "jump":
        return bundle({ type: "button", hidden: !s.jump }, { click: () => send({ type: "jump" }) });
      case "retry":
        return bundle({}, { click: () => send({ type: "retry", key }) });
      case "cite":
        return bundle({}, { click: () => send({ type: "cite", key }) });
      case "copy": {
        const it = s.copies.find(
          /** @param {ChatItem} x */
          (x) => x.key === key
        );
        return bundle({ "aria-label": it && it.label || null, "data-copied": flag(!!s.copied[
          /** @type {string} */
          key
        ]) }, { click: () => send({ type: "copy", key }) });
      }
      case "live":
        return s.copies.length ? bundle({ role: "status" }, {}, { ...VISUALLY_HIDDEN }) : null;
      default:
        return bundle();
    }
  }
  function children(s, part, _send, key) {
    if (part === "jump") return [iconSlot("arrow-down"), "새 메시지"];
    if (part === "live") return Object.keys(s.copied).length ? ["복사했습니다."] : [];
    if (part === "copy" && key !== void 0) return [iconSlot(s.copied[key] ? "check" : "copy")];
    return void 0;
  }
  return createMachine({
    initial,
    transition,
    props,
    children,
    onConnect: (send) => {
      send({ type: "connect" });
      return () => {
      };
    },
    api: (send) => ({
      /** 끝으로 넘긴다(옛 Cherrie.chat.scrollToEnd). smooth=false 면 바로 */
      scrollToEnd: (smooth) => send({ type: "scroll-to-end", smooth })
    })
  });
}
