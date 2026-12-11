/* 생성물 — 고치지 않는다. 원천: src/headless/core/inline-confirm.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, iconSlot } from "./machine.js";
const FAIL_TEXT = "하지 못했습니다. 잠시 뒤 다시 시도해 주세요.";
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
  create: (init) => createInlineConfirm(init)
};
export function createInlineConfirm(init) {
  const o0 = (
    /** @type {Record<string, string | null | undefined>} */
    init.options
  );
  const initial = {
    status: "idle",
    message: "",
    req: 0,
    everBusy: false,
    idleLabel: o0.idleLabel || "",
    busyLabel: o0.busyLabel || "",
    async: !!o0.async
  };
  const toIdle = (s, fx) => {
    fx.push({ type: "focus", target: ref("start") });
    return { ...s, status: "idle", message: "" };
  };
  const toConfirm = (s, fx, message) => {
    fx.push({ type: "focus", target: ref(message ? "confirm" : "cancel") });
    return { ...s, status: "confirm", message };
  };
  function transition(s, e, fx) {
    switch (e.type) {
      case "start":
        return s.status === "idle" ? toConfirm(s, fx, "") : s;
      case "cancel":
        return s.status === "confirm" ? toIdle(s, fx) : s;
      case "ok": {
        if (s.status !== "confirm") return s;
        const req = s.req + 1;
        fx.push({
          type: "emit",
          target: ref("root"),
          name: `cherrie-${init.name}:confirm`,
          cancelable: true,
          detail: {
            done: () => m.send({ type: "done", req }),
            /** @param {string} [msg] */
            fail: (msg) => m.send({ type: "fail", req, message: msg || FAIL_TEXT })
          },
          // 아무도 막지 않았다: data-async 가 없으면 바로 끝낸다
          then: { type: "unhandled", req }
        });
        return { ...s, status: "busy", req, everBusy: true };
      }
      case "unhandled":
        return s.async || e.req !== s.req || s.status !== "busy" ? s : toIdle(s, fx);
      case "done":
        return e.req === s.req && s.status === "busy" ? toIdle(s, fx) : s;
      case "fail":
        return e.req === s.req && s.status === "busy" ? toConfirm(s, fx, String(e.message)) : s;
      case "$options": {
        const o = (
          /** @type {Record<string, string | null | undefined>} */
          e.options
        );
        return { ...s, async: !!o.async, busyLabel: o.busyLabel || "", idleLabel: s.everBusy ? s.idleLabel : o.idleLabel || "" };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    const busy = s.status === "busy";
    switch (part) {
      case "root":
        return bundle({ "data-status": s.status }, {
          keydown: (ev) => {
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
  function children(s, part) {
    if (part === "confirm") return s.everBusy ? [s.status === "busy" ? s.busyLabel || s.idleLabel : s.idleLabel] : void 0;
    if (part === "error" && s.message && s.status === "confirm") return [iconSlot("warning-circle"), { tag: "span", children: [s.message] }];
    return void 0;
  }
  const m = createMachine({
    initial,
    transition,
    props,
    children,
    api: (send) => ({
      open: () => send({ type: "start" }),
      close: () => send({ type: "cancel" })
    })
  });
  return m;
}
