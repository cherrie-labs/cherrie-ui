/* TagInput 의 제안 목록 상자 — 입력 칸(role=combobox)에 붙는 role=listbox 의 보기 계산과 그리기. DOM 을 모른다.
   옛 공용 목록 상자(src/js/03-listbox.js)의 행동 가운데 TagInput 이 쓰는 것만 옮겼다(고른 표시·만들기 행·불러오는 중 없음).
   Combobox 코어(core/combobox.js)의 옵션 그리기와 같은 부위 이름(option·option-label·hit·option-check·status·group)을 쓴다.
   할 일(정해짐): 묶음 A(PR #107, 브랜치 cherrie/port-list)의 공용 core/listbox.js 가 병합되면 다시 얹고 이 모듈을 그것으로 합친다.
   그때까지만 TagInput 묶음 안에 둔다. */

import { ariaBool, flag, iconSlot } from "./machine.js";
import { filterOptions, splitHit } from "./text.js";

/** @typedef {import("./contract").VNode} VNode */
/** @typedef {{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean }} Suggestion */

/** @param {any} raw @returns {Suggestion} */
export function toSuggestion(raw) {
  if (typeof raw === "string") return { value: raw, label: raw, icon: "", meta: "", group: "", disabled: false };
  return {
    value: String(raw.value ?? raw.label ?? ""), label: String(raw.label ?? raw.value ?? ""), icon: raw.icon || "", meta: raw.meta || "",
    group: raw.group || "", disabled: !!raw.disabled
  };
}

/**
 * 보이는 제안과 고를 수 있는 행. 이미 태그로 있는 것(대소문자 무시)은 뺀다
 * @param {Suggestion[]} list @param {string} q @param {string[]} have 이미 있는 태그 글자
 */
export function suggestView(list, q, have) {
  const taken = new Set(have.map(t => t.toLowerCase()));
  const items = /** @type {Suggestion[]} */ (filterOptions(list, q)).filter(o => !taken.has(o.label.toLowerCase()));
  const rows = items.filter(o => !o.disabled);
  return { items, rows };
}

/** 결과 수 알림 글자(옛 목록 상자의 render 와 같다)
 * @param {number} count @param {string} emptyText */
export const resultText = (count, emptyText) => (count ? `${count}개 결과` : emptyText);

/**
 * 목록 상자의 안: 묶음 머리, 옵션, 빈 결과 상태 행
 * @param {{ items: Suggestion[], rows: Suggestion[] }} v
 * @param {{ q: string, listId: string, list: Suggestion[], active: number, emptyText: string }} ctx
 * @param {(e: import("./contract").MachineEvent) => void} send
 * @returns {Array<VNode | string>}
 */
export function suggestChildren(v, ctx, send) {
  /** @param {Suggestion} opt */
  const idOf = opt => `${ctx.listId}-o${ctx.list.indexOf(opt)}`;

  /** @param {Suggestion} opt @returns {VNode} */
  function optionNode(opt) {
    const i = opt.disabled ? -1 : v.rows.indexOf(opt);
    /** @type {Array<VNode | string>} */
    const kids = [];
    if (opt.icon) kids.push({ tag: "span", key: "icon", attrs: { "data-cherrie-part": "option-icon" }, children: [iconSlot(opt.icon)] });
    kids.push({ tag: "span", key: "label", attrs: { "data-cherrie-part": "option-label" }, children: hitNodes(opt.label, ctx.q) });
    if (opt.meta) kids.push({ tag: "span", key: "meta", attrs: { "data-cherrie-part": "option-meta" }, children: [opt.meta] });
    kids.push({ tag: "span", key: "check", attrs: { "data-cherrie-part": "option-check", "aria-hidden": "true" }, children: [iconSlot("check", "bold")] });
    return {
      tag: "div",
      key: `o${ctx.list.indexOf(opt)}`,
      attrs: {
        id: idOf(opt),
        role: "option",
        "data-cherrie-part": "option",
        // 고른 표시는 없다(고르면 태그가 되고 목록에서 빠진다)
        "aria-selected": ariaBool(false),
        "aria-disabled": opt.disabled ? "true" : null,
        "data-disabled": flag(!!opt.disabled),
        "data-highlighted": flag(i >= 0 && i === ctx.active)
      },
      on: i < 0 ? {} : {
        click: () => send({ type: "option-click", row: i }),
        mousemove: () => send({ type: "option-hover", row: i })
      },
      children: kids
    };
  }

  /** @type {Array<VNode | string>} */
  const out = [];
  /** @type {string[]} */
  const order = [];
  /** @type {Map<string, Suggestion[]>} */
  const byGroup = new Map();
  v.items.forEach(opt => {
    const g = opt.group || "";
    if (!byGroup.has(g)) { byGroup.set(g, []); order.push(g); }
    /** @type {Suggestion[]} */ (byGroup.get(g)).push(opt);
  });
  order.forEach((g, gi) => {
    const nodes = /** @type {Suggestion[]} */ (byGroup.get(g)).map(optionNode);
    if (!g) { out.push(...nodes); return; }
    const gid = `${ctx.listId}-g${gi}`;
    out.push({
      tag: "div", key: `g:${g}`,
      attrs: { role: "group", "aria-labelledby": gid, "data-cherrie-part": "group" },
      children: [{ tag: "div", key: "head", attrs: { id: gid, role: "presentation", "data-cherrie-part": "group-label" }, children: [g] }, ...nodes]
    });
  });
  if (!v.items.length) out.push({ tag: "div", key: "empty", attrs: { role: "presentation", "data-cherrie-part": "status" }, children: [ctx.emptyText] });
  return out;
}

/** 옵션 id(aria-activedescendant 와 스크롤 대상)
 * @param {string} listId @param {Suggestion[]} list @param {Suggestion} opt */
export const suggestionId = (listId, list, opt) => `${listId}-o${list.indexOf(opt)}`;

/** @param {string} label @param {string} q @returns {Array<VNode | string>} */
function hitNodes(label, q) {
  return splitHit(label, q).filter(p => p.text).map((p, i) => (p.hit ? { tag: "b", key: `hit${i}`, attrs: { "data-cherrie-part": "hit" }, children: [p.text] } : p.text));
}
