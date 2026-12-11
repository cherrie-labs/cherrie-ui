/* Toolbar — role=toolbar. 화살표로 칸 사이를 옮기고(roving tabindex), Tab 은 막대를 한 번에 지나간다. DOM 을 모른다.
   칸은 막대 안의 조작부(button, role=radio·checkbox, a[href], input)다. 메뉴(role=menu) 안의 것, 숨은 것, 꺼진 것은 칸이 아니다.
   칸이 다른 부품의 단추(ToggleButton, ToggleGroup 안의 단추)이기도 하다. 그 부품이 켜짐을, 이 부품이 tabindex·이동을 맡는다
   (한 요소를 두 부품이 맡는 규칙. ToggleGroup 은 막대 안이면 이동을 맡지 않는다).
   넘침: 칸 띠(strip)가 넘치면 뒤쪽 묶음(group)부터 숨기고 「더보기」(more)에 같은 칸을 메뉴 항목으로 보인다.
   잴 일은 fit 효과가 하고, 더보기 단추는 Menu 부품(data-cherrie="menu")이 맡는다. 메뉴 항목을 누르면 원래 칸을 누른다. */

import { createMachine, ref, bundle, ariaBool, flag, iconSlot, idFor } from "./machine.js";
import { navigate } from "./listbox.js";
import { menu } from "./menu.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").AttrValue} AttrValue */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, usable: boolean, disabled: boolean, hidden: boolean, role: string, pressed: string, checked: string, label: string, icon: string, group: string, more: boolean }} Cell
 * @typedef {{ vertical: boolean, items: Cell[], groups: string[], seps: string[], current: string | null, folded: number, listed: number, mounted: boolean, more: boolean }} BarState
 */

const ITEM = 'button, [role="radio"], [role="checkbox"], a[href], input';
/** 코어가 묶음에 다는 표시. 칸이 어느 묶음에 드는지(메뉴의 구분선, 라디오 이름) 읽는 데 쓴다 */
const GROUP_ATTR = "data-group";
/** 더보기 단추의 칸 열쇠. 더보기 단추도 막대의 칸이다(옛 스크립트와 같다). 코어가 그리는 단추라 문서에서 찾지 않는다
   (요소를 직접 그리는 연결 층은 VNode 안의 요소를 부위로 등록하지 않는다) */
const MORE = "$more";

/**
 * 명령형 API
 * @typedef {{ update: () => void }} ToolbarApi
 */
/** 사건: 없음 */
/** @typedef {import("./contract").NoEvents} ToolbarEvents */

/** @type {import("./contract").ComponentSpec<ToolbarApi, ToolbarEvents>} */
export const toolbar = {
  name: "toolbar",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    strip: { find: [{ part: true }], tag: "div" },
    group: { find: [{ part: true }], tag: "div", within: "strip", many: true },
    sep: { find: [{ role: ["separator"] }], tag: "hr", within: "strip", many: true },
    item: {
      // 메뉴(더보기 등) 안의 조작부는 칸이 아니다. 더보기 단추는 코어가 만들어 넣으므로 찾지 않고 상태 안의 칸(MORE)으로 다룬다
      find: [{ native: ITEM.split(", ").map(x => `${x}:not([role="menu"] *):not([data-cherrie-part="more"] *)`).join(", ") }],
      tag: "button",
      many: true,
      read: {
        disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] },
        hidden: { ancestor: "[hidden]", attr: "hidden", present: true, default: false },
        role: { attr: "role" },
        pressed: { attr: "aria-pressed" },
        checked: { attr: "aria-checked" },
        label: { any: [{ attr: "aria-label" }, { attr: "title" }, { attr: "data-label" }, { text: true }] },
        icon: { descendant: "[data-icon]", attr: "data-icon" },
        group: { ancestor: `[${GROUP_ATTR}]`, attr: GROUP_ATTR }
      }
    },
    more: { generate: { tag: "div", near: "root", where: "append" } }
  },
  options: {
    // 방향 옵션 이름은 orientation(변형 이름 규칙). 바닐라는 aria-orientation 에서 읽는다
    orientation: { attr: "aria-orientation", default: "horizontal", propType: '"horizontal" | "vertical"' }
  },
  // 더보기 단추(data-cherrie="menu")는 Menu 부품이 맡는다. React·Vue 연결 층은 이 목록으로 그 단추에 Menu 를 붙인다
  nested: [menu],
  create: init => createToolbar(init)
};

/** @param {any} raw @returns {Cell} */
const toCell = raw => ({
  key: raw.key, usable: !raw.disabled && !raw.hidden, disabled: !!raw.disabled, hidden: !!raw.hidden,
  role: raw.role || "", pressed: raw.pressed || "", checked: raw.checked || "", label: raw.label || "", icon: raw.icon || "", group: raw.group || "", more: !!raw.more
});

