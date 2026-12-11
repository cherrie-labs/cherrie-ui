/* Sidebar·MobileNav — 탐색 막대의 고르기와 하위 목록 접기. DOM 을 모른다.
   항목은 뿌리 안의 링크(a[href])다. 지금 쪽은 마크업의 aria-current 가 원천이다(라우터가 건다). 같은 뜻의 data-current 를 함께 낸다.
   뿌리에 data-select 가 있으면(시연용) 누른 항목이 지금 쪽이 되고(aria-current="page", 나머지는 지운다) cherrie-<이름>:select(detail.item)를 낸다.
   하위 목록: aria-controls·aria-expanded 를 단 단추가 가리키는 목록을 접고 편다(aria-expanded + data-expanded, 목록의 hidden).
   다른 부품의 여는 단추(data-cherrie 가 달린 메뉴 단추 등)는 하위 목록 단추로 보지 않는다.
   MobileNav 아래 탭 막대는 같은 규칙이다(하위 목록이 없다).
   맞추기: 뿌리에 data-cherrie-sync="<이름>" 이 있으면 같은 이름의 막대끼리(AppShell 의 데스크톱 사이드바와 서랍 속 사이드바)
   고른 항목을 순번으로 맞춘다. 통로는 공유 저장소(MachineInit.shared)의 "cherrie:nav-sync:<이름>" 이다. 받은 쪽은 알림을 내지 않는다.
   사이드바는 이름이 없어도 앱 틀(data-cherrie="app-shell") 안에 있으면 그 틀의 id(없으면 "app-shell")를 이름으로 쓴다.
   옛 app-shell.js 가 틀 안의 사이드바끼리 맞추던 범위와 같아서, 옛 마크업에 아무것도 더하지 않아도 된다. */

import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createChannel } from "./channel.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */

/**
 * @typedef {import("./contract").ItemData} ItemData
 * @typedef {import("./contract").Effect} Effect
 * @typedef {{ key: string, current: string | null }} NavItem
 * @typedef {{ key: string, controls: string, expanded: boolean }} Expander
 * @typedef {{ items: NavItem[], toggles: Expander[], subs: Array<{ key: string, id: string }>, select: boolean, picked: { index: number } | null }} NavState
 */

const SHELL = '[data-cherrie~="app-shell"]';

/**
 * 명령형 API. Sidebar 와 MobileNav 가 같은 기계를 쓴다
 * @typedef {{
 *   toggle: (id: string, open?: boolean) => void,
 *   select: (index: number) => void,
 * }} SidebarApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail. MobileNav 도 같은 사건을 자기 이름으로 낸다
 * @typedef {{ select: { item: Element | null } }} SidebarEvents
 */

/**
 * @param {string} name
 * @param {string} tag 뿌리 태그
 * @param {boolean} [inShell] 앱 틀 안이면 이름 없이도 틀 단위로 맞춘다(사이드바)
 * @returns {import("./contract").ComponentSpec<SidebarApi, SidebarEvents>}
 */
function makeNavSpec(name, tag, inShell) {
  /** @type {import("./contract").ComponentSpec<SidebarApi, SidebarEvents>} */
  const spec = {
    name,
    parts: {
      root: { find: [{ self: true }], tag },
      item: { find: [{ native: "a[href]" }], many: true, tag: "a", read: { current: { attr: "aria-current", exclusive: true } } },
      /** 하위 목록을 여닫는 단추 */
      toggle: {
        find: [{ native: "[aria-controls][aria-expanded]:not([data-cherrie])" }], many: true, tag: "button",
        read: { controls: { attr: "aria-controls" }, expanded: { attr: "aria-expanded", equals: "true" } }
      },
      /** 하위 목록(단추의 aria-controls 가 가리키는 요소) */
      sub: { find: [{ idref: "aria-controls", from: "toggle" }], many: true, tag: "ul", read: { id: { attr: "id" } } }
    },
    options: {
      select: { attr: "data-select", present: true },
      /** 같은 이름의 막대끼리 고른 항목을 맞춘다(붙을 때 한 번 읽는다) */
      sync: inShell
        ? { any: [{ attr: "data-cherrie-sync" }, { ancestor: SHELL, attr: "id" }, { ancestor: SHELL, attr: "data-cherrie" }] }
        : { attr: "data-cherrie-sync" }
    },
    create: init => createNav(init)
  };
  return spec;
}

