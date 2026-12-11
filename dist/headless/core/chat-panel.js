/* 생성물 — 고치지 않는다. 원천: src/headless/core/chat-panel.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, flag, ariaBool } from "./machine.js";
export const chatPanel = {
  name: "chat-panel",
  parts: {
    root: { find: [{ self: true }], tag: "section" },
    launcher: { find: [{ opener: "aria-controls" }], tag: "button", many: true },
    // 안의 쓰는 칸. 쓰는 칸 부품(composer)이 맡은 textarea 와 찾기 규칙이 달라야 안쪽 부품 몫으로 빠지지 않는다
    input: { find: [{ native: "form textarea" }], tag: "textarea" },
    composer: { find: [{ native: "form" }], tag: "form" },
    list: { find: [{ role: ["log"] }], tag: "div" },
    close: { find: [{ attr: "data-cherrie-close" }], tag: "button", many: true },
    suggest: { find: [{ attr: "data-chat-suggest" }], tag: "button", many: true, read: { value: { attr: "data-chat-suggest" }, label: { text: true } } }
  },
  options: {
    // 브라우저 상태가 원천이다: 앱이 panel.hidden 을 직접 바꾸면($options) 열림을 그에 맞춘다
    // React 공급자의 hidden prop 은 처음 값만 정한다(fact)
    hidden: { attr: "hidden", present: true, fact: true }
  },
  create: (init) => createChatPanel(init)
};
function createChatPanel(init) {
  const items = (list) => (list || []).map(
    /** @param {import("./contract").ItemData} i */
    (i) => ({ key: i.key, text: String(i.value || i.label || "") })
  );
  const initial = { open: init.options.hidden === false, closing: false, suggests: items(init.items.suggest) };
  const root = { $part: "root" };
  function transition(s, e, fx) {
    switch (e.type) {
      case "open":
        if (s.open) return s;
        fx.push({ type: "remember-focus", id: "opener", target: root });
        fx.push({ type: "focus-initial", strategies: [{ match: "ref", ref: { $part: "input" }, within: root }, { match: "tabbable", within: root }], fallback: root });
        fx.push({ type: "scroll-end", target: { $part: "list" } });
        fx.push({ type: "emit", target: root, name: "cherrie-chat-panel:open" });
        return { ...s, open: true, closing: false };
      case "close":
        if (!s.open) return s;
        fx.push({ type: "exit", target: root, then: { type: "exit-done" } });
        fx.push({ type: "restore-focus", id: "opener", prefer: { $part: "launcher" } });
        fx.push({ type: "emit", target: root, name: "cherrie-chat-panel:close" });
        return { ...s, open: false, closing: true };
      case "exit-done":
        return s.closing ? { ...s, closing: false } : s;
      case "toggle":
        return transition(s, { type: s.open ? "close" : "open" }, fx);
      case "suggest": {
        const it = s.suggests.find(
          /** @param {{ key: string, text: string }} x */
          (x) => x.key === e.key
        );
        if (!it) return s;
        fx.push({ type: "fill", target: { $part: "input" }, value: it.text });
        fx.push({ type: "focus", target: { $part: "input" } });
        fx.push({ type: "request-submit", target: { $part: "composer" } });
        return s;
      }
      case "$options": {
        if (s.closing) return s;
        const hidden = !!/** @type {any} */
        e.options.hidden;
        if (hidden && s.open) return { ...s, open: false };
        if (!hidden && !s.open) return { ...s, open: true };
        return s;
      }
      case "$items":
        return e.part === "suggest" ? { ...s, suggests: items(e.items) } : s;
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ hidden: !s.open && !s.closing, "data-closing": flag(s.closing) }, {
          keydown: (ev) => {
            if (ev.key === "Escape" && !ev.defaultPrevented) {
              ev.preventDefault();
              send({ type: "close" });
            }
          }
        });
      case "launcher":
        return bundle({ "aria-expanded": ariaBool(s.open) }, { click: () => send({ type: "toggle" }) });
      case "close":
        return bundle({}, { click: () => send({ type: "close" }) });
      case "suggest":
        return bundle({}, { click: () => send({ type: "suggest", key }) });
      default:
        return bundle();
    }
  }
  return createMachine({
    initial,
    transition,
    props,
    api: (send) => ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      toggle: () => send({ type: "toggle" })
    })
  });
}
