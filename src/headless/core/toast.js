/* Toast — 잠깐 뜨는 알림. 쌓기, 자동 닫힘, 가리키거나 초점이 있는 동안 멈춤, 되돌리기 단추. DOM 을 모른다.
   뿌리는 알림 영역(data-cherrie="toast", 문서에 하나)이다. 연결 층이 그 안에 낭독 칸 둘(알림은 role="status", 오류는 role="alert")을 만들어 넣고,
   코어가 토스트를 VNode 로 그린다. 띄우기는 명령형 API show({ tone, title, text, duration, action })나,
   문서 어디서든 data-cherrie-toast='{"tone":"success","title":"…"}' 를 단 단추를 누르는 것이다.
   성공·안내는 5초 뒤 닫히고(duration), 오류(danger)는 직접 닫는다. 닫힐 때 data-closing 을 단 채 나가는 움직임을 기다렸다가 뺀다.
   영역은 popover="manual" 로 맨 위 층에 뜬다. 열린 모달 안에 토스트 영역이 있으면 그 영역에, 없으면 문서 영역에 띄운다.
   - 모달 안 영역: 모달 안의 단추는 그 모달 안 영역에 묶인다(찾기 owner). React 는 Dialog.Content 안에 <Toast.Region> 을 둔다.
     문서 영역에 띄우라는 요청(API show, 모달 밖 단추)이 왔는데 맨 위 모달 안에 영역이 있으면 그 영역에 넘긴다(into-modal handoff, 바닐라).
   - 문서 영역을 열린 모달 위에 띄울 때: 바닐라는 영역을 맨 위 모달 안으로 옮긴다(into-modal, 모달 밖 popover 는 눌리지 않는다).
     그 모달이 닫히면 다음 맨 위 모달이나 원래 자리로 돌린다. 이미 떠 있으면 다시 띄워 모달 위로 올린다(show-popover raise).
   단추는 data-cherrie-toast-region="<영역 id>" 로 영역을 고를 수 있고, 없으면 위 규칙의 영역 하나에만 묶인다(두 번 뜨지 않게). */

import { createMachine, flag, ref, bundle, iconSlot, idFor } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").ItemData} ItemData */

/**
 * @typedef {{ label: string, onClick?: () => void }} ToastAction
 * @typedef {{ tone?: string, duration?: number | string, title?: string, text?: string, action?: { label?: string, onClick?: () => void } }} ToastOptions
 *   show(opts) 가 받는 것
 * @typedef {{
 *   id: string, tone: string, title: string, text: string, action: ToastAction | null,
 *   duration: number, left: number, started: number, closing: boolean,
 * }} ToastItem
 * @typedef {{ seq: number, items: ToastItem[], triggers: Record<string, string> }} ToastState
 */

/**
 * 명령형 API. show 는 띄우고 { id, close } 를 돌려준다
 * @typedef {{
 *   show: (opts?: { tone?: string, duration?: number | string, title?: string, text?: string, action?: { label?: string, onClick?: () => void } }) => { id: string, close: () => void },
 *   dismiss: (id: string) => void,
 * }} ToastApi
 */
/** 사건: 없음 */
/** @typedef {import("./contract").NoEvents} ToastEvents */

/** @type {Record<string, string>} */
const ICONS = { success: "check-circle", danger: "warning-circle", warning: "warning", info: "info" };

/** @type {import("./contract").ComponentSpec<ToastApi, ToastEvents>} */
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
  create: init => createToast(init)
};

