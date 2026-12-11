/* TreeList — 펼치고 접는 나무(WAI-ARIA tree). 단일 선택(aria-selected) 또는 체크 선택(뿌리 data-checkable, aria-checked). DOM 을 모른다.
   뿌리(data-cherrie="tree-list" role="tree") 안의 role=treeitem 이 항목이고, 항목의 깊이는 조상 treeitem 수로 읽는다.
   가지 항목은 aria-expanded 를 달고 바로 안에 role=group 하나를 둔다. group 은 문서 차례로 가지 항목과 짝짓는다.
   항목 이름은 [data-cherrie-part="label"] 의 글자다(aria-label 로 함께 적는다). 갈매기([data-cherrie-part="caret"])를 누르면 펼침만 바꾼다.
   ↑↓·Home·End 는 보이는 항목 사이, → 는 펼치거나 첫 자식, ← 는 접거나 부모, Enter·Space·누르기는 고르기, 글자는 이름 찾기(700ms).
   체크 트리: 부모를 체크하면 자손 모두, 자식 일부만 체크되면 부모는 mixed. 체크 상자(장식, aria-hidden)의 모양은 디자인 CSS 가 aria-checked 로 그린다. */

import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { navigate, typeahead, isTypeKey } from "./listbox.js";
import { sameValue, normalizeList, askedOr } from "./values.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").EventInfo} EventInfo */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, depth: number, branch: boolean, expanded: boolean, selected: boolean,
 *   checked: "true" | "false" | "mixed", value: string | null, label: string, labelledby: boolean, text: string }} TreeItem
 * @typedef {{ checking: boolean, items: TreeItem[], groups: string[], tabKey: string | null, focusedKey: string | null, typed: string, askedExpanded?: readonly string[] }} TreeState
 */

const TYPE_MS = 700;

/** 고른 항목의 값(단일 선택 나무. 없으면 null) @param {TreeState} s */
const selectedValue = s => {
  const it = s.checking ? null : s.items.find(x => x.selected);
  return it ? it.value : null;
};
/** 펼친 가지 항목의 값들(문서 차례, data-value 가 있는 것만) @param {TreeState} s @returns {string[]} */
const expandedValues = s => s.items.filter(x => x.branch && x.expanded && x.value !== null).map(x => /** @type {string} */ (x.value));
/** 펼칠 수 있는 가지 가운데 want 에 든 것(문서 차례) @param {TreeState} s @param {Set<string>} want @returns {string[]} */
const branchesIn = (s, want) => s.items.filter(x => x.branch && x.value !== null && want.has(x.value)).map(x => /** @type {string} */ (x.value));
/** 제어 expanded: 부모가 준 값(askedExpanded)과 뜻이 같으면(차례가 다르거나 없는 값이 섞여도) 그 값 그대로 @param {TreeState} s */
const controlledExpanded = s => askedOr(expandedValues(s), s.askedExpanded || null, asked => branchesIn(s, new Set(asked)));
/** @param {Effect[]} fx @param {string} name */
const dropEmit = (fx, name) => fx.filter(f => !(f.type === "emit" && f.name.endsWith(`:${name}`)));

/**
 * 제어 값. value 는 단일 선택 나무에서 고른 항목의 data-value(없으면 null, 체크 나무는 늘 null),
 * expanded 는 펼친 가지 항목의 data-value 목록(문서 차례). 바깥이 제어하는 동안 사용자 조작은 요청만 하고
 * 초점 이동은 남긴다(keep). 접기가 막히면 자손의 초점을 부모로 올리지 않는다
 * @type {Record<string, import("./contract").ControlSpec<TreeState>>}
 */
const CONTROLS = {
  value: {
    type: "string",
    nullable: true,
    get: selectedValue,
    set: v => ({ type: "set-value", value: v }),
    normalize: v => (v == null ? null : String(v)),
    keep: (next, prev, fx) => [
      { ...next, items: next.items.map((x, i) => (prev.items[i] && prev.items[i].key === x.key ? { ...x, selected: prev.items[i].selected } : x)) },
      dropEmit(fx, "select")
    ]
  },
  expanded: {
    type: "string[]",
    get: controlledExpanded,
    set: v => ({ type: "set-expanded", values: v }),
    normalize: normalizeList,
    keep: (next, prev, fx) => [
      { ...next, items: next.items.map((x, i) => (prev.items[i] && prev.items[i].key === x.key ? { ...x, expanded: prev.items[i].expanded } : x)) },
      dropEmit(fx, "toggle").filter(f => !(f.type === "focus" && f.onlyIfFocusIn))
    ]
  }
};

