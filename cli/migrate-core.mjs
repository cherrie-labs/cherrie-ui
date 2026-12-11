// 옛 Armatura 이름을 새 Cherrie 이름으로 바꾸는 규칙 적용부.
// 규칙 원천은 scripts/migrate/rules.json 하나다(Python 판 scripts/migrate/migrate.py 와 같은 파일을 읽는다).
// 파일 순회·확인·쓰기는 cli/migrate.mjs 가 맡고, 이 파일은 문자열만 다룬다.
//
// 규칙은 Python 판(scripts/migrate/migrate.py)과 같다. 확실한 자리에서만 바꾸고 나머지는 알림만 남긴다:
//  - CSS 변수: var(--x), 선언 `--x:`, @property --x, setProperty/getPropertyValue/removeProperty 첫 인자. 글 속 맨 --x 는
//    이름이 클래스 변형(ui-alert--success 의 success)과 겹치면 알림만, 겹치지 않으면 토큰으로 보고 바꾼다.
//  - 글 속 맨 ui-, 경로 속 이름, \bui- 정규식, dataset.ui*, 조립하는 변수 이름은 바꾸지 않고 알린다.
//  - 스크립트 호출(rules.json call): Cherrie.<이름공간>.<메서드>(뿌리, …) → Cherrie.get(뿌리)?.<메서드>(…). cli/migrate-calls.mjs(Python 판 calls.py 와 같다)가 맡는다.
//    인자나 반환의 뜻이 바뀐 호출과 없어진 이름공간, 문자열·주석 안의 호출, 구조 분해·?.·[…] 꼴은 바꾸지 않고 알린다.
//    대상이 없을 때 돌려주는 값만 바뀐 호출(stepper.get 등)은 바꾸고 알린다.
//  - 상태 속성(rules.json state): data-state → data-closing·data-status 등. cli/migrate-states.mjs(Python 판 states.py 와 같다)가 맡는다.
// 두 구현이 같은 답을 내는지는 cli/test/migrate.test.mjs(Python 시험과 같은 사례)와 cli/test/parity.test.mjs 가 본다.

import { compileCallRules, convertCalls, eventNotices, shapeNotices } from "./migrate-calls.mjs";
import { compileStateRules, convertStates, stateNotices } from "./migrate-states.mjs";

// 이름 문자는 ASCII 글자·숫자·밑줄이다. 한글은 이름 문자가 아니다(Python 판은 re.ASCII 로 같게 한다)
const W = "A-Za-z0-9_";
const NOT_AFTER_WORD_OR_DASH = `(?<![${W}-])`;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const longestFirst = (list) => [...list].sort((a, b) => b.length - a.length || (a < b ? -1 : a > b ? 1 : 0));

