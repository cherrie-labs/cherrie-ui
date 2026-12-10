// 상태 속성 이름 바꾸기(0.2 2단계). rules.json 의 "state" 절을 읽어 글에 적용한다.
// Python 판 scripts/migrate/states.py 를 그대로 옮긴 것이다. 두 판이 같은 답을 내는지는 cli/test/parity.test.mjs 가 본다.
//
// 자동으로 바꾼다.
//  - data-state="closing"                      → data-closing
//  - setAttribute("data-state", "closing")     → setAttribute("data-closing", "")
//  - data-state="done" 같은 목록의 진행 단계 값   → data-status="done"
//  - data-active                               → data-highlighted (목록 상자류 줄에서만. 그 밖은 알림)
//  - data-current="2" (Stepper 루트 숫자 값)    → data-step="2"
//  - 부위 이름표: state.parts.classes 의 클래스를 단 시작 태그에 data-cherrie-part 가 없으면 단다
// 알리기만 한다(notices): 목록에 없는 data-state, data-loading, dataset.state·active·loading, 목록 상자류가 아닌 줄의 data-active,
// FilterBar 토글의 data-active, data-open="false" 꼴, 말풍선 쪽 클래스, role·취소 부위가 빠진 위험 확인 <dialog>.
//
// Python 판은 정규식에 re.ASCII 를 쓰지 않는다. 그래서 \w 는 유니코드 글자·숫자·밑줄이고(한글도 이름 문자),
// 여기서는 u 깃발과 [\p{L}\p{N}_] 로 같게 한다. 줄 나누기도 str.splitlines 와 같은 경계를 쓴다.

const W = "\\p{L}\\p{N}_";
const NAME_TAIL = `(?![A-Za-z0-9_-])`;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Python str.splitlines 의 줄 끝 */
const LINE_END = new RegExp("\\r\\n|[\\n\\r\\v\\f\\x1c\\x1d\\x1e\\x85\\u2028\\u2029]", "gu");
/** Python re 의 . (DOTALL 없음)은 \n 만 빼고 맞는다 */
const DOT = "[^\\n]";

/**
 * @typedef {{ from: string, to: string, note?: string, onlyLineWith?: string }} RenameSpec
 * @typedef {{ pattern: string, reason: string }} NotifySpec
 * @typedef {{
 *   closing: { from: string, to: string },
 *   status: { from: string, to: string, values: string[] },
 *   rename: RenameSpec[],
 *   step: { from: string, to: string },
 *   notify: NotifySpec[],
 *   parts?: { classes?: Record<string, string> }
 * }} StateSpec
 * @typedef {{
 *   closingTo: string, closingAttr: RegExp, closingCall: RegExp,
 *   statusTo: string, statusAttr: RegExp, statusCall: RegExp,
 *   renames: Array<{ rx: RegExp, to: string, only: RegExp | null }>,
 *   stepTo: string, stepAttr: RegExp,
 *   filterToggle: RegExp, activeLeft: RegExp, datasetRead: RegExp, openValue: RegExp,
 *   notify: Map<string, string>, stateLeft: RegExp, partClasses: Map<string, string>,
 *   loadingLeft: RegExp, tooltipSide: RegExp
 * }} StateRules
 */

/** 글을 줄로 나눈다(Python splitlines). keepEnds 면 줄 끝을 줄에 붙여 둔다
 * @param {string} text @param {boolean} keepEnds @returns {string[]} */
function splitLines(text, keepEnds) {
  /** @type {string[]} */
  const out = [];
  let at = 0;
  for (const m of text.matchAll(LINE_END)) {
    const end = /** @type {number} */ (m.index);
    out.push(text.slice(at, keepEnds ? end + m[0].length : end));
    at = end + m[0].length;
  }
  if (at < text.length) out.push(text.slice(at));
  return out;
}

