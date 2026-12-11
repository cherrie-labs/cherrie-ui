/* TableOfContents — 쪽 안 목차. DOM 을 모른다.
   - 링크(a[href="#id"])가 가리키는 절(찾기 { idref: "href", from: "link" })을 재서, 화면 위쪽 기준선을 지난 마지막 절의 링크에
     aria-current="location"(+ data-current)을 단다. 끝까지 내려왔으면 화면 안에 들어온 마지막 절이다. 바뀔 때 cherrie-toc:change.
   - 기준선: data-offset(px)이 있으면 그 값, 없으면 스크롤 상자의 scroll-padding-top + 8px 에 절의 scroll-margin-top 을 더한 선.
   - 스크롤 상자: data-scroll-target(id), 없으면 뿌리에서 가장 가까운 스크롤 상자, 그것도 없으면 창.
   - 접힘(data-folded): data-fold="<px>" 이면 화면 폭이 그보다 좁을 때, 또는 뿌리의 계산 값 --_folded 가 1 일 때
     (cherrie-toc--fold 클래스, 접힌 쪽 틀의 옆 칸이 CSS 로 준다). 접히면 단추(만들어 넣는다)가 목록을 펴고 접는다(data-open).
     펼친 채 Esc 는 접고 단추로 초점, 접힌 목차의 링크를 누르면 접는다. 접힘이 풀리면 펼침도 푼다.
     접힌 목차를 펼치면 목차 자신의 크기가 바뀌므로 지금 절을 다시 고른다(옛 스크립트는 창 크기 변화 때만 다시 골랐다).
   - 목록 만들기: build([{ id, label, level }]) 이 목록 부위의 내용을 VNode 로 낸다(level 3 은 바로 앞 2 아래의 하위 목록).
     fromHeadings(뿌리 id, 선택자) 는 그 안의 제목(기본 h2[id]·h3[id])을 읽어(효과 read-headings) 같은 목록을 만든다.
   - 링크 이름의 낙타 표기 경계(소문자·숫자 → 대문자)에 <wbr> 을 넣는다. 마크업 링크는 글자만 든 것만 바꾼다.
   - 뿌리에 이름(aria-label·aria-labelledby)이 없으면 「이 쪽 목차」를 단다. */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor } from "./machine.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").ScrollState} ScrollState */
/** @typedef {import("./contract").Measure} Measure */
/** @typedef {import("./contract").MachineEvent} MachineEvent */

/**
 * 목차 항목(build 의 입력, read-headings 의 결과)
 * @typedef {{ id: string, label: string, level: number }} TocItem
 * 목차 링크: plain 은 글자만 든 링크(낙타 표기 경계에 <wbr> 을 넣어도 되는가)
 * @typedef {{ key: string, id: string, text: string, plain: boolean }} TocLink
 * @typedef {{ key: string, id: string }} TocTarget
 * @typedef {{ links: TocLink[], targets: TocTarget[], current: string | null, cssFolded: boolean, mediaFolded: boolean, open: boolean,
 *   offset: number | null, fold: number | null, target: string, title: string, label: string, autoLabel: boolean,
 *   built: TocItem[] | null, scroll: ScrollState | null }} TocState
 */

/** 뿌리에 이름이 없을 때 다는 이름 */
const DEFAULT_LABEL = "이 쪽 목차";
/** 낙타 표기 경계(소문자·숫자 → 대문자) */
const CAMEL = /([a-z0-9])(?=[A-Z])/g;

/**
 * 명령형 API
 * @typedef {{
 *   refresh: () => void,
 *   open: () => void,
 *   close: () => void,
 *   build: (items: ReadonlyArray<{ id: string, label: string, level: number }>) => void,
 *   fromHeadings: (root?: string, selector?: string) => number,
 * }} TableOfContentsApi
 */
/**
 * 사건(cherrie-toc:<사건>)과 detail
 * @typedef {{ change: { link: Element | null, id: string | null } }} TableOfContentsEvents
 */

