/* CommandPalette — ⌘K / Ctrl+K 로 여는 검색 대화상자. DOM 을 모른다.
   뿌리는 <dialog> 다. 열고 닫기·첫 초점·Esc·바깥 누르기는 Dialog 코어(dialogDef)를 그대로 쓴다.
   그 위에 검색 칸(role=combobox)과 목록(role=listbox)을 더한다. 항목은 앱이 setItems(목록) 으로 준다:
     { id, name, group?, hint?, icon?, kbd?(「G H」 또는 [키…]), keywords?, children?(하위 단계), placeholder? }
   ↑↓ 는 감아 돌고, Enter·누르기는 실행(하위 단계가 있으면 그 단계로), 빈 칸의 Backspace 는 한 단계 위로.
   실행하면 cherrie-command-palette:run(detail { id, item })을 내고 닫는다. 열고 닫을 때 cherrie-command-palette:open·close.
   자리 글은 검색 칸의 네이티브 placeholder 다. 단계 안에서는 코어가 「… 안에서 검색」으로 바꾸고, 맨 위로 오면 처음 값으로 되돌린다.
   ⌘K / Ctrl+K: 문서의 keydown 을 듣는다(listen 효과). 초점이 쪽 안 iframe 에 있으면 그 문서가 넘긴 ⌘K 메시지도 받는다(frames). 팔레트가 여럿이면 붙은 차례로 첫째(data-shortcut="off" 는 뺀다)만 연다·닫는다.
   한 번에 하나만 열린다: 하나가 열리면 열려 있던 다른 팔레트를 닫는다(연결 층이 준 공유 저장소 MachineInit.shared 의 기록으로 서로 안다). */

import { createMachine, flag, ariaBool, ref, bundle, iconSlot, idFor, privateShared, VISUALLY_HIDDEN } from "./machine.js";
import { DIALOG_PARTS, DIALOG_CONTROLS, dialogDef } from "./dialog.js";
import { navigate, hitNodes } from "./listbox.js";
import { josa } from "./text.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").PartSpec} PartSpec */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {(e: MachineEvent) => void} Send */
/**
 * @typedef {{ id?: string, name: string, group?: string, hint?: string, icon?: string, kbd?: string | string[],
 *   keywords?: string | string[], children?: CommandItem[], placeholder?: string }} CommandItem
 * @typedef {import("./dialog.js").DialogState & {
 *   items: CommandItem[], levels: CommandItem[], query: string, active: number,
 *   basePlaceholder: string, emptyTitle: string | null, emptyText: string | null, shortcut: string | null
 * }} PaletteState
 */

/** @type {Record<string, PartSpec>} */
const PARTS = {
  root: /** @type {PartSpec} */ (DIALOG_PARTS.root),
  opener: /** @type {PartSpec} */ (DIALOG_PARTS.opener),
  closer: /** @type {PartSpec} */ (DIALOG_PARTS.closer),
  /** 상자. 찾지 못하면 뿌리를 상자로 본다 */
  panel: /** @type {PartSpec} */ (DIALOG_PARTS.panel),
  /** 검색 칸 */
  input: { find: [{ role: ["combobox"] }, { native: "input" }], tag: "input" },
  /** 결과 목록. 안은 코어가 그린다 */
  list: { find: [{ role: ["listbox"] }, { part: true }], tag: "div" },
  /** 단계 경로(「테마 바꾸기 › …」) */
  crumb: { find: [{ part: true }], tag: "span" },
  /** 빈 상태 상자. 작성자가 안에 둔 단추(빈 상태 동작)는 그대로 둔다 */
  empty: { find: [{ part: true }], tag: "div" },
  /** 빈 상태의 제목·설명(연결 층이 만든다) */
  emptyTitle: { generate: { tag: "p", near: "empty", where: "prepend" } },
  emptyText: { generate: { tag: "p", near: "emptyTitle", where: "after" } },
  /** 결과 수를 읽어 주는 알림 칸 */
  status: { find: [{ role: ["status"] }, { part: true }], generate: { tag: "div", near: "panel", where: "append" } }
};

/** @param {VNode} n @param {Record<string, string>} attrs */
const withAttrs = (n, attrs) => ({ ...n, attrs: { ...n.attrs, ...attrs } });
/** 알리는 사건 이름의 앞부분(부품 이름에서 나온다) */
const EVENT = "cherrie-command-palette";
/** @param {unknown} v */
const lc = v => String(v == null ? "" : v).toLowerCase();

