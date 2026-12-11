/* 목록 상자 공용 — 옛 src/js/03-listbox.js 의 자리. DOM 을 모른다.
   Combobox·Select·MultiSelect·CommandPalette·List·TreeList·ToggleGroup 이 같이 쓰는 셋을 둔다.
   1. navigate: 화살표·Home·End·PageUp·PageDown 으로 다음 칸 번호 고르기(감아 돌기 여부는 부품이 정한다)
   2. typeahead: 글자를 쳐서 그 글자로 시작하는 항목 찾기(한글은 첫소리로도 맞춘다). 쌓인 글자를 비우는 일은 timer 효과로 한다
   3. listboxNodes: role=listbox 안을 VNode 로 그리기(묶음 머리, 옵션, 일치 구간, 만들기 행, 상태 행).
      강조는 data-highlighted, 고름은 aria-selected + data-selected, 꺼짐은 aria-disabled + data-disabled 로 늘 한 번에 낸다 */

import { flag, ariaBool, iconSlot } from "./machine.js";
import { splitHit } from "./text.js";

/** @typedef {import("./contract").VNode} VNode */
/** @typedef {import("./contract").Effect} Effect */

/* ── 1. 이동 ─────────────────────────────────────────────── */

/**
 * 키 하나로 갈 칸 번호. 처리하지 않는 키면 null.
 * 지금 칸이 없으면(-1) ↓·Home·PageDown 은 첫 칸, ↑·End·PageUp 은 끝 칸이다.
 * @param {string} key
 * @param {number} current 지금 칸(-1 은 없음)
 * @param {number} count 칸 수
 * @param {{ wrap?: boolean, page?: number, horizontal?: boolean, vertical?: boolean }} [o]
 *   wrap: 끝에서 처음으로 감아 돈다(기본 참). page: PageUp·PageDown 의 걸음(0 이면 쓰지 않는다, 기본 0).
 *   vertical(기본 참)·horizontal(기본 거짓): 어느 화살표를 받을지
 * @returns {number | null}
 */
export function navigate(key, current, count, o = {}) {
  const wrap = o.wrap !== false, page = o.page || 0;
  const vertical = o.vertical !== false, horizontal = !!o.horizontal;
  if (count <= 0) return null;
  const last = count - 1;
  /** @param {number} d */
  const step = d => {
    if (current < 0) return d > 0 ? 0 : last;
    const n = current + d;
    if (wrap) return ((n % count) + count) % count;
    return Math.max(0, Math.min(last, n));
  };
  if ((vertical && key === "ArrowDown") || (horizontal && key === "ArrowRight")) return step(1);
  if ((vertical && key === "ArrowUp") || (horizontal && key === "ArrowLeft")) return step(-1);
  if (key === "Home") return 0;
  if (key === "End") return last;
  if (page && key === "PageDown") return current < 0 ? 0 : Math.min(last, current + page);
  if (page && key === "PageUp") return current < 0 ? last : Math.max(0, current - page);
  return null;
}

/* ── 2. 글자 찾기 ─────────────────────────────────────────── */

/** 쌓인 글자를 비우는 시간(ms). 옛 Select 600, TreeList 700 — 부품이 고른다 */
export const TYPEAHEAD_MS = 600;
const TYPEAHEAD_TIMER = "typeahead";
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";

/** 한글 음절의 첫소리. 음절이 아니면 그 글자 @param {string} ch */
function initial(ch) {
  const c = ch.charCodeAt(0) - 0xac00;
  return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch;
}

/**
 * label 이 q 로 시작하나(대소문자 무시). korean 이면 첫소리 자모(ㅂ)가 그 첫소리의 음절(보통)과 맞는다
 * @param {string} label @param {string} q @param {boolean} [korean]
 */
export function startsWithText(label, q, korean = true) {
  const l = String(label).toLowerCase(), k = String(q).toLowerCase();
  for (let i = 0; i < k.length; i++) {
    const a = l[i], b = k[i];
    if (a == null) return false;
    if (a !== b && !(korean && CHO.includes(b) && initial(a) === b)) return false;
  }
  return true;
}

