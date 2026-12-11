/* InlineConfirm — 그 자리 확인. 단추를 누르면 같은 자리가 확인 상자로 바뀐다. DOM 을 모른다.
   부위: 시작 단추(data-cherrie-part="start"), 확인 상자(role="group"), 그 안의 확인 단추(data-cherrie-part="confirm")와 취소 단추(data-cherrie-close),
   실패 문장(연결 층이 확인 단추들 앞에 만들어 넣는다: role="alert").
   상태(뿌리의 data-status): idle → confirm → busy → (성공) idle · (실패) confirm + 실패 문장.
   확인을 누르면 막을 수 있는 cherrie-inline-confirm:confirm 이 난다. detail.done() 으로 끝내고, detail.fail("문장") 으로 실패를 알린다.
   아무도 막지 않고 뿌리에 data-async 가 없으면 바로 끝낸다. 처음 초점은 취소(되돌릴 수 없는 쪽을 실수로 바로 누르지 않게)다. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */

/**
 * @typedef {{
 *   status: "idle" | "confirm" | "busy", message: string, req: number, everBusy: boolean,
 *   idleLabel: string, busyLabel: string, async: boolean,
 * }} InlineConfirmState
 */

const FAIL_TEXT = "하지 못했습니다. 잠시 뒤 다시 시도해 주세요.";

/**
 * 명령형 API
 * @typedef {{ open: () => void, close: () => void }} InlineConfirmApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail. confirm 은 막을 수 있다(cancelable)
 * @typedef {{ confirm: { done: () => void, fail: (msg?: string) => void } }} InlineConfirmEvents
 */

/** @type {import("./contract").ComponentSpec<InlineConfirmApi, InlineConfirmEvents>} */
export const inlineConfirm = {
  name: "inline-confirm",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    /** 처음 보이는 단추 */
    start: { find: [{ part: true }], tag: "button" },
    /** 확인 상자 */
    box: { find: [{ role: ["group"] }], tag: "div" },
    /** 되돌릴 수 없는 일을 하는 단추. data-busy-label 이 있으면 바쁜 동안 그 글자로 바뀐다 */
    confirm: { find: [{ part: true }], within: "box", tag: "button" },
    /** 상자를 닫고 시작 단추로 돌아간다 */
    cancel: { find: [{ attr: "data-cherrie-close" }], within: "box", tag: "button" },
    /** 실패 문장. 확인 단추들을 담은 요소 앞(없으면 상자 끝)에 만들어 넣는다 */
    error: { generate: { tag: "p", near: "confirm", up: 1, where: "before", fallback: [{ near: "box", where: "append" }] } }
  },
  options: {
    async: { attr: "data-async", present: true },
    busyLabel: { part: "confirm", attr: "data-busy-label" },
    idleLabel: { part: "confirm", text: true }
  },
  create: init => createInlineConfirm(init)
};

/** @param {MachineInit} init */
export function createInlineConfirm(init) {
  const o0 = /** @type {Record<string, string | null | undefined>} */ (init.options);

  /** @type {InlineConfirmState} */
  const initial = {
    status: "idle",
    message: "",
    req: 0,
    everBusy: false,
    idleLabel: o0.idleLabel || "",
    busyLabel: o0.busyLabel || "",
    async: !!o0.async
  };

  /**
   * @param {InlineConfirmState} s
   * @param {Effect[]} fx
   * @returns {InlineConfirmState}
   */
  const toIdle = (s, fx) => {
    fx.push({ type: "focus", target: ref("start") });
    return { ...s, status: "idle", message: "" };
  };
  /**
   * @param {InlineConfirmState} s
   * @param {Effect[]} fx
   * @param {string} message
   * @returns {InlineConfirmState}
   */
  const toConfirm = (s, fx, message) => {
    // 실패 뒤에는 다시 시도하기 쉽게 확인 단추에, 처음에는 취소에 초점
    fx.push({ type: "focus", target: ref(message ? "confirm" : "cancel") });
    return { ...s, status: "confirm", message };
  };

  /**
   * @param {InlineConfirmState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {InlineConfirmState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "start":
        return s.status === "idle" ? toConfirm(s, fx, "") : s;
      case "cancel":
        return s.status === "confirm" ? toIdle(s, fx) : s;
      case "ok": {
        if (s.status !== "confirm") return s;
        const req = s.req + 1;
        fx.push(/** @satisfies {import("./contract").Emit<InlineConfirmEvents, "confirm">} */ ({
          type: "emit", target: ref("root"), name: `cherrie-${init.name}:confirm`, cancelable: true,
          detail: {
            done: () => m.send({ type: "done", req }),
            /** @param {string} [msg] */ fail: msg => m.send({ type: "fail", req, message: msg || FAIL_TEXT })
          },
          // 아무도 막지 않았다: data-async 가 없으면 바로 끝낸다
          then: { type: "unhandled", req }
        }));
        return { ...s, status: "busy", req, everBusy: true };
      }
      case "unhandled":
        return s.async || e.req !== s.req || s.status !== "busy" ? s : toIdle(s, fx);
      case "done":
        return e.req === s.req && s.status === "busy" ? toIdle(s, fx) : s;
      case "fail":
        return e.req === s.req && s.status === "busy" ? toConfirm(s, fx, String(e.message)) : s;
      case "$options": {
        const o = /** @type {Record<string, string | null | undefined>} */ (e.options);
        // 확인 단추의 글자는 바쁜 동안 코어가 바꾼다. 한 번 바꾼 뒤에는 다시 읽지 않는다
        return { ...s, async: !!o.async, busyLabel: o.busyLabel || "", idleLabel: s.everBusy ? s.idleLabel : o.idleLabel || "" };
      }
      default:
        return s;
    }
  }

  /**
   * @param {InlineConfirmState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   */
  function props(s, part, key, send) {
    const busy = s.status === "busy";
    switch (part) {
      case "root":
        return bundle({ "data-status": s.status }, {
          keydown: ev => {
            if (ev.key !== "Escape" || s.status !== "confirm") return;
            ev.preventDefault();
            send({ type: "cancel" });
          }
        });
      case "start":
        return bundle({ hidden: s.status !== "idle" }, { click: () => send({ type: "start" }) });
      case "box":
        return bundle({ hidden: s.status === "idle" });
      case "confirm":
        return bundle({ disabled: busy, "aria-busy": ariaBool(busy), "data-busy": flag(busy) }, { click: () => send({ type: "ok" }) });
      case "cancel":
        return bundle({ disabled: busy }, { click: () => send({ type: "cancel" }) });
      case "error":
        if (!s.message || s.status !== "confirm") return null;
        return bundle({ "data-cherrie-part": "error", role: "alert" });
      default:
        return bundle();
    }
  }

  /**
   * @param {InlineConfirmState} s
   * @param {string} part
   */
  function children(s, part) {
    if (part === "confirm") return s.everBusy ? [s.status === "busy" ? s.busyLabel || s.idleLabel : s.idleLabel] : undefined;
    if (part === "error" && s.message && s.status === "confirm") return [iconSlot("warning-circle"), { tag: "span", children: [s.message] }];
    return undefined;
  }

  const m = createMachine({
    initial,
    transition,
    props,
    children,
    /** @type {(send: (e: MachineEvent) => void, get: () => InlineConfirmState) => InlineConfirmApi} */
    api: send => ({
      open: () => send({ type: "start" }),
      close: () => send({ type: "cancel" })
    })
  });
  return m;
}