/**
 * 명령형 API
 * @typedef {{ expand: (value: string, open?: boolean) => void, select: (value: string) => void }} TreeListApi
 */
/**
 * 사건(cherrie-tree-list:<사건>)과 detail. checked 는 체크 나무에서만 값이 있다
 * @typedef {{
 *   toggle: { item: Element | null, value: string | null, checked: "true" | "false" | "mixed" | null },
 *   select: { item: Element | null, value: string | null, checked: "true" | "false" | "mixed" | null },
 *   check: { item: Element | null, value: string | null, checked: "true" | "false" | "mixed" | null },
 * }} TreeListEvents
 */

/** @type {import("./contract").ComponentSpec<TreeListApi, TreeListEvents>} */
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
  create: init => createTreeList(init)
};

/** @param {any} raw @returns {TreeItem} */
function toItem(raw) {
  const c = raw.checked;
  return {
    key: raw.key,
    depth: Number(raw.depth) || 0,
    branch: raw.expanded !== null && raw.expanded !== undefined,
    expanded: raw.expanded === "true",
    selected: !!raw.selected,
    checked: c === "true" || c === "mixed" ? c : "false",
    value: raw.value ?? null,
    text: raw.text || "",
    label: raw.text || raw.ownLabel || "",
    labelledby: !!raw.labelledby
  };
}

/* ── 나무 모양: 문서 차례와 깊이에서 ── */

/** i 번째 항목의 부모 번호(없으면 -1) @param {TreeItem[]} items @param {number} i @returns {number} */
function parentOf(items, i) {
  for (let j = i - 1; j >= 0; j--) if (items[j].depth === items[i].depth - 1) return j;
  return -1;
}
/** i 번째 항목의 자손 번호들 @param {TreeItem[]} items @param {number} i @returns {number[]} */
function descendants(items, i) {
  /** @type {number[]} */
  const out = [];
  for (let j = i + 1; j < items.length && items[j].depth > items[i].depth; j++) out.push(j);
  return out;
}
/** 보이는 항목(조상이 모두 펼쳐진 것) @param {TreeItem[]} items @returns {TreeItem[]} */
function visible(items) {
  /** @type {TreeItem[]} */
  const out = [];
  let hideBelow = Infinity;
  items.forEach(it => {
    if (it.depth > hideBelow) return;
    hideBelow = Infinity;
    out.push(it);
    if (it.branch && !it.expanded) hideBelow = it.depth;
  });
  return out;
}

/** 체크 트리: 부모의 상태를 자식들로 다시 셈한다(깊은 것부터) @param {TreeItem[]} items @returns {TreeItem[]} */
function reconcile(items) {
  const next = items.slice();
  for (let i = next.length - 1; i >= 0; i--) {
    const kids = descendants(next, i).filter(j => next[j].depth === next[i].depth + 1);
    if (!kids.length) continue;
    const vals = kids.map(j => next[j].checked);
    const state = vals.every(v => v === "true") ? "true" : vals.every(v => v === "false") ? "false" : "mixed";
    if (state !== next[i].checked) next[i] = { ...next[i], checked: state };
  }
  return next;
}

