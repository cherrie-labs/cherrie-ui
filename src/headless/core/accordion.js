/* Accordion — 접고 펴는 절 묶음. DOM 을 모른다.
   행동은 <details>·<summary> 가 한다(Enter·Space, 같은 name 끼리 하나만 열기, 찾기로 닫힌 절 열기).
   코어는 브라우저의 열림(open 속성)을 원천으로 읽어 같은 뜻의 data-open 을 함께 내고(상태 사전 「열림」), 명령형 toggle 과 제어 값 value 를 더한다.
   열린 절은 제어 값 value(열린 절 값들, 빈칸으로 잇는다)로 바깥이 정할 수 있다. 제어 중이면 누르기·toggle() 은 요청(onValueChange)만 낸다.
   절의 값은 data-value, 없으면 id, 그것도 없으면 순번이다. */

import { createMachine, flag, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {{ key: string, open: boolean, value: string }} Item */

/** 값 목록을 같은 꼴(정렬해 빈칸으로 이은 글자)로
 * @param {unknown} v @returns {string} */
const normalize = v => {
  const list = Array.isArray(v) ? v : String(v == null ? "" : v).split(/\s+/);
  return list.map(String).filter(Boolean).sort().join(" ");
};

/**
 * 명령형 API. toggle 의 index 는 절 순번(0부터), force 가 없으면 뒤집는다
 * @typedef {{ toggle: (index: number, force?: boolean) => void }} AccordionApi
 */

/** @type {import("./contract").ComponentSpec<AccordionApi, import("./contract").NoEvents>} */
export const accordion = {
  name: "accordion",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    item: {
      find: [{ native: "details" }], many: true, tag: "details",
      read: { open: { attr: "open", present: true }, value: { attr: "data-value" }, id: { attr: "id" } }
    },
    trigger: { find: [{ native: "summary" }], many: true, tag: "summary" }
  },
  controls: {
    value: {
      type: "string",
      get: (/** @type {{ items: Item[] }} */ s) => normalize(s.items.filter(it => it.open).map(it => it.value)),
      set: v => ({ type: "set-open", values: normalize(v) }),
      normalize
    }
  },
  create: init => {
    /** @param {import("./contract").ItemData[]} list @returns {Item[]} */
    const toItems = list => list.map((it, i) => ({ key: it.key, open: !!it.open, value: String(it.value || it.id || i) }));
    /** @type {{ items: Item[], wanted: string | null }} */
    const initial = { items: toItems(init.items.item || []), wanted: null };
    /** 열린 값 목록대로 절을 연다
     * @param {Item[]} items @param {string} values @returns {Item[]} */
    const openBy = (items, values) => {
      const set = new Set(values.split(" ").filter(Boolean));
      return items.map(it => (it.open === set.has(it.value) ? it : { ...it, open: set.has(it.value) }));
    };
    /** @param {{ items: Item[], wanted: string | null }} s @param {Item | undefined} it @param {boolean} [force] */
    const toggleOne = (s, it, force) => {
      if (!it) return s;
      const open = typeof force === "boolean" ? force : !it.open;
      return it.open === open ? s : { ...s, items: s.items.map(x => (x === it ? { ...x, open } : x)) };
    };
    return createMachine({
      initial,
      // 브라우저가 이미 열고 닫은 것(찾기로 열기, 같은 name 의 닫힘)은 사실이다. 제어 중이면 연결 층이 알리고 부모 값으로 되돌린다
      facts: ["native-toggle"],
      controls: accordion.controls,
      transition(s, e) {
        switch (e.type) {
          case "toggle": {
            const it = typeof e.index === "number" ? s.items[e.index] : s.items.find(x => x.key === e.key);
            return toggleOne(s, it, typeof e.force === "boolean" ? e.force : undefined);
          }
          case "native-toggle":
            return toggleOne(s, s.items.find(x => x.key === e.key), typeof e.force === "boolean" ? e.force : undefined);
          case "set-open": {
            const values = /** @type {string} */ (e.values);
            // 절을 아직 모르면(붙기 전) 바라는 값으로 두었다가 절을 읽을 때 연다
            if (!s.items.length) return { ...s, wanted: values };
            return { ...s, items: openBy(s.items, values), wanted: null };
          }
          case "$items": {
            if (e.part !== "item") return s;
            // 브라우저가 원천이다: 누르기·찾기·같은 name 의 닫힘이 바꾼 open 을 그대로 받는다
            const items = toItems(/** @type {import("./contract").ItemData[]} */ (e.items));
            return s.wanted != null && items.length ? { items: openBy(items, s.wanted), wanted: null } : { ...s, items };
          }
          default:
            return s;
        }
      },
      props(s, part, key, send) {
        if (part !== "item") return bundle();
        const it = s.items.find(x => x.key === key);
        // open 은 상태를 그대로 적는다. data-open 은 같은 뜻을 함께 낸다.
        // 브라우저가 연 것·닫은 것은 toggle 사건(newState)으로도 받는다. 속성 변화를 지켜보지 않는 연결 층(React·Vue)을 위해서다
        return it ? bundle({ open: it.open, "data-open": flag(it.open) }, {
          // 머리(summary)를 누르면 열고 닫기는 코어가 정한다(제어 중이면 요청만). 브라우저의 기본 열기는 막는다
          click: (ev, info) => {
            if (!info.targetParts.includes("trigger")) return;
            ev.preventDefault();
            send({ type: "toggle", key: it.key });
          },
          toggle: ev => { if (ev.newState) send({ type: "native-toggle", key: it.key, force: ev.newState === "open" }); }
        }) : bundle();
      },
      /** @param {(e: import("./contract").MachineEvent) => void} send */
      api: send => /** @satisfies {AccordionApi} */ ({
        /** 절 열고 닫기. 순번(0부터)과, 정한 값(참·거짓)이 없으면 뒤집기. 제어 중이면 요청만 낸다 */
        toggle: (/** @type {number} */ index, /** @type {boolean | undefined} */ force) => send({ type: "toggle", index, force })
      })
    });
  }
};
