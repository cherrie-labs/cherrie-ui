/* Menu — 단추를 누르면 열리는 동작 목록. DOM 을 모른다.
   뿌리는 여는 단추(data-cherrie="menu", aria-controls="메뉴 id")다. 메뉴는 popover 로 최상위 층에 뜬다.
   열고 닫기·바깥 누르기·Esc 는 popover(popovertarget)가, 자리는 CSS anchor positioning 이 맡는다.
   코어는 키보드, 고르기, 초점 요청만 낸다. 항목은 role=menuitem|menuitemcheckbox|menuitemradio 로 찾는다.
   항목의 체크·꺼짐은 마크업의 aria-checked·disabled·aria-disabled 가 원천이다. 앱이 바꾸면($items) 코어가 따른다. */

import { createMachine, flag, ariaBool, ref, bundle, idFor } from "./machine.js";
import { createAnchor, placeEffect } from "./float.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {(e: MachineEvent) => void} Send */

/**
 * @typedef {{ key: string, kind: string, disabled: boolean, checked: boolean, group: string, value: string, text: string }} MenuItem
 * @typedef {{
 *   open: boolean,
 *   focusFirst: boolean,
 *   focusedKey: string | null,
 *   items: MenuItem[],
 *   popover: string,
 * }} MenuState
 */

/** 메뉴 항목의 역할. ContextMenu 도 같은 항목을 쓴다 */
export const ITEM_ROLES = ["menuitem", "menuitemcheckbox", "menuitemradio"];

/** 메뉴 항목에서 읽는 것(마크업이 원천). ContextMenu 가 같은 읽기에 하위 메뉴 칸을 더해 쓴다
 * @type {Record<string, import("./contract").ReadSpec>} */
export const ITEM_READ = {
  kind: { attr: "role" },
  disabled: { any: [{ prop: "disabled" }, { attr: "aria-disabled", equals: "true" }] },
  checked: { attr: "aria-checked", equals: "true" },
  group: { attr: "name" },
  value: { attr: "data-value" },
  text: { text: true }
};

/**
 * 명령형 API
 * @typedef {{ open: () => void, close: () => void }} MenuApi
 */
/**
 * 사건(cherrie-<이름>:<사건>)과 detail
 * @typedef {{ select: { item: Element | null, value: string, checked: boolean } }} MenuEvents
 */

/** @type {import("./contract").ComponentSpec<MenuApi, MenuEvents>} */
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
      get: (/** @type {MenuState} */ s) => s.open,
      set: v => (v ? { type: "open", focusFirst: true } : { type: "close", returnFocus: true }),
      normalize: v => !!v
    }
  },
  create: init => createMenu(init)
};

/** @param {any} raw @returns {MenuItem} */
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

/**
 * 항목 하나를 골랐을 때의 항목 목록: 체크 항목은 뒤집고, 라디오 항목은 같은 name 묶음에서 그것만 켠다
 * @param {MenuItem[]} items @param {MenuItem} it @returns {MenuItem[]}
 */
export function pickItem(items, it) {
  if (it.kind === "menuitemcheckbox") return items.map(x => (x.key === it.key ? { ...x, checked: !x.checked } : x));
  if (it.kind === "menuitemradio") return items.map(x => (x.kind === "menuitemradio" && x.group === it.group ? { ...x, checked: x.key === it.key } : x));
  return items;
}

/**
 * 항목 하나의 속성(역할, 체크, 꺼짐, 강조). 처리기는 부품이 단다
 * @param {MenuItem | undefined} it @param {boolean} highlighted
 */
export function itemAttrs(it, highlighted) {
  // 역할은 항목의 kind(마크업의 role 이 원천). 아직 읽지 않은 항목(처음 그리기)·역할을 주지 않은 항목은 menuitem
  if (!it) return { role: "menuitem", tabindex: "-1" };
  const checkable = it.kind !== "menuitem";
  return {
    role: it.kind,
    tabindex: "-1",
    "aria-checked": checkable ? ariaBool(it.checked) : undefined,
    "data-checked": checkable ? flag(it.checked) : undefined,
    "data-disabled": flag(it.disabled),
    "data-highlighted": flag(highlighted)
  };
}

