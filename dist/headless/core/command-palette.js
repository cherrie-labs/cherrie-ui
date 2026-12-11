/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/command-palette.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, privateShared, VISUALLY_HIDDEN } from "./machine.js";
import { DIALOG_PARTS, DIALOG_CONTROLS, dialogDef } from "./dialog.js";
import { navigate, hitNodes } from "./listbox.js";
import { josa } from "./text.js";
const PARTS = { root: DIALOG_PARTS.root, opener: DIALOG_PARTS.opener, closer: DIALOG_PARTS.closer, panel: DIALOG_PARTS.panel, input: { find: [{ role: ["combobox"] }, { native: "input" }], tag: "input" }, list: { find: [{ role: ["listbox"] }, { part: true }], tag: "div" }, crumb: { find: [{ part: true }], tag: "span" }, empty: { find: [{ part: true }], tag: "div" }, emptyTitle: { generate: { tag: "p", near: "empty", where: "prepend" } }, emptyText: { generate: { tag: "p", near: "emptyTitle", where: "after" } }, status: { find: [{ role: ["status"] }, { part: true }], generate: { tag: "div", near: "panel", where: "append" } } };
const withAttrs = (n, attrs) => ({ ...n, attrs: { ...n.attrs, ...attrs } });
const EVENT = "cherrie-command-palette";
const lc = (v) => String(v == null ? "" : v).toLowerCase();
function matches(it, q) {
  if (!q) return true;
  const kw = it.keywords;
  return `${lc(it.name)} ${lc(it.hint)} ${lc(Array.isArray(kw) ? kw.join(" ") : kw)}`.includes(q);
}
export const commandPalette = { name: "command-palette", parts: PARTS, options: { variant: { default: "dialog" }, open: { attr: "open", present: true }, listId: { part: "list", attr: "id" }, placeholder: { part: "input", attr: "placeholder", initial: true }, emptyTitle: { attr: "data-empty-title" }, emptyText: { attr: "data-empty-text" }, shortcut: { attr: "data-shortcut" } }, controls: DIALOG_CONTROLS, create: (init) => createCommandPalette(init) };
function createCommandPalette(init) {
  const holder = { machine: null };
  const d = dialogDef({ ...init, options: { ...init.options, variant: "dialog", alert: false } }, holder);
  const o = init.options;
  const listId = o.listId || idFor(init, "list");
  const selfId = idFor(init, "palette");
  const shared = init.shared || privateShared();
  const palettes = shared("cherrie:command-palettes", () => []);
  const str = (v) => typeof v === "string" ? v : null;
  const initial = { ...d.initial, items: [], levels: [], query: "", active: -1, basePlaceholder: String(o.placeholder ?? ""), emptyTitle: str(o.emptyTitle), emptyText: str(o.emptyText), shortcut: str(o.shortcut) };
  function view(s) {
    const q = lc(s.query.trim());
    const top = s.levels[s.levels.length - 1];
    const shown = (top ? top.children || [] : s.items).filter((it) => matches(it, q));
    const groups = [];
    const byName = /* @__PURE__ */ new Map();
    shown.forEach((it) => {
      const g = it.group || "";
      if (!byName.has(g)) {
        byName.set(g, { label: g, list: [] });
        groups.push(byName.get(g));
      }
      byName.get(g).list.push(it);
    });
    const rows = groups.flatMap((g) => g.list);
    return { q, groups, rows };
  }
  const rowId = (i) => `${listId}-o${i}`;
  const fresh = (s) => ({ ...s, active: view(s).rows.length ? 0 : -1 });
  function emptyCopy(s) {
    const q = s.query.trim();
    const title = s.emptyTitle != null ? s.emptyTitle.split("{q}").join(q) : q ? `「${q}」${josa(q, "과/와")} 맞는 결과가 없습니다` : "맞는 결과가 없습니다";
    const text = s.emptyText != null ? s.emptyText.split("{q}").join(q) : "검색어를 바꿔 보세요.";
    return { title, text };
  }
  function run(s, it, fx) {
    if (it.children && it.children.length) return fresh({ ...s, levels: [...s.levels, it], query: "" });
    fx.push({ type: "emit", target: ref("root"), name: `${EVENT}:run`, detail: { id: it.id, item: it } });
    return transition(s, { type: "close" }, fx);
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "set-items": {
        const next = { ...s, items: Array.isArray(e.items) ? e.items : [] };
        return s.status === "open" ? fresh(next) : next;
      }
      case "query":
        return fresh({ ...s, query: String(e.value ?? "") });
      case "key": {
        const rows = view(s).rows;
        if (e.key === "Enter") return rows[s.active] ? run(s, rows[s.active], fx) : s;
        if (e.key === "Backspace") return fresh({ ...s, levels: s.levels.slice(0, -1), query: "" });
        const n = navigate(e.key, s.active, rows.length, { wrap: true });
        if (n === null) return s;
        fx.push({ type: "scroll-into-view", target: ref("list", rowId(n)), container: ref("list") });
        return { ...s, active: n };
      }
      case "row-click": {
        const it = view(s).rows[e.row];
        return it ? run(s, it, fx) : s;
      }
      case "row-hover":
        return e.row === s.active ? s : { ...s, active: e.row };
      case "toggle":
        if (s.status === "open") return transition(s, { type: "close" }, fx);
        return s.status === "closed" ? transition(s, { type: "open" }, fx) : s;
      case "bind":
        if (s.shortcut === "off") return s;
        fx.push({ type: "listen", id: "shortcut", target: ref("root"), on: "document", events: ["keydown"], key: { key: "k", mod: true }, prevent: true, frames: true, then: { type: "shortcut" } });
        return s;
      case "shortcut": {
        const first = palettes.find((p) => !p.off());
        return first && first.id === selfId ? transition(s, { type: "toggle" }, fx) : s;
      }
      case "$options": {
        const op = e.options;
        const base = s.levels.length ? s.basePlaceholder : String(op.placeholder ?? s.basePlaceholder);
        const next = { ...s, basePlaceholder: base, emptyTitle: str(op.emptyTitle), emptyText: str(op.emptyText), shortcut: str(op.shortcut) };
        return withDialog(next, { ...e, options: { ...op, alert: false } }, fx);
      }
      default:
        return withDialog(s, e, fx);
    }
  }
  function withDialog(s, e, fx) {
    const n = d.transition(s, e, fx);
    if (n === s) return s;
    return s.status !== "open" && n.status === "open" ? fresh({ ...n, levels: [], query: "" }) : n;
  }
  function props(s, part, key, send) {
    switch (part) {
      case "input": {
        const rows = view(s).rows;
        const top = s.levels[s.levels.length - 1];
        return bundle({ role: "combobox", "aria-controls": listId, "aria-autocomplete": "list", "aria-expanded": ariaBool(s.status === "open"), "aria-activedescendant": rows[s.active] ? rowId(s.active) : null, autocomplete: "off", spellcheck: "false", placeholder: top ? top.placeholder || `${top.name} 안에서 검색` : s.basePlaceholder || void 0, value: s.query }, { input: (ev, info) => send({ type: "query", value: info.value }), keydown: (ev, info) => {
          if (ev.isComposing) return;
          const k = ev.key;
          const handled = k === "ArrowDown" || k === "ArrowUp" || k === "Enter" || k === "Backspace" && String(info.value ?? "") === "" && s.levels.length > 0;
          if (!handled) return;
          ev.preventDefault();
          send({ type: "key", key: k });
        } });
      }
      case "list":
        return bundle({ id: listId, role: "listbox" }, { mousedown: (ev) => ev.preventDefault() });
      case "crumb":
        return bundle({ hidden: !s.levels.length });
      case "empty":
        return bundle({ hidden: view(s).rows.length > 0 });
      case "emptyTitle":
        return view(s).rows.length ? null : bundle({ "data-cherrie-part": "emptyTitle" });
      case "emptyText":
        return view(s).rows.length || !emptyCopy(s).text ? null : bundle({ "data-cherrie-part": "emptyText" });
      case "status":
        return bundle({ role: "status", "data-cherrie-part": "status" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return d.props(s, part, key, send);
    }
  }
  function children(s, part, send) {
    if (part === "crumb") return [s.levels.map((l) => l.name).join(" › ")];
    if (part === "emptyTitle") return [emptyCopy(s).title];
    if (part === "emptyText") return [emptyCopy(s).text];
    if (part === "status") {
      const n = view(s).rows.length;
      if (n) return [`결과 ${n}개`];
      const c = emptyCopy(s);
      return [c.text ? `${c.title}. ${c.text}` : c.title];
    }
    if (part !== "list") return d.children(s, part, send);
    const v = view(s);
    let i = 0;
    return v.groups.map((g, gi) => {
      const gid = `${listId}-g${gi}`;
      const kids = g.label ? [{ tag: "div", key: "label", attrs: { id: gid, role: "presentation", "data-cherrie-part": "group-label" }, children: [g.label] }] : [];
      g.list.forEach((it) => {
        kids.push(rowNode(it, i++, s, v.q, send));
      });
      return { tag: "div", key: `g:${g.label}`, attrs: { role: "group", "aria-labelledby": g.label ? gid : null, "data-cherrie-part": "group" }, children: kids };
    });
  }
  function rowNode(it, i, s, q, send) {
    const kids = [];
    if (it.icon) kids.push(withAttrs(iconSlot(it.icon), { "data-cherrie-part": "item-icon" }));
    const text = [{ tag: "span", key: "name", attrs: { "data-cherrie-part": "item-name" }, children: hitNodes(String(it.name), q, "mark") }];
    if (it.hint) text.push({ tag: "span", key: "hint", attrs: { "data-cherrie-part": "item-hint" }, children: [it.hint] });
    kids.push({ tag: "span", key: "text", attrs: { "data-cherrie-part": "item-text" }, children: text });
    if (it.kbd) {
      const keys = Array.isArray(it.kbd) ? it.kbd : String(it.kbd).split(" ");
      kids.push({ tag: "span", key: "keys", attrs: { "data-cherrie-part": "item-keys" }, children: keys.map((k, n) => ({ tag: "kbd", key: `k${n}`, attrs: { "data-cherrie-part": "kbd" }, children: [k] })) });
    }
    if (it.children && it.children.length) kids.push(withAttrs(iconSlot("caret-right"), { "data-cherrie-part": "item-next" }));
    const on = i === s.active;
    return { tag: "div", key: `o:${it.id ?? i}`, attrs: { id: rowId(i), role: "option", "data-cherrie-part": "item", "aria-selected": ariaBool(on), "data-highlighted": flag(on) }, on: { click: () => send({ type: "row-click", row: i }), pointermove: () => {
      if (i !== s.active) send({ type: "row-hover", row: i });
    } }, children: kids };
  }
  holder.machine = createMachine({ ...d, initial, transition, props, children, controls: DIALOG_CONTROLS, after: (prev, next, send) => {
    if (d.after) d.after(prev, next, send);
    if (prev.status === "open" || next.status !== "open") return;
    palettes.filter((p) => p.id !== selfId && p.isOpen()).forEach((p) => p.close());
  }, api: (send) => ({ open: () => send({ type: "open" }), close: () => send({ type: "close" }), toggle: () => send({ type: "toggle" }), setItems: (items) => send({ type: "set-items", items }) }), onConnect: (send, get) => {
    const me = { id: selfId, off: () => get().shortcut === "off", isOpen: () => get().status === "open", close: () => send({ type: "close" }) };
    palettes.push(me);
    send({ type: "bind" });
    return () => {
      const i = palettes.indexOf(me);
      if (i >= 0) palettes.splice(i, 1);
    };
  } });
  return holder.machine;
}