export const sidebar = makeNavSpec("sidebar", "nav", true);
export const mobileNav = makeNavSpec("mobile-nav", "nav");

/** @param {MachineInit} init */
function createNav(init) {
  /** @param {ItemData} it @returns {NavItem} */
  const toItem = it => ({ key: it.key, current: /** @type {string} */ (it.current) || null });
  /** @param {ItemData} it @returns {Expander} */
  const toToggle = it => ({ key: it.key, controls: String(it.controls || ""), expanded: !!it.expanded });

  /* 단추와 하위 목록의 짝: 단추의 aria-controls 가 가리키는 id 의 목록 → 없으면 같은 순번의 목록.
     마크업에 id·aria-controls 가 없으면(요소를 그리는 연결 층에서 손으로 잇지 않았을 때) 코어가 지어 적는다. 마크업이 가진 것은 건드리지 않는다 */
  const subBase = idFor(init, "sub");
  /** 작성자가 준 값만 남긴다. 코어가 지어 적은 id 는 연결 층이 문서에서 다시 읽어 오므로 앞머리로 알아보고 준 것으로 치지 않는다 @param {string} v */
  const authored = v => (v && !v.startsWith(`${subBase}-`) ? v : "");
  /** @param {{ key: string, id: string }} sub */
  const subId = sub => authored(sub.id) || `${subBase}-${String(sub.key).replace(/[^A-Za-z0-9_-]/g, "")}`;
  /** @param {NavState} s @param {Expander} t */
  const subOf = (s, t) => {
    const controls = authored(t.controls);
    if (controls) return s.subs.find(x => subId(x) === controls) || null;
    return s.subs[s.toggles.indexOf(t)] || null;
  };

  /** @type {NavState} */
  const initial = {
    items: (init.items.item || []).map(toItem),
    toggles: (init.items.toggle || []).map(toToggle),
    subs: (init.items.sub || []).map(it => ({ key: it.key, id: /** @type {string} */ (it.id) || "" })),
    select: !!init.options.select,
    picked: null
  };
  const syncName = typeof init.options.sync === "string" && init.options.sync ? init.options.sync : "";
  const channel = syncName && init.shared ? init.shared(`cherrie:nav-sync:${syncName}`, createChannel) : null;
  /** 통로에서 제 알림을 가릴 표 */
  const me = {};

  /** 고르기: 이 항목만 aria-current="page"
   * @param {NavState} s @param {string} key @param {Effect[]} fx @returns {NavState} */
  function select(s, key, fx) {
    if (!s.items.some(it => it.key === key)) return s;
    fx.push(/** @satisfies {import("./contract").Emit<SidebarEvents, "select">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:select`, detail: { item: ref("item", key) } }));
    return { ...mark(s, key), picked: { index: s.items.findIndex(it => it.key === key) } };
  }

  /** 이 항목만 aria-current="page"(알림 없이)
   * @param {NavState} s @param {string} key @returns {NavState} */
  function mark(s, key) {
    return { ...s, items: s.items.map(it => ({ ...it, current: it.key === key ? "page" : null })) };
  }

  /** @param {NavState} s @param {(t: Expander) => boolean} match @param {boolean} [open] @returns {NavState} */
  function toggle(s, match, open) {
    let hit = false;
    const toggles = s.toggles.map(t => {
      if (!match(t)) return t;
      hit = true;
      const next = typeof open === "boolean" ? open : !t.expanded;
      return next === t.expanded ? t : { ...t, expanded: next };
    });
    return hit ? { ...s, toggles } : s;
  }

  return createMachine({
    initial,
    transition(s, e, fx) {
      switch (e.type) {
        case "item-click":
          return s.select ? select(s, /** @type {string} */ (e.key), fx) : s;
        case "select": {
          const it = typeof e.index === "number" ? s.items[e.index] : null;
          return it ? select(s, it.key, fx) : s;
        }
        case "synced": {
          // 같은 이름의 다른 막대가 골랐다. 같은 순번의 항목이 있으면 그 항목만 지금 쪽으로 둔다
          const it = s.items[/** @type {number} */ (e.index)];
          return it && it.current !== "page" ? mark(s, it.key) : s;
        }
        case "toggle-click":
          return toggle(s, t => t.key === e.key);
        case "toggle":
          return toggle(s, t => { const sub = subOf(s, t); return t.controls === e.id || (!!sub && subId(sub) === e.id); }, typeof e.open === "boolean" ? e.open : undefined);
        case "$items": {
          const list = /** @type {ItemData[]} */ (e.items);
          // 마크업이 원천이다: 라우터·앱이 바꾼 aria-current, 앱이 바꾼 aria-expanded 를 그대로 받는다
          if (e.part === "item") return { ...s, items: list.map(toItem) };
          if (e.part === "toggle") return { ...s, toggles: list.map(toToggle) };
          if (e.part === "sub") return { ...s, subs: list.map(it => ({ key: it.key, id: String(it.id || "") })) };
          return s;
        }
        case "$options":
          return { ...s, select: !!(/** @type {Record<string, unknown>} */ (e.options).select) };
        default:
          return s;
      }
    },
    props(s, part, key, send) {
      switch (part) {
        case "item": {
          const it = s.items.find(x => x.key === key);
          if (!it) return bundle();
          return bundle({ "aria-current": it.current, "data-current": flag(!!it.current) }, {
            click: ev => {
              if (!s.select) return;
              ev.preventDefault();
              send({ type: "item-click", key: it.key });
            }
          });
        }
        case "toggle": {
          const t = s.toggles.find(x => x.key === key);
          if (!t) return bundle();
          const mine = subOf(s, t);
          return bundle({
            "aria-controls": !authored(t.controls) && mine ? subId(mine) : undefined,
            "aria-expanded": ariaBool(t.expanded), "data-expanded": flag(t.expanded)
          }, {
            click: () => send({ type: "toggle-click", key: t.key })
          });
        }
        case "sub": {
          const sub = s.subs.find(x => x.key === key);
          const t = sub && s.toggles.find(x => subOf(s, x) === sub);
          return sub && t ? bundle({ id: authored(sub.id) ? undefined : subId(sub), hidden: !t.expanded }) : bundle();
        }
        default:
          return bundle();
      }
    },
    // 고른 순번을 같은 이름의 막대에 알린다(전이는 순수하므로 여기서). 받기는 붙을 때 구독한다
    after(prev, next) {
      if (channel && next.picked !== prev.picked && next.picked) channel.publish(next.picked.index, me);
    },
    onConnect(send) {
      if (!channel) return () => {};
      return channel.subscribe((/** @type {unknown} */ index, /** @type {unknown} */ from) => { if (from !== me) send({ type: "synced", index }); });
    },
    /** @param {(e: import("./contract").MachineEvent) => void} send */
    api: send => /** @satisfies {SidebarApi} */ ({
      /** 하위 목록 여닫기: 목록 id, 정한 값(없으면 뒤집기) */
      toggle: (/** @type {string} */ id, /** @type {boolean | undefined} */ open) => send({ type: "toggle", id, open }),
      /** 순번(0부터)의 항목을 고른다 */
      select: (/** @type {number} */ index) => send({ type: "select", index })
    })
  });
}
