/* 생성물 — 고치지 않는다. 원천: src/headless/core/scroll-area.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, ref, bundle } from "./machine.js";
function edges(st, horizontal) {
  const position = horizontal ? Math.abs(st.scrollLeft) : st.scrollTop;
  const size = horizontal ? st.clientWidth : st.clientHeight;
  const extent = horizontal ? st.scrollWidth : st.scrollHeight;
  return { atTop: position <= 1, atBottom: position + size >= extent - 1 };
}
const same = (s, ed) => ed.atTop === s.atTop && ed.atBottom === s.atBottom;
export const scrollArea = {
  name: "scroll-area",
  parts: { root: { find: [{ self: true }], tag: "div" } },
  options: { tabindex: { attr: "tabindex" } },
  create: (init) => createMachine({
    initial: { authoredTab: init.options.tabindex != null, fallback: false, horizontal: false, atTop: true, atBottom: true },
    transition(s, e, fx) {
      switch (e.type) {
        case "mount":
          fx.push({ type: "measure", target: ref("root"), css: ["animation-timeline", "overflow-y"], then: { type: "probe" } });
          return s;
        case "probe": {
          const box = (
            /** @type {import("./contract").Measure[]} */
            e.boxes[0]
          );
          if (!box) return s;
          const tl = box.css["animation-timeline"];
          if (tl && tl !== "auto" && tl !== "none") return s;
          fx.push({ type: "observe", id: "scroll", on: "scroll", target: ref("root"), then: { type: "scroll" } });
          fx.push({ type: "observe", id: "size", on: "resize", target: ref("root"), then: { type: "resize" } });
          return { ...s, fallback: true, horizontal: box.css["overflow-y"] === "hidden" };
        }
        case "scroll": {
          const ed = edges(
            /** @type {import("./contract").ScrollState} */
            e.scroll,
            s.horizontal
          );
          return same(s, ed) ? s : { ...s, ...ed };
        }
        case "resize":
          fx.push({ type: "measure", target: ref("root"), then: { type: "resized" } });
          return s;
        case "resized": {
          const box = (
            /** @type {import("./contract").Measure[]} */
            e.boxes[0]
          );
          if (!box) return s;
          const ed = edges(box, s.horizontal);
          return same(s, ed) ? s : { ...s, ...ed };
        }
        default:
          return s;
      }
    },
    props(s, part) {
      if (part !== "root") return bundle();
      return bundle({
        tabindex: s.authoredTab ? void 0 : "0",
        "data-at-top": s.fallback ? String(s.atTop) : void 0,
        "data-at-bottom": s.fallback ? String(s.atBottom) : void 0
      });
    },
    onConnect: (send) => {
      send({ type: "mount" });
      return () => {
      };
    },
    api: (send) => ({ refresh: () => send({ type: "resize" }) })
  })
};
