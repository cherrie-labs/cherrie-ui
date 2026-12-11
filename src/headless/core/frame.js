/* Frame — 영역 틀(data-cherrie="frame")의 행동. 배치·접기는 CSS(frame.css)가 하고, 코어는 CSS 에 없는 것만 맡는다. DOM 을 모른다.
   1) 탐색 서랍(popover 영역)이 열린 동안 틀의 다른 영역을 inert 로 둔다(popover 는 뒤를 비활성으로 만들지 않는다).
      열면 서랍 안 지금 항목(aria-current), 없으면 첫 초점 자리로 초점을 옮긴다. 열린 동안 Tab 은 서랍 안에서 돈다(popover 는 가두지 않는다).
      닫을 때는 beforetoggle(closed)에서 inert 를 먼저 푼다. 그래야 브라우저 popover 가 연 단추로 초점을 돌려준다.
      바깥 누르기로 닫혀 초점이 갈 곳이 없으면(body·서랍 안) 연 단추(popovertarget)로 돌려준다.
   2) 서랍이 열린 채 틀이 넓어지면(접는 폭 이상: 기본 768px, data-fold-at="lg" 이면 1024px) 닫는다.
   3) data-frame-view="main|sub" 단추가 틀의 data-view 를 바꾼다(목록과 본문을 한 칸씩 보는 swap). 바꾼 칸의 제목·지금 항목·칸으로 초점.
      제목은 초점을 옮길 때만 tabindex="-1" 을 받는다(옛 스크립트와 같다. 미리 달지 않는다).
   4) 건너뛰기 링크(문서 어디서든 href="#영역 id")의 대상이 swap 으로 숨은 칸이면 지금 보이는 swap 칸으로 건너뛴다.
   여닫기·Esc·바깥 누르기는 popover 와 popovertarget 이 한다. */

import { createMachine, ref, bundle } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").ItemData} ItemData */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").Measure} Measure */
/**
 * authoredInert: 작성자가 둔 inert. 서랍이 열린 동안에는 코어가 적은 값이라 다시 읽지 않는다. 서랍이 닫히면 이 값으로 되돌린다
 * @typedef {{ key: string, region: string, fold: string, foldAt: string, popover: boolean, id: string, visible: boolean, authoredInert: boolean }} Region
 * @typedef {{ key: string, target: string }} Opener
 */

const FOLD = { md: 768, lg: 1024 };

/**
 * 명령형 API
 * @typedef {{ refresh: () => void }} FrameApi
 */

/** @type {import("./contract").ComponentSpec<FrameApi, import("./contract").NoEvents>} */
export const frame = {
  name: "frame",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    region: {
      // 틀의 직계 자식만 영역이다(영역 안에 data-region 을 쓴 다른 것이 있어도 영역으로 보지 않는다)
      find: [{ native: ":scope > [data-region]" }], many: true, tag: "div",
      read: { inert: { attr: "inert", present: true }, region: { attr: "data-region" }, fold: { attr: "data-fold" }, foldAt: { attr: "data-fold-at" }, popover: { attr: "popover", present: true }, id: { attr: "id" } }
    },
    /** 칸의 제목(칸을 바꾸면 초점이 간다) */
    heading: { find: [{ native: "h1, h2" }], many: true, tag: "h2" },
    /** 지금 항목(서랍을 열면 초점이 간다) */
    current: { find: [{ native: "[aria-current]" }], many: true, tag: "a" },
    /** 서랍을 여는 단추(popovertarget="서랍 id") */
    opener: { find: [{ native: "[popovertarget]" }], many: true, tag: "button", read: { target: { attr: "popovertarget" } } },
    /** 칸 바꾸기 단추 */
    view: { find: [{ attr: "data-frame-view" }], many: true, tag: "button", read: { view: { attr: "data-frame-view" } } },
    /** 건너뛰기 링크: 문서 어디서든 영역을 가리키는 링크 */
    skip: { find: [{ linkTo: "region" }], many: true, tag: "a", read: { href: { attr: "href" } } }
  },
  options: {
    view: { attr: "data-view" }
  },
  create: init => createFrame(init)
};