export function compileRules(data) {
  const cls = data.class;
  const attr = data.attribute;
  const v = data.cssVar;
  const tokenNames = longestFirst(new Set([...v.tokens, ...v.publicVars])).map(esc).join("|");
  // 클래스 변형 이름(ui-alert--success 의 success)과 겹치는 토큰 이름은 글 속에서 줄임말로 쓰이므로 맨 꼴은 알림만
  const modifierNames = new Set();
  for (const n of [...cls.names, ...cls.stems]) {
    const i = n.indexOf("--");
    if (i >= 0 && n.slice(i + 2)) {
      const m = n.slice(i + 2);
      modifierNames.add(m);
      modifierNames.add(m.replace(/-+$/, ""));
    }
  }
  const stems = longestFirst(v.stems).map(esc).join("|");
  const layerFrom = esc(data.layer.from);
  const g = esc(data.global.from);
  return {
    classFrom: cls.from,
    classTo: cls.to,
    classNames: new Set(cls.names),
    classStems: new Set(cls.stems),
    classPreserve: new Set(cls.preserve ?? []),
    classRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}${esc(cls.from)}([A-Za-z0-9_-]*)`, "g"),
    attrTo: attr.to,
    attrRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}${esc(attr.from)}(?![A-Za-z0-9_])`, "g"),
    varTo: v.to,
    modifierNames,
    // 확실한 자리(var(, @property, JS 의 속성 함수 첫 인자) 또는 선언(--x:). 그 밖의 맨 --이름 은 알림만
    varRe: new RegExp(
      `(?<ctx>var\\(\\s*|@property\\s+|(?:setProperty|getPropertyValue|removeProperty)\\(\\s*['"\\x60])--(?<a>${tokenNames})(?![${W}-])`
      + `|(?<![${W}-])--(?<b>${tokenNames})(?![${W}-])(?<decl>\\s*:)?`, "g"),
    noteRes: {
      "정규식 \\bui-": /\\b(?:ui-|data-ui)/g,
      "dataset.ui*": /dataset\.ui(?![a-z0-9_])/g,
      "조립하는 변수 이름": /var\(--\$\{|['"]--['"]\s*\+/g,
      "분기점 토큰 bp-sm(480→640px)·bp-xl(1440→1280px) 값이 바뀜": /(?<![\w-])(?:--(?:cherrie-|armatura-)?)?bp-(?:sm|xl)(?![\w-])/g,
      "옛 화면 폭 쿼리 599.98·600px(→ 639.98·640px)": /(?:@media|matchMedia\()[^{};]*?(?:max-width\s*:\s*(?:599(?:\.98)?|600)px|min-width\s*:\s*600px)/g,
    },
    stemRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}--(${stems})(?![A-Za-z0-9_-])`, "g"),
    anchorRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}${esc(v.anchorNameFrom)}`, "g"),
    anchorTo: v.anchorNameTo,
    layerTo: data.layer.to,
    layerRes: [
      new RegExp(`(?<=layer )${layerFrom}(?![${W}-]|\\.[a-z])`, "g"),
      new RegExp(`(?<=layer\\()${layerFrom}(?=\\))`, "g"),
    ],
    // 접두 없는 옛 change 이벤트 이름(rules.json event). 앞이 글자·-·: 면 다른 이름의 일부라 건드리지 않는다
    eventRes: (data.event?.rename ?? []).map(r => [new RegExp(`(?<![${W}:-])${esc(r.from)}(?![${W}-])`, "g"), r.to]),
    // 사건 이름(0.2 7단계): 목록의 cherrie-<옛>:<사건>·ui-<옛>:<사건> 만 cherrie-<새>:<사건> 으로. 선택자의 :hover 등은 목록에 없어 그대로다
    eventNames: new Map(Object.entries((data.event && data.event.names) || {})),
    eventRe: data.event && Object.keys(data.event.names || {}).length
      ? new RegExp(`(?<![${W}.-])(?:ui|cherrie)-(${longestFirst(new Set(Object.keys(data.event.names))).map(esc).join("|")})(?![${W}-])`, "g")
      : null,
    // 클래스로만 알리던 변형에 행동이 읽는 속성을 더한다(cherrie-tabs--segmented -> data-variant="segmented"). 클래스 이름을 바꾼 뒤에 적용한다
    addAttrs: (data.addAttribute?.rules ?? []).map((r) => ({ cls: r.class, name: r.name, value: r.value, has: new RegExp(`(?<![${W}-])${esc(r.name)}(?![${W}-])`) })),
    // 상태 속성 규칙(rules.json state). 없으면 건너뛴다(Python 판과 같다)
    state: data.state ? compileStateRules(data.state) : null,
    globalTo: data.global.to,
    // 스크립트 호출 규칙(rules.json call). 전역 이름을 바꾼 뒤에 돈다. 없으면 건너뛴다(Python 판과 같다)
    call: data.call ? compileCallRules(data.call, data.global.to, data.global.from) : null,
    globalRes: [
      new RegExp(`(?<![${W}$-])${g}(?=\\\\\\.|\\.[A-Za-z_<"'\\x60])`, "g"),
      new RegExp(`(?<=window\\.)${g}(?![${W}-])`, "g"),
      new RegExp(`(?<=globalThis\\.)${g}(?![${W}-])`, "g"),
      new RegExp(`(?<=typeof )${g}(?![${W}-])`, "g"),
      new RegExp(`(?<=const )${g}(?= =)`, "g"),
      new RegExp(`(?<=let )${g}(?= =)`, "g"),
      new RegExp(`(?<== )${g}(?=;)`, "g"),
    ],
  };
}

