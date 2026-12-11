/* 생성물 — 고치지 않는다. 원천: src/headless/core/table-of-contents.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor } from "./machine.js";
const DEFAULT_LABEL = "이 쪽 목차";
const CAMEL = /([a-z0-9])(?=[A-Z])/g;
export const tableOfContents = {
  name: "toc",
  parts: {
    root: { find: [{ self: true }], tag: "nav" },
    title: { find: [{ native: "p" }], tag: "p" },
    list: { find: [{ native: "ol, ul" }], tag: "ol" },
    /** 접힌 모양의 단추. 마크업에 없으면 목록 앞에 만들어 넣는다 */
    toggle: { find: [{ native: "button" }], tag: "button", generate: { tag: "button", near: "list", where: "before" } },
    link: { find: [{ native: "a[href]" }], many: true, tag: "a", read: { href: { attr: "href" }, text: { text: true }, elements: { elements: true } } },
    /** 링크가 가리키는 절 */
    target: { find: [{ idref: "href", from: "link" }], many: true, tag: "section", read: { id: { attr: "id" } } },
    /** data-scroll-target 이 가리키는 스크롤 상자 */
    scroller: { find: [{ idref: "data-scroll-target" }], tag: "div" }
  },
  options: {
    offset: { attr: "data-offset", number: true },
    fold: { attr: "data-fold", number: true },
    target: { attr: "data-scroll-target" },
    title: { part: "title", text: true }
  },
  create: (init) => createToc(init)
};
function idOf(href) {
  const h = String(href || "");
  if (h.charAt(0) !== "#") return "";
  try {
    return decodeURIComponent(h.slice(1));
  } catch (e) {
    return "";
  }
}
export function breakCamel(text) {
  const parts = String(text).replace(CAMEL, "$1\0").split("\0");
  if (parts.length < 2) return null;
  return parts.flatMap((p, i) => i === 0 ? [p] : [{ tag: "wbr", key: `w${i}` }, p]);
}
function cleanItems(list) {
  if (!Array.isArray(list)) return [];
  return list.map((it) => (
    /** @type {Record<string, unknown>} */
    it && typeof it === "object" ? it : {}
  )).map((it) => ({ id: String(it.id || ""), label: String(it.label || "").trim(), level: Number(it.level) || 2 })).filter((it) => it.id && it.label);
}
function createToc(init) {
  const listId = init.ids && init.ids.list || idFor(init, "list");
  const num = (v) => typeof v === "number" && !isNaN(v) ? v : null;
  const toLink = (it) => ({ key: String(it.key), id: idOf(it.href), text: String(it.text || ""), plain: !it.elements });
  const toTarget = (it) => ({ key: String(it.key), id: String(it.id || "") });
  const initial = {
    links: (init.items.link || []).map(toLink),
    targets: (init.items.target || []).map(toTarget),
    current: null,
    cssFolded: false,
    mediaFolded: false,
    open: false,
    offset: num(init.options.offset),
    fold: num(init.options.fold),
    target: String(init.options.target || ""),
    title: String(init.options.title || ""),
    label: String(init.label || ""),
    // 처음 붙을 때 이름이 없었으면 기본 이름을 단다. 작성자가 다른 이름을 주면 그만 단다
    autoLabel: !init.label,
    /** build·fromHeadings 로 만든 목록(없으면 마크업의 목록 그대로) */
    built: null,
    /** 마지막 스크롤 상태(기준선 계산) */
    scroll: null
  };
  const folded = (s) => s.cssFolded || s.mediaFolded;
  const measureTargets = () => ({ type: "measure", target: ref("target"), css: ["scroll-margin-top"], then: { type: "targets" } });
  const watchScroll = (s) => s.target ? { type: "observe", id: "scroll", on: "scroll", target: ref("scroller"), orWindow: ref("root"), then: { type: "scroll" } } : { type: "observe", id: "scroll", on: "scroll", target: ref("root"), scroller: "nearest", then: { type: "scroll" } };
  function watch(s, fx) {
    fx.push(watchScroll(s));
    fx.push({ type: "observe", id: "size", on: "resize", target: ref("root"), viewport: true, then: { type: "resized" } });
    if (s.fold && s.fold > 0) fx.push({ type: "observe", id: "media", on: "media", target: ref("root"), query: `(max-width: ${s.fold - 0.02}px)`, then: { type: "media" } });
    else fx.push({ type: "unobserve", id: "media" });
    fx.push({ type: "measure", target: ref("root"), css: ["--_folded"], then: { type: "fold-css" } });
    return s;
  }
  function setFold(s, next) {
    const was = folded(s), now = folded(next);
    if (was === now) return next;
    return now ? next : { ...next, open: false };
  }
  function pick(s, boxes, fx) {
    const sc = s.scroll;
    if (!sc) return s;
    const top = sc.top || 0, view = sc.clientHeight;
    const fixed = s.offset !== null;
    const line = top + (fixed ? (
      /** @type {number} */
      s.offset
    ) : (sc.scrollPaddingTop || 0) + 8);
    const atEnd = sc.scrollTop > 0 && sc.scrollTop + view >= sc.scrollHeight - 2;
    const yById = /* @__PURE__ */ new Map();
    s.targets.forEach((t, i) => {
      const b = boxes[i];
      if (!b) return;
      const m = fixed ? 0 : parseFloat((b.css || {})["scroll-margin-top"] || "");
      yById.set(t.id, { y: b.rect.top, m: isNaN(m) ? 0 : m });
    });
    let at = -1;
    s.links.forEach((l, i) => {
      const t = yById.get(l.id);
      if (!t) return;
      if (atEnd ? t.y < top + view : t.y <= line + t.m + 1) at = i;
    });
    if (at < 0) at = s.links.findIndex((l) => yById.has(l.id));
    const key = at >= 0 ? s.links[at].key : null;
    if (key === s.current) return s;
    const link = s.links.find((l) => l.key === key);
    if (key && !folded(s)) fx.push({ type: "scroll-into-view", target: ref("link", key), container: ref("root"), margin: 8 });
    fx.push({ type: "emit", target: ref("root"), name: "cherrie-toc:change", detail: { link: key ? ref("link", key) : null, id: link ? link.id : null } });
    return { ...s, current: key };
  }
  function build(s, items, fx) {
    fx.push(watchScroll(s));
    return {
      ...s,
      built: items,
      current: null,
      links: items.map((it, i) => ({ key: `b${i}`, id: it.id, text: it.label, plain: true })),
      targets: items.map((it, i) => ({ key: `b${i}`, id: it.id }))
    };
  }
  const linkText = (text) => breakCamel(text) || [text];
  function listNodes(s, items, send) {
    const linkNode = (it, i) => {
      const l = s.links[i];
      const on = !!l && l.key === s.current;
      return {
        // 열쇠는 항목 순번: React 연결 층은 이 열쇠로 링크 부위 항목에 등록한다
        tag: "a",
        key: `b${i}`,
        attrs: { "data-cherrie-part": "link", href: `#${encodeURIComponent(it.id)}`, "aria-current": on ? "location" : null, "data-current": flag(on) },
        on: { click: () => send({ type: "link-click" }) },
        children: linkText(it.label)
      };
    };
    const groups = items.reduce(
      (acc, it, i) => {
        const sub = it.level > 2 && i > 0 && acc.length > 0;
        return sub ? acc.map((g, gi) => gi === acc.length - 1 ? { ...g, subs: [...g.subs, i] } : g) : [...acc, { head: i, subs: [] }];
      },
      /** @type {Array<{ head: number, subs: number[] }>} */
      []
    );
    return groups.map((g) => ({
      tag: "li",
      key: `b${g.head}`,
      children: [
        linkNode(items[g.head], g.head),
        ...g.subs.length ? [{
          tag: "ol",
          key: "sub",
          attrs: { "data-cherrie-part": "sublist" },
          children: g.subs.map((i) => ({ tag: "li", key: `b${i}`, children: [linkNode(items[i], i)] }))
        }] : []
      ]
    }));
  }
  return createMachine({
    initial,
    /** @param {TocState} s @param {MachineEvent} e @param {Effect[]} fx @returns {TocState} */
    transition(s, e, fx) {
      switch (e.type) {
        case "watch":
          return watch(s, fx);
        case "scroll":
          fx.push(measureTargets());
          return { ...s, scroll: (
            /** @type {ScrollState} */
            e.scroll
          ) };
        case "targets":
          return pick(
            s,
            /** @type {Measure[]} */
            e.boxes || [],
            fx
          );
        case "resized":
          fx.push({ type: "measure", target: ref("root"), css: ["--_folded"], then: { type: "fold-css" } });
          fx.push(watchScroll(s));
          return s;
        case "fold-css": {
          const b = (
            /** @type {Measure[]} */
            e.boxes[0]
          );
          const on = !!b && !!b.css && b.css["--_folded"] === "1";
          return on === s.cssFolded ? s : setFold(s, { ...s, cssFolded: on });
        }
        case "media": {
          const on = !!e.matches;
          return on === s.mediaFolded ? s : setFold(s, { ...s, mediaFolded: on });
        }
        case "toggle-click":
          return { ...s, open: !s.open };
        case "open":
          return folded(s) && !s.open ? { ...s, open: true } : s;
        case "close":
          return s.open ? { ...s, open: false } : s;
        case "escape":
          fx.push({ type: "focus", target: ref("toggle") });
          return { ...s, open: false };
        case "link-click":
          return folded(s) && s.open ? { ...s, open: false } : s;
        case "build":
          return build(s, cleanItems(e.items), fx);
        case "from-headings":
          fx.push({
            type: "read-headings",
            target: ref("root"),
            ...typeof e.root === "string" && e.root ? { within: { $part: "root", key: e.root } } : {},
            ...typeof e.selector === "string" && e.selector ? { selector: e.selector } : {},
            then: { type: "build" }
          });
          return s;
        case "$label": {
          const label = String(e.label || "");
          if (label === s.label) return s;
          return { ...s, label, autoLabel: s.autoLabel && (!label || label === DEFAULT_LABEL) };
        }
        case "$items": {
          const list = (
            /** @type {Array<Record<string, unknown>>} */
            e.items
          );
          if (e.part === "link") {
            fx.push(measureTargets());
            return { ...s, links: list.map(toLink) };
          }
          if (e.part === "target") {
            fx.push(measureTargets());
            return { ...s, targets: list.map(toTarget) };
          }
          return s;
        }
        case "$options": {
          const o = (
            /** @type {Record<string, unknown>} */
            e.options
          );
          const next = { ...s, offset: num(o.offset), fold: num(o.fold), target: String(o.target || ""), title: String(o.title || "") };
          return next.fold !== s.fold || next.target !== s.target ? watch(next, fx) : next;
        }
        default:
          return s;
      }
    },
    /** @param {TocState} s @param {string} part @param {string | undefined} key @param {(e: MachineEvent) => void} send */
    props(s, part, key, send) {
      switch (part) {
        case "root":
          return bundle({
            "data-folded": flag(folded(s)),
            "data-open": flag(s.open),
            // 이름이 없으면 기본 이름. 작성자가 이름을 주면 속성을 건드리지 않는다(undefined)
            "aria-label": s.autoLabel ? DEFAULT_LABEL : void 0
          }, {
            keydown: (ev) => {
              if (ev.key === "Escape" && s.open) send({ type: "escape" });
            }
          });
        case "list":
          return bundle({ id: listId });
        case "toggle":
          return bundle({ type: "button", "aria-controls": listId, "aria-expanded": ariaBool(s.open) }, {
            click: () => send({ type: "toggle-click" })
          });
        case "link": {
          const on = key === s.current;
          return bundle({ "aria-current": on ? "location" : null, "data-current": flag(on) }, {
            click: () => send({ type: "link-click" })
          });
        }
        default:
          return bundle();
      }
    },
    /** @param {TocState} s @param {string} part @param {(e: MachineEvent) => void} send @param {string} [key] */
    children(s, part, send, key) {
      if (part === "list") return s.built ? listNodes(s, s.built, send) : void 0;
      if (part === "link") {
        const l = s.links.find((x) => x.key === key);
        return l && l.plain ? breakCamel(l.text) || void 0 : void 0;
      }
      if (part !== "toggle") return void 0;
      const cur = s.links.find((l) => l.key === s.current);
      return [
        { tag: "span", key: "label", attrs: { "data-cherrie-part": "toggleLabel" }, children: [s.title || s.label || DEFAULT_LABEL] },
        { tag: "span", key: "current", attrs: { "data-cherrie-part": "toggleCurrent" }, children: cur ? [cur.text || ""] : [] },
        iconSlot("caret-down")
      ];
    },
    onConnect: (send) => {
      send({ type: "watch" });
      return () => {
      };
    },
    api: (send, get) => ({
      /** 링크·절을 다시 재고 지금 절을 고른다 */
      refresh: () => send({ type: "watch" }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      /**
       * 목록을 items 로 다시 그린다. level 3 은 바로 앞 level 2 아래의 하위 목록
       * @param {TocItem[]} items
       */
      build: (items) => send({ type: "build", items }),
      /**
       * root(요소 id, 없으면 문서) 안의 제목(기본 h2[id]·h3[id])으로 목록을 만든다. 이름은 data-toc-label, 없으면 제목 글자
       * (제목 자신을 가리키는 고리 링크·aria-hidden 은 뺀다). 효과를 바로 실행하는 층(바닐라)에서는 만든 항목 수를 돌려준다
       * @param {string} [root] @param {string} [selector]
       * @returns {number}
       */
      fromHeadings: (root, selector) => {
        send({ type: "from-headings", root, selector });
        const st = (
          /** @type {TocState} */
          get()
        );
        return st.built ? st.built.length : 0;
      }
    })
  });
}
