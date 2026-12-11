/* 생성물 — 고치지 않는다. 원천: src/headless/core/banner.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ref, bundle } from "./machine.js";
export const banner = {
  name: "banner",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    closer: { find: [{ attr: "data-cherrie-close" }], many: true, tag: "button" }
  },
  options: {
    hidden: { attr: "hidden", present: true }
  },
  create: (init) => createBanner(init)
};
export function createBanner(init) {
  const initial = { status: init.options.hidden ? "hidden" : "shown" };
  function transition(s, e, fx) {
    switch (e.type) {
      case "dismiss":
        if (s.status !== "shown") return s;
        fx.push({
          type: "emit",
          target: ref("root"),
          name: `cherrie-${init.name}:dismiss`,
          cancelable: true,
          detail: { banner: ref("root") },
          then: { type: "dismiss-ok" }
        });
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
        const hidden = !!/** @type {Record<string, string | null | undefined>} */
        e.options.hidden;
        if (hidden && s.status === "shown") return { status: "hidden" };
        if (!hidden && s.status === "hidden") return { status: "shown" };
        return s;
      }
      default:
        return s;
    }
  }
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
    api: (send) => ({
      dismiss: () => send({ type: "dismiss" }),
      show: () => send({ type: "show" })
    })
  });
}