// 파일 이름처럼 보이는 꼴. 이름 바로 뒤에 이 확장자가 오면 경로로 보고 알림만 한다(경계는 ASCII, 한글 조사가 붙어도 같다)
const PATH_EXT = /\.(?:png|jpe?g|gif|svg|webp|avif|ico|html?|css|scss|sass|less|m?js|cjs|tsx?|jsx|vue|svelte|json|md|txt|py|woff2?|map)\b/y;
const THEME_OPEN = /@theme\b[^{};]*\{/g;
const THEME_DECL = /(?<![A-Za-z0-9_-])--([A-Za-z0-9_-]+)\s*:/g;

/** 같은 글의 Tailwind @theme { } 블록이 선언한 변수 이름(앞의 -- 뺀 것). 사용자 테마라서 Cherrie 토큰과 이름이 같아도 바꾸지 않는다 */
export function themeNames(text) {
  const names = new Set();
  for (const open of text.matchAll(THEME_OPEN)) {
    let depth = 1;
    let i = open.index + open[0].length;
    const start = i;
    while (i < text.length && depth) {
      if (text[i] === "{") depth++;
      else if (text[i] === "}") depth--;
      i++;
    }
    for (const d of text.slice(start, i).matchAll(THEME_DECL)) names.add(d[1]);
  }
  return names;
}
const bump = (map, key, n = 1) => map.set(key, (map.get(key) ?? 0) + n);

// 여는 태그와 그 안의 class(JSX 는 className) 속성. Python 판(migrate.py OPEN_TAG·CLASS_ATTR)과 같은 꼴이다
const OPEN_TAG = /<[A-Za-z][A-Za-z0-9.-]*(?:\s[^<>]*)?>/g;
const CLASS_ATTR = /(?<![A-Za-z0-9_-])(?:class|className)\s*=\s*(["'])(.*?)\1/;

/** class 에 그 클래스가 있고 그 속성이 없는 여는 태그에 속성을 더한다(class 속성 바로 뒤). 바꾼 수는 counts 의 addAttribute 에 센다 */
function addAttributes(text, list, counts) {
  if (!list.length) return text;
  return text.replace(OPEN_TAG, (tag) => {
    const m = CLASS_ATTR.exec(tag);
    if (!m) return tag;
    const names = m[2].split(/\s+/);
    let extra = "";
    for (const r of list) {
      if (!names.includes(r.cls) || r.has.test(tag) || r.has.test(extra)) continue;
      extra += ` ${r.name}=${m[1]}${r.value}${m[1]}`;
      bump(counts, "addAttribute");
    }
    if (!extra) return tag;
    const end = m.index + m[0].length;
    return tag.slice(0, end) + extra + tag.slice(end);
  });
}

/**
 * text 의 옛 이름을 새 이름으로 바꾼다.
 * 돌려주는 값: text(새 글), counts(바꾼 종류별 개수), unlisted(목록에 없어 남긴 ui- 이름),
 * notes(바꾸지 않고 알릴 것: 종류 → (글 → 횟수))
 */
export function convert(text, rules, { prefixAll = false } = {}) {
  const counts = new Map();
  const unlisted = new Map();
  const notes = new Map();
  const note = (kind, what) => {
    if (!notes.has(kind)) notes.set(kind, new Map());
    bump(notes.get(kind), what);
  };

  const klass = (match, rest, b, s) => {
    const e = b + match.length;
    if (rules.classPreserve.has(match)) return match; // CSS 표준 키워드(ui-monospace 등)
    if (b > 0 && s[b - 1] === "/") {
      note("경로 속 이름", match);
      return match;
    }
    if (rules.classNames.has(rest) || rules.classStems.has(rest)) {
      PATH_EXT.lastIndex = e;
      const ext = PATH_EXT.exec(s);
      if (ext) {
        note("경로 속 이름", match + ext[0]);
        return match;
      }
      bump(counts, "class");
      return rules.classTo + rest;
    }
    if (rest === "") {
      // 따옴표로 닫힌 "ui-"(조립하는 접두, 속성 선택자)나 ui-${…} 만 바꾼다. 글 속 맨 ui- 는 알림
      const quoted = b > 0 && "\"'".includes(s[b - 1]) && s[e] === s[b - 1];
      if (quoted || s.startsWith("${", e)) {
        bump(counts, "class");
        return rules.classTo;
      }
      note("글 속 맨 ui-", match);
      return match;
    }
    bump(unlisted, rules.classFrom + rest);
    if (prefixAll) {
      bump(counts, "class");
      return rules.classTo + rest;
    }
    return match;
  };

  const sub = (regex, to, kind, s) => s.replace(regex, (...args) => {
    bump(counts, kind);
    return typeof to === "function" ? to(...args) : to;
  });

  const theme = themeNames(text);
  const toVar = (...args) => {
    const g = args[args.length - 1];
    const name = g.ctx !== undefined ? g.a : g.b;
    if (theme.has(name)) {
      note("Tailwind @theme 변수(사용자 테마로 보고 건너뜀)", "--" + name);
      return args[0];
    }
    if (g.ctx !== undefined) {
      bump(counts, "cssVar");
      return g.ctx + rules.varTo + g.a;
    }
    if (g.decl) {
      bump(counts, "cssVar");
      return rules.varTo + g.b + g.decl;
    }
    if (rules.modifierNames.has(g.b)) {
      note("글 속 맨 --이름(클래스 변형 줄임말일 수 있음)", "--" + g.b);
      return args[0];
    }
    bump(counts, "cssVar");
    return rules.varTo + g.b;
  };

  for (const [kind, rx] of Object.entries(rules.noteRes)) for (const m of text.matchAll(rx)) note(kind, m[0]);
  let out = text;
  if (rules.eventRe) out = sub(rules.eventRe, (_m, name) => "cherrie-" + rules.eventNames.get(name), "event", out);
  out = out.replace(rules.classRe, klass);
  out = sub(rules.attrRe, rules.attrTo, "attribute", out);
  out = addAttributes(out, rules.addAttrs, counts);
  out = out.replace(rules.varRe, toVar);
  out = sub(rules.stemRe, (_m, name) => rules.varTo + name, "cssVar", out);
  out = sub(rules.anchorRe, rules.anchorTo, "cssVar", out);
  for (const rx of rules.layerRes) out = sub(rx, rules.layerTo, "layer", out);
  for (const rx of rules.globalRes) out = sub(rx, rules.globalTo, "global", out);
  if (rules.call) out = convertCalls(out, rules.call, counts, (why, what) => note("스크립트 호출(rules.json call 참고): " + why, what));
  for (const [rx, to] of rules.eventRes) out = sub(rx, to, "event", out);
  if (rules.state) {
    out = convertStates(out, rules.state, counts);
    for (const [name, n] of stateNotices(out, rules.state)) {
      for (let i = 0; i < n; i++) note("상태 속성(rules.json state.notify 참고): " + rules.state.notify.get(name), name);
    }
  }
  if (rules.call) {
    for (const [why, what] of shapeNotices(out, rules.call)) note("스크립트 호출(rules.json call 참고): " + why, what);
    for (const [why, what] of eventNotices(out, rules.call)) note("사건 이름(rules.json call.eventNotify 참고): " + why, what);
  }
  return { text: out, counts, unlisted, notes };
}
