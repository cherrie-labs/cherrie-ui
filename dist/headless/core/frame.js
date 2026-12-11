/* 생성물 — 고치지 않는다. 원천: src/headless/core/frame.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, ref, bundle } from "./machine.js";
const FOLD = { md: 768, lg: 1024 };
export const frame = {
  name: "frame",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    region: {
      // 틀의 직계 자식만 영역이다(영역 안에 data-region 을 쓴 다른 것이 있어도 영역으로 보지 않는다)
      find: [{ native: ":scope > [data-region]" }],
      many: true,
      tag: "div",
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
  create: (init) => createFrame(init)
};
function createFrame(init) {
  const toRegion = (it, prev, drawerOpen) => {
    const old = prev && prev.find((r) => r.key === it.key);
    return {
      key: it.key,
      region: String(it.region || ""),
      fold: String(it.fold || ""),
      foldAt: String(it.foldAt || ""),
      popover: !!it.popover,
      id: String(it.id || ""),
      visible: old ? old.visible : true,
      authoredInert: drawerOpen && old ? old.authoredInert : !!it.inert
    };
  };
  const initial = {
    regions: (init.items.region || []).map((it) => toRegion(it, null)),
    openers: (init.items.opener || []).map((it) => ({ key: it.key, target: String(it.target || "") })),
    views: (init.items.view || []).map((it) => ({ key: it.key, view: String(it.view || "") })),
    skips: (init.items.skip || []).map((it) => ({ key: it.key, href: String(it.href || "") })),
    view: init.options.view === "main" ? "main" : "",
    /** 열린 서랍 영역의 키 */
    drawer: (
      /** @type {string | null} */
      null
    ),
    width: 0
  };
  const measureRegions = (fx) => fx.push({ type: "measure", target: ref("region"), css: ["display"], then: { type: "regions-measured" } });
  const openerOf = (s, r) => s.openers.find((o) => o.target && o.target === r.id);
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
          const b = (
            /** @type {Measure[]} */
            e.boxes[0]
          );
          const width = b ? b.clientWidth : 0;
          const d = s.drawer && s.regions.find((r) => r.key === s.drawer);
          if (d && width >= FOLD[d.foldAt === "lg" ? "lg" : "md"]) fx.push({ type: "hide-popover", target: ref("region", d.key) });
          return width === s.width ? s : { ...s, width };
        }
        case "regions-measured": {
          const boxes = (
            /** @type {Measure[]} */
            e.boxes
          );
          const regions = s.regions.map((r, i) => {
            const b = boxes[i];
            const visible = !!b && b.css.display !== "none" && b.rect.width > 0;
            return visible === r.visible ? r : { ...r, visible };
          });
          return regions.every((r, i) => r === s.regions[i]) ? s : { ...s, regions };
        }
        case "drawer-before": {
          if (e.open || s.drawer !== e.key) return s;
          return { ...s, drawer: null };
        }
        case "drawer-toggle": {
          const r = s.regions.find((x) => x.key === e.key);
          if (!r) return s;
          if (e.open) {
            fx.push({
              type: "focus-initial",
              strategies: [{ match: "ref", ref: ref("current"), within: ref("region", r.key) }, { match: "tabbable", within: ref("region", r.key) }],
              fallback: ref("region", r.key)
            });
            fx.push({ type: "observe", id: "tab-loop", on: "tab-loop", target: ref("region", r.key) });
            return { ...s, drawer: r.key };
          }
          fx.push({ type: "unobserve", id: "tab-loop" });
          const o = openerOf(s, r);
          if (o) fx.push({ type: "focus", target: ref("opener", o.key), onlyIfFocusIn: [ref("region", r.key)], orBody: true });
          return s.drawer === r.key ? { ...s, drawer: null } : s;
        }
        case "view-click": {
          const v = s.views.find((x) => x.key === e.key);
          if (!v) return s;
          const view = v.view === "main" ? "main" : "";
          const r = s.regions.find((x) => x.region === (view === "main" ? "main" : "sub"));
          if (r) fx.push(focusRegion(r.key));
          measureRegions(fx);
          return view === s.view ? s : { ...s, view };
        }
        case "skip-click": {
          const k = s.skips.find((x) => x.key === e.key);
          const id = k && k.href.charAt(0) === "#" ? safeDecode(k.href.slice(1)) : "";
          const target = s.regions.find((r) => r.id && r.id === id);
          if (!target || target.visible) return s;
          const shown = s.regions.find((r) => r.fold === "swap" && r.visible);
          if (shown) fx.push(focusRegion(shown.key));
          return s;
        }
        case "$items": {
          const list = (
            /** @type {ItemData[]} */
            e.items
          );
          if (e.part === "region") {
            measureRegions(fx);
            return { ...s, regions: list.map((it) => toRegion(it, s.regions, !!s.drawer)) };
          }
          if (e.part === "opener") return { ...s, openers: list.map((it) => ({ key: it.key, target: String(it.target || "") })) };
          if (e.part === "view") return { ...s, views: list.map((it) => ({ key: it.key, view: String(it.view || "") })) };
          if (e.part === "skip") return { ...s, skips: list.map((it) => ({ key: it.key, href: String(it.href || "") })) };
          return s;
        }
        case "$options": {
          const view = (
            /** @type {Record<string, unknown>} */
            e.options.view === "main" ? "main" : ""
          );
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
          const r = s.regions.find((x) => x.key === key);
          if (!r) return bundle();
          const attrs = { inert: !!s.drawer && s.drawer !== r.key || r.authoredInert };
          if (!r.popover) return bundle(attrs);
          return bundle(attrs, {
            beforetoggle: (ev) => send({ type: "drawer-before", key: r.key, open: ev.newState === "open" }),
            toggle: (ev) => send({ type: "drawer-toggle", key: r.key, open: ev.newState === "open" })
          });
        }
        case "view":
          return bundle({}, { click: () => send({ type: "view-click", key }) });
        case "skip": {
          const k = s.skips.find((x) => x.key === key);
          const id = k && k.href.charAt(0) === "#" ? safeDecode(k.href.slice(1)) : "";
          const target = s.regions.find((r) => r.id && r.id === id);
          const hidden = !!target && !target.visible && s.regions.some((r) => r.fold === "swap" && r.visible);
          return bundle({}, {
            click: (ev) => {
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
    onConnect: (send) => {
      send({ type: "watch" });
      return () => {
      };
    },
    api: (send) => ({ refresh: () => send({ type: "watch" }) })
  });
}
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
function safeDecode(v) {
  try {
    return decodeURIComponent(v);
  } catch (e) {
    return "";
  }
}