/** 글자 하나로 치는 키인가(Space·조합 키·수정 키 조합은 아니다)
 * @param {unknown} key @param {{ altKey?: boolean, ctrlKey?: boolean, metaKey?: boolean }} [ev] */
export const isTypeKey = (key, ev = {}) => typeof key === "string" && key.length === 1 && key !== " " && !ev.altKey && !ev.ctrlKey && !ev.metaKey;

/**
 * 글자를 하나 더 쳤을 때 갈 칸. 같은 글자를 거듭 치면 그 글자로 시작하는 다음 칸으로 돈다.
 * 돌려준 buffer 를 상태에 두고, 효과 목록에 쌓인 글자를 비울 타이머를 넣는다(then: { type: resetType }).
 * @param {string} buffer 지금까지 쌓인 글자
 * @param {string} ch 새로 친 글자
 * @param {string[]} labels 칸마다의 글자(고를 수 없는 칸은 부품이 미리 뺀다)
 * @param {number} current 지금 칸
 * @param {Effect[]} fx
 * @param {{ ms?: number, resetType?: string, korean?: boolean, from?: "next" | "same" }} [o]
 *   from: 글자를 이어 칠 때 지금 칸부터 볼지(same, 옛 Select) 다음 칸부터 볼지(next, 옛 TreeList). 첫 글자는 늘 다음 칸부터
 * @returns {{ index: number, buffer: string }}
 */
export function typeahead(buffer, ch, labels, current, fx, o = {}) {
  const typed = buffer + String(ch).toLowerCase();
  fx.push({ type: "cancel-timer", id: TYPEAHEAD_TIMER });
  fx.push({ type: "timer", id: TYPEAHEAD_TIMER, ms: o.ms || TYPEAHEAD_MS, then: { type: o.resetType || "typeahead-reset" } });
  const same = typed.split("").every(c => c === typed[0]);
  const q = same ? typed[0] : typed;
  const start = same || o.from === "next" ? current + 1 : current;
  const n = labels.length;
  for (let k = 0; k < n; k++) {
    const i = (Math.max(0, start) + k) % n;
    if (startsWithText(labels[i], q, o.korean !== false)) return { index: i, buffer: typed };
  }
  return { index: -1, buffer: typed };
}

/* ── 3. 목록 상자 그리기 ──────────────────────────────────── */

/**
 * 원본 <option> 에서 읽은 항목(연결 층의 sourceOption)이나 setOptions·setItems 로 받은 항목을 목록 상자의 항목으로 고른다.
 * Combobox·MultiSelect 가 같이 쓴다. 글자 칸은 글자로, 꺼짐·고름은 참거짓으로 맞춘다
 * @param {unknown} raw
 * @returns {ListOption & { selected: boolean }}
 */
export function toOption(raw) {
  const r = /** @type {Record<string, unknown>} */ (raw);
  return {
    value: String(r.value ?? ""), label: String(r.label ?? ""),
    icon: /** @type {string} */ (r.icon || ""), meta: /** @type {string} */ (r.meta || ""), group: /** @type {string} */ (r.group || ""),
    disabled: !!r.disabled, selected: !!r.selected
  };
}

/**
 * @typedef {{ value: string, label: string, icon?: string, meta?: string, group?: string, disabled?: boolean }} ListOption
 * @typedef {{
 *   listId: string,
 *   items: ListOption[],
 *   optionId: (opt: ListOption) => string,
 *   optionKey: (opt: ListOption) => string,
 *   row: (opt: ListOption) => number,
 *   selected: (opt: ListOption) => boolean,
 *   active: number,
 *   query?: string,
 *   onPick?: (row: number) => void,
 *   onHover?: (row: number) => void,
 *   check?: "end" | "start" | false,
 *   hitTag?: string,
 *   create?: { text: string, row: number, id: string } | null,
 *   empty?: string | null,
 *   runs?: boolean,
 * }} ListboxDraw
 *   row(opt): 고를 수 있는 칸 번호(-1 이면 고를 수 없다). active: 강조할 칸 번호.
 *   check: 체크 표시의 자리(start 는 메뉴 면을 쓰는 Select 꼴). hitTag: 일치 구간의 태그(b, CommandPalette 는 mark)
 *   runs: 묶음을 이름으로 모으지 않고 받은 차례 그대로 이어진 것끼리 묶는다(원본 select 의 optgroup 사이에 낀 option 은 그 자리에 선다)
 */

