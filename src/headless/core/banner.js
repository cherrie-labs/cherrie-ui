/* Banner — 페이지 맨 위 띠. 닫기 단추와 닫힘 움직임. DOM 을 모른다.
   뿌리는 띠(data-cherrie="banner")이고, 안의 data-cherrie-close 가 닫는다.
   닫기를 누르면 막을 수 있는 cherrie-banner:dismiss(detail.banner)를 낸다. 막지 않으면 data-closing 을 단 채 나가는 움직임을 기다렸다가 hidden 으로 숨긴다.
   닫았다는 사실은 그 사건으로만 알린다(기억은 앱의 몫). 원천은 마크업의 hidden 이다: 앱이 hidden 을 바꾸면 따른다. */

import { createMachine, flag, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */

/** @typedef {{ status: "shown" | "closing" | "hidden" }} BannerState */

/**
 * 명령형 API
 * @typedef {{ dismiss: () => void, show: () => void }} BannerApi
 */
/**
 * 사건(cherrie-banner:<사건>)과 detail. dismiss 는 막을 수 있다(preventDefault)
 * @typedef {{ dismiss: { banner: Element | null } }} BannerEvents
 */

/** @type {import("./contract").ComponentSpec<BannerApi, BannerEvents>} */
export const banner = {
  name: "banner",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    closer: { find: [{ attr: "data-cherrie-close" }], many: true, tag: "button" }
  },
  options: {
    hidden: { attr: "hidden", present: true }
  },
  create: init => createBanner(init)
};

/** @param {MachineInit} init */
export function createBanner(init) {
  /** @type {BannerState} */
  const initial = { status: init.options.hidden ? "hidden" : "shown" };

  /**
   * @param {BannerState} s
   * @param {MachineEvent} e
   * @param {Effect[]} fx
   * @returns {BannerState}
   */
  function transition(s, e, fx) {
    switch (e.type) {
      case "dismiss":
        if (s.status !== "shown") return s;
        // 앱이 막으면(preventDefault) 그대로 둔다
        fx.push(/** @satisfies {import("./contract").Emit<BannerEvents, "dismiss">} */ ({
          type: "emit", target: ref("root"), name: `cherrie-${init.name}:dismiss`, cancelable: true,
          detail: { banner: ref("root") }, then: { type: "dismiss-ok" }
        }));
        return s;
      case "dismiss-ok":
        if (s.status !== "shown") return s;
        fx.push({ type: "exit", target: ref("root"), then: { type: "exit-done" } });
        return { status: "closing" };
      case "exit-done":
        return s.status === "closing" ? { status: "hidden" } : s;
      case "show":
        return s.status === "shown" ? s : { status: "shown" };
      case "$options": {
        const hidden = !!(/** @type {Record<string, string | null | undefined>} */ (e.options).hidden);
        if (hidden && s.status === "shown") return { status: "hidden" };
        if (!hidden && s.status === "hidden") return { status: "shown" };
        return s;
      }
      default:
        return s;
    }
  }

  /**
   * @param {BannerState} s
   * @param {string} part
   * @param {string | undefined} key
   * @param {(e: MachineEvent) => void} send
   */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ hidden: s.status === "hidden", "data-closing": flag(s.status === "closing") });
      case "closer":
        return bundle({}, { click: () => send({ type: "dismiss" }) });
      default:
        return bundle();
    }
  }

  return createMachine({
    initial,
    transition,
    props,
    /** @type {(send: (e: import("./contract").MachineEvent) => void, get: () => BannerState) => BannerApi} */
    api: send => ({
      dismiss: () => send({ type: "dismiss" }),
      show: () => send({ type: "show" })
    })
  });
}
