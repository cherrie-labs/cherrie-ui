// dist/parts.txt 를 읽어 고른 부품 → 파일 차례를 구한다. scripts/parts.py 의 resolve 와 같은 규칙이다.
// parts.txt 칸은 탭이다: always · order · iconRuntime · icons · c(부품 하나)

import { CliError } from "./errors.mjs";

// 받은 목록의 이름은 경로 조각으로 쓰이므로 폴더를 벗어나는 꼴(.., /, \\)을 거절한다
const SAFE = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;
const safe = (list) => {
  for (const x of list) if (x && x !== "-" && !SAFE.test(x)) throw new CliError(`받은 부품 목록의 이름이 이상하다: ${JSON.stringify(x)}`);
  return list;
};

const dash = (cell) => safe((cell ?? "").split(" ").filter((x) => x && x !== "-"));
const words = (cell) => safe((cell ?? "").split(" ").filter(Boolean));

export function parseParts(text) {
  const data = { always: { css: [], js: [] }, cssOrder: [], jsOrder: [], runtime: "", icons: [], comps: new Map() };
  for (const line of text.split("\n")) {
    if (!line || line.startsWith("#")) continue;
    const c = line.split("\t");
    switch (c[0]) {
      case "always": data.always = { css: words(c[1]), js: words(c[2]) }; break;
      case "order": data.cssOrder = words(c[1]); data.jsOrder = words(c[2]); break;
      case "iconRuntime": data.runtime = safe([c[1]])[0]; break;
      case "icons": data.icons = words(c[1]); break;
      case "c": data.comps.set(safe([c[1]])[0], { css: dash(c[2]), js: dash(c[3]), icons: dash(c[4]) }); break;
      default: break;
    }
  }
  return data;
}

/**
 * 고른 부품(과 더할 아이콘)이 쓰는 파일을 차례대로 돌려준다.
 * ops: [{kind: "css"|"js"|"icon"|"runtime", file}], unknown: 모르는 부품, unknownIcons: 모르는 아이콘
 */
export function resolve(data, names, extraIcons = []) {
  const css = new Set(data.always.css);
  const js = new Set(data.always.js);
  const useIcon = new Set();
  const unknown = [];
  const unknownIcons = [];
  for (const n of names) {
    const comp = data.comps.get(n);
    if (!comp) { unknown.push(n); continue; }
    comp.css.forEach((f) => css.add(f));
    comp.js.forEach((f) => js.add(f));
    comp.icons.forEach((i) => useIcon.add(i));
  }
  const have = new Set(data.icons);
  for (const i of extraIcons) (have.has(i) ? useIcon.add(i) : unknownIcons.push(i));

  const ops = [];
  for (const f of data.cssOrder) if (css.has(f)) ops.push({ kind: "css", file: f });
  for (const f of data.jsOrder) {
    if (f === data.runtime) {
      // 아이콘 자료는 실행 파일이 data-icon 을 그리기 전에 있어야 한다
      for (const i of data.icons) if (useIcon.has(i)) ops.push({ kind: "icon", file: i });
      ops.push({ kind: "runtime", file: f });
    } else if (js.has(f)) {
      ops.push({ kind: "js", file: f });
    }
  }
  return { ops, unknown, unknownIcons };
}
