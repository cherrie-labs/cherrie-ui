/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/sidebar.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createChannel } from "./channel.js";
const SHELL = '[data-cherrie~="app-shell"]';
function makeNavSpec(name, tag, inShell) {
  const spec = { name, parts: { root: { find: [{ self: true }], tag }, item: { find: [{ native: "a[href]" }], many: true, tag: "a", read: { current: { attr: "aria-current", exclusive: true } } }, toggle: { find: [{ native: "[aria-controls][aria-expanded]:not([data-cherrie])" }], many: true, tag: "button", read: { controls: { attr: "aria-controls" }, expanded: { attr: "aria-expanded", equals: "true" } } }, sub: { find: [{ idref: "aria-controls", from: "toggle" }], many: true, tag: "ul", read: { id: { attr: "id" } } } }, options: { select: { attr: "data-select", present: true }, sync: inShell ? { any: [{ attr: "data-cherrie-sync" }, { ancestor: SHELL, attr: "id" }, { ancestor: SHELL, attr: "data-cherrie" }] } : { attr: "data-cherrie-sync" } }, create: (init) => createNav(init) };
  return spec;
}
export const sidebar = makeNavSpec("sidebar", "nav", true);
export const mobileNav = makeNavSpec("mobile-nav", "nav");
function createNav(init) {
  const toItem = (it) => ({ key: it.key, current: it.current || null });
  const toToggle = (it) => ({ key: it.key, controls: String(it.controls || ""), expanded: !!it.expanded });
  const subBase = idFor(init, "sub");
  const authored = (v) => v && !v.startsWith(`${subBase}-`) ? v : "";
  const subId = (sub) => authored(sub.id) || `${subBase}-${String(sub.key).replace(/[^A-Za-z0-9_-]/g, "")}`;
  const subOf = (s, t) => {
    const controls = authored(t.controls);
    if (controls) return s.subs.find((x) => subId(x) === controls) || null;
    return s.subs[s.toggles.indexOf(t)] || null;
  };
  const initial = { items: (init.items.item || []).map(toItem), toggles: (init.items.toggle || []).map(toToggle), subs: (init.items.sub || []).map((it) => ({ key: it.key, id: it.id || "" })), select: !!init.options.select, picked: null };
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
  return createMachine({ initial, transition(s, e, fx) {
    switch (e.type) {
      case "item-click":
        return s.select ? select(s, e.key, fx) : s;
      case "select": {
        const it = typeof e.index === "number" ? s.items[e.index] : null;
        return it ? select(s, it.key, fx) : s;
      }
      case "synced": {
        const it = s.items[e.index];
        return it && it.current !== "page" ? mark(s, it.key) : s;
      }
      case "toggle-click":
        return toggle(s, (t) => t.key === e.key);
      case "toggle":
        return toggle(s, (t) => {
          const sub = subOf(s, t);
          return t.controls === e.id || !!sub && subId(sub) === e.id;
        }, typeof e.open === "boolean" ? e.open : void 0);
      case "$items": {
        const list = e.items;
        if (e.part === "item") return { ...s, items: list.map(toItem) };
        if (e.part === "toggle") return { ...s, toggles: list.map(toToggle) };
        if (e.part === "sub") return { ...s, subs: list.map((it) => ({ key: it.key, id: String(it.id || "") })) };
        return s;
      }
      case "$options":
        return { ...s, select: !!e.options.select };
      default:
        return s;
    }
  }, props(s, part, key, send) {
    switch (part) {
      case "item": {
        const it = s.items.find((x) => x.key === key);
        if (!it) return bundle();
        return bundle({ "aria-current": it.current, "data-current": flag(!!it.current) }, { click: (ev) => {
          if (!s.select) return;
          ev.preventDefault();
          send({ type: "item-click", key: it.key });
        } });
      }
      case "toggle": {
        const t = s.toggles.find((x) => x.key === key);
        if (!t) return bundle();
        const mine = subOf(s, t);
        return bundle({ "aria-controls": !authored(t.controls) && mine ? subId(mine) : void 0, "aria-expanded": ariaBool(t.expanded), "data-expanded": flag(t.expanded) }, { click: () => send({ type: "toggle-click", key: t.key }) });
      }
      case "sub": {
        const sub = s.subs.find((x) => x.key === key);
        const t = sub && s.toggles.find((x) => subOf(s, x) === sub);
        return sub && t ? bundle({ id: authored(sub.id) ? void 0 : subId(sub), hidden: !t.expanded }) : bundle();
      }
      default:
        return bundle();
    }
  }, after(prev, next) {
    if (channel && next.picked !== prev.picked && next.picked) channel.publish(next.picked.index, me);
  }, onConnect(send) {
    if (!channel) return () => {
    };
    return channel.subscribe((index, from) => {
      if (from !== me) send({ type: "synced", index });
    });
  }, api: (send) => ({ toggle: (id, open) => send({ type: "toggle", id, open }), select: (index) => send({ type: "select", index }) }) });
}
