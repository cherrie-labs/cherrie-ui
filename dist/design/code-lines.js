/* 생성물 — 고치지 않는다. 원천: src/design/code-lines.js. 다시 만들기: node scripts/build_packages.mjs */
import { classes } from "./classes/code-block.js";
const NAMES = {
  js: "JavaScript",
  javascript: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  css: "CSS",
  html: "HTML",
  xml: "XML",
  json: "JSON",
  py: "Python",
  python: "Python",
  sh: "Bash",
  bash: "Bash",
  shell: "Bash",
  zsh: "Bash",
  diff: "Diff",
  sql: "SQL",
  yaml: "YAML",
  yml: "YAML",
  md: "Markdown",
  markdown: "Markdown",
  plaintext: "텍스트",
  text: "텍스트",
  txt: "텍스트",
  nohighlight: "텍스트",
  "no-highlight": "텍스트",
  plain: "텍스트",
  none: "텍스트"
};
export function langName(lang) {
  if (!lang) return "";
  return NAMES[lang.toLowerCase()] || lang.charAt(0).toUpperCase() + lang.slice(1);
}
const esc = (
  /** @param {string} s */
  (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
);
function parseRanges(spec) {
  const set = {};
  String(spec || "").split(",").forEach((part) => {
    const m = /^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(part);
    if (!m) return;
    const a = +m[1], b = m[2] ? +m[2] : a;
    for (let i = a; i <= b && i - a < 5e3; i++) set[i] = true;
  });
  return set;
}
function splitHtml(html) {
  const lines = [];
  let cur = "";
  const stack = [];
  html.split(/(<span[^>]*>|<\/span>|\n)/).forEach((t) => {
    if (t === "\n") {
      lines.push(cur + stack.map(() => "</span>").join(""));
      cur = stack.join("");
    } else if (t === "</span>") {
      stack.pop();
      cur += t;
    } else if (t.slice(0, 5) === "<span") {
      stack.push(t);
      cur += t;
    } else cur += t;
  });
  lines.push(cur);
  return lines;
}
export function trimSource(text) {
  return text.replace(/\r\n?/g, "\n").replace(/^\n/, "").replace(/(\n[ \t]*)+$/, "");
}
function paint(text, lang, hljs) {
  if (hljs && lang && hljs.getLanguage && hljs.getLanguage(lang)) {
    try {
      return hljs.highlight(text, { language: lang, ignoreIllegals: true }).value;
    } catch {
    }
  }
  return esc(text);
}
export function codeLines({ source, lang = "", diff = false, diffLang = "", highlight = "", hljs = null }) {
  const text0 = trimSource(source);
  lang = lang.toLowerCase();
  const isDiff = diff || lang === "diff";
  const paintLang = lang === "diff" ? diffLang : lang;
  const hl = parseRanges(highlight);
  const rows = text0.split("\n");
  const signs = [];
  let text = text0;
  if (isDiff) {
    text = rows.map((r) => {
      const c = r.charAt(0);
      let kind = "ctx";
      if (/^(\+\+\+|---) /.test(r) || /^@@/.test(r) || /^diff /.test(r) || /^index /.test(r)) {
        signs.push({ kind: "hunk", sign: "" });
        return r;
      }
      if (c === "+") kind = "add";
      else if (c === "-") kind = "del";
      else if (c !== " ") {
        signs.push({ kind: "ctx", sign: " " });
        return r;
      }
      signs.push({ kind, sign: c === "+" || c === "-" ? c : " " });
      return r.slice(1);
    }).join("\n");
  }
  const signClass = classes.sign && classes.sign.class || null;
  const lines = splitHtml(paint(text, paintLang, hljs)).map((html, i) => {
    if (!isDiff) return { html, hl: !!hl[i + 1] };
    const d = signs[i] || { kind: "ctx", sign: " " };
    const prefix = d.kind === "hunk" ? "" : `<span${signClass ? ` class="${signClass}"` : ""} aria-hidden="true">${d.sign}</span>`;
    return { html: prefix + html, diff: d.kind, hl: !!hl[i + 1] };
  });
  return { source: text0, lang, label: langName(lang), digits: Math.max(2, String(lines.length).length), lines };
}
