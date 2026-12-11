// 스크립트 호출 옮기기(rules.json call). migrate-core.mjs 가 전역 이름을 바꾼 뒤에 부른다.
// Python 판 scripts/migrate/calls.py 와 같다. 두 판이 같은 답을 내는지는 cli/test/parity.test.mjs 가 본다.
//
//  - convert 의 호출만 바꾼다: Cherrie.<이름공간>.<메서드>(뿌리, 나머지…) → Cherrie.get(뿌리)?.<새 메서드>(나머지…).
//    첫 인자는 괄호·대괄호·중괄호·따옴표·템플릿 문자열을 세어 최상위 쉼표나 닫는 괄호까지로 자른다.
//    인자가 없거나, 짝이 안 맞거나, 첫 인자가 전개(...args)면 바꾸지 않고 알린다(failReason).
//  - statement 의 호출(toast.show)은 반환값을 쓰지 않는 문장 꼴일 때만 이름만 바꾼다.
//  - notify·removed 의 이름은 바꾸지 않고 알린다. 목록에 없는 이름(남은 전역)은 건드리지 않는다.
//  - 바꾼 결과(Cherrie.get(…))는 목록에 없어 다시 걸리지 않는다. 두 번 돌려도 같다.

const ID_START = "A-Za-z_$";
const ID_CHAR = "A-Za-z0-9_$";
/** @type {Record<string, string>} */
const CLOSERS = { ")": "(", "]": "[", "}": "{" };
// 문장 꼴을 가를 때 앞뒤에 오면 식의 일부로 보는 글자
const EXPR_BEFORE = "=+-*/%&|^,(?:<>![.~";
const EXPR_AFTER = ".?[(+-*/%&|^,=<>`)]:";
// 인자 앞뒤에서 떼는 빈칸(Python 판과 같은 글자. trim() 은 Python 의 strip() 과 글자가 달라 쓰지 않는다)
const SPACE = " \t\r\n\f\v";

