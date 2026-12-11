/* ChatPanel — 떠 있는 대화창과 그것을 여는 단추(launcher). DOM 을 모른다.
   모달이 아니다: 열려 있어도 화면은 그대로 쓸 수 있다. Esc 는 창 안에 초점이 있을 때만 닫는다(keydown 을 창에서 받는다).
   여는 단추는 aria-controls 로 창을 가리키는 단추다(옛 스크립트는 .cherrie-chat-launcher 클래스를 더 봤다). 열림을 aria-expanded 로 알린다.
   열기: hidden 을 풀고, 쓰는 칸(textarea) → 첫 조작 요소 → 창 자체 차례로 초점, 대화 목록(role=log)을 끝으로 넘기고 cherrie-chat-panel:open.
   닫기: 나가는 움직임(data-closing) 뒤 hidden, 여는 단추로 초점을 돌리고 cherrie-chat-panel:close.
   여는 단추가 없으면 열 때 초점을 갖고 있던 요소로 돌린다(remember-focus → restore-focus. 옛 스크립트와 같다).
   열림의 원천은 창의 hidden 속성이다(옛 스크립트처럼). 앱이 panel.hidden 을 직접 바꾸면 효과 없이 열림만 맞춰, 다음 여는 단추가 닫기로 읽히지 않는다.
   창 안의 data-cherrie-close 단추는 닫고, data-chat-suggest 단추는 그 글(값이 없으면 단추 글자)을 쓰는 칸에 넣고 보낸다(fill → request-submit).
 */

import { createMachine, bundle, flag, ariaBool } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/**
 * 명령형 API
 * @typedef {{ open: () => void, close: () => void, toggle: () => void }} ChatPanelApi
 */
/**
 * 사건(cherrie-chat-panel:<사건>)과 detail
 * @typedef {{ open: {}, close: {} }} ChatPanelEvents
 */

/** @type {import("./contract").ComponentSpec<ChatPanelApi, ChatPanelEvents>} */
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
  create: init => createChatPanel(init)
};

/** @typedef {{ open: boolean, closing: boolean, suggests: Array<{ key: string, text: string }> }} ChatPanelState */

/** @param {import("./contract").MachineInit} init */
function createChatPanel(init) {
  /** @param {import("./contract").ItemData[] | undefined} list */
  const items = list => (list || []).map(/** @param {import("./contract").ItemData} i */ i => ({ key: i.key, text: String(i.value || i.label || "") }));
  /** @type {ChatPanelState} */
  const initial = { open: init.options.hidden === false, closing: false, suggests: items(init.items.suggest) };
  const root = { $part: "root" };

  /** @param {ChatPanelState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {ChatPanelState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "open":
        if (s.open) return s;
        fx.push({ type: "remember-focus", id: "opener", target: root });
        fx.push({ type: "focus-initial", strategies: [{ match: "ref", ref: { $part: "input" }, within: root }, { match: "tabbable", within: root }], fallback: root });
        fx.push({ type: "scroll-end", target: { $part: "list" } });
        fx.push(/** @satisfies {import("./contract").Emit<ChatPanelEvents, "open">} */ ({ type: "emit", target: root, name: "cherrie-chat-panel:open" }));
        return { ...s, open: true, closing: false };
      case "close":
        if (!s.open) return s;
        fx.push({ type: "exit", target: root, then: { type: "exit-done" } });
        fx.push({ type: "restore-focus", id: "opener", prefer: { $part: "launcher" } });
        fx.push(/** @satisfies {import("./contract").Emit<ChatPanelEvents, "close">} */ ({ type: "emit", target: root, name: "cherrie-chat-panel:close" }));
        return { ...s, open: false, closing: true };
      case "exit-done":
        return s.closing ? { ...s, closing: false } : s;
      case "toggle":
        return transition(s, { type: s.open ? "close" : "open" }, fx);
      case "suggest": {
        const it = s.suggests.find(/** @param {{ key: string, text: string }} x */ x => x.key === e.key);
        if (!it) return s;
        // fill 은 공용 규칙(값·input·change)만 한다. 옛 스크립트처럼 초점도 칸으로 옮긴다
        fx.push({ type: "fill", target: { $part: "input" }, value: it.text });
        fx.push({ type: "focus", target: { $part: "input" } });
        fx.push({ type: "request-submit", target: { $part: "composer" } });
        return s;
      }
      case "$options": {
        // 닫는 중에는 hidden 이 아직 없다(나가는 움직임 뒤에 단다). 그동안의 읽기는 사실이 아니다
        if (s.closing) return s;
        const hidden = !!(/** @type {any} */ (e.options).hidden);
        // 앱이 숨겼다: 닫힘으로 맞춘다(초점·알림 없음). 앱이 보였다: 열림으로 맞춘다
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

  /** @param {ChatPanelState} s @param {string} part @param {string | undefined} key @param {(e: import("./contract").MachineEvent) => void} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ hidden: !s.open && !s.closing, "data-closing": flag(s.closing) }, {
          keydown: ev => { if (ev.key === "Escape" && !ev.defaultPrevented) { ev.preventDefault(); send({ type: "close" }); } }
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
    /** @type {(send: (e: import("./contract").MachineEvent) => void, get: () => ChatPanelState) => ChatPanelApi} */
    api: send => ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      toggle: () => send({ type: "toggle" })
    })
  });
}
