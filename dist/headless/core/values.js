/* 생성물 — 고치지 않는다. 원천: src/headless/core/values.js. 다시 만들기: node scripts/build_packages.mjs */
export function sameValue(a, b) {
  if (Object.is(a, b)) return true;
  return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((x, i) => Object.is(x, b[i]));
}
export function normalizeList(v) {
  return v == null ? [] : (
    /** @type {unknown[]} */
    [].concat(v).map(String)
  );
}
export function askedOr(actual, asked, fit) {
  return asked && sameValue(fit(asked), actual) ? asked : actual;
}