/** @param {MachineInit} init */
export function createTreeList(init) {
  const checking = !!init.options.checkable;

  /** @param {import("./contract").ItemData[]} raw @returns {TreeItem[]} */
  const build = raw => {
    const items = raw.map(toItem);
    return checking ? reconcile(items) : items;
  };

  /** @type {TreeState} */
  const initial = { checking, items: build(init.items.item || []), groups: (init.items.group || []).map(g => g.key), tabKey: null, focusedKey: null, typed: "" };

  /** Tab 진입점: 정해 둔 항목이 보이면 그것, 아니면 보이는 고른(체크한) 항목, 없으면 보이는 첫 항목 @param {TreeState} s @returns {string | null} */
  function entry(s) {
    const vis = visible(s.items);
    if (vis.some(it => it.key === s.tabKey)) return s.tabKey;
    const sel = vis.find(it => it.selected || it.checked === "true");
    return (sel || vis[0] || { key: null }).key;
  }

  /** 가지 항목 번호 → 짝 group 열쇠 @param {TreeState} s @param {string} key */
  function groupOf(s, key) {
    const branches = s.items.filter(it => it.branch);
    const g = branches.findIndex(it => it.key === key);
    return g >= 0 ? s.groups[g] || null : null;
  }

  /** @param {TreeState} s @param {string | null} key @param {Effect[]} fx @returns {TreeState} */
  function focusTo(s, key, fx) {
    if (!key) return s;
    fx.push({ type: "focus", target: ref("item", key) });
    return s.tabKey === key ? s : { ...s, tabKey: key };
  }

  /** 세 사건의 detail 은 같은 꼴이다. 표시는 사건 이름 전체에 건다(어느 사건의 detail 과도 안 맞으면 오류) @typedef {keyof TreeListEvents} TreeListEventName */
  /**
   * @template {TreeListEventName} K
   * @param {TreeState} s @param {K} name @param {string} key @param {Effect[]} fx
   */
  function emit(s, name, key, fx) {
    const it = s.items.find(x => x.key === key);
    if (!it) return;
    fx.push(/** @satisfies {import("./contract").Emit<TreeListEvents, TreeListEventName>} */ ({
      type: "emit", target: ref("root"), name: `cherrie-${init.name}:${name}`,
      detail: { item: ref("item", key), value: it.value, checked: s.checking ? it.checked : null }
    }));
  }

  /** @param {TreeState} s @param {string} key @param {boolean} open @param {Effect[]} fx @returns {TreeState} */
  function expand(s, key, open, fx) {
    const i = s.items.findIndex(x => x.key === key);
    const it = s.items[i];
    if (!it || !it.branch) return s;
    let next = s;
    // 접을 때 초점이 자손에 있으면 그 항목으로 올린다
    const g = groupOf(s, key);
    if (!open && g) {
      fx.push({ type: "focus", target: ref("item", key), onlyIfFocusIn: [ref("group", g)] });
      const inside = descendants(s.items, i).map(j => s.items[j].key);
      if (inside.includes(/** @type {string} */ (s.tabKey))) next = { ...next, tabKey: key };
    }
    if (it.expanded !== open) next = { ...next, items: next.items.map(x => (x.key === key ? { ...x, expanded: open } : x)) };
    emit(next, "toggle", key, fx);
    return next;
  }

  /** @param {TreeState} s @param {string} key @param {Effect[]} fx @returns {TreeState} */
  function choose(s, key, fx) {
    const i = s.items.findIndex(x => x.key === key);
    if (i < 0) return s;
    /** @type {TreeItem[]} */
    let items;
    if (s.checking) {
      const state = s.items[i].checked !== "true" ? "true" : "false";
      const set = new Set([i, ...descendants(s.items, i)]);
      items = reconcile(s.items.map((x, j) => (set.has(j) ? { ...x, checked: state } : x)));
    } else {
      items = s.items.map(x => ({ ...x, selected: x.key === key }));
    }
    const next = { ...s, items };
    emit(next, s.checking ? "check" : "select", key, fx);
    return next;
  }

  /** @param {TreeState} s @param {MachineEvent} e @param {Effect[]} fx @returns {TreeState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "click": {
        const next = focusTo(s, /** @type {string} */ (e.key), fx);
        const it = next.items.find(x => x.key === e.key);
        if (!it) return next;
        return e.caret ? expand(next, it.key, !it.expanded, fx) : choose(next, it.key, fx);
      }
      case "key": {
        const vis = visible(s.items);
        const i = vis.findIndex(x => x.key === e.key);
        if (i < 0) return s;
        const it = vis[i];
        const k = /** @type {string} */ (e.key2);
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
          const r = typeahead(s.typed, /** @type {string} */ (e.ch), vis.map(x => x.label.toLocaleLowerCase()), i, fx, { ms: TYPE_MS, from: "next", korean: false });
          const next = { ...s, typed: r.buffer };
          return r.index >= 0 ? focusTo(next, vis[r.index].key, fx) : next;
        }
        return s;
      }
      case "typeahead-reset":
        return s.typed ? { ...s, typed: "" } : s;
      case "focus":
        return s.focusedKey === e.key ? s : { ...s, focusedKey: /** @type {string} */ (e.key) };
      case "blur":
        return s.focusedKey === e.key ? { ...s, focusedKey: null } : s;
      case "expand-value": {
        const it = s.items.find(x => x.value === String(e.value));
        return it ? expand(s, it.key, e.open !== false, fx) : s;
      }
      case "select-value": {
        const it = s.items.find(x => x.value === String(e.value));
        return it ? choose(s, it.key, fx) : s;
      }
      case "set-value": {
        // 바깥이 정한 값: 초점을 옮기지 않고 사건도 내지 않는다(체크 나무에는 없다)
        const v = e.value == null ? null : String(e.value);
        if (s.checking || selectedValue(s) === v) return s;
        return { ...s, items: s.items.map(x => ({ ...x, selected: v !== null && x.value === v })) };
      }
      case "set-expanded": {
        // 바깥이 정한 펼침: data-value 가 있는 가지 항목만 따른다. 사건은 내지 않는다
        // 부모 값을 받아 두어(askedExpanded) 차례가 다르거나 없는 값이 섞여도 같은 값으로 돌려준다
        const asked = normalizeList(e.values);
        const want = new Set(asked);
        const base = sameValue(s.askedExpanded, asked) ? s : { ...s, askedExpanded: asked };
        if (sameValue(expandedValues(s), branchesIn(s, want))) return base;
        return { ...base, items: s.items.map(x => (x.branch && x.value !== null ? { ...x, expanded: want.has(x.value) } : x)) };
      }
      case "$items":
        if (e.part === "item") return { ...s, items: build(/** @type {any[]} */ (e.items)) };
        if (e.part === "group") return { ...s, groups: /** @type {any[]} */ (e.items).map(g => g.key) };
        return s;
      default:
        return s;
    }
  }

  /** 이 항목 자신의 사건인가: 대상에서 듣개까지 만난 항목이 자기 하나이고 자식 묶음을 거치지 않았다 @param {EventInfo} info */
  const own = info => info.targetParts.filter(p => p === "item").length === 1 && !info.targetParts.includes("group");

  /** @param {TreeState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    if (part === "root") return bundle({ role: "tree", "aria-multiselectable": s.checking ? "true" : undefined });
    if (part === "group") {
      const branches = s.items.filter(it => it.branch);
      const owner = branches[s.groups.indexOf(/** @type {string} */ (key))];
      return bundle({ role: "group", hidden: owner ? flag(!owner.expanded) : undefined });
    }
    if (part !== "item") return bundle();
    const it = s.items.find(x => x.key === key);
    if (!it) return bundle({ role: "treeitem", tabindex: "-1" });
    return bundle({
      role: "treeitem",
      tabindex: entry(s) === it.key ? "0" : "-1",
      "aria-expanded": it.branch ? ariaBool(it.expanded) : null,
      "data-expanded": flag(it.branch && it.expanded),
      "aria-selected": s.checking ? null : ariaBool(it.selected),
      "data-selected": flag(!s.checking && it.selected),
      "aria-checked": s.checking ? it.checked : undefined,
      "data-checked": flag(s.checking && it.checked === "true"),
      "data-indeterminate": flag(s.checking && it.checked === "mixed"),
      // 이름표가 따로 없으면(aria-labelledby) 건드리지 않는다
      "aria-label": it.labelledby || !it.text ? undefined : it.text,
      "data-highlighted": flag(s.focusedKey === it.key)
    }, {
      click: (ev, info) => { if (own(info)) send({ type: "click", key: it.key, caret: info.targetParts.includes("caret") }); },
      keydown: (ev, info) => {
        if (!info.self || ev.altKey || ev.ctrlKey || ev.metaKey) return;
        const k = /** @type {string} */ (ev.key);
        const ch = isTypeKey(k, ev) && !ev.isComposing ? k.toLocaleLowerCase() : null;
        const handled = ["ArrowDown", "ArrowUp", "Home", "End", "ArrowRight", "ArrowLeft", "Enter", " "].includes(k) || !!ch;
        if (!handled) return;
        ev.preventDefault();
        send({ type: "key", key: it.key, key2: k, ch });
      },
      focusin: (ev, info) => { if (info.self) send({ type: "focus", key: it.key }); },
      focusout: (ev, info) => { if (info.self) send({ type: "blur", key: it.key }); }
    });
  }

  return createMachine({
    initial,
    transition,
    controls: CONTROLS,
    props,
    /** @param {Send} send */
    api: send => /** @satisfies {TreeListApi} */ ({
      /** data-value 가 value 인 항목을 펼치거나(open 이 false 면 접는다) */
      expand: (/** @type {string} */ value, /** @type {boolean | undefined} */ open) => send({ type: "expand-value", value, open }),
      /** data-value 가 value 인 항목을 고른다(체크 트리면 체크를 뒤집는다) */
      select: (/** @type {string} */ value) => send({ type: "select-value", value })
    })
  });
}
