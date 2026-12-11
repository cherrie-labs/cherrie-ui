/* ContextMenu — 오른쪽 단추·메뉴 키·Shift+F10·터치 길게 누르기(500ms)로 누른 자리에 여는 메뉴. DOM 을 모른다.
   뿌리는 영역(data-cherrie="context-menu", data-context-menu="메뉴 id")이다. 영역 안 어디서든 열린다.
   어느 요소에서 열었는지는 가장 가까운 [data-context-target](target 부위, 없으면 영역)이 cherrie-context-menu:select 의 detail.target 으로 간다.
   메뉴는 popover(manual)로 최상위 층에 뜨고, 자리는 누른 점이다(place-point 효과). 바깥 누르기·창 크기·스크롤·창 초점 잃기로 닫는다(listen 효과).
   항목은 Menu 와 같다(menu.js 의 ITEM_ROLES·ITEM_READ·toItem·pickItem·itemAttrs). 하위 메뉴는 aria-haspopup="menu" 항목이 aria-controls 로 가리키는 role=menu 다. */

import { createMachine, flag, ariaBool, ref, bundle } from "./machine.js";
import { ITEM_ROLES, ITEM_READ, toItem, pickItem, itemAttrs } from "./menu.js";

/** @typedef {import("./contract").ComponentSpec} ComponentSpec */
/** @typedef {import("./contract").MachineInit} MachineInit */
/** @typedef {import("./contract").MachineEvent} MachineEvent */
/** @typedef {import("./contract").Effect} Effect */
/** @typedef {import("./contract").PropBundle} PropBundle */
/** @typedef {import("./contract").ReadSpec} ReadSpec */
/** @typedef {(e: MachineEvent) => void} Send */

const LONG_PRESS = 500, MOVE_SLOP = 10, FRESH_MS = 400;

/**
 * 명령형 API
 * @typedef {{ open: (x: number, y: number) => void, close: () => void }} ContextMenuApi
 */
/**
 * 사건(cherrie-context-menu:<사건>)과 detail
 * @typedef {{
 *   open: { target: Element | null, x: number, y: number },
 *   select: { item: Element | null, value: string, checked: boolean, target: Element | null },
 * }} ContextMenuEvents
 */

/** @type {import("./contract").ComponentSpec<ContextMenuApi, ContextMenuEvents>} */
export const contextMenu = {
  name: "context-menu",
  parts: {
    /** 영역. 오른쪽 단추·키·길게 누르기를 받는다 */
    root: { find: [{ self: true }], tag: "div" },
    /** 연 자리의 대상([data-context-target]). 고른 사건의 detail.target 이다 */
    target: { find: [{ attr: "data-context-target" }], many: true, tag: "div" },
    /** 메뉴. 영역의 data-context-menu 가 가리킨다 */
    content: { find: [{ idref: "data-context-menu" }], tag: "div" },
    /** 하위 메뉴(메뉴 안의 role=menu) */
    submenu: { find: [{ role: ["menu"] }], within: "content", many: true, tag: "div", read: { id: { attr: "id" } } },
    item: {
      find: [{ role: ITEM_ROLES }],
      tag: "button",
      within: "content",
      many: true,
      read: {
        .../** @type {Record<string, ReadSpec>} */ (ITEM_READ),
        sub: { attr: "aria-haspopup", equals: "menu" },
        controls: { attr: "aria-controls" },
        menu: { ancestor: "[role=menu]", attr: "id" }
      }
    }
  },
  options: {
    contentId: { part: "content", attr: "id" }
  },
  create: init => createContextMenu(init)
};

/**
 * @typedef {import("./menu.js").MenuItem & { sub: boolean, controls: string, menu: string }} CtxItem
 * @typedef {{
 *   open: boolean, contentId: string,
 *   items: CtxItem[], subs: Array<{ key: string, id: string }>,
 *   focusedKey: string | null,
 *   targetKey: string | null, returnKey: string | null,
 *   flipX: boolean, flipY: boolean, emitOpen: boolean,
 *   sub: { key: string, id: string } | null, subFlip: boolean, subShift: number, subClosing: string | null,
 *   fresh: boolean,
 *   press: { x: number, y: number, target: string | null } | null,
 *   suppressClick: boolean,
 * }} CtxState
 */