/** @type {import("./contract").ComponentSpec<TableOfContentsApi, TableOfContentsEvents>} */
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
  create: init => createToc(init)
};

/**
 * href 의 # 뒤(고친 꼴)를 id 로
 * @param {unknown} href
 */
function idOf(href) {
  const h = String(href || "");
  if (h.charAt(0) !== "#") return "";
  try { return decodeURIComponent(h.slice(1)); } catch (e) { return ""; }
}

/**
 * 낙타 표기 경계에 <wbr> 을 넣은 자식. 경계가 없으면 null
 * @param {string} text
 * @returns {Array<VNode | string> | null}
 */
export function breakCamel(text) {
  const parts = String(text).replace(CAMEL, "$1\u0000").split("\u0000");
  if (parts.length < 2) return null;
  return parts.flatMap((p, i) => (i === 0 ? [p] : [{ tag: "wbr", key: `w${i}` }, p]));
}

/**
 * build 입력을 고른다: id 와 이름이 있는 항목만, level 은 2 또는 그보다 큰 수
 * @param {unknown} list
 * @returns {TocItem[]}
 */
function cleanItems(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map(it => /** @type {Record<string, unknown>} */ (it && typeof it === "object" ? it : {}))
    .map(it => ({ id: String(it.id || ""), label: String(it.label || "").trim(), level: Number(it.level) || 2 }))
    .filter(it => it.id && it.label);
}