/** @param {StateSpec} spec @returns {StateRules} */
export function compileStateRules(spec) {
  const values = [...spec.status.values].sort((a, b) => b.length - a.length || (a < b ? -1 : a > b ? 1 : 0)).map(esc).join("|");
  return {
    closingTo: spec.closing.to,
    // data-state="closing" · 'closing' · closing(따옴표 없음)
    closingAttr: new RegExp(`(?<![${W}-])data-state=(?:"closing"|'closing'|closing${NAME_TAIL})`, "gu"),
    closingCall: /(["'])data-state\1(\s*,\s*)(["'])closing\3/gu,
    statusTo: spec.status.to,
    statusAttr: new RegExp(`(?<![${W}-])data-state=(["']?)(${values})\\1${NAME_TAIL}`, "gu"),
    statusCall: new RegExp(`(["'])data-state\\1(\\s*,\\s*)(["'])(${values})\\3`, "gu"),
    renames: spec.rename.map((r) => ({
      rx: new RegExp(`(?<![${W}-])${esc(r.from)}${NAME_TAIL}`, "gu"),
      to: r.to,
      only: r.onlyLineWith ? new RegExp(r.onlyLineWith, "u") : null,
    })),
    stepTo: spec.step.to,
    stepAttr: new RegExp(`(?<![${W}-])${esc(spec.step.from)}=(["']?)(\\p{Nd}+)\\1${NAME_TAIL}`, "gu"),
    filterToggle: /sheet-toggle/u,
    activeLeft: new RegExp(`(?<![${W}-])data-active${NAME_TAIL}`, "u"),
    datasetRead: new RegExp(`dataset\\.(?:state|active|loading)(?![${W}])|dataset\\[\\s*["'](?:state|active|loading)["']`, "gu"),
    openValue: /data-open=["']?false|["']data-open["']\s*,\s*(?:String\(|["']?(?:true|false)["']?\s*\))/gu,
    notify: new Map(spec.notify.map((n) => [n.pattern, n.reason])),
    stateLeft: new RegExp(`(?<![${W}-])data-state${NAME_TAIL}`, "gu"),
    partClasses: new Map(Object.entries((spec.parts && spec.parts.classes) || {})),
    loadingLeft: new RegExp(`(?<![${W}-])data-loading${NAME_TAIL}`, "gu"),
    tooltipSide: new RegExp(`(?<![${W}-])cherrie-tooltip--(?:bottom|start|end)(?![${W}-])`, "gu"),
  };
}

const OPEN_TAG = new RegExp(`<([A-Za-z][${W}-]*)(\\s[^<>]*?)?(/?)>`, "gu");
const CLASS_ATTR = new RegExp(`(?<![${W}-])class(?:Name)?=(["'])(${DOT}*?)\\1`, "u");
// Python 의 \b 는 유니코드 경계다(JS 의 \b 는 ASCII 라 쓰지 않는다)
const DIALOG = new RegExp(`<dialog(?![${W}])[^>]*>[\\s\\S]*?</dialog>`, "gu");

/** @param {Map<string, number>} map @param {string} key @param {number} [n] */
const bump = (map, key, n = 1) => map.set(key, (map.get(key) ?? 0) + n);

/**
 * 부위 이름표 달기. 클래스 토큰이 partClasses 에 있고 data-cherrie-part 가 없는 시작 태그에 단다(class 바로 앞)
 * @param {string} text @param {StateRules} rules @param {Map<string, number>} counts @returns {string}
 */
function labelParts(text, rules, counts) {
  if (!rules.partClasses.size) return text;
  return text.replace(OPEN_TAG, (whole, tag, attrs = "", slash) => {
    if (attrs.includes("data-cherrie-part")) return whole;
    const c = CLASS_ATTR.exec(attrs);
    if (!c) return whole;
    // Python str.split() 은 앞뒤 빈칸을 버리고 빈칸 묶음으로 가른다
    const part = c[2].split(/\s+/u).filter(Boolean).map((t) => rules.partClasses.get(t)).find(Boolean);
    if (!part) return whole;
    bump(counts, "part");
    const at = /** @type {number} */ (c.index);
    return `<${tag}${attrs.slice(0, at)}data-cherrie-part="${part}" ${attrs.slice(at)}${slash}>`;
  });
}

/**
 * 상태 속성을 바꾼다. 개수는 counts 에 더한다(종류 state·part)
 * @param {string} text @param {StateRules} rules @param {Map<string, number>} counts @returns {string}
 */
export function convertStates(text, rules, counts) {
  /** 맞은 글과 번호 묶음(앞에서부터)을 받아 바꿀 글을 낸다
   * @param {RegExp} rx @param {(g: string[]) => string} repl @param {string} s */
  const sub = (rx, repl, s) => s.replace(rx, (/** @type {string} */ m, /** @type {unknown[]} */ ...rest) => {
    bump(counts, "state");
    const g = [m, ...rest.filter((x) => typeof x === "string" || x === undefined).map((x) => (x === undefined ? "" : String(x)))];
    return repl(g);
  });
  let out = sub(rules.closingCall, ([, q1, sep, q2]) => `${q1}${rules.closingTo}${q1}${sep}${q2}${q2}`, text);
  out = sub(rules.closingAttr, () => rules.closingTo, out);
  out = sub(rules.statusCall, ([, q1, sep, q2, v]) => `${q1}${rules.statusTo}${q1}${sep}${q2}${v}${q2}`, out);
  out = sub(rules.statusAttr, ([, q, v]) => `${rules.statusTo}=${q}${v}${q}`, out);
  out = sub(rules.stepAttr, ([, q, v]) => `${rules.stepTo}=${q}${v}${q}`, out);
  for (const { rx, to, only } of rules.renames) {
    out = only
      ? splitLines(out, true).map((ln) => (only.test(ln) ? sub(rx, () => to, ln) : ln)).join("")
      : sub(rx, () => to, out);
  }
  return labelParts(out, rules, counts);
}

/** @param {RegExp} rx @param {string} s */
const countAll = (rx, s) => [...s.matchAll(rx)].length;

/**
 * 바꾼 뒤에도 사람이 봐야 하는 꼴: 알림 이름 → 개수
 * @param {string} text @param {StateRules} rules @returns {Map<string, number>}
 */
export function stateNotices(text, rules) {
  /** @type {Map<string, number>} */
  const found = new Map();
  /** @param {string} k @param {number} n */
  const add = (k, n) => { if (n) bump(found, k, n); };
  add("data-state", countAll(rules.stateLeft, text));
  add("data-loading", countAll(rules.loadingLeft, text));
  for (const ln of splitLines(text, false)) {
    if (rules.activeLeft.test(ln)) bump(found, rules.filterToggle.test(ln) ? "filter-toggle-active" : "data-active");
  }
  add("dataset", countAll(rules.datasetRead, text));
  add("data-open-value", countAll(rules.openValue, text));
  add("tooltip-side-class", countAll(rules.tooltipSide, text));
  for (const m of text.matchAll(DIALOG)) {
    const d = m[0];
    if (d.includes("btn--danger") && !d.includes("alertdialog")) bump(found, "alertdialog-missing");
    if ((d.includes("btn--danger") || d.includes("alertdialog")) && !d.includes('data-cherrie-part="cancel"')) bump(found, "alertdialog-cancel");
  }
  return found;
}
