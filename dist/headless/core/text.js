/* 생성물 — 고치지 않는다. 원천: src/headless/core/text.js. 다시 만들기: node scripts/build_packages.mjs */
function norm(s) {
  return String(s == null ? "" : s).toLowerCase();
}
export function filterOptions(options, q) {
  const k = norm(q).trim();
  if (!k) return options.slice();
  return options.filter((o) => norm(
    /** @type {{ label?: unknown }} */
    o.label
  ).includes(k));
}
export function splitHit(text, q) {
  const s = String(text == null ? "" : text);
  const k = norm(q).trim();
  const i = k ? norm(s).indexOf(k) : -1;
  if (i < 0) return [{ text: s, hit: false }];
  return [
    { text: s.slice(0, i), hit: false },
    { text: s.slice(i, i + k.length), hit: true },
    { text: s.slice(i + k.length), hit: false }
  ];
}
export function josa(word, pair) {
  const w = String(word == null ? "" : word), p = String(pair).split("/");
  const code = w.charCodeAt(w.length - 1) - 44032;
  if (!(code >= 0 && code < 11172)) return p[1];
  const jong = code % 28;
  const useFirst = p[0] === "으로" ? jong !== 0 && jong !== 8 : jong !== 0;
  return useFirst ? p[0] : p[1];
}
export function particle(word, pair) {
  return String(word == null ? "" : word) + josa(word, pair);
}
