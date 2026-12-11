/* 생성물 — 고치지 않는다. 원천: src/headless/core/tree-list.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { navigate, typeahead, isTypeKey } from "./listbox.js";
import { sameValue, normalizeList, askedOr } from "./values.js";
const TYPE_MS = 700;
const selectedValue = (s) => {
  const it = s.checking ? null : s.items.find((x) => x.selected);
  return it ? it.value : null;
};
const expandedValues = (s) => s.items.filter((x) => x.branch && x.expanded && x.value !== null).map((x) => (
  /** @type {string} */
  x.value
));
const branchesIn = (s, want) => s.items.filter((x) => x.branch && x.value !== null && want.has(x.value)).map((x) => (
  /** @type {string} */
  x.value
));
const controlledExpanded = (s) => askedOr(expandedValues(s), s.askedExpanded || null, (asked) => branchesIn(s, new Set(asked)));
const dropEmit = (fx, name) => fx.filter((f) => !(f.type === "emit" && f.name.endsWith(`:${name}`)));
const CONTROLS = {
  value: {
    type: "string",
    nullable: true,
    get: selectedValue,
    set: (v) => ({ type: "set-value", value: v }),
    normalize: (v) => v == null ? null : String(v),
    keep: (next, prev, fx) => [
      { ...next, items: next.items.map((x, i) => prev.items[i] && prev.items[i].key === x.key ? { ...x, selected: prev.items[i].selected } : x) },
      dropEmit(fx, "select")
    ]
  },
  expanded: {
    type: "string[]",
    get: controlledExpanded,
    set: (v) => ({ type: "set-expanded", values: v }),
    normalize: normalizeList,
    keep: (next, prev, fx) => [
      { ...next, items: next.items.map((x, i) => prev.items[i] && prev.items[i].key === x.key ? { ...x, expanded: prev.items[i].expanded } : x) },
      dropEmit(fx, "toggle").filter((f) => !(f.type === "focus" && f.onlyIfFocusIn))
    ]
  }
};
export const treeList = {
  name: "tree-list",
  parts: {
    root: { find: [{ self: true }], tag: "ul" },
    item: {
      find: [{ role: ["treeitem"] }],
      tag: "li",
      many: true,
      read: {
        depth: { depth: '[role="treeitem"]' },
        expanded: { attr: "aria-expanded", initial: true },
        selected: { attr: "aria-selected", equals: "true", initial: true },
        checked: { attr: "aria-checked", initial: true },
        value: { attr: "data-value" },
        text: { descendant: '[data-cherrie-part="label"]', text: true },
        ownLabel: { attr: "aria-label" },
        labelledby: { attr: "aria-labelledby", present: true }
      }
    },
    group: { find: [{ role: ["group"] }], tag: "ul", many: true }
  },
  options: {
    checkable: { attr: "data-checkable", present: true }
  },
  controls: CONTROLS,
  create: (init) => createTreeList(init)
};
function toItem(raw) {
  const c = raw.checked;
  return {
    key: raw.key,
    depth: Number(raw.depth) || 0,
    branch: raw.expanded !== null && raw.expanded !== void 0,
    expanded: raw.expanded === "true",
    selected: !!raw.selected,
    checked: c === "true" || c === "mixed" ? c : "false",
    value: raw.value ?? null,
    text: raw.text || "",
    label: raw.text || raw.ownLabel || "",
    labelledby: !!raw.labelledby
  };
}
function parentOf(items, i) {
  for (let j = i - 1; j >= 0; j--) if (items[j].depth === items[i].depth - 1) return j;
  return -1;
}
function descendants(items, i) {
  const out = [];
  for (let j = i + 1; j < items.length && items[j].depth > items[i].depth; j++) out.push(j);
  return out;
}
function visible(items) {
  const out = [];
  let hideBelow = Infinity;
  items.forEach((it) => {
    if (it.depth > hideBelow) return;
    hideBelow = Infinity;
    out.push(it);
    if (it.branch && !it.expanded) hideBelow = it.depth;
  });
  return out;
}
function reconcile(items) {
  const next = items.slice();
  for (let i = next.length - 1; i >= 0; i--) {
    const kids = descendants(next, i).filter((j) => next[j].depth === next[i].depth + 1);
    if (!kids.length) continue;
    const vals = kids.map((j) => next[j].checked);
    const state = vals.every((v) => v === "true") ? "true" : vals.every((v) => v === "false") ? "false" : "mixed";
    if (state !== next[i].checked) next[i] = { ...next[i], checked: state };
  }
  return next;
}
export function createTreeList(init) {
  const checking = !!init.options.checkable;
  const build = (raw) => {
    const items = raw.map(toItem);
    return checking ? reconcile(items) : items;
  };
  const initial = { checking, items: build(init.items.item || []), groups: (init.items.group || []).map((g) => g.key), tabKey: null, focusedKey: null, typed: "" };
  function entry(s) {
    const vis = visible(s.items);
    if (vis.some((it) => it.key === s.tabKey)) return s.tabKey;
    const sel = vis.find((it) => it.selected || it.checked === "true");
    return (sel || vis[0] || { key: null }).key;
  }
  function groupOf(s, key) {
    const branches = s.items.filter((it) => it.branch);
    const g = branches.findIndex((it) => it.key === key);
    return g >= 0 ? s.groups[g] || null : null;
  }
  function focusTo(s, key, fx) {
    if (!key) return s;
    fx.push({ type: "focus", target: ref("item", key) });
    return s.tabKey === key ? s : { ...s, tabKey: key };
  }
  function emit(s, name, key, fx) {
    const it = s.items.find((x) => x.key === key);
    if (!it) return;
    fx.push({
      type: "emit",
      target: ref("root"),
      name: `cherrie-${init.name}:${name}`,
      detail: { item: ref("item", key), value: it.value, checked: s.checking ? it.checked : null }
    });
  }
  function expand(s, key, open, fx) {
    const i = s.items.findIndex((x) => x.key === key);
    const it = s.items[i];
    if (!it || !it.branch) return s;
    let next = s;
    const g = groupOf(s, key);
    if (!open && g) {
      fx.push({ type: "focus", target: ref("item", key), onlyIfFocusIn: [ref("group", g)] });
      const inside = descendants(s.items, i).map((j) => s.items[j].key);
      if (inside.includes(
        /** @type {string} */
        s.tabKey
      )) next = { ...next, tabKey: key };
    }
    if (it.expanded !== open) next = { ...next, items: next.items.map((x) => x.key === key ? { ...x, expanded: open } : x) };
    emit(next, "toggle", key, fx);
    return next;
  }
  function choose(s, key, fx) {
    const i = s.items.findIndex((x) => x.key === key);
    if (i < 0) return s;
    let items;
    if (s.checking) {
      const state = s.items[i].checked !== "true" ? "true" : "false";
      const set = /* @__PURE__ */ new Set([i, ...descendants(s.items, i)]);
      items = reconcile(s.items.map((x, j) => set.has(j) ? { ...x, checked: state } : x));
    } else {
      items = s.items.map((x) => ({ ...x, selected: x.key === key }));
    }
    const next = { ...s, items };
    emit(next, s.checking ? "check" : "select", key, fx);
    return next;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        const next = focusTo(
          s,
          /** @type {string} */
          e.key,
          fx
        );
        const it = next.items.find((x) => x.key === e.key);
        if (!it) return next;
        return e.caret ? expand(next, it.key, !it.expanded, fx) : choose(next, it.key, fx);
      }
      case "key": {
        const vis = visible(s.items);
        const i = vis.findIndex((x) => x.key === e.key);
        if (i < 0) return s;
        const it = vis[i];
        const k = (
          /** @type {string} */
          e.key2
        );
        const nav = navigate(k, i, vis.length, { wrap: false });
        if (nav !== null) return focusTo(s, vis[nav].key, fx);
        if (k === "ArrowRight") {
          if (!it.branch) return s;
          if (!it.expanded) return expand(s, it.key, true, fx);
          const at = s.items.indexOf(it);
          const first = s.items[at + 1];
          return first && first.depth === it.depth + 1 ? focusTo(s, first.key, fx) : s;
        }
        if (k === "ArrowLeft") {
          if (it.branch && it.expanded) return expand(s, it.key, false, fx);
          const p = parentOf(s.items, s.items.indexOf(it));
          return p >= 0 ? focusTo(s, s.items[p].key, fx) : s;
        }
        if (k === "Enter" || k === " ") return choose(s, it.key, fx);
        if (e.ch) {
          const r = typeahead(
            s.typed,
            /** @type {string} */
            e.ch,
            vis.map((x) => x.label.toLocaleLowerCase()),
            i,
            fx,
            { ms: TYPE_MS, from: "next", korean: false }
          );
          const next = { ...s, typed: r.buffer };
          return r.index >= 0 ? focusTo(next, vis[r.index].key, fx) : next;
        }
        return s;
      }
      case "typeahead-reset":
        return s.typed ? { ...s, typed: "" } : s;
      case "focus":
        return s.focusedKey === e.key ? s : { ...s, focusedKey: (
          /** @type {string} */
          e.key
        ) };
      case "blur":
        return s.focusedKey === e.key ? { ...s, focusedKey: null } : s;
      case "expand-value": {
        const it = s.items.find((x) => x.value === String(e.value));
        return it ? expand(s, it.key, e.open !== false, fx) : s;
      }
      case "select-value": {
        const it = s.items.find((x) => x.value === String(e.value));
        return it ? choose(s, it.key, fx) : s;
      }
      case "set-value": {
        const v = e.value == null ? null : String(e.value);
        if (s.checking || selectedValue(s) === v) return s;
        return { ...s, items: s.items.map((x) => ({ ...x, selected: v !== null && x.value === v })) };
      }
      case "set-expanded": {
        const asked = normalizeList(e.values);
        const want = new Set(asked);
        const base = sameValue(s.askedExpanded, asked) ? s : { ...s, askedExpanded: asked };
        if (sameValue(expandedValues(s), branchesIn(s, want))) return base;
        return { ...base, items: s.items.map((x) => x.branch && x.value !== null ? { ...x, expanded: want.has(x.value) } : x) };
      }
      case "$items":
        if (e.part === "item") return { ...s, items: build(
          /** @type {any[]} */
          e.items
        ) };
        if (e.part === "group") return { ...s, groups: (
          /** @type {any[]} */
          e.items.map((g) => g.key)
        ) };
        return s;
      default:
        return s;
    }
  }
  const own = (info) => info.targetParts.filter((p) => p === "item").length === 1 && !info.targetParts.includes("group");
  function props(s, part, key, send) {
    if (part === "root") return bundle({ role: "tree", "aria-multiselectable": s.checking ? "true" : void 0 });
    if (part === "group") {
      const branches = s.items.filter((it2) => it2.branch);
      const owner = branches[s.groups.indexOf(
        /** @type {string} */
        key
      )];
      return bundle({ role: "group", hidden: owner ? flag(!owner.expanded) : void 0 });
    }
    if (part !== "item") return bundle();
    const it = s.items.find((x) => x.key === key);
    if (!it) return bundle({ role: "treeitem", tabindex: "-1" });
    return bundle({
      role: "treeitem",
      tabindex: entry(s) === it.key ? "0" : "-1",
      "aria-expanded": it.branch ? ariaBool(it.expanded) : null,
      "data-expanded": flag(it.branch && it.expanded),
      "aria-selected": s.checking ? null : ariaBool(it.selected),
      "data-selected": flag(!s.checking && it.selected),
      "aria-checked": s.checking ? it.checked : void 0,
      "data-checked": flag(s.checking && it.checked === "true"),
      "data-indeterminate": flag(s.checking && it.checked === "mixed"),
      // 이름표가 따로 없으면(aria-labelledby) 건드리지 않는다
      "aria-label": it.labelledby || !it.text ? void 0 : it.text,
      "data-highlighted": flag(s.focusedKey === it.key)
    }, {
      click: (ev, info) => {
        if (own(info)) send({ type: "click", key: it.key, caret: info.targetParts.includes("caret") });
      },
      keydown: (ev, info) => {
        if (!info.self || ev.altKey || ev.ctrlKey || ev.metaKey) return;
        const k = (
          /** @type {string} */
          ev.key
        );
        const ch = isTypeKey(k, ev) && !ev.isComposing ? k.toLocaleLowerCase() : null;
        const handled = ["ArrowDown", "ArrowUp", "Home", "End", "ArrowRight", "ArrowLeft", "Enter", " "].includes(k) || !!ch;
        if (!handled) return;
        ev.preventDefault();
        send({ type: "key", key: it.key, key2: k, ch });
      },
      focusin: (ev, info) => {
        if (info.self) send({ type: "focus", key: it.key });
      },
      focusout: (ev, info) => {
        if (info.self) send({ type: "blur", key: it.key });
      }
    });
  }
  return createMachine({
    initial,
    transition,
    controls: CONTROLS,
    props,
    api: (send) => ({
      /** data-value 가 value 인 항목을 펼치거나(open 이 false 면 접는다) */
      expand: (value, open) => send({ type: "expand-value", value, open }),
      /** data-value 가 value 인 항목을 고른다(체크 트리면 체크를 뒤집는다) */
      select: (value) => send({ type: "select-value", value })
    })
  });
}
