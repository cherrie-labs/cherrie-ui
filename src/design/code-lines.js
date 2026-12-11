/* CodeBlock 그리기 — 원문을 줄로 나누고(번호·강조·diff) 칠한 HTML 을 만든다. DOM 을 모른다(React 서버 그리기에서도 돈다).
   옛 스크립트 src/js/code-block.js 가 같은 규칙을 요소에 바로 적는다. 두 쪽이 같은 줄을 내는지는
   React 시험(tools/react/test-react.mjs 의 CodeBlock 장면: 미리보기 ↔ React 쪽 캡처·관찰 견주기)이 본다.
   칠하기는 hljs(highlight.js 꼴의 { getLanguage, highlight })를 받을 때만 한다. 없으면 글자만 이스케이프한다. */

import { classes } from "./classes/code-block.js";

/** @type {Record<string, string>} */
const NAMES = {
  js: "JavaScript", javascript: "JavaScript", jsx: "JSX", ts: "TypeScript", typescript: "TypeScript", tsx: "TSX",
  css: "CSS", html: "HTML", xml: "XML", json: "JSON", py: "Python", python: "Python",
  sh: "Bash", bash: "Bash", shell: "Bash", zsh: "Bash", diff: "Diff", sql: "SQL", yaml: "YAML", yml: "YAML",
  md: "Markdown", markdown: "Markdown", plaintext: "텍스트", text: "텍스트", txt: "텍스트",
  nohighlight: "텍스트", "no-highlight": "텍스트", plain: "텍스트", none: "텍스트"
};

/**
 * 머리줄에 보일 언어 이름. 목록에 없으면 첫 글자만 대문자(rust → Rust)
 * @param {string} lang
 */
export function langName(lang) {
  if (!lang) return "";
  return NAMES[lang.toLowerCase()] || lang.charAt(0).toUpperCase() + lang.slice(1);
}

const esc = /** @param {string} s */ s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * "3,5-7" → { 3: true, 5: true, 6: true, 7: true }
 * @param {string} spec
 */
function parseRanges(spec) {
  /** @type {Record<number, boolean>} */
  const set = {};
  String(spec || "").split(",").forEach(part => {
    const m = /^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(part);
    if (!m) return;
    const a = +m[1], b = m[2] ? +m[2] : a;
    for (let i = a; i <= b && i - a < 5000; i++) set[i] = true;
  });
  return set;
}

/**
 * 칠한 HTML 을 줄로 나눈다. 줄을 넘어 열려 있는 span 은 줄마다 닫고 다시 연다
 * @param {string} html
 */
function splitHtml(html) {
  /** @type {string[]} */
  const lines = [];
  let cur = "";
  /** @type {string[]} */
  const stack = [];
  html.split(/(<span[^>]*>|<\/span>|\n)/).forEach(t => {
    if (t === "\n") { lines.push(cur + stack.map(() => "</span>").join("")); cur = stack.join(""); }
    else if (t === "</span>") { stack.pop(); cur += t; }
    else if (t.slice(0, 5) === "<span") { stack.push(t); cur += t; }
    else cur += t;
  });
  lines.push(cur);
  return lines;
}

/**
 * 맨 앞 빈 줄 하나와 끝의 빈 줄들을 뗀다. 줄바꿈은 \n 으로 맞춘다
 * @param {string} text
 */
export function trimSource(text) {
  return text.replace(/\r\n?/g, "\n").replace(/^\n/, "").replace(/(\n[ \t]*)+$/, "");
}

/**
 * @typedef {{ getLanguage?: (name: string) => unknown, highlight: (code: string, o: { language: string, ignoreIllegals: boolean }) => { value: string } }} Highlighter
 *   highlight.js 꼴. codeLines 가 쓰는 두 함수만 적는다
 * @typedef {"add" | "del" | "ctx" | "hunk"} DiffKind
 */

/** @param {string} text @param {string} lang @param {Highlighter | null} hljs */
function paint(text, lang, hljs) {
  if (hljs && lang && hljs.getLanguage && hljs.getLanguage(lang)) {
    try { return hljs.highlight(text, { language: lang, ignoreIllegals: true }).value; } catch { /* 칠하지 않고 둔다 */ }
  }
  return esc(text);
}

/**
 * @param {{ source: string, lang?: string, diff?: boolean, diffLang?: string, highlight?: string, hljs?: Highlighter | null }} o
 * @returns {{ source: string, lang: string, label: string, digits: number, lines: { html: string, diff?: DiffKind, hl: boolean }[] }}
 *   html 은 줄 안에 넣을 HTML(diff 면 앞에 기호 칸). diff 는 add·del·ctx·hunk
 */
export function codeLines({ source, lang = "", diff = false, diffLang = "", highlight = "", hljs = null }) {
  const text0 = trimSource(source);
  lang = lang.toLowerCase();
  const isDiff = diff || lang === "diff";
  const paintLang = lang === "diff" ? diffLang : lang;
  const hl = parseRanges(highlight);
  const rows = text0.split("\n");
  /** @type {{ kind: DiffKind, sign: string }[]} */
  const signs = [];
  let text = text0;
  if (isDiff) {
    text = rows.map(r => {
      const c = r.charAt(0);
      /** @type {DiffKind} */
      let kind = "ctx";
      if (/^(\+\+\+|---) /.test(r) || /^@@/.test(r) || /^diff /.test(r) || /^index /.test(r)) { signs.push({ kind: "hunk", sign: "" }); return r; }
      if (c === "+") kind = "add"; else if (c === "-") kind = "del"; else if (c !== " ") { signs.push({ kind: "ctx", sign: " " }); return r; }
      signs.push({ kind, sign: c === "+" || c === "-" ? c : " " });
      return r.slice(1);
    }).join("\n");
  }
  // 대응표 전체(partmap.js)가 아니라 CodeBlock 의 클래스 표만 읽는다(codeLines 만 쓰는 앱의 묶음에 다른 부품의 표가 딸려 오지 않는다)
  const signClass = (classes.sign && classes.sign.class) || null;
  const lines = splitHtml(paint(text, paintLang, hljs)).map((html, i) => {
    if (!isDiff) return { html, hl: !!hl[i + 1] };
    const d = signs[i] || { kind: "ctx", sign: " " };
    const prefix = d.kind === "hunk" ? "" : `<span${signClass ? ` class="${signClass}"` : ""} aria-hidden="true">${d.sign}</span>`;
    return { html: prefix + html, diff: d.kind, hl: !!hl[i + 1] };
  });
  return { source: text0, lang, label: langName(lang), digits: Math.max(2, String(lines.length).length), lines };
}
