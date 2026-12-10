// 옛 Armatura 이름을 새 Cherrie 이름으로 바꾸는 규칙 적용부.
// 규칙 원천은 scripts/migrate/rules.json 하나다(Python 판 scripts/migrate/migrate.py 와 같은 파일을 읽는다).
// 파일 순회·확인·쓰기는 cli/migrate.mjs 가 맡고, 이 파일은 문자열만 다룬다.
//
// 오탐을 줄이려고 정한 것:
//  - 맨 --success 같은 토큰 이름은 var(--x)·--x: 선언·'--x' 문자열·@property --x 에서만 바꾼다. 그 밖(설명글 등)은 알림만 남긴다.
//  - 경로(/ui-x, \ui-x)에 든 ui- 와 맨 ui-(뒤에 이름이 없는 것)는 바꾸지 않고 알림만 남긴다.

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
    // 확실한 문맥: var( 바로 뒤, @property 뒤, 따옴표 바로 뒤. 이 안에서는 이름 뒤가 이름 문자가 아니어야 한다
    varCertainRe: new RegExp(`(?<=var\\(\\s*|@property\\s+|['"\\x60])--(${tokenNames})(?![${W}-])`, "gu"),
    // 선언(--x: 값)도 확실하다
    varDeclRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}--(${tokenNames})(?=\\s*:)`, "gu"),
    // 알림용: 문맥과 상관없이 토큰 이름이 맨 채로 남은 곳
    varAnyRe: new RegExp(`${NOT_AFTER_WORD_OR_DASH}--(${tokenNames})(?![${W}-])`, "gu"),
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

const bump = (map, key, n = 1) => map.set(key, (map.get(key) ?? 0) + n);

/**
 * text 의 옛 이름을 새 이름으로 바꾼다.
 * 돌려주는 값: text(새 글), counts(바꾼 종류별 개수), unlisted(목록에 없어 남긴 ui- 이름), notices(알림만 남긴 것의 종류별 개수)
 */
export function convert(text, rules, { prefixAll = false } = {}) {
  const counts = new Map();
  const unlisted = new Map();
  const notices = new Map();

  let out = text.replace(rules.classRe, (match, rest, offset, whole) => {
    const prev = offset > 0 ? whole[offset - 1] : "";
    if (prev === "/" || prev === "\\") {
      bump(notices, "path");
      return match;
    }
    if (rest === "") {
      bump(notices, "bareUi");
      return match;
    }
    if (rules.classNames.has(rest) || rules.classStems.has(rest)) {
      bump(counts, "class");
      return rules.classTo + rest;
    }
    bump(unlisted, rules.classFrom + rest);
    if (prefixAll) {
      bump(counts, "class");
      return rules.classTo + rest;
    }
    return match;
  });

  const sub = (regex, to, kind, s) => s.replace(regex, (...args) => {
    bump(counts, kind);
    return typeof to === "function" ? to(...args) : to;
  });
  const toVar = (_m, name) => rules.varTo + name;

  out = sub(rules.attrRe, rules.attrTo, "attribute", out);
  out = sub(rules.varCertainRe, toVar, "cssVar", out);
  out = sub(rules.varDeclRe, toVar, "cssVar", out);
  out = sub(rules.stemRe, toVar, "cssVar", out);
  out = sub(rules.anchorRe, rules.anchorTo, "cssVar", out);
  for (const rx of rules.layerRes) out = sub(rx, rules.layerTo, "layer", out);
  for (const rx of rules.globalRes) out = sub(rx, rules.globalTo, "global", out);

  // 위에서 못 바꾼 맨 토큰 이름. 이미 바뀐 곳은 --cherrie- 라서 이 정규식에 걸리지 않는다
  for (const _ of out.matchAll(rules.varAnyRe)) bump(notices, "bareVar");

  return { text: out, counts, unlisted, notices };
}