/** 일치 구간을 나눈 VNode(일치한 곳은 data-cherrie-part="hit")
 * @param {string} label
 * @param {string | undefined} q
 * @param {string} [tag] 일치 구간의 태그(기본 b, CommandPalette 는 mark)
 * @returns {Array<VNode | string>}
 */
export function hitNodes(label, q, tag = "b") {
  return splitHit(label, q || "").filter(p => p.text).map((p, i) => (p.hit ? { tag, key: `hit${i}`, attrs: { "data-cherrie-part": "hit" }, children: [p.text] } : p.text));
}

/** 상태 행(불러오는 중·결과 없음). 고를 수 없다 @param {string} text @param {boolean} spinner @returns {VNode} */
export function statusRow(text, spinner) {
  /** @type {Array<VNode | string>} */
  const kids = spinner ? [{ tag: "span", key: "spin", attrs: { "data-cherrie-part": "spinner", "aria-hidden": "true" } }] : [];
  kids.push(text);
  return { tag: "div", key: spinner ? "loading" : "empty", attrs: { role: "presentation", "data-cherrie-part": "status" }, children: kids };
}

/**
 * role=listbox 안의 VNode. 묶음(group) 차례는 옵션이 처음 나온 차례다
 * @param {ListboxDraw} d
 * @returns {Array<VNode | string>}
 */
export function listboxNodes(d) {
  const check = d.check === undefined ? "end" : d.check;
  /** @param {ListOption} opt @returns {VNode} */
  function optionNode(opt) {
    const i = opt.disabled ? -1 : d.row(opt);
    const selected = d.selected(opt);
    /** @type {Array<VNode | string>} */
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

  /** @type {Array<VNode | string>} */
  const out = [];
  /** @type {string[]} */
  const order = [];
  /** @type {Map<string, ListOption[]>} */
  const byGroup = new Map();
  /** @type {{ g: string, k: string } | null} */
  let last = null;
  d.items.forEach(opt => {
    const g = opt.group || "";
    // runs: 이어진 같은 묶음만 한 덩이(차례가 원본 그대로다). 아니면 이름마다 한 덩이(처음 나온 차례)
    const k = d.runs ? (last && last.g === g ? last.k : `${order.length}`) : g;
    if (!byGroup.has(k)) { byGroup.set(k, []); order.push(k); }
    /** @type {ListOption[]} */ (byGroup.get(k)).push(opt);
    last = { g, k };
  });
  order.forEach((k, gi) => {
    const list = /** @type {ListOption[]} */ (byGroup.get(k));
    const g = list[0].group || "";
    const nodes = list.map(optionNode);
    if (!g) { out.push(...nodes); return; }
    const gid = `${d.listId}-g${gi}`;
    out.push({
      tag: "div", key: d.runs ? `g${gi}:${g}` : `g:${g}`,
      attrs: { role: "group", "aria-labelledby": gid, "data-cherrie-part": "group" },
      children: [{ tag: "div", key: "head", attrs: { id: gid, role: "presentation", "data-cherrie-part": "group-label" }, children: [g] }, ...nodes]
    });
  });
  const c = d.create;
  if (c) {
    if (d.items.length) out.push({ tag: "div", key: "sep", attrs: { role: "presentation", "data-cherrie-part": "separator" } });
    out.push({
      tag: "div", key: "create",
      attrs: {
        id: c.id, role: "option", "data-cherrie-part": "create-option",
        "aria-selected": "false", "data-highlighted": flag(c.row === d.active)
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