/** @param {MachineInit} init */
export function createMenu(init) {
  const anchor = createAnchor(init);
  const contentId = init.ids.content || idFor(init, "menu");

  /** @type {MenuState} */
  const initial = {
    open: false,
    focusFirst: true,
    focusedKey: null,
    items: (init.items.item || []).map(toItem),
    popover: /** @type {string} */ (init.options.popover) || "auto"
  };

  /** @param {MenuState} s */
  const enabled = s => s.items.filter(it => !it.disabled);

  /** 고를 수 있는 항목 가운데 i 번째(넘치면 감아 돈다)로 초점 @param {MenuState} s @param {number} i @param {Effect[]} fx */
  function focusAt(s, i, fx) {
    const list = enabled(s);
    if (!list.length) return;
    const it = list[(i + list.length) % list.length];
    fx.push({ type: "focus", target: ref("item", it.key) });
  }

  /** 닫기. returnFocus 면 초점이 메뉴·단추에 있었을 때만 단추로 돌린다(선택 처리기가 초점을 옮겼으면 두지 않는다)
   * @param {MenuState} s @param {Effect[]} fx @param {boolean} returnFocus @returns {MenuState} */
  function close(s, fx, returnFocus) {
    if (!s.open) return s;
    fx.push({ type: "hide-popover", target: ref("content") });
    if (returnFocus) fx.push({ type: "focus", target: ref("root"), onlyIfFocusIn: [ref("content"), ref("root")], orBody: true });
    return s;
  }

  /** @param {MenuState} s @param {MachineEvent} e @param {Effect[]} fx @returns {MenuState} */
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
          const checked = s.items.find(it => it.checked);
          const first = checked && list.includes(checked) ? checked : list[0];
          if (first) fx.push({ type: "focus", target: ref("item", first.key) });
        }
        if (isOpen) fx.push(placeEffect("content", "root"));
        if (!isOpen) fx.push({ type: "focus", target: ref("root"), onlyIfFocusIn: [ref("content")], orBody: true });
        return { ...s, open: isOpen, focusFirst: true, focusedKey: isOpen ? s.focusedKey : null };
      }
      case "trigger-click":
        // 마우스로 연 메뉴는 초점을 옮기지 않는다(키보드·Enter 로 누른 click 은 detail 이 0)
        return { ...s, focusFirst: e.detail === 0 };
      case "trigger-arrow":
        if (!s.open) return transition(s, { type: "open", focusFirst: true }, fx);
        focusAt(s, e.key === "ArrowDown" ? 0 : -1, fx);
        return s;
      case "content-key": {
        const list = enabled(s);
        const i = list.findIndex(it => it.key === s.focusedKey);
        if (e.key === "ArrowDown") focusAt(s, i + 1, fx);
        else if (e.key === "ArrowUp") focusAt(s, i < 0 ? -1 : i - 1, fx);
        else if (e.key === "Home") focusAt(s, 0, fx);
        else if (e.key === "End") focusAt(s, -1, fx);
        else if (e.key === "Tab") return close(s, fx, false);
        return s;
      }
      case "item-click": {
        const it = s.items.find(x => x.key === e.key);
        if (!it || it.disabled) return s;
        const items = pickItem(s.items, it);
        const now = items.find(x => x.key === it.key);
        fx.push(/** @satisfies {import("./contract").Emit<MenuEvents, "select">} */ ({
          type: "emit", target: ref("root"), name: `cherrie-${init.name}:select`,
          detail: { item: ref("item", it.key), value: it.value, checked: !!(now && now.checked) }
        }));
        const next = { ...s, items };
        return close(next, fx, true);
      }
      case "item-focus":
        return s.focusedKey === e.key ? s : { ...s, focusedKey: /** @type {string} */ (e.key) };
      case "item-blur":
        return s.focusedKey === e.key ? { ...s, focusedKey: null } : s;
      case "$items": {
        if (e.part !== "item") return s;
        // 마크업이 원천이다: 앱이 aria-checked·aria-disabled 를 바꾸면 그대로 받아들인다(data-checked 는 묶음이 함께 맞춘다).
        // 코어가 고른 결과는 묶음으로 마크업에 먼저 적히므로, 다시 읽어도 같은 값이 돌아온다
        return { ...s, items: /** @type {any[]} */ (e.items).map(toItem) };
      }
      case "$options":
        return { ...s, popover: /** @type {any} */ (e.options).popover || "auto" };
      default:
        return s;
    }
  }

  /** @param {MenuState} s @param {string} part @param {string | undefined} key @param {Send} send */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({
          popovertarget: contentId,
          "aria-haspopup": "menu",
          "aria-expanded": ariaBool(s.open),
          "data-expanded": flag(s.open)
        }, {
          click: ev => send({ type: "trigger-click", detail: ev.detail }),
          keydown: ev => {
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
          keydown: ev => {
            if (["ArrowDown", "ArrowUp", "Home", "End"].includes(/** @type {string} */ (ev.key))) ev.preventDefault();
            send({ type: "content-key", key: ev.key });
          },
          toggle: ev => send({ type: "toggle", newState: ev.newState })
        }, anchor.floatStyle);
      case "item": {
        const it = s.items.find(x => x.key === key);
        if (!it) return bundle(itemAttrs(undefined, false));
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
    /** @type {(send: Send, get: () => MenuState) => MenuApi} */
    api: send => ({
      open: () => send({ type: "open", focusFirst: true }),
      close: () => send({ type: "close", returnFocus: true })
    })
  });
}