/** @param {CommandItem} it @param {string} q 소문자, 다듬은 검색어 */
function matches(it, q) {
  if (!q) return true;
  const kw = it.keywords;
  return `${lc(it.name)} ${lc(it.hint)} ${lc(Array.isArray(kw) ? kw.join(" ") : kw)}`.includes(q);
}

/**
 * 명령형 API. 하위 단계(children)의 항목 꼴은 같지만 스스로 닫히게 하려고 unknown[] 로 둔다
 * @typedef {import("./dialog.js").DialogApi & {
 *   toggle: () => void,
 *   setItems: (items: ReadonlyArray<{ id?: string, name: string, group?: string, hint?: string, icon?: string, kbd?: string | readonly string[],
 *     keywords?: string | readonly string[], children?: readonly unknown[], placeholder?: string }>) => void,
 * }} CommandPaletteApi
 */
/**
 * 사건(cherrie-command-palette:<사건>)과 detail. open·close 는 Dialog 가 이 이름으로 낸다
 * @typedef {import("./dialog.js").DialogEvents & {
 *   run: { id: string | undefined, item: { id?: string, name: string, group?: string, hint?: string, icon?: string, kbd?: string | string[],
 *     keywords?: string | string[], children?: unknown[], placeholder?: string } },
 * }} CommandPaletteEvents
 */

/** @type {import("./contract").ComponentSpec<CommandPaletteApi, CommandPaletteEvents>} */
export const commandPalette = {
  name: "command-palette",
  parts: PARTS,
  options: {
    variant: { default: "dialog" },
    open: { attr: "open", present: true },
    listId: { part: "list", attr: "id" },
    // 맨 위 단계의 자리 글. 단계 안에서는 코어가 바꿔 적으므로 작성자 입력이 아니라 처음 값으로 읽는다(React 에서도 코어 묶음이 이긴다)
    placeholder: { part: "input", attr: "placeholder", initial: true },
    emptyTitle: { attr: "data-empty-title" },
    emptyText: { attr: "data-empty-text" },
    shortcut: { attr: "data-shortcut" }
  },
  controls: DIALOG_CONTROLS,
  create: init => createCommandPalette(init)
};

