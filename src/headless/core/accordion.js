/* Accordion — 접고 펴는 절 묶음. DOM 을 모른다.
   행동은 <details>·<summary> 가 한다(열고 닫기, Enter·Space, 같은 name 끼리 하나만 열기, 찾기로 닫힌 절 열기).
   코어는 브라우저의 열림(open 속성)을 원천으로 읽어 같은 뜻의 data-open 을 함께 내고(상태 사전 「열림」), 명령형 toggle 만 더한다. */

import { createMachine, flag, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/** @type {ComponentSpec} */
export const accordion = {
  name: "accordion",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    item: { find: [{ native: "details" }], many: true, tag: "details", read: { open: { attr: "open", present: true } } },
    trigger: { find: [{ native: "summary" }], many: true, tag: "summary" }
  },
  create: init => {
    /** @type {{ items: Array<{ key: string, open: boolean }> }} */
    const initial = { items: (init.items.item || []).map(it => ({ key: it.key, open: !!it.open })) };
    return createMachine({
      initial,
      transition(s, e) {
        switch (e.type) {
          case "toggle": {
            const it = typeof e.index === "number" ? s.items[e.index] : s.items.find(x => x.key === e.key);
            if (!it) return s;
            const open = typeof e.force === "boolean" ? e.force : !it.open;
            return it.open === open ? s : { ...s, items: s.items.map(x => (x === it ? { ...x, open } : x)) };
          }
          case "$items":
            // 브라우저가 원천이다: 누르기·찾기·같은 name 의 닫힘이 바꾼 open 을 그대로 받는다
            return e.part === "item" ? { ...s, items: /** @type {any[]} */ (e.items).map(it => ({ key: it.key, open: !!it.open })) } : s;
          default:
            return s;
        }
      },
      props(s, part, key, send) {
        if (part !== "item") return bundle();
        const it = s.items.find(x => x.key === key);
        // open 은 읽은 값 그대로 다시 적는다(명령형 toggle 만 값을 바꾼다). data-open 은 같은 뜻을 함께 낸다.
        // 브라우저가 연 것·닫은 것은 toggle 사건(newState)으로도 받는다. 속성 변화를 지켜보지 않는 연결 층(React·Vue)을 위해서다
        return it ? bundle({ open: it.open, "data-open": flag(it.open) }, {
          toggle: ev => { if (ev.newState) send({ type: "toggle", key: it.key, force: ev.newState === "open" }); }
        }) : bundle();
      },
      api: send => ({
        /** 절 열고 닫기. 순번(0부터)과, 정한 값(참·거짓)이 없으면 뒤집기 */
        toggle: (index, force) => send({ type: "toggle", index, force })
      })
    });
  }
};
