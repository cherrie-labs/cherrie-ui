/* 생성물 — 고치지 않는다. 원천: src/headless/core/listbox.js. 다시 만들기: node scripts/build_packages.mjs */
import { flag, ariaBool, iconSlot } from "./machine.js";
import { splitHit } from "./text.js";
export function navigate(key, current, count, o = {}) {
  const wrap = o.wrap !== false, page = o.page || 0;
  const vertical = o.vertical !== false, horizontal = !!o.horizontal;
  if (count <= 0) return null;
  const last = count - 1;
  const step = (d) => {
    if (current < 0) return d > 0 ? 0 : last;
    const n = current + d;
    if (wrap) return (n % count + count) % count;
    return Math.max(0, Math.min(last, n));
  };
  if (vertical && key === "ArrowDown" || horizontal && key === "ArrowRight") return step(1);
  if (vertical && key === "ArrowUp" || horizontal && key === "ArrowLeft") return step(-1);
  if (key === "Home") return 0;
  if (key === "End") return last;
  if (page && key === "PageDown") return current < 0 ? 0 : Math.min(last, current + page);
  if (page && key === "PageUp") return current < 0 ? last : Math.max(0, current - page);
  return null;
}
export const TYPEAHEAD_MS = 600;
const TYPEAHEAD_TIMER = "typeahead";
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
function initial(ch) {
  const c = ch.charCodeAt(0) - 44032;
  return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch;
}
export function startsWithText(label, q, korean = true) {
  const l = String(label).toLowerCase(), k = String(q).toLowerCase();
  for (let i = 0; i < k.length; i++) {
    const a = l[i], b = k[i];
    if (a == null) return false;
    if (a !== b && !(korean && CHO.includes(b) && initial(a) === b)) return false;
  }
  return true;
}
export const isTypeKey = (key, ev = {}) => typeof key === "string" && key.length === 1 && key !== " " && !ev.altKey && !ev.ctrlKey && !ev.metaKey;
export function typeahead(buffer, ch, labels, current, fx, o = {}) {
  const typed = buffer + String(ch).toLowerCase();
  fx.push({ type: "cancel-timer", id: TYPEAHEAD_TIMER });
  fx.push({ type: "timer", id: TYPEAHEAD_TIMER, ms: o.ms || TYPEAHEAD_MS, then: { type: o.resetType || "typeahead-reset" } });
  const same = typed.split("").every((c) => c === typed[0]);
  const q = same ? typed[0] : typed;
  const start = same || o.from === "next" ? current + 1 : current;
  const n = labels.length;
  for (let k = 0; k < n; k++) {
    const i = (Math.max(0, start) + k) % n;
    if (startsWithText(labels[i], q, o.korean !== false)) return { index: i, buffer: typed };
  }
  return { index: -1, buffer: typed };
}
export function toOption(raw) {
  const r = (
    /** @type {Record<string, unknown>} */
    raw
  );
  return {
    value: String(r.value ?? ""),
    label: String(r.label ?? ""),
    icon: (
      /** @type {string} */
      r.icon || ""
    ),
    meta: (
      /** @type {string} */
      r.meta || ""
    ),
    group: (
      /** @type {string} */
      r.group || ""
    ),
    disabled: !!r.disabled,
    selected: !!r.selected
  };
}
export function hitNodes(label, q, tag = "b") {
  return splitHit(label, q || "").filter((p) => p.text).map((p, i) => p.hit ? { tag, key: `hit${i}`, attrs: { "data-cherrie-part": "hit" }, children: [p.text] } : p.text);
}
export function statusRow(text, spinner) {
  const kids = spinner ? [{ tag: "span", key: "spin", attrs: { "data-cherrie-part": "spinner", "aria-hidden": "true" } }] : [];
  kids.push(text);
  return { tag: "div", key: spinner ? "loading" : "empty", attrs: { role: "presentation", "data-cherrie-part": "status" }, children: kids };
}
export function listboxNodes(d) {
  const check = d.check === void 0 ? "end" : d.check;
  function optionNode(opt) {
    const i = opt.disabled ? -1 : d.row(opt);
    const selected = d.selected(opt);
    const kids = [];
    const checkNode = { tag: "span", key: "check", attrs: { "data-cherrie-part": "option-check", "aria-hidden": "true" }, children: [iconSlot("check", "bold")] };
    if (check === "start") kids.push(checkNode);
    if (opt.icon) kids.push({ tag: "span", key: "icon", attrs: { "data-cherrie-part": "option-icon" }, children: [iconSlot(opt.icon)] });
    kids.push({ tag: "span", key: "label", attrs: { "data-cherrie-part": "option-label" }, children: hitNodes(opt.label, d.query, d.hitTag) });
    if (opt.meta) kids.push({ tag: "span", key: "meta", attrs: { "data-cherrie-part": "option-meta" }, children: [opt.meta] });
    if (check === "end") kids.push(checkNode);
    return {
      tag: "div",
      key: d.optionKey(opt),
      attrs: {
        id: d.optionId(opt),
        role: "option",
        "data-cherrie-part": "option",
        "aria-selected": ariaBool(selected),
        "data-selected": flag(selected),
        "aria-disabled": opt.disabled ? "true" : null,
        "data-disabled": flag(opt.disabled),
        "data-highlighted": flag(i >= 0 && i === d.active)
      },
      on: i < 0 ? {} : {
        click: () => d.onPick && d.onPick(i),
        mousemove: () => d.onHover && d.onHover(i)
      },
      children: kids
    };
  }
  const out = [];
  const order = [];
  const byGroup = /* @__PURE__ */ new Map();
  let last = null;
  d.items.forEach((opt) => {
    const g = opt.group || "";
    const k = d.runs ? last && last.g === g ? last.k : `${order.length}` : g;
    if (!byGroup.has(k)) {
      byGroup.set(k, []);
      order.push(k);
    }
    byGroup.get(k).push(opt);
    last = { g, k };
  });
  order.forEach((k, gi) => {
    const list = (
      /** @type {ListOption[]} */
      byGroup.get(k)
    );
    const g = list[0].group || "";
    const nodes = list.map(optionNode);
    if (!g) {
      out.push(...nodes);
      return;
    }
    const gid = `${d.listId}-g${gi}`;
    out.push({
      tag: "div",
      key: d.runs ? `g${gi}:${g}` : `g:${g}`,
      attrs: { role: "group", "aria-labelledby": gid, "data-cherrie-part": "group" },
      children: [{ tag: "div", key: "head", attrs: { id: gid, role: "presentation", "data-cherrie-part": "group-label" }, children: [g] }, ...nodes]
    });
  });
  const c = d.create;
  if (c) {
    if (d.items.length) out.push({ tag: "div", key: "sep", attrs: { role: "presentation", "data-cherrie-part": "separator" } });
    out.push({
      tag: "div",
      key: "create",
      attrs: {
        id: c.id,
        role: "option",
        "data-cherrie-part": "create-option",
        "aria-selected": "false",
        "data-highlighted": flag(c.row === d.active)
      },
      on: { click: () => d.onPick && d.onPick(c.row), mousemove: () => d.onHover && d.onHover(c.row) },
      children: [
        { tag: "span", key: "icon", attrs: { "data-cherrie-part": "create-icon" }, children: [iconSlot("plus", "bold")] },
        { tag: "span", key: "label", attrs: { "data-cherrie-part": "option-label" }, children: ["“", { tag: "b", key: "hit", attrs: { "data-cherrie-part": "hit" }, children: [c.text] }, "” 새로 만들기"] }
      ]
    });
  }
  if (!d.items.length && !c && d.empty) out.push(statusRow(d.empty, false));
  return out;
}
