/* 생성물 — 고치지 않는다. 원천: src/headless/core/metadata-list.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, bundle, iconSlot, VISUALLY_HIDDEN } from "./machine.js";
const RESTORE_MS = 1500;
const MSG = {
  ok: "복사했습니다.",
  fail: "복사하지 못했습니다. 값을 선택해 직접 복사해 주세요.",
  none: "이 환경에서는 복사할 수 없습니다. 값을 선택해 직접 복사해 주세요."
};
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
  create: (init) => createMetadataList(init)
};
function createMetadataList(init) {
  const initial = {
    items: (init.items.copy || []).map((i) => ({ key: i.key, value: i.value == null ? null : String(i.value), label: i.label ? String(i.label) : null })),
    copied: (
      /** @type {Record<string, boolean>} */
      {}
    ),
    status: "",
    seq: 0
  };
  function transition(s, e, fx) {
    switch (e.type) {
      case "copy": {
        const it = s.items.find(
          /** @param {MetaItem} x */
          (x) => x.key === e.key
        );
        if (!it) return s;
        if (it.value === null) return restore({ ...s, status: MSG.none, seq: s.seq + 1 }, it.key, fx);
        fx.push({ type: "clipboard", text: it.value, then: { type: "copied", key: it.key }, otherwise: { type: "copy-failed", key: it.key } });
        return s;
      }
      case "copied":
        fx.push({ type: "timer", id: `restore-${e.key}`, ms: RESTORE_MS, then: { type: "restore", key: e.key } });
        return { ...s, copied: { ...s.copied, [
          /** @type {string} */
          e.key
        ]: true }, status: MSG.ok, seq: s.seq + 1 };
      case "copy-failed":
        return restore(
          { ...s, status: MSG.fail, seq: s.seq + 1 },
          /** @type {string} */
          e.key,
          fx
        );
      case "restore":
        return restore(
          s,
          /** @type {string} */
          e.key,
          fx
        );
      case "$items":
        if (e.part !== "copy") return s;
        return { ...s, items: (
          /** @type {any[]} */
          e.items.map(
            /** @param {any} i */
            (i) => ({ key: i.key, value: i.value == null ? null : String(i.value), label: i.label ? String(i.label) : null })
          )
        ) };
      default:
        return s;
    }
  }
  function restore(s, key, fx) {
    fx.push({ type: "cancel-timer", id: `restore-${key}` });
    if (!s.copied[key]) return s;
    const copied = { ...s.copied };
    delete copied[key];
    return { ...s, copied };
  }
  function props(s, part, key, send) {
    if (part === "live") return bundle({ role: "status" }, {}, { ...VISUALLY_HIDDEN });
    if (part !== "copy") return bundle();
    const it = s.items.find(
      /** @param {MetaItem} x */
      (x) => x.key === key
    );
    if (!it) return bundle();
    const on = !!s.copied[it.key];
    return bundle({
      // 작성자 이름을 그대로 둔다(같은 값을 다시 적는다). 없을 때만 기본 이름
      "aria-label": it.label || "값 복사",
      "data-copied": flag(on)
    }, { click: () => send({ type: "copy", key: it.key }) });
  }
  function children(s, part, _send, key) {
    if (part === "live") return s.status ? [s.status] : [];
    if (part === "copy" && key !== void 0) return [iconSlot(s.copied[key] ? "check" : "copy")];
    return void 0;
  }
  return createMachine({
    initial,
    transition,
    props,
    children,
    api: (send) => ({
      /** 그 단추의 값을 복사한다(옛 Cherrie.metadataList.copy). 단추는 항목 열쇠로 준다 */
      /** @param {unknown} key */
      copy: (key) => send({ type: "copy", key })
    })
  });
}
