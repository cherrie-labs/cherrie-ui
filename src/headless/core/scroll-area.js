/* ScrollArea — 스크롤 상자. 위·아래(가로는 시작·끝)에 내용이 남았는지 가장자리 선으로 보인다. DOM 을 모른다.
   선은 CSS 의 스크롤에 묶인 움직임(animation-timeline)이 그린다. 코어는 키보드로 스크롤할 수 있게 tabindex="0" 을 주고(작성자가 적은 값이 있으면 둔다),
   뿌리의 계산된 animation-timeline 이 없는 브라우저에서만 스크롤을 지켜 data-at-top·data-at-bottom("true"|"false")을 단다.
   가로 상자는 계산된 overflow-y 가 hidden 인 것으로 안다(클래스는 읽지 않는다). */

import { createMachine, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */

/** 스크롤 상태 → 시작·끝에 닿았는가
 * @param {Pick<import("./contract").ScrollState, "scrollTop" | "scrollLeft" | "clientHeight" | "clientWidth" | "scrollHeight" | "scrollWidth">} st 스크롤 상태나 잰 자리 @param {boolean} horizontal @returns {{ atTop: boolean, atBottom: boolean }} */
function edges(st, horizontal) {
  const position = horizontal ? Math.abs(st.scrollLeft) : st.scrollTop;
  const size = horizontal ? st.clientWidth : st.clientHeight;
  const extent = horizontal ? st.scrollWidth : st.scrollHeight;
  return { atTop: position <= 1, atBottom: position + size >= extent - 1 };
}

/** @param {{ atTop: boolean, atBottom: boolean }} s @param {{ atTop: boolean, atBottom: boolean }} ed */
const same = (s, ed) => ed.atTop === s.atTop && ed.atBottom === s.atBottom;

/**
 * 명령형 API
 * @typedef {{ refresh: () => void }} ScrollAreaApi
 */

/** @type {import("./contract").ComponentSpec<ScrollAreaApi, import("./contract").NoEvents>} */
export const scrollArea = {
  name: "scroll-area",
  parts: { root: { find: [{ self: true }], tag: "div" } },
  options: { tabindex: { attr: "tabindex" } },
  create: init => createMachine({
    initial: { authoredTab: init.options.tabindex != null, fallback: false, horizontal: false, atTop: true, atBottom: true },
    transition(s, e, fx) {
      switch (e.type) {
        case "mount":
          fx.push({ type: "measure", target: ref("root"), css: ["animation-timeline", "overflow-y"], then: { type: "probe" } });
          return s;
        case "probe": {
          const box = /** @type {import("./contract").Measure[]} */ (e.boxes)[0];
          if (!box) return s;
          const tl = box.css["animation-timeline"];
          // 계산된 타임라인이 있으면 CSS 가 선을 그린다
          if (tl && tl !== "auto" && tl !== "none") return s;
          fx.push({ type: "observe", id: "scroll", on: "scroll", target: ref("root"), then: { type: "scroll" } });
          fx.push({ type: "observe", id: "size", on: "resize", target: ref("root"), then: { type: "resize" } });
          return { ...s, fallback: true, horizontal: box.css["overflow-y"] === "hidden" };
        }
        case "scroll": {
          const ed = edges(/** @type {import("./contract").ScrollState} */ (e.scroll), s.horizontal);
          return same(s, ed) ? s : { ...s, ...ed };
        }
        case "resize":
          fx.push({ type: "measure", target: ref("root"), then: { type: "resized" } });
          return s;
        case "resized": {
          const box = /** @type {import("./contract").Measure[]} */ (e.boxes)[0];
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
        tabindex: s.authoredTab ? undefined : "0",
        "data-at-top": s.fallback ? String(s.atTop) : undefined,
        "data-at-bottom": s.fallback ? String(s.atBottom) : undefined
      });
    },
    onConnect: send => { send({ type: "mount" }); return () => {}; },
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {ScrollAreaApi} */ ({ refresh: () => send({ type: "resize" }) })
  })
};