const esc = (/** @type {string} */ s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** 긴 이름부터(같으면 사전 순) 잇는다. Python 판 alternation 과 같은 차례다 @param {Iterable<string>} names */
const alternation = (names) => [...names].sort((a, b) => b.length - a.length || (a < b ? -1 : a > b ? 1 : 0)).map(esc).join("|");
const trimStart = (/** @type {string} */ s) => { let i = 0; while (i < s.length && SPACE.includes(s[i])) i++; return s.slice(i); };
const trimEnd = (/** @type {string} */ s) => { let i = s.length; while (i > 0 && SPACE.includes(s[i - 1])) i--; return s.slice(0, i); };

/**
 * @typedef {{
 *   g: string, convert: Map<string, Map<string, string>>, statement: Map<string, string>,
 *   notify: Map<string, Map<string, string>>, removed: Set<string>, removedReason: string, failReason: string,
 *   callRe: RegExp, eventNotify: Map<string, string>, eventRe: RegExp | null
 * }} CallRules
 */

/**
 * rules.json 의 call 묶음을 읽어 둔다. g 는 바꾼 뒤의 전역 이름(Cherrie)
 * @param {{ convert?: Record<string, Record<string, string>>, notify?: Record<string, Record<string, string>>, statement?: Record<string, string>,
 *   removed?: string[], removedReason?: string, failReason?: string, eventNotify?: Record<string, string> }} data
 * @param {string} g @returns {CallRules}
 */
export function compileCallRules(data, g) {
  const nested = (/** @type {Record<string, Record<string, string>> | undefined} */ o) => new Map(Object.entries(o ?? {}).map(([k, v]) => [k, new Map(Object.entries(v))]));
  const convert = nested(data.convert);
  const notify = nested(data.notify);
  const statement = new Map(Object.entries(data.statement ?? {}));
  const removed = new Set(data.removed ?? []);
  const names = new Set([...convert.keys(), ...notify.keys(), ...removed, ...[...statement.keys()].map((k) => k.split(".")[0])]);
  const eventNotify = new Map(Object.entries(data.eventNotify ?? {}));
  return {
    g, convert, statement, notify, removed,
    removedReason: data.removedReason ?? "",
    failReason: data.failReason ?? "",
    callRe: new RegExp(`(?<![${ID_CHAR}])${esc(g)}\\.(${alternation(names)})(?![${ID_CHAR}])(?:\\.([${ID_START}][${ID_CHAR}]*))?`, "g"),
    eventNotify,
    eventRe: eventNotify.size ? new RegExp(`(?<![A-Za-z0-9_.-])(?:ui|cherrie)-(${alternation(eventNotify.keys())})(?![A-Za-z0-9_-])`, "g") : null,
  };
}

/** i 부터 빈칸·탭을 건너 ( 가 오면 그 다음 자리, 아니면 null @param {string} s @param {number} i */
function openParen(s, i) {
  while (i < s.length && " \t".includes(s[i])) i++;
  return i < s.length && s[i] === "(" ? i + 1 : null;
}

/** s[i] 가 여는 따옴표. 닫는 따옴표 다음 자리, 줄이 끝나거나 글이 끝나면 null @param {string} s @param {number} i */
function skipString(s, i) {
  const q = s[i];
  let j = i + 1;
  while (j < s.length) {
    const c = s[j];
    if (c === "\\") { j += 2; continue; }
    if (c === q) return j + 1;
    if (c === "\r" || c === "\n") return null;
    j++;
  }
  return null;
}

/**
 * i 는 여는 괄호 다음 자리. [첫 최상위 쉼표 자리 또는 null, 닫는 괄호 자리]. 짝이 안 맞으면 null
 * @param {string} s @param {number} i @returns {[number | null, number] | null}
 */
export function splitArgs(s, i) {
  const stack = ["("];
  /** @type {number | null} */
  let comma = null;
  while (i < s.length) {
    const c = s[i];
    const top = stack[stack.length - 1];
    if (top === "`") {
      if (c === "\\") i += 2;
      else if (c === "`") { stack.pop(); i++; }
      else if (c === "$" && s[i + 1] === "{") { stack.push("${"); i += 2; }
      else i++;
      continue;
    }
    if (c === "\"" || c === "'") {
      const next = skipString(s, i);
      if (next === null) return null;
      i = next;
      continue;
    }
    if (c === "`" || "([{".includes(c)) stack.push(c);
    else if (c in CLOSERS) {
      if (top !== CLOSERS[c] && !(c === "}" && top === "${")) return null;
      stack.pop();
      if (!stack.length) return [comma, i];
    } else if (c === "," && stack.length === 1 && comma === null) comma = i;
    i++;
  }
  return null;
}

/** s[start..close] 가 반환값을 쓰지 않는 문장 하나인가(앞이 문장 시작, 뒤가 ;·}·줄 끝) @param {string} s @param {number} start @param {number} close */
function isStatement(s, start, close) {
  let i = start - 1;
  let crossed = false;
  while (i >= 0 && " \t\r\n".includes(s[i])) {
    crossed = crossed || s[i] === "\r" || s[i] === "\n";
    i--;
  }
  if (i >= 0 && !";{})".includes(s[i]) && !(crossed && !EXPR_BEFORE.includes(s[i]))) return false;
  let j = close + 1;
  while (j < s.length && " \t".includes(s[j])) j++;
  if (j < s.length && ";}".includes(s[j])) return true;
  if (j < s.length && s[j] !== "\r" && s[j] !== "\n") return false;
  while (j < s.length && " \t\r\n".includes(s[j])) j++;
  return j >= s.length || !EXPR_AFTER.includes(s[j]);
}

/** 바꾸지 않는 이름의 알림 문장. 목록에 없으면 빈 글(남은 전역) @param {CallRules} rules @param {string} ns @param {string | undefined} member */
function reasonFor(rules, ns, member) {
  const own = rules.notify.get(ns);
  const reason = (member ? own?.get(member) : undefined) || own?.get("*");
  return reason || (rules.removed.has(ns) ? rules.removedReason : "");
}

/**
 * convert 의 호출 하나를 Cherrie.get(뿌리)?.<새 메서드>(나머지) 로. 첫 인자를 못 읽으면 null
 * @param {string} text @param {number | null} paren @param {[number | null, number] | null} args @param {string} to
 * @param {CallRules} rules @param {Map<string, number>} counts @param {(why: string, what: string) => void} note
 */
function rewrite(text, paren, args, to, rules, counts, note) {
  if (!args || paren === null) return null;
  const [comma, close] = args;
  const first = trimEnd(trimStart(text.slice(paren, comma === null ? close : comma)));
  if (!first || first.startsWith("...")) return null;
  const rest = comma === null ? "" : trimStart(text.slice(comma + 1, close));
  const root = convertCalls(first, rules, counts, note);
  const tail = convertCalls(rest, rules, counts, note);
  return `${rules.g}.get(${root})?.${to}(${tail})`;
}

/**
 * text 의 옛 호출을 옮긴 새 글. 바꾼 수는 counts 의 call 에, 알릴 것은 note(이유, 글)로 남긴다
 * @param {string} text @param {CallRules} rules @param {Map<string, number>} counts
 * @param {(why: string, what: string) => void} note @returns {string}
 */
export function convertCalls(text, rules, counts, note) {
  const out = [];
  const bump = () => counts.set("call", (counts.get("call") ?? 0) + 1);
  const re = new RegExp(rules.callRe.source, "g");
  let pos = 0;
  for (;;) {
    re.lastIndex = pos;
    const m = re.exec(text);
    if (!m) break;
    const [what, ns, member] = m;
    const start = m.index;
    const end = start + what.length;
    out.push(text.slice(pos, start));
    const paren = openParen(text, end);
    const args = paren !== null ? splitArgs(text, paren) : null;
    const to = member ? rules.convert.get(ns)?.get(member) : undefined;
    if (to !== undefined) {
      const done = rewrite(text, paren, args, to, rules, counts, note);
      if (done !== null && args) {
        out.push(done);
        bump();
        pos = args[1] + 1;
        continue;
      }
      note(rules.failReason, what);
    } else if (member && rules.statement.has(`${ns}.${member}`) && args && isStatement(text, start, args[1])) {
      out.push(`${rules.g}.${rules.statement.get(`${ns}.${member}`)}`);
      bump();
      pos = end;
      continue;
    } else {
      const reason = reasonFor(rules, ns, member);
      if (reason) note(reason, what);
    }
    out.push(what);
    pos = end;
  }
  out.push(text.slice(pos));
  return out.join("");
}

/** 0.1 이 함께 보내던 붙임표 사건 이름: [이유, 글] 목록 @param {string} text @param {CallRules} rules @returns {Array<[string, string]>} */
export function eventNotices(text, rules) {
  if (!rules.eventRe) return [];
  return [...text.matchAll(rules.eventRe)].map((m) => [/** @type {string} */ (rules.eventNotify.get(m[1])), m[0]]);
}