/** @param {any} raw @returns {CtxItem} */
const toCtxItem = raw => ({ ...toItem(raw), sub: !!raw.sub, controls: raw.controls || "", menu: raw.menu || "" });

/** @param {MachineInit} init */
export function createContextMenu(init) {
  /** @type {CtxState} */
  const initial = {
    open: false,
    contentId: /** @type {string} */ (init.options.contentId || ""),
    items: (init.items.item || []).map(toCtxItem),
    subs: (init.items.submenu || []).map(x => ({ key: x.key, id: /** @type {string} */ (x.id) || "" })),
    focusedKey: null,
    targetKey: null,
    returnKey: null,
    flipX: false,
    flipY: false,
    emitOpen: false,
    sub: null,
    subFlip: false,
    subShift: 0,
    subClosing: null,
    fresh: false,
    press: null,
    suppressClick: false
  };

  const targetRef = /** @param {CtxState} s */ s => (s.targetKey ? ref("target", s.targetKey) : ref("root"));
  /** 이 메뉴(id)의 고를 수 있는 항목 */
  const itemsOf = /** @param {CtxState} s @param {string} menuId */ (s, menuId) => s.items.filter(it => it.menu === menuId && !it.disabled);

  /** @param {CtxState} s @param {string} menuId @param {number} i @param {Effect[]} fx */
  function focusAt(s, menuId, i, fx) {
    const list = itemsOf(s, menuId);
    if (!list.length) return;
    fx.push({ type: "focus", target: ref("item", list[(i + list.length) % list.length].key) });
  }

  /** @param {CtxState} s @param {CtxItem} it @param {boolean} focusFirst @param {Effect[]} fx @returns {CtxState} */
  function showSub(s, it, focusFirst, fx) {
    const found = s.subs.find(x => x.id === it.controls);
    if (!found) return s;
    if (s.sub && s.sub.key === found.key) {
      if (focusFirst) focusAt(s, found.id, 0, fx);
      return s;
    }
    let next = hideSub(s, false, fx);
    next = { ...next, sub: { key: found.key, id: found.id }, subFlip: false, subShift: 0, subClosing: next.subClosing === found.id ? null : next.subClosing };
    // 보인 뒤(묶음이 hidden 을 뗀 뒤)에 재어 넘치면 왼쪽으로 뒤집고 위아래로 옮긴다
    // 첫 항목 초점은 잰 결과(뒤집기)를 적은 뒤에 준다. 먼저 주면 넘친 하위 메뉴로 쪽이 밀려 스크롤로 닫힌다
    fx.push({ type: "measure-fit", target: ref("submenu", found.key), then: { type: "sub-fit", id: found.id, focusFirst: !!focusFirst } });
    return next;
  }

  /** @param {CtxState} s @param {boolean} returnFocus @param {Effect[]} fx @returns {CtxState} */
  function hideSub(s, returnFocus, fx) {
    if (!s.sub) return s;
    const was = s.sub;
    fx.push({ type: "exit", target: ref("submenu", was.key), then: { type: "sub-exit-done", id: was.id } });
    if (returnFocus) {
      const opener = s.items.find(it => it.sub && it.controls === was.id);
      if (opener) fx.push({ type: "focus", target: ref("item", opener.key) });
    }
    return { ...s, sub: null, subClosing: was.id };
  }

  /** @param {CtxState} s @param {{ x?: number, y?: number, target?: string | null, keyboard: boolean }} o @param {Effect[]} fx @returns {CtxState} */
  function openAt(s, o, fx) {
    const wasOpen = s.open;
    let next = { ...s, open: true, targetKey: o.target || null, emitOpen: true, fresh: true };
    if (!wasOpen) {
      next.returnKey = o.target || null;
      fx.push({ type: "show-popover", target: ref("content") });
      fx.push({ type: "listen", id: "outside", target: ref("content"), on: "window", events: ["pointerdown"], capture: true, outside: true, then: { type: "dismiss" } });
      fx.push({ type: "listen", id: "window", target: ref("content"), on: "window", events: ["resize", "blur"], then: { type: "dismiss" } });
      // 스크롤은 어느 상자에서 나도 닫는다(잡기 단계). blur 는 요소의 초점 잃기까지 잡으므로 함께 두지 않는다
      fx.push({ type: "listen", id: "scroll", target: ref("content"), on: "window", events: ["scroll"], capture: true, then: { type: "dismiss" } });
    } else {
      next = hideSub(next, false, fx);
    }
    fx.push(o.keyboard
      ? { type: "place-point", target: ref("content"), at: o.target ? ref("target", o.target) : ref("root"), then: { type: "placed" } }
      : { type: "place-point", target: ref("content"), x: o.x, y: o.y, then: { type: "placed" } });
    if (o.keyboard) focusAt(next, next.contentId, 0, fx);
    else fx.push({ type: "focus", target: ref("content"), preventScroll: true });
    fx.push({ type: "cancel-timer", id: "fresh" });
    fx.push({ type: "timer", id: "fresh", ms: FRESH_MS, then: { type: "stale" } });
    return next;
  }

  /** @param {CtxState} s @param {boolean} returnFocus @param {Effect[]} fx @returns {CtxState} */
  function close(s, returnFocus, fx) {
    if (!s.open) return s;
    let next = hideSub(s, false, fx);
    fx.push({ type: "unlisten", id: "outside" });
    fx.push({ type: "unlisten", id: "window" });
    fx.push({ type: "unlisten", id: "scroll" });
    fx.push({ type: "hide-popover", target: ref("content") });
    if (returnFocus && s.returnKey) fx.push({ type: "focus", target: ref("target", s.returnKey), preventScroll: true });
    next = { ...next, open: false, focusedKey: null, returnKey: null };
    return next;
  }

  /** @param {CtxState} s @param {MachineEvent} e @param {Effect[]} fx @returns {CtxState} */
  function transition(s, e, fx) {
    switch (e.type) {
      case "context": {
        // 길게 누르기·키보드가 방금 연 뒤 따라온 contextmenu 는 버린다
        if (s.open && s.fresh) return s;
        return openAt(s, { x: /** @type {number} */ (e.x), y: /** @type {number} */ (e.y), target: /** @type {string | null} */ (e.target), keyboard: !!e.keyboard }, fx);
      }
      case "open-key":
        return openAt(s, { target: /** @type {string | null} */ (e.target), keyboard: true }, fx);
      case "open-at":
        return openAt(s, { x: /** @type {number} */ (e.x), y: /** @type {number} */ (e.y), target: /** @type {string | null} */ (e.target || null), keyboard: false }, fx);
      case "placed": {
        const next = { ...s, flipX: !!e.flipX, flipY: !!e.flipY, emitOpen: false };
        if (s.emitOpen) fx.push(/** @satisfies {import("./contract").Emit<ContextMenuEvents, "open">} */ ({ type: "emit", target: ref("root"), name: `cherrie-${init.name}:open`, detail: { target: targetRef(s), x: /** @type {number} */ (e.x), y: /** @type {number} */ (e.y) } }));
        return next;
      }
      case "stale":
        return s.fresh ? { ...s, fresh: false } : s;
      case "press": {
        fx.push({ type: "cancel-timer", id: "press" });
        fx.push({ type: "timer", id: "press", ms: LONG_PRESS, then: { type: "long-press" } });
        return { ...s, press: { x: /** @type {number} */ (e.x), y: /** @type {number} */ (e.y), target: /** @type {any} */ (e.target) || null } };
      }
      case "press-move": {
        if (!s.press) return s;
        if (Math.abs(/** @type {number} */ (e.x) - s.press.x) <= MOVE_SLOP && Math.abs(/** @type {number} */ (e.y) - s.press.y) <= MOVE_SLOP) return s;
        fx.push({ type: "cancel-timer", id: "press" });
        return { ...s, press: null };
      }
      case "press-end":
        if (!s.press) return s;
        fx.push({ type: "cancel-timer", id: "press" });
        return { ...s, press: null };
      case "long-press": {
        if (!s.press) return s;
        const p = s.press;
        return openAt({ ...s, press: null, suppressClick: true }, { x: p.x, y: p.y, target: p.target, keyboard: false }, fx);
      }
      case "click-suppressed":
        return s.suppressClick ? { ...s, suppressClick: false } : s;
      case "dismiss":
        return close(s, false, fx);
      case "close":
        return close(s, e.returnFocus !== false, fx);
      case "menu-key": {
        const cur = s.items.find(it => it.key === s.focusedKey);
        const menuId = cur ? cur.menu : s.contentId;
        const list = itemsOf(s, menuId);
        const i = cur ? list.indexOf(cur) : -1;
        const k = e.key;
        if (k === "ArrowDown") focusAt(s, menuId, i + 1, fx);
        else if (k === "ArrowUp") focusAt(s, menuId, i < 0 ? -1 : i - 1, fx);
        else if (k === "Home") focusAt(s, menuId, 0, fx);
        else if (k === "End") focusAt(s, menuId, -1, fx);
        else if (k === "ArrowRight") { if (cur && cur.sub) return showSub(s, cur, true, fx); }
        else if (k === "ArrowLeft") { if (menuId !== s.contentId) return hideSub(s, true, fx); }
        else if (k === "Escape") return menuId !== s.contentId ? hideSub(s, true, fx) : close(s, true, fx);
        else if (k === "Tab") return close(s, true, fx);
        return s;
      }
      case "item-click": {
        const it = s.items.find(x => x.key === e.key);
        if (!it || it.disabled) return s;
        if (it.sub) return showSub(s, it, e.detail === 0, fx);
        const items = /** @type {CtxItem[]} */ (pickItem(s.items, it));
        const now = items.find(x => x.key === it.key);
        fx.push(/** @satisfies {import("./contract").Emit<ContextMenuEvents, "select">} */ ({
          type: "emit", target: ref("root"), name: `cherrie-${init.name}:select`,
          detail: { item: ref("item", it.key), value: it.value, checked: !!(now && now.checked), target: targetRef(s) }
        }));
        return close({ ...s, items }, true, fx);
      }
      case "item-over": {
        const it = s.items.find(x => x.key === e.key);
        if (!it) return s;
        if (it.sub) return it.menu === s.contentId || (s.sub && it.menu === s.sub.id) ? showSub(s, it, false, fx) : s;
        return it.menu === s.contentId && s.sub ? hideSub(s, false, fx) : s;
      }
      case "item-focus":
        return s.focusedKey === e.key ? s : { ...s, focusedKey: /** @type {string} */ (e.key) };
      case "item-blur":
        return s.focusedKey === e.key ? { ...s, focusedKey: null } : s;
      case "sub-fit":
        if (!s.sub || s.sub.id !== e.id) return s;
        if (e.focusFirst) focusAt(s, s.sub.id, 0, fx);
        return { ...s, subFlip: !!e.flip, subShift: Number(e.shift) || 0 };
      case "sub-exit-done":
        return s.subClosing === e.id ? { ...s, subClosing: null } : s;
      case "$items":
        if (e.part === "item") return { ...s, items: /** @type {any[]} */ (e.items).map(toCtxItem) };
        if (e.part === "submenu") return { ...s, subs: /** @type {any[]} */ (e.items).map(x => ({ key: x.key, id: x.id || "" })) };
        return s;
      case "$options":
        return { ...s, contentId: /** @type {any} */ (e.options).contentId || "" };
      default:
        return s;
    }
  }

  /** @param {CtxState} s @param {string} part @param {string | undefined} key @param {Send} send @returns {PropBundle | null} */
  function props(s, part, key, send) {
    switch (part) {
      case "root":
        return bundle({}, {
          contextmenu: (ev, info) => {
            ev.preventDefault();
            // 메뉴 키로 난 contextmenu 는 좌표가 0,0 이고 누른 횟수가 0 이다
            const keyboard = ev.clientX === 0 && ev.clientY === 0 && ev.detail === 0;
            send({ type: "context", x: ev.clientX, y: ev.clientY, keyboard, target: (info.targetItems || {}).target || null });
          },
          keydown: (ev, info) => {
            if (ev.key !== "ContextMenu" && !(ev.shiftKey && ev.key === "F10")) return;
            ev.preventDefault();
            send({ type: "open-key", target: (info.targetItems || {}).target || null });
          },
          pointerdown: (ev, info) => {
            if (ev.pointerType === "mouse") return;
            send({ type: "press", x: ev.clientX, y: ev.clientY, target: (info.targetItems || {}).target || null });
          },
          pointermove: ev => { if (s.press) send({ type: "press-move", x: ev.clientX, y: ev.clientY }); },
          pointerup: () => { if (s.press) send({ type: "press-end" }); },
          pointercancel: () => { if (s.press) send({ type: "press-end" }); },
          click: ev => {
            // 길게 누르기로 연 뒤 따라오는 click 은 영역 안 요소에 닿지 않게 한다
            if (!s.suppressClick) return;
            ev.preventDefault();
            ev.stopPropagation();
            send({ type: "click-suppressed" });
          }
        });
      case "target":
        return bundle();
      case "content":
        return bundle({
          role: "menu",
          // 자리는 누른 점이라 anchor 없이 쓴다. 닫기는 코어가 한다
          popover: "manual",
          hidden: false,
          tabindex: "-1",
          "data-open": flag(s.open),
          "data-x": s.flipX ? "end" : null,
          "data-y": s.flipY ? "end" : null
        }, {
          keydown: ev => {
            const k = ev.key;
            const cur = s.items.find(it => it.key === s.focusedKey);
            const inSub = !!cur && cur.menu !== s.contentId;
            if (["ArrowDown", "ArrowUp", "Home", "End", "Escape", "Tab"].includes(/** @type {string} */ (k))) ev.preventDefault();
            if (k === "ArrowRight" && cur && cur.sub) ev.preventDefault();
            if ((k === "ArrowLeft" && inSub) || k === "Escape") { if (k === "ArrowLeft") ev.preventDefault(); ev.stopPropagation(); }
            send({ type: "menu-key", key: k });
          },
          contextmenu: ev => ev.preventDefault()
        });
      case "submenu": {
        const sub = s.subs.find(x => x.key === key);
        if (!sub) return bundle();
        const shown = !!s.sub && s.sub.id === sub.id;
        const closing = !shown && s.subClosing === sub.id;
        return bundle({
          hidden: flag(!shown && !closing),
          "data-open": flag(shown),
          "data-closing": flag(closing),
          "data-side": shown && s.subFlip ? "left" : null
        }, {}, { translate: shown && s.subShift ? `0 ${s.subShift}px` : null });
      }
      case "item": {
        const it = s.items.find(x => x.key === key);
        if (!it) return bundle(itemAttrs(undefined, false));
        const expanded = it.sub ? !!s.sub && s.sub.id === it.controls : false;
        return bundle({
          ...itemAttrs(it, s.focusedKey === it.key),
          "aria-expanded": it.sub ? ariaBool(expanded) : undefined,
          "data-expanded": it.sub ? flag(expanded) : undefined
        }, {
          click: ev => send({ type: "item-click", key: it.key, detail: ev.detail }),
          pointerover: () => send({ type: "item-over", key: it.key }),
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
    /** @param {Send} send */
    api: send => /** @satisfies {ContextMenuApi} */ ({
      /** 영역의 이 점에 연다. target 은 쓰지 않는다(영역이 대상이다) */
      open: (/** @type {number} */ x, /** @type {number} */ y) => send({ type: "open-at", x, y }),
      close: () => send({ type: "close", returnFocus: true })
    })
  });
}
