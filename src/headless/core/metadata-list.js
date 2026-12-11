/* MetadataList — 값 옆 복사 단추. 복사가 성공한 뒤에만 체크를 보이고 1.5초 뒤 되돌린다. DOM 을 모른다.
   복사 단추는 data-copy="<값>" 을 단 단추다. 복사는 효과(clipboard)로 요청하고, 성공·실패를 받아 상태를 바꾼다.
   성공: data-copied, 아이콘 check, 알림 칸 「복사했습니다.」. 실패: 알림 칸에 직접 복사하라는 글.
   단추의 이름(aria-label)은 작성자 것이 원천이라 바꾸지 않는다. 「복사했습니다.」는 알림 칸만 읽는다.
   작성자가 이름을 주지 않았을 때만 「값 복사」를 단다(아이콘만 있는 단추에 이름이 없지 않게).
   옛 스크립트와 다른 점: 복사한 동안 단추 이름을 「복사했습니다」로 바꾸고 data-copy-label 에 원래 이름을 남기던 것을 하지 않는다.
   알림 칸(live)은 목록 바로 뒤에 연결 층이 만든다(dl 안에는 dt·dd 묶음만 둔다). */

import { createMachine, flag, bundle, iconSlot, VISUALLY_HIDDEN } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

const RESTORE_MS = 1500;
const MSG = {
  ok: "복사했습니다.",
  fail: "복사하지 못했습니다. 값을 선택해 직접 복사해 주세요.",
  none: "이 환경에서는 복사할 수 없습니다. 값을 선택해 직접 복사해 주세요."
};

/**
 * 명령형 API. copy 의 key 는 복사 단추의 항목 열쇠
 * @typedef {{ copy: (key: string) => void }} MetadataListApi
 */

/** @type {import("./contract").ComponentSpec<MetadataListApi, import("./contract").NoEvents>} */
export const metadataList = {
  name: "metadata-list",
  parts: {
    root: { find: [{ self: true }], tag: "dl" },
    copy: {
      find: [{ attr: "data-copy" }],
      tag: "button",
      many: true,
      read: {
        value: { attr: "data-copy" },
        label: { attr: "aria-label" }
      }
    },
    live: { generate: { tag: "span", near: "root", where: "after" } }
  },
  create: init => createMetadataList(init)
};

/** @typedef {{ key: string, value: string | null, label: string | null }} MetaItem */
/** @typedef {{ items: MetaItem[], copied: Record<string, boolean>, status: string, seq: number }} MetaState */

/** @param {import("./contract").MachineInit} init */
function createMetadataList(init) {
  /** @type {MetaState} */
  const initial = {
    items: (init.items.copy || []).map(i => ({ key: i.key, value: i.value == null ? null : String(i.value), label: i.label ? String(i.label) : null })),
    copied: /** @type {Record<string, boolean>} */ ({}),
    status: "",
    seq: 0
  };

  /** @param {MetaState} s @param {any} e @param {import("./contract").Effect[]} fx @returns {MetaState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "copy": {
        const it = s.items.find(/** @param {MetaItem} x */ x => x.key === e.key);
        if (!it) return s;
        if (it.value === null) return restore({ ...s, status: MSG.none, seq: s.seq + 1 }, it.key, fx);
        fx.push({ type: "clipboard", text: it.value, then: { type: "copied", key: it.key }, otherwise: { type: "copy-failed", key: it.key } });
        return s;
      }
      case "copied":
        fx.push({ type: "timer", id: `restore-${e.key}`, ms: RESTORE_MS, then: { type: "restore", key: e.key } });
        return { ...s, copied: { ...s.copied, [/** @type {string} */ (e.key)]: true }, status: MSG.ok, seq: s.seq + 1 };
      case "copy-failed":
        return restore({ ...s, status: MSG.fail, seq: s.seq + 1 }, /** @type {string} */ (e.key), fx);
      case "restore":
        return restore(s, /** @type {string} */ (e.key), fx);
      case "$items":
        if (e.part !== "copy") return s;
        return { ...s, items: /** @type {any[]} */ (e.items).map(/** @param {any} i */ i => ({ key: i.key, value: i.value == null ? null : String(i.value), label: i.label ? String(i.label) : null })) };
      default:
        return s;
    }
  }

  /** @param {MetaState} s @param {string} key @param {import("./contract").Effect[]} fx @returns {MetaState} */
  function restore(s, key, fx) {
    fx.push({ type: "cancel-timer", id: `restore-${key}` });
    if (!s.copied[key]) return s;
    const copied = { ...s.copied };
    delete copied[key];
    return { ...s, copied };
  }

  /** @param {MetaState} s @param {string} part @param {string | undefined} key @param {(e: import("./contract").MachineEvent) => void} send */
  function props(s, part, key, send) {
    if (part === "live") return bundle({ role: "status" }, {}, { ...VISUALLY_HIDDEN });
    if (part !== "copy") return bundle();
    const it = s.items.find(/** @param {MetaItem} x */ x => x.key === key);
    if (!it) return bundle();
    const on = !!s.copied[it.key];
    return bundle({
      // 작성자 이름을 그대로 둔다(같은 값을 다시 적는다). 없을 때만 기본 이름
      "aria-label": it.label || "값 복사",
      "data-copied": flag(on)
    }, { click: () => send({ type: "copy", key: it.key }) });
  }

  /** @param {MetaState} s @param {string} part @param {unknown} _send @param {string} [key] */
  function children(s, part, _send, key) {
    if (part === "live") return s.status ? [s.status] : [];
    // 단추 안 아이콘: 복사한 동안 check, 그 밖에는 copy. 안의 그림은 디자인 묶음이 채운다
    if (part === "copy" && key !== undefined) return [iconSlot(s.copied[key] ? "check" : "copy")];
    return undefined;
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {MetadataListApi} */ ({
      /** 그 단추의 값을 복사한다(옛 Cherrie.metadataList.copy). 단추는 항목 열쇠로 준다 */
      copy: (/** @type {string} */ key) => send({ type: "copy", key })
    })
  });
}