/** @param {MachineInit} init */
export function createToast(init) {
  const base = idFor(init, "toast");
  /** 단추 열쇠 → 띄울 내용(JSON) */
  /** @param {ItemData[] | undefined} items */
  const readTriggers = items => Object.fromEntries((items || []).map(it => [it.key, String(it.opts || "")]));

  /** @type {ToastState} */
  const initial = { seq: 0, items: [], triggers: readTriggers(init.items.trigger) };

  /** @param {ToastItem} t */
  const listOf = t => (t.tone === "danger" ? "alert" : "status");
  /** @param {string} id */
  const timerId = id => `toast-${id}`;

  /**
   * 남은 시간만큼 닫힘 타이머를 건다
   * @param {ToastItem} t @param {number} now @param {Effect[]} fx
   * @returns {ToastItem}
   */
  function start(t, now, fx) {
    if (!t.duration || t.closing) return t;
    fx.push({ type: "timer", id: timerId(t.id), ms: t.left, then: { type: "dismiss", id: t.id } });
    return { ...t, started: now };
  }

  /** @param {ToastState} s @param {string} id @param {(t: ToastItem) => ToastItem} fn */
  const update = (s, id, fn) => ({ ...s, items: s.items.map(t => (t.id === id ? fn(t) : t)) });

  /**
   * 토스트를 더하고 영역을 띄운다(이미 떠 있어도 열린 모달 위로 올린다)
   * @param {ToastState} s @param {ToastItem} t @param {number} now @param {Effect[]} fx @returns {ToastState}
   */
  function add(s, t, now, fx) {
    fx.push({ type: "show-popover", target: ref("root"), raise: true });
    return { ...s, items: s.items.concat([start(t, now, fx)]) };
  }

  /**
   * @param {ToastState} s @param {MachineEvent} e @param {Effect[]} fx
   * @returns {ToastState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "show": {
        const o = /** @type {ToastOptions | undefined} */ (e.opts) || {};
        const tone = o.tone && ICONS[o.tone] ? o.tone : "info";
        const duration = o.duration != null ? Number(o.duration) || 0 : tone === "danger" ? 0 : 5000;
        const seq = s.seq + 1;
        /** @type {ToastItem} */
        const t = {
          id: `${base}-${seq}`, tone, title: o.title ? String(o.title) : "", text: o.text ? String(o.text) : "",
          action: o.action && o.action.label ? { label: String(o.action.label), onClick: o.action.onClick } : null,
          duration, left: duration, started: 0, closing: false
        };
        // 열린 모달 안에 토스트 영역이 따로 있으면 그 영역에 넘기고(handoff) 여기서는 거둔다(handed). 없으면 이 영역을 모달 안으로 옮긴다(바닐라)
        fx.push({ type: "into-modal", target: ref("root"), handoff: { type: "add", item: t, now: e.now }, then: { type: "handed", id: t.id } });
        return add({ ...s, seq }, t, /** @type {number} */ (e.now), fx);
      }
      case "add": {
        // 다른 영역이 넘긴 토스트(열린 모달 안의 이 영역에 띄운다)
        const t = /** @type {ToastItem} */ (e.item);
        if (!t || s.items.some(x => x.id === t.id)) return s;
        return add(s, { ...t, left: t.duration, started: 0, closing: false }, /** @type {number} */ (e.now), fx);
      }
      case "handed": {
        // 넘긴 토스트를 움직임 없이 거둔다. 닫기 요청은 넘긴 영역으로 보낸다(close-toast)
        if (!s.items.some(x => x.id === e.id)) return s;
        fx.push({ type: "cancel-timer", id: timerId(/** @type {string} */ (e.id)) });
        return { ...s, items: s.items.filter(x => x.id !== e.id) };
      }
      case "close-toast":
        // API 의 close(). 이 영역에 없으면 열린 모달 안 영역에 넘긴 것이다
        if (s.items.some(x => x.id === e.id)) return transition(s, { type: "dismiss", id: e.id }, fx);
        fx.push({ type: "into-modal", target: ref("root"), handoff: { type: "dismiss", id: e.id } });
        return s;
      case "dismiss": {
        const t = s.items.find(x => x.id === e.id);
        if (!t || t.closing) return s;
        fx.push({ type: "cancel-timer", id: timerId(t.id) });
        fx.push({ type: "exit", target: ref(listOf(t), t.id), then: { type: "remove", id: t.id } });
        return update(s, t.id, x => ({ ...x, closing: true }));
      }
      case "remove":
        return s.items.some(x => x.id === e.id) ? { ...s, items: s.items.filter(x => x.id !== e.id) } : s;
      case "pause": {
        const t = s.items.find(x => x.id === e.id);
        if (!t || !t.duration || t.closing) return s;
        fx.push({ type: "cancel-timer", id: timerId(t.id) });
        return update(s, t.id, x => ({ ...x, left: Math.max(1000, x.left - (/** @type {number} */ (e.now) - x.started)) }));
      }
      case "resume": {
        const t = s.items.find(x => x.id === e.id);
        if (!t) return s;
        return update(s, t.id, x => start(x, /** @type {number} */ (e.now), fx));
      }
      case "focus-in": {
        fx.push({ type: "cancel-timer", id: `focus-${e.id}` });
        return transition(s, { type: "pause", id: e.id, now: e.now }, fx);
      }
      case "focus-out": {
        // 초점이 영역 밖으로 나가면 바로 다시 흐른다. 영역 안이면 같은 토스트 안인지 아직 모른다:
        // 0ms 뒤에 다시 흐르게 걸어 두고, 같은 토스트 안의 focusin 이 오면 그 타이머를 푼다(옛 스크립트의 t.contains(relatedTarget))
        if (!e.inside) return transition(s, { type: "resume", id: e.id, now: e.now }, fx);
        fx.push({ type: "timer", id: `focus-${e.id}`, ms: 0, then: { type: "resume", id: e.id, now: e.now } });
        return s;
      }
      case "trigger": {
        const raw = s.triggers[/** @type {string} */ (e.key)];
        let opts;
        try { opts = JSON.parse(raw || ""); } catch { return s; }
        return transition(s, { type: "show", opts, now: e.now }, fx);
      }
      case "$items":
        return e.part === "trigger" ? { ...s, triggers: readTriggers(/** @type {ItemData[]} */ (e.items)) } : s;
      default:
        return s;
    }
  }

  /** @param {ToastState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send */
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

  /**
   * 토스트 하나
   * @param {ToastItem} t
   * @param {(e: MachineEvent) => void} send
   * @returns {VNode}
   */
  function view(t, send) {
    const dismiss = () => send({ type: "dismiss", id: t.id });
    /** @type {Array<VNode | string>} */
    const body = [];
    if (t.title) body.push({ tag: "div", attrs: { "data-cherrie-part": "title" }, children: [t.title] });
    if (t.text) body.push({ tag: "div", attrs: { "data-cherrie-part": "text" }, children: [t.text] });
    if (t.action) {
      const action = t.action;
      body.push({
        tag: "button", attrs: { type: "button", "data-cherrie-part": "action" },
        on: { click: () => { if (typeof action.onClick === "function") action.onClick(); dismiss(); } },
        children: [action.label]
      });
    }
    return {
      tag: "div", key: t.id,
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
          tag: "button", key: "close", attrs: { type: "button", "aria-label": "닫기", "data-cherrie-part": "close" },
          on: { click: dismiss },
          children: [iconSlot("x")]
        }
      ]
    };
  }

  /** @type {import("./contract").Machine<ToastState, ToastApi> & { getState(): ToastState }} */
  const m = createMachine({
    initial,
    transition,
    props,
    children: (s, part, send) => (part === "status" || part === "alert" ? s.items.filter(t => listOf(t) === part).map(t => view(t, send)) : undefined),
    /** @param {(e: MachineEvent) => void} send */
    api: send => /** @satisfies {ToastApi} */ ({
      /** 띄우고 { id, close } 를 돌려준다(옛 스크립트는 { el, close }) */
      /** @param {ToastOptions} [opts] */
      show: opts => {
        send({ type: "show", opts, now: Date.now() });
        // 열린 모달 안 영역에 넘겼으면 이 영역에는 없다. 번호로 id 를 짓는다(넘긴 쪽도 같은 id 를 쓴다)
        const id = `${base}-${/** @type {ToastState} */ (m.getState()).seq}`;
        return { id, close: () => send({ type: "close-toast", id }) };
      },
      dismiss: (/** @type {string} */ id) => send({ type: "dismiss", id })
    })
  });
  return m;
}
