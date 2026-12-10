// 옛 Armatura 이름을 새 Cherrie 이름으로 바꾸는 규칙 적용부.
// 규칙 원천은 scripts/migrate/rules.json 하나다(Python 판 scripts/migrate/migrate.py 와 같은 파일을 읽는다).
// 파일 순회·확인·쓰기는 cli/migrate.mjs 가 맡고, 이 파일은 문자열만 다룬다.
//
// 규칙은 Python 판(scripts/migrate/migrate.py)과 같다. 확실한 자리에서만 바꾸고 나머지는 알림만 남긴다:
//  - CSS 변수: var(--x), 선언 `--x:`, @property --x, setProperty/getPropertyValue/removeProperty 첫 인자. 글 속 맨 --x 는
//    이름이 클래스 변형(ui-alert--success 의 success)과 겹치면 알림만, 겹치지 않으면 토큰으로 보고 바꾼다.
//  - 글 속 맨 ui-, 경로 속 이름, \bui- 정규식, dataset.ui*, 조립하는 변수 이름은 바꾸지 않고 알린다.
// 두 구현이 같은 답을 내는지는 cli/test/migrate.test.mjs(Python 시험과 같은 사례)와 cli/test/parity.test.mjs 가 본다.

// Python 의 \w 처럼 글자·숫자·밑줄(한글 포함)을 이름 문자로 본다
const W = "\\p{L}\\p{N}\\p{M}_";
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
    classRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}${esc(cls.from)}([A-Za-z0-9_-]*)`, "gu"),
    attrTo: attr.to,
    attrRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}${esc(attr.from)}(?![A-Za-z0-9_])`, "gu"),
    varTo: v.to,
    modifierNames,
    // 확실한 자리(var(, @property, JS 의 속성 함수 첫 인자) 또는 선언(--x:). 그 밖의 맨 --이름 은 알림만
    varRe: new RegExp(
      `(?<ctx>var\\(\\s*|@property\\s+|(?:setProperty|getPropertyValue|removeProperty)\\(\\s*['"\\x60])--(?<a>${tokenNames})(?![${W}-])`
      + `|(?<![${W}-])--(?<b>${tokenNames})(?![${W}-])(?<decl>\\s*:)?`, "gu"),
    noteRes: {
      "정규식 \\bui-": /\\b(?:ui-|data-ui)/g,
      "dataset.ui*": /dataset\.ui(?![a-z0-9_])/g,
      "조립하는 변수 이름": /var\(--\$\{|['"]--['"]\s*\+/g,
    },
    stemRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}--(${stems})(?![A-Za-z0-9_-])`, "gu"),
    anchorRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}${esc(v.anchorNameFrom)}`, "gu"),
    anchorTo: v.anchorNameTo,
    layerTo: data.layer.to,
    layerRes: [
      new RegExp(`(?<=layer )${layerFrom}(?![${W}-]|\\.[a-z])`, "gu"),
      new RegExp(`(?<=layer\\()${layerFrom}(?=\\))`, "gu"),
    ],
    globalTo: data.global.to,
    globalRes: [
      new RegExp(`(?<![${W}$-])${g}(?=\\\\\\.|\\.[A-Za-z_<"'\\x60])`, "gu"),
      new RegExp(`(?<=window\\.)${g}(?![${W}-])`, "gu"),
      new RegExp(`(?<=globalThis\\.)${g}(?![${W}-])`, "gu"),
      new RegExp(`(?<=typeof )${g}(?![${W}-])`, "gu"),
      new RegExp(`(?<=const )${g}(?= =)`, "gu"),
      new RegExp(`(?<=let )${g}(?= =)`, "gu"),
      new RegExp(`(?<== )${g}(?=;)`, "gu"),
    ],
  };
}

const PATH_EXT = /\.(?:png|jpe?g|gif|svg|webp|avif|ico|html?|css|m?js|json|md|txt|py|woff2?|map)\b/y;
const bump = (map, key, n = 1) => map.set(key, (map.get(key) ?? 0) + n);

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

  const toVar = (...args) => {
    const g = args[args.length - 1];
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
  let out = text.replace(rules.classRe, klass);
  out = sub(rules.attrRe, rules.attrTo, "attribute", out);
  out = out.replace(rules.varRe, toVar);
  out = sub(rules.stemRe, (_m, name) => rules.varTo + name, "cssVar", out);
  out = sub(rules.anchorRe, rules.anchorTo, "cssVar", out);
  for (const rx of rules.layerRes) out = sub(rx, rules.layerTo, "layer", out);
  for (const rx of rules.globalRes) out = sub(rx, rules.globalTo, "global", out);
  return { text: out, counts, unlisted, notes };
}
