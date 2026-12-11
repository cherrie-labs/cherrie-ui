/* 생성물 — 고치지 않는다. 원천: src/headless/core/menu.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";
export const ITEM_ROLES = ["menuitem", "menuitemcheckbox", "menuitemradio"];
export const ITEM_READ = {
  kind: { attr: "role" },
  disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] },
  checked: { attr: "aria-checked", equals: "true" },
  group: { attr: "name" },
  value: { attr: "data-value" },
  text: { text: true }
};
export const menu = {
  name: "menu",
  parts: {
    root: { find: [{ self: true }], tag: "button" },
    content: { find: [{ idref: "aria-controls" }], tag: "div" },
    item: {
      find: [{ role: ITEM_ROLES }],
      tag: "button",
      within: "content",
      many: true,
      read: ITEM_READ
    }
  },
  options: {
    popover: { part: "content", attr: "popover" }
  },
  controls: {
    open: {
      type: "boolean",
      get: (s) => s.open,
      set: (v) => v ? { type: "open", focusFirst: true } : { type: "close", returnFocus: true },
      normalize: (v) => !!v
    }
  },
  create: (init) => createMenu(init)
};
export function toItem(raw) {
  return {
    key: raw.key,
    kind: ITEM_ROLES.includes(raw.kind) ? raw.kind : "menuitem",
    disabled: !!raw.disabled,
    checked: !!raw.checked,
    group: raw.group || "",
    value: raw.value || raw.text || "",
    text: raw.text || ""
  };
}
export function pickItem(items, it) {
  if (it.kind === "menuitemcheckbox") return items.map((x) => x.key === it.key ? { ...x, checked: !x.checked } : x);
  if (it.kind === "menuitemradio") return items.map((x) => x.kind === "menuitemradio" && x.group === it.group ? { ...x, checked: x.key === it.key } : x);
  return items;
}
export function itemAttrs(it, highlighted) {
  if (!it) return { role: "menuitem", tabindex: "-1" };
  const checkable = it.kind !== "menuitem";
  return {
    role: it.kind,
    tabindex: "-1",
    "aria-checked": checkable ? ariaBool(it.checked) : void 0,
    "data-checked": checkable ? flag(it.checked) : void 0,
    "data-disabled": flag(it.disabled),
    "data-highlighted": flag(highlighted)
  };
}
export function createMenu(init) {
  const anchor = createAnchor(init);
  const contentId = init.ids.content || idFor(init, "menu");
  const initial = {
    open: false,
    focusFirst: true,
    focusedKey: null,
    items: (init.items.item || []).map(toItem),
    popover: (
      /** @type {string} */
      init.options.popover || "auto"
    )
  };
  const enabled = (s) => s.items.filter((it) => !it.disabled);
  function focusAt(s, i, fx) {
    const list = enabled(s);
    if (!list.length) return;
    const it = list[(i + list.length) % list.length];
    fx.push({ type: "focus", target: ref("item", it.key) });
  }
  function close(s, fx, returnFocus) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("content") });
    if (returnFocus) fx.push({ type: "focus", target: ref("root"), onlyIfFocusIn: [ref("content"), ref("root")], orBody: true });
    return s;
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "open":
        if (s.open) return s;
        fx.push({ type: "show-popover", target: ref("content") });
        return { ...s, focusFirst: e.focusFirst !== false };
      case "close":
        return close(s, fx, e.returnFocus !== false);
      case "toggle": {
        const isOpen = e.newState === "open";
        if (isOpen && s.focusFirst) {
          const list = enabled(s);
          const checked = s.items.find((it) => it.checked);
          const first = checked && list.includes(checked) ? checked : list[0];
          if (first) fx.push({ type: "focus", target: ref("item", first.key) });
        }
        if (isOpen) fx.push(placeEffect("content", "root"));
        if (!isOpen) fx.push({ type: "focus", target: ref("root"), onlyIfFocusIn: [ref("content")], orBody: true });
        return { ...s, open: isOpen, focusFirst: true, focusedKey: isOpen ? s.focusedKey : null };
      }
      case "trigger-click":
        return { ...s, focusFirst: e.detail === 0 };
      case "trigger-arrow":
        if (!s.open) return transition(s, { type: "open", focusFirst: true }, fx);
        focusAt(s, e.key === "ArrowDown" ? 0 : -1, fx);
        return s;
      case "content-key": {
        const list = enabled(s);
        const i = list.findIndex((it) => it.key === s.focusedKey);
        if (e.key === "ArrowDown") focusAt(s, i + 1, fx);
        else if (e.key === "ArrowUp") focusAt(s, i < 0 ? -1 : i - 1, fx);
        else if (e.key === "Home") focusAt(s, 0, fx);
        else if (e.key === "End") focusAt(s, -1, fx);
        else if (e.key === "Tab") return close(s, fx, false);
        return s;
      }
      case "item-click": {
        const it = s.items.find((x) => x.key === e.key);
        if (!it || it.disabled) return s;
        const items = pickItem(s.items, it);
        const now = items.find((x) => x.key === it.key);
        fx.push({
          type: "emit",
          target: ref("root"),
          name: `cherrie-${init.name}:select`,
          detail: { item: ref("item", it.key), value: it.value, checked: !!(now && now.checked) }
        });
        const next = { ...s, items };
        return close(next, fx, true);
      }
      case "item-focus":
        return s.focusedKey === e.key ? s : { ...s, focusedKey: (
          /** @type {string} */
          e.key
        ) };
      case "item-blur":
        return s.focusedKey === e.key ? { ...s, focusedKey: null } : s;
      case "$items": {
        if (e.part !== "item") return s;
        return { ...s, items: (
          /** @type {any[]} */
          e.items.map(toItem)
        ) };
      }
      case "$options":
        return { ...s, popover: (
          /** @type {any} */
          e.options.popover || "auto"
        ) };
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({
          popovertarget: contentId,
          "aria-haspopup": "menu",
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open)
        }, {
          click: (ev) => send({ type: "trigger-click", detail: ev.detail }),
          keydown: (ev) => {
            if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") return;
            ev.preventDefault();
            send({ type: "trigger-arrow", key: ev.key });
          }
        }, anchor.anchorStyle);
      case "content":
        return bundle({
          id: contentId,
          role: "menu",
          popover: s.popover,
          hidden: false,
          "data-open": flag(s.open)
        }, {
          keydown: (ev) => {
            if (["ArrowDown", "ArrowUp", "Home", "End"].includes(
              /** @type {string} */
              ev.key
            )) ev.preventDefault();
            send({ type: "content-key", key: ev.key });
          },
          toggle: (ev) => send({ type: "toggle", newState: ev.newState })
        }, anchor.floatStyle);
      case "item": {
        const it = s.items.find((x) => x.key === key);
        if (!it) return bundle(itemAttrs(void 0, false));
        return bundle(itemAttrs(it, s.focusedKey === it.key), {
          click: () => send({ type: "item-click", key: it.key }),
          focusin: () => send({ type: "item-focus", key: it.key }),
          focusout: () => send({ type: "item-blur", key: it.key })
        });
      }
      default:
        return bundle();
    }
  }
  return createMachine({
    initial,
    transition,
    props,
    controls: menu.controls,
    // 메뉴의 열림은 브라우저 popover 가 원천이다(popovertarget, 바깥 누르기, Esc). toggle 은 이미 일어난 일이라 관문을 지나지 않고,
    // 바깥이 open 을 제어하면 연결 층이 부모에게 알린 뒤 부모 값으로 되돌린다
    facts: ["toggle"],
    api: (send) => ({
      open: () => send({ type: "open", focusFirst: true }),
      close: () => send({ type: "close", returnFocus: true })
    })
  });
}