/** @param {MachineInit} init */
export function createToolbar(init) {
  const menuId = idFor(init, "toolbar-menu");
  /** @type {BarState} */
  const initial = {
    vertical: init.options.orientation === "vertical",
    items: (init.items.item || []).map(toCell),
    groups: (init.items.group || []).map(g => g.key),
    seps: (init.items.sep || []).map(g => g.key),
    current: null,
    folded: 0,
    // 메뉴에 든 묶음 수. 다시 넓어져도 메뉴는 마지막 것을 둔다(옛 스크립트와 같다)
    listed: 0,
    mounted: false,
    // 더보기는 처음 넘칠 때 만들고 그 뒤로는 숨겨 둔다(옛 스크립트와 같다)
    more: false
  };

  /** 더보기 단추 칸: 더보기가 있고 접힌 묶음이 있을 때만 쓸 수 있다(숨은 더보기 안의 단추는 칸이 아니다) */
  const moreCell = /** @param {BarState} s */ s => (s.more && s.folded > 0 ? toCell({ key: MORE, label: "더보기", more: true }) : null);
  /** 쓸 수 있는 칸: 막대의 칸 뒤에 더보기 단추(문서 순서와 같다) */
  const usable = /** @param {BarState} s @returns {Cell[]} */ s => { const l = s.items.filter(c => c.usable); const m = moreCell(s); return m ? l.concat(m) : l; };
  /** 숨은·꺼진 칸의 tabindex: 이동 처리기는 달지 않고, 마지막으로 초점이 간 칸이었으면 0 을 둔다(숨기 전 값 그대로. 옛 스크립트와 같다) */
  const idleTab = /** @param {BarState} s @param {string} key */ (s, key) => (s.current === key ? "0" : "-1");
  /** 칸 하나에 초점. 더보기 단추는 더보기 안의 첫 Tab 자리다(방금 tabindex 0 을 받았다) */
  const focusCell = /** @param {Effect[]} fx @param {string} key */ (fx, key) => fx.push(key === MORE
    ? { type: "focus-initial", strategies: [{ match: "tabbable", within: ref("more") }], fallback: ref("root") }
    : { type: "focus", target: ref("item", key) });
  /** tabindex 0 을 받을 칸: 마지막으로 초점이 간 칸, 없으면 첫 칸 */
  const rover = /** @param {BarState} s */ s => { const l = usable(s); return l.find(c => c.key === s.current) || l[0] || null; };
  const opts = /** @param {BarState} s */ s => ({ vertical: s.vertical, horizontal: !s.vertical });
  const isFolded = /** @param {BarState} s @param {number} gi */ (s, gi) => s.folded > 0 && gi >= s.groups.length - s.folded;

  /** @param {Effect[]} fx */
  function fit(fx) {
    fx.push({ type: "fit", container: ref("strip"), items: ref("group"), alongside: ref("sep"), reserve: ref("more"), keep: 1, then: { type: "fitted" } });
  }

  /** @param {BarState} s @param {MachineEvent} e @param {Effect[]} fx @returns {BarState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "mount":
        fit(fx);
        fx.push({ type: "observe-resize", id: "toolbar", targets: [ref("root")], then: { type: "resize" } });
        return { ...s, mounted: true };
      case "resize":
        fit(fx);
        return s;
      case "fitted": {
        const folded = Number(e.count) || 0;
        // 처음 넘쳤다: 더보기를 만들어 넣고, 그 자리를 비운 채 다시 잰다
        if (folded && !s.more) { fit(fx); return { ...s, more: true }; }
        return { ...s, folded, listed: folded || s.listed };
      }
      case "key": {
        const list = usable(s);
        const n = navigate(/** @type {string} */ (e.key2), list.findIndex(c => c.key === e.key), list.length, opts(s));
        if (n === null) return s;
        focusCell(fx, list[n].key);
        return { ...s, current: list[n].key };
      }
      case "focus":
        return s.current === e.key ? s : { ...s, current: /** @type {string} */ (e.key) };
      case "more-pick":
        // 원래 칸을 누른다. 켜짐은 그 칸의 부품이 맡고, 메뉴 표시는 다시 읽은 aria-pressed 로 따라간다
        fx.push({ type: "emit", target: ref("item", /** @type {string} */ (e.key)), name: "click", native: true });
        return s;
      case "$items": {
        if (e.part === "item") return { ...s, items: /** @type {any[]} */ (e.items).map(toCell) };
        if (e.part === "group") return { ...s, groups: /** @type {any[]} */ (e.items).map(g => g.key) };
        if (e.part === "sep") return { ...s, seps: /** @type {any[]} */ (e.items).map(g => g.key) };
        return s;
      }
      case "$options":
        return { ...s, vertical: /** @type {any} */ (e.options).orientation === "vertical" };
      default:
        return s;
    }
  }

  /** @param {BarState} s @param {string} part @param {string | undefined} key @param {Send} send @returns {PropBundle | null} */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        // 세로 막대는 보조 기술에 방향을 알린다(prop 으로 받은 React·Vue 도 같은 속성이 된다)
        return bundle({ "aria-orientation": s.vertical ? "vertical" : undefined });
      case "group": {
        const gi = s.groups.indexOf(/** @type {string} */ (key));
        return bundle({ [GROUP_ATTR]: key, hidden: flag(isFolded(s, gi)) });
      }
      case "sep": {
        const si = s.seps.indexOf(/** @type {string} */ (key));
        return bundle({ hidden: flag(isFolded(s, si + 1)) });
      }
      case "more":
        if (!s.more) return null;
        return bundle({ hidden: flag(!s.folded), "data-cherrie-part": "more" });
      case "item": {
        const c = s.items.find(x => x.key === key);
        if (!c) return bundle();
        if (!c.usable) return bundle({ tabindex: idleTab(s, c.key) });
        return bundle(...cellBundle(s, c, send));
      }
      default:
        return bundle();
    }
  }

  /** 칸 하나의 tabindex 와 이동 처리기
   * @param {BarState} s @param {Cell} c @param {Send} send
   * @returns {[Record<string, AttrValue>, NonNullable<PropBundle["on"]>]} */
  function cellBundle(s, c, send) {
    const r = rover(s);
    return [{ tabindex: r && r.key === c.key ? "0" : "-1" }, {
      keydown: (/** @type {import("./contract").NeutralEvent} */ ev) => {
        const k = /** @type {string} */ (ev.key);
        const list = usable(s);
        if (navigate(k, list.findIndex(x => x.key === c.key), list.length, opts(s)) === null) return;
        ev.preventDefault();
        send({ type: "key", key: c.key, key2: k });
      },
      focusin: () => send({ type: "focus", key: c.key })
    }];
  }

  /** 더보기: Menu 부품이 맡는 단추와 메뉴. 항목은 접힌 묶음의 칸
   * @param {BarState} s @param {string} part @param {Send} send @returns {Array<VNode | string> | undefined} */
  function children(s, part, send) {
    if (part !== "more") return undefined;
    if (!s.more) return [];
    const folded = new Set(s.groups.slice(s.groups.length - s.listed));
    /** @type {Array<VNode | string>} */
    const entries = [];
    /** @type {string | null} */
    let last = null;
    s.items.filter(c => folded.has(c.group)).forEach(c => {
      if (last !== null && c.group !== last) entries.push({ tag: "hr", key: `sep-${c.group}`, attrs: { role: "separator", "data-cherrie-part": "more-sep" } });
      last = c.group;
      const role = c.role === "radio" ? "menuitemradio" : c.pressed ? "menuitemcheckbox" : "menuitem";
      const on = c.pressed === "true" || c.checked === "true";
      /** @type {Array<VNode | string>} */
      const kids = [];
      if (c.icon) kids.push(iconSlot(c.icon));
      kids.push({ tag: "span", key: "text", attrs: { "data-cherrie-part": "more-text" }, children: [c.label] });
      if (role !== "menuitem") kids.push({ tag: "span", key: "check", attrs: { "data-cherrie-part": "more-check" }, children: [iconSlot("check")] });
      entries.push({
        tag: "button", key: `m-${c.key}`,
        attrs: {
          type: "button", role, tabindex: "-1", disabled: flag(c.disabled),
          "aria-checked": role === "menuitem" ? null : ariaBool(on),
          name: role === "menuitemradio" ? c.group : null,
          "data-cherrie-part": "more-item"
        },
        on: { click: () => send({ type: "more-pick", key: c.key }) },
        children: kids
      });
    });
    // 단추는 막대의 칸이기도 하다. 만들어 넣는 쪽이 이 부품이라 칸 처리(tabindex·이동)도 여기서 같이 단다
    const tc = moreCell(s);
    const [cellAttrs, cellOn] = tc ? cellBundle(s, tc, send) : [{ tabindex: idleTab(s, MORE) }, {}];
    return [
      {
        tag: "button", key: "trigger",
        attrs: { type: "button", "data-cherrie": "menu", "aria-controls": menuId, "aria-label": "더보기", "data-cherrie-part": "more-trigger", ...cellAttrs },
        on: cellOn,
        children: [iconSlot("dots-three")]
      },
      { tag: "div", key: "menu", attrs: { id: menuId, popover: "auto", "data-cherrie-part": "more-menu" }, children: entries }
    ];
  }

  return createMachine({
    initial,
    transition,
    props,
    children,
    onConnect: send => {
      send({ type: "mount" });
      return () => {};
    },
    /** @type {(send: Send, get: () => BarState) => ToolbarApi} */
    api: send => ({ update: () => send({ type: "resize" }) })
  });
}
