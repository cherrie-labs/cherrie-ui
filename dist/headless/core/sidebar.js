/* 생성물 — 고치지 않는다. 원천: src/headless/core/sidebar.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { createChannel } from "./channel.js";
const SHELL = '[data-cherrie~="app-shell"]';
function makeNavSpec(name, tag, inShell) {
  const spec = {
    name,
    parts: {
      root: { find: [{ self: true }], tag },
      item: { find: [{ native: "a[href]" }], many: true, tag: "a", read: { current: { attr: "aria-current", exclusive: true } } },
      /** 하위 목록을 여닫는 단추 */
      toggle: {
        find: [{ native: "[aria-controls][aria-expanded]:not([data-cherrie])" }],
        many: true,
        tag: "button",
        read: { controls: { attr: "aria-controls" }, expanded: { attr: "aria-expanded", equals: "true" } }
      },
      /** 하위 목록(단추의 aria-controls 가 가리키는 요소) */
      sub: { find: [{ idref: "aria-controls", from: "toggle" }], many: true, tag: "ul", read: { id: { attr: "id" } } }
    },
    options: {
      select: { attr: "data-select", present: true },
      /** 같은 이름의 막대끼리 고른 항목을 맞춘다(붙을 때 한 번 읽는다) */
      sync: inShell ? { any: [{ attr: "data-cherrie-sync" }, { ancestor: SHELL, attr: "id" }, { ancestor: SHELL, attr: "data-cherrie" }] } : { attr: "data-cherrie-sync" }
    },
    create: (init) => createNav(init)
  };
  return spec;
}
export const sidebar = makeNavSpec("sidebar", "nav", true);
export const mobileNav = makeNavSpec("mobile-nav", "nav");
function createNav(init) {
  const toItem = (it) => ({ key: it.key, current: (
    /** @type {string} */
    it.current || null
  ) });
  const toToggle = (it) => ({ key: it.key, controls: String(it.controls || ""), expanded: !!it.expanded });
  const initial = {
    items: (init.items.item || []).map(toItem),
    toggles: (init.items.toggle || []).map(toToggle),
    subs: (init.items.sub || []).map((it) => ({ key: it.key, id: (
      /** @type {string} */
      it.id || ""
    ) })),
    select: !!init.options.select,
    picked: null
  };
  const syncName = typeof init.options.sync === "string" && init.options.sync ? init.options.sync : "";
  const channel = syncName && init.shared ? init.shared(`cherrie:nav-sync:${syncName}`, createChannel) : null;
  const me = {};
  function select(s, key, fx) {
    if (!s.items.some((it) => it.key === key)) return s;
    fx.push({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:select`, detail: { item: ref("item", key) } });
    return { ...mark(s, key), picked: { index: s.items.findIndex((it) => it.key === key) } };
  }
  function mark(s, key) {
    return { ...s, items: s.items.map((it) => ({ ...it, current: it.key === key ? "page" : null })) };
  }
  function toggle(s, match, open) {
    let hit = false;
    const toggles = s.toggles.map((t) => {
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
          return s.select ? select(
            s,
            /** @type {string} */
            e.key,
            fx
          ) : s;
        case "select": {
          const it = typeof e.index === "number" ? s.items[e.index] : null;
          return it ? select(s, it.key, fx) : s;
        }
        case "synced": {
          const it = s.items[
            /** @type {number} */
            e.index
          ];
          return it && it.current !== "page" ? mark(s, it.key) : s;
        }
        case "toggle-click":
          return toggle(s, (t) => t.key === e.key);
        case "toggle":
          return toggle(s, (t) => t.controls === e.id, typeof e.open === "boolean" ? e.open : void 0);
        case "$items": {
          const list = (
            /** @type {ItemData[]} */
            e.items
          );
          if (e.part === "item") return { ...s, items: list.map(toItem) };
          if (e.part === "toggle") return { ...s, toggles: list.map(toToggle) };
          if (e.part === "sub") return { ...s, subs: list.map((it) => ({ key: it.key, id: String(it.id || "") })) };
          return s;
        }
        case "$options":
          return { ...s, select: !!/** @type {Record<string, unknown>} */
          e.options.select };
        default:
          return s;
      }
    },
    props(s, part, key, send) {
      switch (part) {
        case "item": {
          const it = s.items.find((x) => x.key === key);
          if (!it) return bundle();
          return bundle({ "aria-current": it.current, "data-current": flag(!!it.current) }, {
            click: (ev) => {
              if (!s.select) return;
              ev.preventDefault();
              send({ type: "item-click", key: it.key });
            }
          });
        }
        case "toggle": {
          const t = s.toggles.find((x) => x.key === key);
          if (!t) return bundle();
          return bundle({ "aria-expanded": ariaBool(t.expanded), "data-expanded": flag(t.expanded) }, {
            click: () => send({ type: "toggle-click", key: t.key })
          });
        }
        case "sub": {
          const sub = s.subs.find((x) => x.key === key);
          const t = sub && s.toggles.find((x) => x.controls === sub.id);
          return t ? bundle({ hidden: !t.expanded }) : bundle();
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
      if (!channel) return () => {
      };
      return channel.subscribe((index, from) => {
        if (from !== me) send({ type: "synced", index });
      });
    },
    api: (send) => ({
      /** 하위 목록 여닫기: 목록 id, 정한 값(없으면 뒤집기) */
      toggle: (id, open) => send({ type: "toggle", id, open }),
      /** 순번(0부터)의 항목을 고른다 */
      select: (index) => send({ type: "select", index })
    })
  });
}
