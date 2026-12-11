/* 생성물 — 고치지 않는다. 원천: src/headless/core/toolbar.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, ref, bundle, ariaBool, flag, iconSlot, idFor } from "./machine.js";
import { navigate } from "./listbox.js";
import { menu } from "./menu.js";
const ITEM = 'button, [role="radio"], [role="checkbox"], a[href], input';
const GROUP_ATTR = "data-group";
const MORE = "$more";
export const toolbar = {
  name: "toolbar",
  parts: {
    root: { find: [{ self: true }], tag: "div" },
    strip: { find: [{ part: true }], tag: "div" },
    group: { find: [{ part: true }], tag: "div", within: "strip", many: true },
    sep: { find: [{ role: ["separator"] }], tag: "hr", within: "strip", many: true },
    item: {
      // 메뉴(더보기 등) 안의 조작부는 칸이 아니다. 더보기 단추는 코어가 만들어 넣으므로 찾지 않고 상태 안의 칸(MORE)으로 다룬다
      find: [{ native: ITEM.split(", ").map((x) => `${x}:not([role="menu"] *):not([data-cherrie-part="more"] *)`).join(", ") }],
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
    orientation: { attr: "aria-orientation", default: "horizontal" }
  },
  // 더보기 단추(data-cherrie="menu")는 Menu 부품이 맡는다. React·Vue 연결 층은 이 목록으로 그 단추에 Menu 를 붙인다
  nested: [menu],
  create: (init) => createToolbar(init)
};
const toCell = (raw) => ({
  key: raw.key,
  usable: !raw.disabled && !raw.hidden,
  disabled: !!raw.disabled,
  hidden: !!raw.hidden,
  role: raw.role || "",
  pressed: raw.pressed || "",
  checked: raw.checked || "",
  label: raw.label || "",
  icon: raw.icon || "",
  group: raw.group || "",
  more: !!raw.more
});
export function createToolbar(init) {
  const menuId = idFor(init, "toolbar-menu");
  const initial = {
    vertical: init.options.orientation === "vertical",
    items: (init.items.item || []).map(toCell),
    groups: (init.items.group || []).map((g) => g.key),
    seps: (init.items.sep || []).map((g) => g.key),
    current: null,
    folded: 0,
    // 메뉴에 든 묶음 수. 다시 넓어져도 메뉴는 마지막 것을 둔다(옛 스크립트와 같다)
    listed: 0,
    mounted: false,
    // 더보기는 처음 넘칠 때 만들고 그 뒤로는 숨겨 둔다(옛 스크립트와 같다)
    more: false
  };
  const moreCell = (
    /** @param {BarState} s */
    (s) => s.more && s.folded > 0 ? toCell({ key: MORE, label: "더보기", more: true }) : null
  );
  const usable = (
    /** @param {BarState} s @returns {Cell[]} */
    (s) => {
      const l = s.items.filter((c) => c.usable);
      const m = moreCell(s);
      return m ? l.concat(m) : l;
    }
  );
  const idleTab = (
    /** @param {BarState} s @param {string} key */
    (s, key) => s.current === key ? "0" : "-1"
  );
  const focusCell = (
    /** @param {Effect[]} fx @param {string} key */
    (fx, key) => fx.push(key === MORE ? { type: "focus-initial", strategies: [{ match: "tabbable", within: ref("more") }], fallback: ref("root") } : { type: "focus", target: ref("item", key) })
  );
  const rover = (
    /** @param {BarState} s */
    (s) => {
      const l = usable(s);
      return l.find((c) => c.key === s.current) || l[0] || null;
    }
  );
  const opts = (
    /** @param {BarState} s */
    (s) => ({ vertical: s.vertical, horizontal: !s.vertical })
  );
  const isFolded = (
    /** @param {BarState} s @param {number} gi */
    (s, gi) => s.folded > 0 && gi >= s.groups.length - s.folded
  );
  function fit(fx) {
    fx.push({ type: "fit", container: ref("strip"), items: ref("group"), alongside: ref("sep"), reserve: ref("more"), keep: 1, then: { type: "fitted" } });
  }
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
        if (folded && !s.more) {
          fit(fx);
          return { ...s, more: true };
        }
        return { ...s, folded, listed: folded || s.listed };
      }
      case "key": {
        const list = usable(s);
        const n = navigate(
          /** @type {string} */
          e.key2,
          list.findIndex((c) => c.key === e.key),
          list.length,
          opts(s)
        );
        if (n === null) return s;
        focusCell(fx, list[n].key);
        return { ...s, current: list[n].key };
      }
      case "focus":
        return s.current === e.key ? s : { ...s, current: (
          /** @type {string} */
          e.key
        ) };
      case "more-pick":
        fx.push({ type: "emit", target: ref(
          "item",
          /** @type {string} */
          e.key
        ), name: "click", native: true });
        return s;
      case "$items": {
        if (e.part === "item") return { ...s, items: (
          /** @type {any[]} */
          e.items.map(toCell)
        ) };
        if (e.part === "group") return { ...s, groups: (
          /** @type {any[]} */
          e.items.map((g) => g.key)
        ) };
        if (e.part === "sep") return { ...s, seps: (
          /** @type {any[]} */
          e.items.map((g) => g.key)
        ) };
        return s;
      }
      case "$options":
        return { ...s, vertical: (
          /** @type {any} */
          e.options.orientation === "vertical"
        ) };
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({ "aria-orientation": s.vertical ? "vertical" : void 0 });
      case "group": {
        const gi = s.groups.indexOf(
          /** @type {string} */
          key
        );
        return bundle({ [GROUP_ATTR]: key, hidden: flag(isFolded(s, gi)) });
      }
      case "sep": {
        const si = s.seps.indexOf(
          /** @type {string} */
          key
        );
        return bundle({ hidden: flag(isFolded(s, si + 1)) });
      }
      case "more":
        if (!s.more) return null;
        return bundle({ hidden: flag(!s.folded), "data-cherrie-part": "more" });
      case "item": {
        const c = s.items.find((x) => x.key === key);
        if (!c) return bundle();
        if (!c.usable) return bundle({ tabindex: idleTab(s, c.key) });
        return bundle(...cellBundle(s, c, send));
      }
      default:
        return bundle();
    }
  }
  function cellBundle(s, c, send) {
    const r = rover(s);
    return [{ tabindex: r && r.key === c.key ? "0" : "-1" }, {
      keydown: (ev) => {
        const k = (
          /** @type {string} */
          ev.key
        );
        const list = usable(s);
        if (navigate(k, list.findIndex((x) => x.key === c.key), list.length, opts(s)) === null) return;
        ev.preventDefault();
        send({ type: "key", key: c.key, key2: k });
      },
      focusin: () => send({ type: "focus", key: c.key })
    }];
  }
  function children(s, part, send) {
    if (part !== "more") return void 0;
    if (!s.more) return [];
    const folded = new Set(s.groups.slice(s.groups.length - s.listed));
    const entries = [];
    let last = null;
    s.items.filter((c) => folded.has(c.group)).forEach((c) => {
      if (last !== null && c.group !== last) entries.push({ tag: "hr", key: `sep-${c.group}`, attrs: { role: "separator", "data-cherrie-part": "more-sep" } });
      last = c.group;
      const role = c.role === "radio" ? "menuitemradio" : c.pressed ? "menuitemcheckbox" : "menuitem";
      const on = c.pressed === "true" || c.checked === "true";
      const kids = [];
      if (c.icon) kids.push(iconSlot(c.icon));
      kids.push({ tag: "span", key: "text", attrs: { "data-cherrie-part": "more-text" }, children: [c.label] });
      if (role !== "menuitem") kids.push({ tag: "span", key: "check", attrs: { "data-cherrie-part": "more-check" }, children: [iconSlot("check")] });
      entries.push({
        tag: "button",
        key: `m-${c.key}`,
        attrs: {
          type: "button",
          role,
          tabindex: "-1",
          disabled: flag(c.disabled),
          "aria-checked": role === "menuitem" ? null : ariaBool(on),
          name: role === "menuitemradio" ? c.group : null,
          "data-cherrie-part": "more-item"
        },
        on: { click: () => send({ type: "more-pick", key: c.key }) },
        children: kids
      });
    });
    const tc = moreCell(s);
    const [cellAttrs, cellOn] = tc ? cellBundle(s, tc, send) : [{ tabindex: idleTab(s, MORE) }, {}];
    return [
      {
        tag: "button",
        key: "trigger",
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
    onConnect: (send) => {
      send({ type: "mount" });
      return () => {
      };
    },
    api: (send) => ({ update: () => send({ type: "resize" }) })
  });
}