/** @param {MachineInit} init */
function createToc(init) {
  const listId = (init.ids && init.ids.list) || idFor(init, "list");
  /** @param {unknown} v */
  const num = v => (typeof v === "number" && !isNaN(v) ? v : null);
  /** @param {Record<string, unknown>} it @returns {TocLink} */
  const toLink = it => ({ key: String(it.key), id: idOf(it.href), text: String(it.text || ""), plain: !it.elements });
  /** @param {Record<string, unknown>} it @returns {TocTarget} */
  const toTarget = it => ({ key: String(it.key), id: String(it.id || "") });

  /** @type {TocState} */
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

  /** @param {TocState} s */
  const folded = s => s.cssFolded || s.mediaFolded;
  /** @returns {Effect} */
  const measureTargets = () => ({ type: "measure", target: ref("target"), css: ["scroll-margin-top"], then: { type: "targets" } });

  /**
   * 스크롤 상자를 지켜본다. 걸 때 지금 상태를 한 번 보내 준다
   * @param {TocState} s
   * @returns {Effect}
   */
  const watchScroll = s => (s.target
    ? { type: "observe", id: "scroll", on: "scroll", target: ref("scroller"), orWindow: ref("root"), then: { type: "scroll" } }
    : { type: "observe", id: "scroll", on: "scroll", target: ref("root"), scroller: "nearest", then: { type: "scroll" } });

  /** @param {TocState} s @param {Effect[]} fx */
  function watch(s, fx) {
    fx.push(watchScroll(s));
    fx.push({ type: "observe", id: "size", on: "resize", target: ref("root"), viewport: true, then: { type: "resized" } });
    if (s.fold && s.fold > 0) fx.push({ type: "observe", id: "media", on: "media", target: ref("root"), query: `(max-width: ${s.fold - 0.02}px)`, then: { type: "media" } });
    else fx.push({ type: "unobserve", id: "media" });
    fx.push({ type: "measure", target: ref("root"), css: ["--_folded"], then: { type: "fold-css" } });
    return s;
  }

  /** @param {TocState} s @param {TocState} next */
  function setFold(s, next) {
    const was = folded(s), now = folded(next);
    if (was === now) return next;
    return now ? next : { ...next, open: false };
  }

  /**
   * 지난 절을 고른다(재어 온 절들의 자리로)
   * @param {TocState} s @param {Measure[]} boxes @param {Effect[]} fx
   * @returns {TocState}
   */
  function pick(s, boxes, fx) {
    const sc = s.scroll;
    if (!sc) return s;
    const top = sc.top || 0, view = sc.clientHeight;
    const fixed = s.offset !== null;
    const line = top + (fixed ? /** @type {number} */ (s.offset) : (sc.scrollPaddingTop || 0) + 8);
    const atEnd = sc.scrollTop > 0 && sc.scrollTop + view >= sc.scrollHeight - 2;
    /** @type {Map<string, { y: number, m: number }>} */
    const yById = new Map();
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
    if (at < 0) at = s.links.findIndex(l => yById.has(l.id));
    const key = at >= 0 ? s.links[at].key : null;
    if (key === s.current) return s;
    const link = s.links.find(l => l.key === key);
    if (key && !folded(s)) fx.push({ type: "scroll-into-view", target: ref("link", key), container: ref("root"), margin: 8 });
    fx.push(/** @satisfies {import("./contract").Emit<TableOfContentsEvents, "change">} */ ({ type: "emit", target: ref("root"), name: "cherrie-toc:change", detail: { link: key ? ref("link", key) : null, id: link ? link.id : null } }));
    return { ...s, current: key };
  }

  /**
   * 만든 목록으로 바꾼다. 링크·절은 항목에서 바로 안다(연결 층이 다시 읽어 오면 그 열쇠로 바뀐다)
   * @param {TocState} s @param {TocItem[]} items @param {Effect[]} fx
   * @returns {TocState}
   */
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

  /**
   * 링크 이름: 글자만 든 링크면 낙타 표기 경계에 <wbr>
   * @param {string} text
   * @returns {Array<VNode | string>}
   */
  const linkText = text => breakCamel(text) || [text];

  /**
   * 만든 목록의 VNode. level 3 이상은 바로 앞 첫 단계 항목 아래의 하위 목록(옛 listHtml 과 같은 꼴)
   * @param {TocState} s @param {TocItem[]} items @param {(e: MachineEvent) => void} send
   * @returns {VNode[]}
   */
  function listNodes(s, items, send) {
    /** @param {TocItem} it @param {number} i @returns {VNode} */
    const linkNode = (it, i) => {
      const l = s.links[i];
      const on = !!l && l.key === s.current;
      return {
        // 열쇠는 항목 순번: React 연결 층은 이 열쇠로 링크 부위 항목에 등록한다
        tag: "a", key: `b${i}`,
        attrs: { "data-cherrie-part": "link", href: `#${encodeURIComponent(it.id)}`, "aria-current": on ? "location" : null, "data-current": flag(on) },
        on: { click: () => send({ type: "link-click" }) },
        children: linkText(it.label)
      };
    };
    /** @type {Array<{ head: number, subs: number[] }>} */
    const groups = items.reduce((acc, it, i) => {
      const sub = it.level > 2 && i > 0 && acc.length > 0;
      return sub
        ? acc.map((g, gi) => (gi === acc.length - 1 ? { ...g, subs: [...g.subs, i] } : g))
        : [...acc, { head: i, subs: [] }];
    }, /** @type {Array<{ head: number, subs: number[] }>} */ ([]));
    return groups.map(g => ({
      tag: "li", key: `b${g.head}`,
      children: [
        linkNode(items[g.head], g.head),
        ...(g.subs.length ? [{
          tag: "ol", key: "sub", attrs: { "data-cherrie-part": "sublist" },
          children: g.subs.map(i => ({ tag: "li", key: `b${i}`, children: [linkNode(items[i], i)] }))
        }] : [])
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
          return { ...s, scroll: /** @type {ScrollState} */ (e.scroll) };
        case "targets":
          return pick(s, /** @type {Measure[]} */ (e.boxes) || [], fx);
        case "resized":
          fx.push({ type: "measure", target: ref("root"), css: ["--_folded"], then: { type: "fold-css" } });
          // 크기가 바뀌면 스크롤 상태(보이는 높이·끝 닿음)도 바뀐다. 지켜보기를 다시 걸어 지금 상태를 받고, 그 scroll 이 절을 다시 잰다
          fx.push(watchScroll(s));
          return s;
        case "fold-css": {
          const b = /** @type {Measure[]} */ (e.boxes)[0];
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
            type: "read-headings", target: ref("root"),
            ...(typeof e.root === "string" && e.root ? { within: { $part: "root", key: e.root } } : {}),
            ...(typeof e.selector === "string" && e.selector ? { selector: e.selector } : {}),
            then: { type: "build" }
          });
          return s;
        case "$label": {
          const label = String(e.label || "");
          if (label === s.label) return s;
          return { ...s, label, autoLabel: s.autoLabel && (!label || label === DEFAULT_LABEL) };
        }
        case "$items": {
          const list = /** @type {Array<Record<string, unknown>>} */ (e.items);
          // 문서가 바뀌었다(링크·절이 붙거나 빠짐): 다시 재어 고른다(옛 refresh)
          if (e.part === "link") { fx.push(measureTargets()); return { ...s, links: list.map(toLink) }; }
          if (e.part === "target") { fx.push(measureTargets()); return { ...s, targets: list.map(toTarget) }; }
          return s;
        }
        case "$options": {
          const o = /** @type {Record<string, unknown>} */ (e.options);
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
            "data-folded": flag(folded(s)), "data-open": flag(s.open),
            // 이름이 없으면 기본 이름. 작성자가 이름을 주면 속성을 건드리지 않는다(undefined)
            "aria-label": s.autoLabel ? DEFAULT_LABEL : undefined
          }, {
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
    /** @param {TocState} s @param {string} part @param {(e: MachineEvent) => void} send @param {string} [key] */
    children(s, part, send, key) {
      if (part === "list") return s.built ? listNodes(s, s.built, send) : undefined;
      if (part === "link") {
        // 마크업 링크: 글자만 들었고 낙타 표기 경계가 있을 때만 바꾼다(아이콘 등 요소가 든 링크는 그대로)
        const l = s.links.find(x => x.key === key);
        return l && l.plain ? breakCamel(l.text) || undefined : undefined;
      }
      if (part !== "toggle") return undefined;
      const cur = s.links.find(l => l.key === s.current);
      return [
        { tag: "span", key: "label", attrs: { "data-cherrie-part": "toggleLabel" }, children: [s.title || s.label || DEFAULT_LABEL] },
        { tag: "span", key: "current", attrs: { "data-cherrie-part": "toggleCurrent" }, children: cur ? [cur.text || ""] : [] },
        iconSlot("caret-down")
      ];
    },
    onConnect: send => { send({ type: "watch" }); return () => {}; },
    /** @param {(e: MachineEvent) => void} send @param {() => TocState} get */
    api: (send, get) => /** @satisfies {TableOfContentsApi} */ ({
      /** 링크·절을 다시 재고 지금 절을 고른다 */
      refresh: () => send({ type: "watch" }),
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      /**
       * 목록을 items 로 다시 그린다. level 3 은 바로 앞 level 2 아래의 하위 목록
       * @param {ReadonlyArray<TocItem>} items
       */
      build: items => send({ type: "build", items }),
      /**
       * root(요소 id, 없으면 문서) 안의 제목(기본 h2[id]·h3[id])으로 목록을 만든다. 이름은 data-toc-label, 없으면 제목 글자
       * (제목 자신을 가리키는 고리 링크·aria-hidden 은 뺀다). 효과를 바로 실행하는 층(바닐라)에서는 만든 항목 수를 돌려준다
       * @param {string} [root] @param {string} [selector]
       * @returns {number}
       */
      fromHeadings: (root, selector) => {
        send({ type: "from-headings", root, selector });
        const st = /** @type {TocState} */ (get());
        return st.built ? st.built.length : 0;
      }
    })
  });
}
