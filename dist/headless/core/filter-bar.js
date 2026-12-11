/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/filter-bar.js. 다시 만들기: node scripts/build_packages.mjs */
import { createMachine, flag, ariaBool, ref, bundle, idFor, iconSlot } from "./machine.js";
import { bottomSheet } from "./bottom-sheet.js";
const PRESSED = '[aria-pressed="true"]:not([data-default])';
const DEFAULT_OFF = '[aria-pressed][data-default]:not([aria-pressed="true"])';
const MULTI = ':has(> [aria-multiselectable="true"])';
const SELECTS = `select:not(${MULTI} select)`;
const CHECKS = 'input[type="checkbox"], input[type="radio"]';
const RANGES = 'input[type="range"]';
const PICKED = `${MULTI}:has([data-cherrie-part="tag"])`;
const BODY = '[data-cherrie-part="body"]';
const RESET = "filter-bar-reset";
export const FILTER_BAR_PARTS = { root: { find: [{ self: true }], tag: "div" }, search: { find: [{ native: ':scope > :has(input[type="search"])' }], tag: "div" }, group: { find: [{ native: ":scope > [data-narrow]" }], many: true, tag: "div", live: true, movable: true, read: { narrow: { attr: "data-narrow", default: "" }, pressed: { count: PRESSED, default: 0 }, changed: { count: `${SELECTS}, ${CHECKS}, ${RANGES}`, changed: true, default: 0 }, picked: { count: PICKED, default: 0 } } }, toggle: { tag: "button", generate: { tag: "button", near: "search", where: "after", fallback: [{ near: "root", where: "prepend" }] } }, sheet: { find: [{ idref: "data-sheet" }], tag: "dialog", generate: { tag: "dialog", near: "root", where: "body" } }, reset: { find: [{ attr: "data-filter-reset" }], within: "sheet", many: true, tag: "button" } };
export const filterBar = { name: "filter-bar", parts: FILTER_BAR_PARTS, options: { sheet: { attr: "data-sheet", default: "" }, sheetFound: { part: "sheet", attr: "data-cherrie", present: true, default: false }, sheetMade: { part: "sheet", attr: "data-filter-bar-sheet", equals: "made", default: false }, sheetBody: { part: "sheet", count: BODY, default: 0 } }, nested: [bottomSheet], create: (init) => createFilterBar(init) };
const num = (v) => typeof v === "number" && Number.isFinite(v) ? v : 0;
function readGroups(list) {
  return (list || []).map((it) => ({ key: String(it.key), narrow: typeof it.narrow === "string" ? it.narrow : "", pressed: num(it.pressed), changed: num(it.changed), picked: num(it.picked) }));
}
const sameGroups = (a, b) => a.length === b.length && a.every((g, i) => {
  const h = b[i];
  return g.key === h.key && g.narrow === h.narrow && g.pressed === h.pressed && g.changed === h.changed && g.picked === h.picked;
});
const isAuthor = (o) => !!o.sheetFound && !o.sheetMade;
const hasBody = (o) => num(o.sheetBody) > 0;
export function createFilterBar(init) {
  const o = init.options;
  const given = typeof o.sheet === "string" ? o.sheet : "";
  const made = idFor(init, "sheet");
  const sid = given || made;
  const tid = `${sid}-title`, bid = `${sid}-body`;
  const initial = { groups: readGroups(init.items.group), parked: false, given, author: isAuthor(o), body: hasBody(o) };
  const folded = (s) => s.groups.filter((g) => g.narrow === "sheet");
  const count = (s) => folded(s).reduce((n, g) => n + g.pressed + g.changed + g.picked, 0);
  const bodyRef = (s) => s.author ? ref("sheet", BODY) : ref("sheet", bid);
  const usable = (s) => !s.author || s.body;
  function park(s, fx) {
    const list = folded(s);
    if (s.parked || !list.length) return s;
    if (!usable(s)) {
      fx.push({ type: "warn", message: `FilterBar: data-sheet="${sid}" 시트에 묶음을 받을 몸(data-cherrie-part="body")이 없어 시트를 열지 않는다` });
      return s;
    }
    list.forEach((g) => fx.push({ type: "move", target: ref("group", g.key), into: bodyRef(s) }));
    return { ...s, parked: true };
  }
  function unpark(s, fx) {
    if (!s.parked) return s;
    folded(s).forEach((g) => fx.push({ type: "move-back", target: ref("group", g.key) }));
    return { ...s, parked: false };
  }
  function reset(s, fx) {
    fx.push({ type: "unmark", id: RESET });
    folded(s).forEach((g) => {
      const target = ref("group", g.key);
      fx.push({ type: "mark", id: RESET, target, select: PRESSED });
      fx.push({ type: "pick", target, select: DEFAULT_OFF });
      fx.push({ type: "restore-default", target, select: SELECTS });
      fx.push({ type: "restore-default", target, select: CHECKS });
      fx.push({ type: "restore-default", target, select: RANGES });
      fx.push({ type: "request", target, select: PICKED, event: { type: "clear" } });
    });
    fx.push({ type: "timer", id: RESET, ms: 0, then: { type: "reset-rest" } });
    return s;
  }
  function resetRest(s, fx) {
    folded(s).forEach((g) => fx.push({ type: "pick", target: ref("group", g.key), select: PRESSED, among: RESET }));
    fx.push({ type: "unmark", id: RESET });
    return s;
  }
  function fresh(s, e) {
    const items = e.items;
    if (!items || !items.length) return s;
    const byKey = new Map(readGroups(items).map((g) => [g.key, g]));
    const groups = s.groups.map((g) => byKey.get(g.key) || g);
    return sameGroups(groups, s.groups) ? s : { ...s, groups };
  }
  function transition(s, e, fx) {
    switch (e.type) {
      case "toggle-click":
        return park(fresh(s, e), fx);
      case "open":
        if (!folded(s).length) return s;
        fx.push({ type: "emit", target: ref("toggle"), name: "click", native: true });
        return s;
      case "close":
        if (!s.parked) return s;
        fx.push({ type: "emit", target: ref("sheet", "[data-cherrie-close]"), name: "click", native: true });
        return s;
      case "sheet-closed":
        return unpark(s, fx);
      case "reset":
        return reset(s, fx);
      case "reset-rest":
        return resetRest(s, fx);
      case "touched":
        return fresh(s, e);
      case "$items":
        if (e.part !== "group") return s;
        {
          const groups = readGroups(e.items);
          return sameGroups(groups, s.groups) ? s : { ...s, groups };
        }
      case "$options": {
        const n = e.options;
        const raw = typeof n.sheet === "string" ? n.sheet : s.given;
        const given2 = raw === made ? "" : raw, author = isAuthor(n), body = hasBody(n);
        return given2 === s.given && author === s.author && body === s.body ? s : { ...s, given: given2, author, body };
      }
      default:
        return s;
    }
  }
  function props(s, part, key, send) {
    const on = folded(s).length > 0;
    switch (part) {
      case "root":
        return on && !s.given ? bundle({ "data-sheet": sid }) : bundle();
      case "group": {
        const touched = (_ev, info) => send({ type: "touched", items: info.items && info.items.group });
        return bundle({}, { click: touched, change: touched, input: touched, keydown: touched });
      }
      case "toggle": {
        if (!on) return null;
        const n = count(s);
        return { ...bundle({ type: "button", "aria-haspopup": "dialog", "aria-controls": sid, "aria-pressed": ariaBool(n > 0), "data-pressed": flag(n > 0), "data-cherrie-open": usable(s) ? sid : null, "data-cherrie-part": "toggle" }, { click: (_ev, info) => send({ type: "toggle-click", items: info.items && info.items.group }) }), capture: ["click"] };
      }
      case "sheet": {
        if (!on) return null;
        const handlers = { close: () => send({ type: "sheet-closed" }), click: (_ev, info) => {
          if (info.targetParts.includes("reset") || info.targetParts.includes("sheet-reset")) send({ type: "reset" });
        } };
        if (s.author) return bundle({ "data-filter-bar-sheet": "author" }, handlers);
        return bundle({ id: sid, "data-cherrie": "bottom-sheet", "data-snap": "half", "aria-labelledby": tid, "data-filter-bar-sheet": "made", "data-cherrie-part": "sheet" }, handlers);
      }
      default:
        return bundle();
    }
  }
  function children(s, part) {
    if (part === "toggle") {
      const n = count(s);
      return [iconSlot("funnel"), { tag: "span", key: "label", attrs: { "data-cherrie-part": "toggle-label" }, children: [n ? `필터 ${n}` : "필터"] }];
    }
    if (part !== "sheet" || s.author) return void 0;
    return [{ tag: "section", key: "panel", attrs: { tabindex: "-1", "data-cherrie-part": "panel" }, children: [{ tag: "button", key: "grabber", attrs: { type: "button", "aria-label": "시트 높이 바꾸기", "data-cherrie-part": "grabber" } }, { tag: "div", key: "head", attrs: { "data-cherrie-part": "head" }, children: [{ tag: "h2", key: "title", attrs: { id: tid, "data-cherrie-part": "sheet-title" }, children: ["필터"] }, { tag: "button", key: "close", attrs: { type: "button", "aria-label": "닫기", "data-cherrie-close": true, "data-cherrie-part": "close" }, children: [iconSlot("x")] }] }, { tag: "div", key: "body", attrs: { id: bid, "data-cherrie-part": "body" } }, { tag: "div", key: "foot", attrs: { "data-cherrie-part": "sheet-foot" }, children: [{ tag: "div", key: "actions", attrs: { "data-cherrie-part": "sheet-actions" }, children: [{ tag: "button", key: "reset", attrs: { type: "button", "data-filter-reset": true, "data-cherrie-part": "sheet-reset" }, children: ["초기화"] }, { tag: "button", key: "done", attrs: { type: "button", "data-cherrie-close": true, "data-cherrie-part": "sheet-done" }, children: ["결과 보기"] }] }] }] }];
  }
  return createMachine({ initial, transition, props, children, api: (send, get) => ({ open: () => send({ type: "open" }), close: () => send({ type: "close" }), reset: () => send({ type: "reset" }), count: () => count(get()), isOpen: () => get().parked }) });
}