/** @param {MachineInit} init */
function createCommandPalette(init) {
  const holder = { machine: /** @type {any} */ (null) };
  const d = dialogDef({ ...init, options: { ...init.options, variant: "dialog", alert: false } }, holder);
  const o = /** @type {Record<string, any>} */ (init.options);
  const listId = o.listId || idFor(init, "list");
  const selfId = idFor(init, "palette");
  const shared = init.shared || privateShared();
  /** 붙은 팔레트들(붙은 차례). 단축키를 받을 첫째를 고르고, 하나가 열리면 나머지를 닫는 데 쓴다 */
  const palettes = shared("cherrie:command-palettes", () => /** @type {Array<{ id: string, off: () => boolean, isOpen: () => boolean, close: () => void }>} */ ([]));
  /** @param {unknown} v */
  const str = v => (typeof v === "string" ? v : null);

  const initial = {
    ...d.initial,
    /** @type {CommandItem[]} */ items: [],
    /** @type {CommandItem[]} */ levels: [],
    query: "",
    active: -1,
    basePlaceholder: String(o.placeholder ?? ""),
    emptyTitle: str(o.emptyTitle),
    emptyText: str(o.emptyText),
    shortcut: str(o.shortcut)
  };

  /** 지금 단계에서 보이는 항목: 묶음 차례로 펼친 행과 묶음 @param {PaletteState} s */
  function view(s) {
    const q = lc(s.query.trim());
    const top = s.levels[s.levels.length - 1];
    const shown = (top ? top.children || [] : s.items).filter(it => matches(it, q));
    /** @type {Array<{ label: string, list: CommandItem[] }>} */
    const groups = [];
    const byName = new Map();
    shown.forEach(it => {
      const g = it.group || "";
      if (!byName.has(g)) { byName.set(g, { label: g, list: [] }); groups.push(byName.get(g)); }
      byName.get(g).list.push(it);
    });
    const rows = groups.flatMap(g => g.list);
    return { q, groups, rows };
  }
  /** @param {number} i */
  const rowId = i => `${listId}-o${i}`;
  /** 다시 그릴 때(검색어·단계·항목이 바뀜) 첫 행을 강조한다 */
  /** @param {PaletteState} s */
  const fresh = s => ({ ...s, active: view(s).rows.length ? 0 : -1 });

  /** 빈 상태의 제목·설명. 루트의 data-empty-title·data-empty-text 가 틀이다({q} 는 검색어) @param {PaletteState} s */
  function emptyCopy(s) {
    const q = s.query.trim();
    const title = s.emptyTitle != null ? s.emptyTitle.split("{q}").join(q)
      : q ? `「${q}」${josa(q, "과/와")} 맞는 결과가 없습니다` : "맞는 결과가 없습니다";
    const text = s.emptyText != null ? s.emptyText.split("{q}").join(q) : "검색어를 바꿔 보세요.";
    return { title, text };
  }

  /** 행 실행: 하위 단계가 있으면 들어가고, 아니면 알리고 닫는다 @param {PaletteState} s @param {CommandItem} it @param {Effect[]} fx @returns {PaletteState} */
  function run(s, it, fx) {
    if (it.children && it.children.length) return fresh({ ...s, levels: [...s.levels, it], query: "" });
    fx.push(/** @satisfies {import("./contract").Emit<CommandPaletteEvents, "run">} */ ({ type: "emit", target: ref("root"), name: `${EVENT}:run`, detail: { id: it.id, item: it } }));
    return transition(s, { type: "close" }, fx);
  }

  /** @param {PaletteState} s @param {MachineEvent} e @param {Effect[]} fx @returns {PaletteState} */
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
        const n = navigate(/** @type {string} */ (e.key), s.active, rows.length, { wrap: true });
        if (n === null) return s;
        fx.push({ type: "scroll-into-view", target: ref("list", rowId(n)), container: ref("list") });
        return { ...s, active: n };
      }
      case "row-click": {
        const it = view(s).rows[/** @type {number} */ (e.row)];
        return it ? run(s, it, fx) : s;
      }
      case "row-hover":
        return e.row === s.active ? s : { ...s, active: /** @type {number} */ (e.row) };
      case "toggle":
        if (s.status === "open") return transition(s, { type: "close" }, fx);
        return s.status === "closed" ? transition(s, { type: "open" }, fx) : s;
      case "bind":
        if (s.shortcut === "off") return s;
        fx.push({ type: "listen", id: "shortcut", target: ref("root"), on: "document", events: ["keydown"], key: { key: "k", mod: true }, prevent: true, frames: true, then: { type: "shortcut" } });
        return s;
      case "shortcut": {
        const first = palettes.find(p => !p.off());
        return first && first.id === selfId ? transition(s, { type: "toggle" }, fx) : s;
      }
      case "$options": {
        const op = /** @type {any} */ (e.options);
        // 단계 안에서는 자리 글을 코어가 바꿔 두었다. 맨 위 단계에서 읽은 값만 바탕으로 삼는다
        const base = s.levels.length ? s.basePlaceholder : String(op.placeholder ?? s.basePlaceholder);
        const next = { ...s, basePlaceholder: base, emptyTitle: str(op.emptyTitle), emptyText: str(op.emptyText), shortcut: str(op.shortcut) };
        return withDialog(next, { ...e, options: { ...op, alert: false } }, fx);
      }
      default:
        return withDialog(s, e, fx);
    }
  }

  /** 대화상자의 전이. 닫힘에서 열림이 되면 단계·검색어를 비우고 첫 행을 강조한다 @param {PaletteState} s @param {MachineEvent} e @param {Effect[]} fx */
  function withDialog(s, e, fx) {
    const n = /** @type {PaletteState} */ (d.transition(s, e, fx));
    if (n === s) return s;
    return s.status !== "open" && n.status === "open" ? fresh({ ...n, levels: [], query: "" }) : n;
  }

  /** @param {PaletteState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    switch (part) {
      case "input": {
        const rows = view(s).rows;
        const top = s.levels[s.levels.length - 1];
        return bundle({
          role: "combobox",
          "aria-controls": listId,
          "aria-autocomplete": "list",
          "aria-expanded": ariaBool(s.status === "open"),
          "aria-activedescendant": rows[s.active] ? rowId(s.active) : null,
          autocomplete: "off",
          spellcheck: "false",
          // 맨 위: 처음 값을 아직 모르면(React 의 첫 그리기) 작성자 값을 그대로 둔다
          placeholder: top ? (top.placeholder || `${top.name} 안에서 검색`) : s.basePlaceholder || undefined,
          value: s.query
        }, {
          input: (ev, info) => send({ type: "query", value: info.value }),
          keydown: (ev, info) => {
            if (ev.isComposing) return;
            const k = ev.key;
            const handled = k === "ArrowDown" || k === "ArrowUp" || k === "Enter" ||
              (k === "Backspace" && String(info.value ?? "") === "" && s.levels.length > 0);
            if (!handled) return;
            ev.preventDefault();
            send({ type: "key", key: k });
          }
        });
      }
      case "list":
        // 목록을 눌러도 검색 칸이 초점을 잃지 않는다
        return bundle({ id: listId, role: "listbox" }, { mousedown: ev => ev.preventDefault() });
      case "crumb":
        return bundle({ hidden: !s.levels.length });
      case "empty":
        return bundle({ hidden: view(s).rows.length > 0 });
      case "emptyTitle":
        return view(s).rows.length ? null : bundle({ "data-cherrie-part": "emptyTitle" });
      case "emptyText":
        return view(s).rows.length || !emptyCopy(s).text ? null : bundle({ "data-cherrie-part": "emptyText" });
      case "status":
        // 화면에서 숨긴다(디자인 클래스 __status 와 같은 모양). 클래스 없는 쪽에서도 보이지 않는다
        return bundle({ role: "status", "data-cherrie-part": "status" }, {}, { ...VISUALLY_HIDDEN });
      default:
        return d.props(s, part, key, send);
    }
  }

  /** @param {PaletteState} s @param {string} part @param {Send} send */
  function children(s, part, send) {
    if (part === "crumb") return [s.levels.map(l => l.name).join(" › ")];
    if (part === "emptyTitle") return [emptyCopy(s).title];
    if (part === "emptyText") return [emptyCopy(s).text];
    if (part === "status") {
      const n = view(s).rows.length;
      if (n) return [`결과 ${n}개`];
      const c = emptyCopy(s);
      return [c.text ? `${c.title}. ${c.text}` : c.title];
    }
    // Dialog 의 children 은 send 를 받지 않는다(세 번째 인자는 쓰이지 않는다). 다른 부품과 같은 꼴로 부르려고 타입만 넓힌다
    if (part !== "list") return /** @type {(s: PaletteState, part: string, send: Send) => Array<VNode | string> | undefined} */ (d.children)(s, part, send);
    const v = view(s);
    let i = 0;
    return v.groups.map((g, gi) => {
      const gid = `${listId}-g${gi}`;
      /** @type {Array<VNode | string>} */
      const kids = g.label ? [{ tag: "div", key: "label", attrs: { id: gid, role: "presentation", "data-cherrie-part": "group-label" }, children: [g.label] }] : [];
      g.list.forEach(it => { kids.push(rowNode(it, i++, s, v.q, send)); });
      return { tag: "div", key: `g:${g.label}`, attrs: { role: "group", "aria-labelledby": g.label ? gid : null, "data-cherrie-part": "group" }, children: kids };
    });
  }

  /** @param {CommandItem} it @param {number} i @param {PaletteState} s @param {string} q @param {Send} send @returns {VNode} */
  function rowNode(it, i, s, q, send) {
    /** @type {Array<VNode | string>} */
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
    return {
      tag: "div",
      key: `o:${it.id ?? i}`,
      attrs: { id: rowId(i), role: "option", "data-cherrie-part": "item", "aria-selected": ariaBool(on), "data-highlighted": flag(on) },
      on: {
        click: () => send({ type: "row-click", row: i }),
        pointermove: () => { if (i !== s.active) send({ type: "row-hover", row: i }); }
      },
      children: kids
    };
  }

  holder.machine = createMachine({
    ...d,
    initial,
    transition,
    props,
    children,
    controls: DIALOG_CONTROLS,
    /** 열리면 열려 있던 다른 팔레트를 닫는다(옛 동작: 한 번에 하나). 전이 밖이라 버려진 전이(제어 값 요청)는 닫지 않는다 */
    after: (prev, next, send) => {
      if (d.after) d.after(prev, next, send);
      if (prev.status === "open" || next.status !== "open") return;
      palettes.filter(p => p.id !== selfId && p.isOpen()).forEach(p => p.close());
    },
    /** @param {Send} send */
    api: send => /** @satisfies {CommandPaletteApi} */ ({
      open: () => send({ type: "open" }),
      close: () => send({ type: "close" }),
      toggle: () => send({ type: "toggle" }),
      setItems: (/** @type {ReadonlyArray<{ id?: string; name: string; group?: string; hint?: string; icon?: string; kbd?: string | readonly string[]; keywords?: string | readonly string[]; children?: readonly unknown[]; placeholder?: string; }>} */ items) => send({ type: "set-items", items })
    }),
    onConnect: (send, get) => {
      const me = { id: selfId, off: () => get().shortcut === "off", isOpen: () => get().status === "open", close: () => send({ type: "close" }) };
      palettes.push(me);
      send({ type: "bind" });
      return () => { const i = palettes.indexOf(me); if (i >= 0) palettes.splice(i, 1); };
    }
  });
  return holder.machine;
}
