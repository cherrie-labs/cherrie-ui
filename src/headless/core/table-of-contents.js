/* TableOfContents — 쪽 안 목차. DOM 을 모른다.
   - 링크(a[href="#id"])가 가리키는 절(찾기 { idref: "href", from: "link" })을 재서, 화면 위쪽 기준선을 지난 마지막 절의 링크에
     aria-current="location"(+ data-current)을 단다. 끝까지 내려왔으면 화면 안에 들어온 마지막 절이다. 바뀔 때 cherrie-toc:change.
   - 기준선: data-offset(px)이 있으면 그 값, 없으면 스크롤 상자의 scroll-padding-top + 8px 에 절의 scroll-margin-top 을 더한 선.
   - 스크롤 상자: data-scroll-target(id), 없으면 뿌리에서 가장 가까운 스크롤 상자, 그것도 없으면 창.
   - 접힘(data-folded): data-fold="<px>" 이면 화면 폭이 그보다 좁을 때, 또는 뿌리의 계산 값 --_folded 가 1 일 때
     (cherrie-toc--fold 클래스, 접힌 쪽 틀의 옆 칸이 CSS 로 준다). 접히면 단추(만들어 넣는다)가 목록을 펴고 접는다(data-open).
     펼친 채 Esc 는 접고 단추로 초점, 접힌 목차의 링크를 누르면 접는다. 접힘이 풀리면 펼침도 푼다. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/** @type {ComponentSpec} */
