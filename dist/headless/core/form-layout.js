/* 생성물 — 고치지 않는다. 원천: src/headless/core/form-layout.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, bundle, flag, ref } from "./machine.js";
export function inDocumentOrder(errors, ids) {
  const at = (id) => {
    const i = ids.indexOf(id);
    return i < 0 ? Infinity : i;
  };
  return errors.map((er, i) => ({ er, i })).sort((a, b) => at(a.er.id) - at(b.er.id) || a.i - b.i).map((x) => x.er);
}
export const formLayout = {
  name: "form-layout",
  parts: {
    root: { find: [{ self: true }], tag: "form" },
    summary: { find: [{ role: ["alert"] }], tag: "div" },
    title: { find: [{ native: "div:has(+ ul)" }], within: "summary", tag: "div" },
    list: { find: [{ native: "ul" }], within: "summary", tag: "ul" },
    control: { find: [{ native: "input[id], select[id], textarea[id]" }], many: true, tag: "input", read: { id: { attr: "id" } } }
  },
  create: (init) => createFormLayout(init)
};
export function createFormLayout(init) {
  const initial = { controls: (
    /** @type {any} */
    init.items.control || []
  ), errors: null, shown: false };
  const ids = (s) => s.controls.map((c) => String(c.id || ""));
  function transition(s, e, fx) {
    switch (e.type) {
      case "$items":
        return e.part === "control" ? { ...s, controls: (
          /** @type {any} */
          e.items
        ) } : s;
      case "show": {
        const errors = inDocumentOrder(
          /** @type {SummaryError[]} */
          (e.errors || []).map((x) => ({ id: String(x.id), message: String(x.message) })),
          ids(s)
        );
        fx.push({ type: "focus", target: ref("summary") });
        return { ...s, errors, shown: true };
      }
      case "hide":
        return s.shown ? { ...s, shown: false } : s;
      case "go":
        fx.push({ type: "scroll-into-view", target: ref(
          "root",
          /** @type {string} */
          e.id
        ), block: "center" });
        fx.push({ type: "focus", target: ref(
          "root",
          /** @type {string} */
          e.id
        ), preventScroll: true });
        return s;
      default:
        return s;
    }
  }
  function props(s, part) {
    switch (part) {
      case "summary":
        return bundle({ role: "alert", tabindex: "-1", hidden: flag(!s.shown) });
      default:
        return bundle();
    }
  }
  function children(s, part, send) {
    if (!s.errors) return void 0;
    if (part === "title") return [`입력을 확인해 주세요. 오류가 ${s.errors.length}개 있습니다`];
    if (part !== "list") return void 0;
    const known = ids(s);
    return s.errors.map((er, i) => ({
      tag: "li",
      key: `${i}:${er.id}`,
      children: [{
        tag: "a",
        key: "a",
        attrs: { href: `#${er.id}`, "data-cherrie-part": "error-link" },
        on: {
          click: (ev) => {
            if (!known.includes(er.id)) return;
            ev.preventDefault();
            send({ type: "go", id: er.id });
          }
        },
        children: [er.message]
      }]
    }));
  }
  return createMachine({
    initial,
    transition,
    props,
    children,
    api: (send) => ({
      /** 요약을 채우고 보인다. errors: [{ id, message }] */
      showSummary: (errors) => send({ type: "show", errors }),
      hideSummary: () => send({ type: "hide" }),
      /** 칸으로 가서 초점을 둔다 */
      focusField: (id) => send({ type: "go", id })
    })
  });
}