/** @param {MachineInit} init */
function createFrame(init) {
  /** @param {ItemData} it @param {Region[] | null} prev @param {boolean} [drawerOpen] @returns {Region} */
  const toRegion = (it, prev, drawerOpen) => {
    const old = prev && prev.find(r => r.key === it.key);
    return {
      key: it.key, region: String(it.region || ""), fold: String(it.fold || ""), foldAt: String(it.foldAt || ""),
      popover: !!it.popover, id: String(it.id || ""), visible: old ? old.visible : true,
      authoredInert: drawerOpen && old ? old.authoredInert : !!it.inert
    };
  };
  const initial = {
    regions: (init.items.region || []).map(it => toRegion(it, null)),
    openers: (init.items.opener || []).map(it => ({ key: it.key, target: String(it.target || "") })),
    views: (init.items.view || []).map(it => ({ key: it.key, view: String(it.view || "") })),
    skips: (init.items.skip || []).map(it => ({ key: it.key, href: String(it.href || "") })),
    view: init.options.view === "main" ? "main" : "",
    /** 열린 서랍 영역의 키 */
    drawer: /** @type {string | null} */ (null),
    width: 0
  };

  /** @param {Effect[]} fx */
  const measureRegions = fx => fx.push({ type: "measure", target: ref("region"), css: ["display"], then: { type: "regions-measured" } });
  /** @param {{ openers: Opener[] }} s @param {Region} r */
  const openerOf = (s, r) => s.openers.find(o => o.target && o.target === r.id);

  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "watch":
          fx.push({ type: "observe", id: "size", on: "resize", target: ref("root"), then: { type: "resized" } });
          measureRegions(fx);
          return s;
        case "resized":
          fx.push({ type: "measure", target: ref("root"), then: { type: "width" } });
          measureRegions(fx);
          return s;
        case "width": {
          const b = /** @type {Measure[]} */ (e.boxes)[0];
          const width = b ? b.clientWidth : 0;
          const d = s.drawer && s.regions.find(r => r.key === s.drawer);
          if (d && width >= FOLD[d.foldAt === "lg" ? "lg" : "md"]) fx.push({ type: "hide-popover", target: ref("region", d.key) });
          return width === s.width ? s : { ...s, width };
        }
        case "regions-measured": {
          const boxes = /** @type {Measure[]} */ (e.boxes);
          const regions = s.regions.map((r, i) => {
            const b = boxes[i];
            const visible = !!b && b.css.display !== "none" && b.rect.width > 0;
            return visible === r.visible ? r : { ...r, visible };
          });
          return regions.every((r, i) => r === s.regions[i]) ? s : { ...s, regions };
        }
        case "drawer-before": {
          // 닫히기 직전: inert 를 먼저 풀어 브라우저가 연 단추로 초점을 돌려줄 수 있게 한다
          if (e.open || s.drawer !== e.key) return s;
          return { ...s, drawer: null };
        }
        case "drawer-toggle": {
          const r = s.regions.find(x => x.key === e.key);
          if (!r) return s;
          if (e.open) {
            fx.push({
              type: "focus-initial",
              strategies: [{ match: "ref", ref: ref("current"), within: ref("region", r.key) }, { match: "tabbable", within: ref("region", r.key) }],
              fallback: ref("region", r.key)
            });
            // 열린 동안 Tab 을 서랍 안에 가둔다(닫히면 푼다)
            fx.push({ type: "observe", id: "tab-loop", on: "tab-loop", target: ref("region", r.key) });
            return { ...s, drawer: r.key };
          }
          fx.push({ type: "unobserve", id: "tab-loop" });
          const o = openerOf(s, r);
          if (o) fx.push({ type: "focus", target: ref("opener", o.key), onlyIfFocusIn: [ref("region", r.key)], orBody: true });
          return s.drawer === r.key ? { ...s, drawer: null } : s;
        }
        case "view-click": {
          const v = s.views.find(x => x.key === e.key);
          if (!v) return s;
          const view = v.view === "main" ? "main" : "";
          const r = s.regions.find(x => x.region === (view === "main" ? "main" : "sub"));
          if (r) fx.push(focusRegion(r.key));
          measureRegions(fx);
          return view === s.view ? s : { ...s, view };
        }
        case "skip-click": {
          const k = s.skips.find(x => x.key === e.key);
          const id = k && k.href.charAt(0) === "#" ? safeDecode(k.href.slice(1)) : "";
          const target = s.regions.find(r => r.id && r.id === id);
          if (!target || target.visible) return s;
          const shown = s.regions.find(r => r.fold === "swap" && r.visible);
          if (shown) fx.push(focusRegion(shown.key));
          return s;
        }
        case "$items": {
          const list = /** @type {ItemData[]} */ (e.items);
          if (e.part === "region") { measureRegions(fx); return { ...s, regions: list.map(it => toRegion(it, s.regions, !!s.drawer)) }; }
          if (e.part === "opener") return { ...s, openers: list.map(it => ({ key: it.key, target: String(it.target || "") })) };
          if (e.part === "view") return { ...s, views: list.map(it => ({ key: it.key, view: String(it.view || "") })) };
          if (e.part === "skip") return { ...s, skips: list.map(it => ({ key: it.key, href: String(it.href || "") })) };
          return s;
        }
        case "$options": {
          const view = /** @type {Record<string, unknown>} */ (e.options).view === "main" ? "main" : "";
          return view === s.view ? s : { ...s, view };
        }
        default:
          return s;
      }
    },
    props(s, part, key, send) {
      switch (part) {
        case "root":
          return bundle({ "data-view": s.view || null });
        case "region": {
          const r = s.regions.find(x => x.key === key);
          if (!r) return bundle();
          // 작성자가 둔 inert 는 지우지 않는다: 서랍이 열린 동안만 다른 영역을 inert 로 두고, 닫히면 작성자 값으로 되돌린다
          const attrs = { inert: (!!s.drawer && s.drawer !== r.key) || r.authoredInert };
          if (!r.popover) return bundle(attrs);
          return bundle(attrs, {
            beforetoggle: ev => send({ type: "drawer-before", key: r.key, open: ev.newState === "open" }),
            toggle: ev => send({ type: "drawer-toggle", key: r.key, open: ev.newState === "open" })
          });
        }
        case "view":
          return bundle({}, { click: () => send({ type: "view-click", key }) });
        case "skip": {
          const k = s.skips.find(x => x.key === key);
          const id = k && k.href.charAt(0) === "#" ? safeDecode(k.href.slice(1)) : "";
          const target = s.regions.find(r => r.id && r.id === id);
          const hidden = !!target && !target.visible && s.regions.some(r => r.fold === "swap" && r.visible);
          return bundle({}, {
            click: ev => {
              if (!hidden) return;
              ev.preventDefault();
              send({ type: "skip-click", key });
            }
          });
        }
        default:
          return bundle();
      }
    },
    onConnect: send => { send({ type: "watch" }); return () => {}; },
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {FrameApi} */ ({ refresh: () => send({ type: "watch" }) })
  });
}

/**
 * 칸의 제목, 없으면 지금 항목, 없으면 칸 자체로 초점
 * @param {string} key
 * @returns {import("./contract").Effect}
 */
function focusRegion(key) {
  return {
    type: "focus-initial",
    strategies: [
      { match: "ref", ref: ref("heading"), within: ref("region", key), makeFocusable: true },
      { match: "ref", ref: ref("current"), within: ref("region", key), makeFocusable: true }
    ],
    fallback: ref("region", key)
  };
}

/** @param {string} v */
function safeDecode(v) {
  try { return decodeURIComponent(v); } catch (e) { return ""; }
}