export const tableOfContents = {
  name: "toc",
  parts: {
    root: { find: [{ self: true }], tag: "nav" },
    title: { find: [{ native: "p" }], tag: "p" },
    list: { find: [{ native: "ol, ul" }], tag: "ol" },
    /** 접힌 모양의 단추. 마크업에 없으면 목록 앞에 만들어 넣는다 */
    toggle: { find: [{ native: "button" }], tag: "button", generate: { tag: "button", near: "list", where: "before" } },
    link: { find: [{ native: "a[href]" }], many: true, tag: "a", read: { href: { attr: "href" }, text: { text: true } } },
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
  create: init => createToc(init)
};

/** href 의 # 뒤(고친 꼴)를 id 로 */
function idOf(href) {
  const h = String(href || "");
  if (h.charAt(0) !== "#") return "";
  try { return decodeURIComponent(h.slice(1)); } catch (e) { return ""; }
}

/** @param {MachineInit} init */
function createToc(init) {
  const listId = (init.ids && init.ids.list) || idFor(init, "list");
  const num = v => (typeof v === "number" && !isNaN(v) ? v : null);
  const toLink = it => ({ key: it.key, id: idOf(it.href), text: String(it.text || "") });

  const initial = {
    links: (init.items.link || []).map(toLink),
    targets: (init.items.target || []).map(it => ({ key: it.key, id: String(it.id || "") })),
    current: /** @type {string | null} */ (null),
    cssFolded: false,
    mediaFolded: false,
    open: false,
    offset: num(init.options.offset),
    fold: num(init.options.fold),
    target: String(init.options.target || ""),
    title: String(init.options.title || ""),
    /** 마지막 스크롤 상태(기준선 계산) */
    scroll: /** @type {any} */ (null)
  };

  const folded = s => s.cssFolded || s.mediaFolded;

  /** 스크롤 상자를 지켜본다. 걸 때 지금 상태를 한 번 보내 준다 */
  const watchScroll = s => (s.target
    ? { type: "observe", id: "scroll", on: "scroll", target: ref("scroller"), then: { type: "scroll" } }
    : { type: "observe", id: "scroll", on: "scroll", target: ref("root"), scroller: "nearest", then: { type: "scroll" } });

  function watch(s, fx) {
    fx.push(watchScroll(s));
    fx.push({ type: "observe", id: "size", on: "resize", target: ref("root"), viewport: true, then: { type: "resized" } });
    if (s.fold && s.fold > 0) fx.push({ type: "observe", id: "media", on: "media", target: ref("root"), query: `(max-width: ${s.fold - 0.02}px)`, then: { type: "media" } });
    else fx.push({ type: "unobserve", id: "media" });
    fx.push({ type: "measure", target: ref("root"), css: ["--_folded"], then: { type: "fold-css" } });
    return s;
  }

  function setFold(s, next, fx) {
    const was = folded(s), now = folded(next);
    if (was === now) return next;
    return now ? next : { ...next, open: false };
  }

  /** 지난 절을 고른다(재어 온 절들의 자리로) */
  function pick(s, boxes, fx) {
    const sc = s.scroll;
    if (!sc) return s;
    const top = sc.top || 0, view = sc.clientHeight;
    const fixed = s.offset !== null;
    const line = top + (fixed ? s.offset : (sc.scrollPaddingTop || 0) + 8);
    const atEnd = sc.scrollTop > 0 && sc.scrollTop + view >= sc.scrollHeight - 2;
    const yById = new Map();
    s.targets.forEach((t, i) => {
      const b = boxes[i];
      if (!b) return;
      const m = fixed ? 0 : parseFloat(b.css["scroll-margin-top"]);
      yById.set(t.id, { y: b.rect.top, m: isNaN(m) ? 0 : m });
    });
    let at = -1;
    s.links.forEach((l, i) => {
      const t = yById.get(l.id);
      if (!t) return;
      if (atEnd ? t.y < top + view : t.y <= line + t.m + 1) at = i;
    });
    if (at < 0) at = s.links.findIndex(l => yById.has(l.id));
    const key = at >= 0 ? s.links[at].key : null;
    if (key === s.current) return s;
    const link = s.links.find(l => l.key === key);
    if (key && !folded(s)) fx.push({ type: "scroll-into-view", target: ref("link", key), container: ref("root"), margin: 8 });
    fx.push({ type: "emit", target: ref("root"), name: "cherrie-toc:change", detail: { link: key ? ref("link", key) : null, id: link ? link.id : null } });
    return { ...s, current: key };
  }

  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "watch":
          return watch(s, fx);
        case "scroll":
          fx.push({ type: "measure", target: ref("target"), css: ["scroll-margin-top"], then: { type: "targets" } });
          return { ...s, scroll: e.scroll };
        case "targets":
          return pick(s, /** @type {any[]} */ (e.boxes) || [], fx);
        case "resized":
          fx.push({ type: "measure", target: ref("root"), css: ["--_folded"], then: { type: "fold-css" } });
          // 크기가 바뀌면 스크롤 상태(보이는 높이·끝 닿음)도 바뀐다. 지켜보기를 다시 걸어 지금 상태를 받고, 그 scroll 이 절을 다시 잰다(옛 스크립트도 resize 때 그 자리 값을 읽었다)
          fx.push(watchScroll(s));
          return s;
        case "fold-css": {
          const b = /** @type {any[]} */ (e.boxes)[0];
          const on = !!b && b.css["--_folded"] === "1";
          return on === s.cssFolded ? s : setFold(s, { ...s, cssFolded: on }, fx);
        }
        case "media": {
          const on = !!e.matches;
          return on === s.mediaFolded ? s : setFold(s, { ...s, mediaFolded: on }, fx);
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
        case "$items": {
          const list = /** @type {any[]} */ (e.items);
          if (e.part === "link") return { ...s, links: list.map(toLink) };
          if (e.part === "target") return { ...s, targets: list.map(it => ({ key: it.key, id: String(it.id || "") })) };
          return s;
        }
        case "$options": {
          const o = /** @type {any} */ (e.options);
          const next = { ...s, offset: num(o.offset), fold: num(o.fold), target: String(o.target || ""), title: String(o.title || "") };
          return next.fold !== s.fold || next.target !== s.target ? watch(next, fx) : next;
        }
        default:
          return s;
      }
    },
    props(s, part, key, send) {
      switch (part) {
        case "root":
          return bundle({ "data-folded": flag(folded(s)), "data-open": flag(s.open) }, {
            keydown: ev => { if (ev.key === "Escape" && s.open) send({ type: "escape" }); }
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
    children(s, part) {
      if (part !== "toggle") return undefined;
      const cur = s.links.find(l => l.key === s.current);
      return [
        { tag: "span", key: "label", attrs: { "data-cherrie-part": "toggleLabel" }, children: [s.title || init.label || "이 쪽 목차"] },
        { tag: "span", key: "current", attrs: { "data-cherrie-part": "toggleCurrent" }, children: cur ? [cur.text || ""] : [] },
        iconSlot("caret-down")
      ];
    },
    onConnect: send => { send({ type: "watch" }); return () => {}; },
    api: send => ({
      /** 링크·절을 다시 재고 지금 절을 고른다 */
      refresh: () => send({ type: "watch" }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" })
    })
  });
}
