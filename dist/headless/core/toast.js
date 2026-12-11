/* 생성물 — 고치지 않는다. 원천: src/headless/core/toast.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";
const ICONS = { success: "check-circle", danger: "warning-circle", warning: "warning", info: "info" };
export const toast = {
  name: "toast",
  parts: {
    /** 알림 영역 */
    root: { find: [{ self: true }], tag: "div" },
    /** 문서 어디서든 data-cherrie-toast(JSON)를 단 단추. 누르면 그 내용으로 띄운다 */
    trigger: { find: [{ attr: "data-cherrie-toast", anywhere: true, owner: "data-cherrie-toast-region" }], many: true, read: { opts: { attr: "data-cherrie-toast" } }, tag: "button" },
    /** 알림(성공·안내·주의) 낭독 칸 */
    status: { generate: { tag: "div", near: "root", where: "append" } },
    /** 오류 낭독 칸 */
    alert: { generate: { tag: "div", near: "root", where: "append" } }
  },
  create: (init) => createToast(init)
};
export function createToast(init) {
  const base = idFor(init, "toast");
  const readTriggers = (items) => Object.fromEntries((items || []).map((it) => [it.key, String(it.opts || "")]));
  const initial = { seq: 0, items: [], triggers: readTriggers(init.items.trigger) };
  const listOf = (t) => t.tone === "danger" ? "alert" : "status";
  const timerId = (id) => `toast-${id}`;
  function start(t, now, fx) {
    if (!t.duration || t.closing) return t;
    fx.push({ type: "timer", id: timerId(t.id), ms: t.left, then: { type: "dismiss", id: t.id } });
    return { ...t, started: now };
  }
  const update = (s, id, fn) => ({ ...s, items: s.items.map((t) => t.id === id ? fn(t) : t) });
  function add(s, t, now, fx) {
    fx.push({ type: "show-popover", target: ref("root"), raise: true });
    return { ...s, items: s.items.concat([start(t, now, fx)]) };
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "show": {
        const o = (
          /** @type {ToastOptions | undefined} */
          e.opts || {}
        );
        const tone = o.tone && ICONS[o.tone] ? o.tone : "info";
        const duration = o.duration != null ? Number(o.duration) || 0 : tone === "danger" ? 0 : 5e3;
        const seq = s.seq + 1;
        const t = {
          id: `${base}-${seq}`,
          tone,
          title: o.title ? String(o.title) : "",
          text: o.text ? String(o.text) : "",
          action: o.action && o.action.label ? { label: String(o.action.label), onClick: o.action.onClick } : null,
          duration,
          left: duration,
          started: 0,
          closing: false
        };
        fx.push({ type: "into-modal", target: ref("root"), handoff: { type: "add", item: t, now: e.now }, then: { type: "handed", id: t.id } });
        return add(
          { ...s, seq },
          t,
          /** @type {number} */
          e.now,
          fx
        );
      }
      case "add": {
        const t = (
          /** @type {ToastItem} */
          e.item
        );
        if (!t || s.items.some((x) => x.id === t.id)) return s;
        return add(
          s,
          { ...t, left: t.duration, started: 0, closing: false },
          /** @type {number} */
          e.now,
          fx
        );
      }
      case "handed": {
        if (!s.items.some((x) => x.id === e.id)) return s;
        fx.push({ type: "cancel-timer", id: timerId(
          /** @type {string} */
          e.id
        ) });
        return { ...s, items: s.items.filter((x) => x.id !== e.id) };
      }
      case "close-toast":
        if (s.items.some((x) => x.id === e.id)) return transition(s, { type: "dismiss", id: e.id }, fx);
        fx.push({ type: "into-modal", target: ref("root"), handoff: { type: "dismiss", id: e.id } });
        return s;
      case "dismiss": {
        const t = s.items.find((x) => x.id === e.id);
        if (!t || t.closing) return s;
        fx.push({ type: "cancel-timer", id: timerId(t.id) });
        fx.push({ type: "exit", target: ref(listOf(t), t.id), then: { type: "remove", id: t.id } });
        return update(s, t.id, (x) => ({ ...x, closing: true }));
      }
      case "remove":
        return s.items.some((x) => x.id === e.id) ? { ...s, items: s.items.filter((x) => x.id !== e.id) } : s;
      case "pause": {
        const t = s.items.find((x) => x.id === e.id);
        if (!t || !t.duration || t.closing) return s;
        fx.push({ type: "cancel-timer", id: timerId(t.id) });
        return update(s, t.id, (x) => ({ ...x, left: Math.max(1e3, x.left - /** @type {number} */
        (e.now - x.started)) }));
      }
      case "resume": {
        const t = s.items.find((x) => x.id === e.id);
        if (!t) return s;
        return update(s, t.id, (x) => start(
          x,
          /** @type {number} */
          e.now,
          fx
        ));
      }
      case "focus-in": {
        fx.push({ type: "cancel-timer", id: `focus-${e.id}` });
        return transition(s, { type: "pause", id: e.id, now: e.now }, fx);
      }
      case "focus-out": {
        if (!e.inside) return transition(s, { type: "resume", id: e.id, now: e.now }, fx);
        fx.push({ type: "timer", id: `focus-${e.id}`, ms: 0, then: { type: "resume", id: e.id, now: e.now } });
        return s;
      }
      case "trigger": {
        const raw = s.triggers[
          /** @type {string} */
          e.key
        ];
        let opts;
        try {
          opts = JSON.parse(raw || "");
        } catch {
          return s;
        }
        return transition(s, { type: "show", opts, now: e.now }, fx);
      }
      case "$items":
        return e.part === "trigger" ? { ...s, triggers: readTriggers(
          /** @type {ItemData[]} */
          e.items
        ) } : s;
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ popover: "manual" });
      case "trigger":
        return bundle({}, { click: () => send({ type: "trigger", key, now: Date.now() }) });
      case "status":
        return bundle({ "data-cherrie-part": "status", role: "status" });
      case "alert":
        return bundle({ "data-cherrie-part": "alert", role: "alert" });
      default:
        return bundle();
    }
  }
  function view(t, send) {
    const dismiss = () => send({ type: "dismiss", id: t.id });
    const body = [];
    if (t.title) body.push({ tag: "div", attrs: { "data-cherrie-part": "title" }, children: [t.title] });
    if (t.text) body.push({ tag: "div", attrs: { "data-cherrie-part": "text" }, children: [t.text] });
    if (t.action) {
      const action = t.action;
      body.push({
        tag: "button",
        attrs: { type: "button", "data-cherrie-part": "action" },
        on: { click: () => {
          if (typeof action.onClick === "function") action.onClick();
          dismiss();
        } },
        children: [action.label]
      });
    }
    return {
      tag: "div",
      key: t.id,
      attrs: { id: t.id, "data-cherrie-part": "toast", "data-tone": t.tone, "data-closing": flag(t.closing) },
      on: {
        pointerenter: () => send({ type: "pause", id: t.id, now: Date.now() }),
        pointerleave: () => send({ type: "resume", id: t.id, now: Date.now() }),
        focusin: () => send({ type: "focus-in", id: t.id, now: Date.now() }),
        focusout: (ev, info) => send({ type: "focus-out", id: t.id, inside: info.relatedInside, now: Date.now() })
      },
      children: [
        iconSlot(ICONS[t.tone]),
        { tag: "div", key: "body", attrs: { "data-cherrie-part": "body" }, children: body },
        {
          tag: "button",
          key: "close",
          attrs: { type: "button", "aria-label": "닫기", "data-cherrie-part": "close" },
          on: { click: dismiss },
          children: [iconSlot("x")]
        }
      ]
    };
  }
  const m = createMachine({
    initial,
    transition,
    props,
    children: (s, part, send) => part === "status" || part === "alert" ? s.items.filter((t) => listOf(t) === part).map((t) => view(t, send)) : void 0,
    api: (send) => ({
      /** 띄우고 { id, close } 를 돌려준다(옛 스크립트는 { el, close }) */
      /** @param {ToastOptions} [opts] */
      show: (opts) => {
        send({ type: "show", opts, now: Date.now() });
        const id = `${base}-${/** @type {ToastState} */
        m.getState().seq}`;
        return { id, close: () => send({ type: "close-toast", id }) };
      },
      dismiss: (id) => send({ type: "dismiss", id })
    })
  });
  return m;
}
