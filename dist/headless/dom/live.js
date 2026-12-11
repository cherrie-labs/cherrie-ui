/* 생성물 — 고치지 않는다. 원천: src/headless/dom/live.js. 다시 만들기: node scripts/build_packages.mjs */
export function readsAll(ps, type) {
  const live = ps.live;
  if (live === true) return true;
  return !!live && Array.isArray(live.full) && live.full.includes(
    /** @type {import("../core/contract").EventName} */
    type
  );
}
export function liveItems(ps, type, els, target, read, readField) {
  if (readsAll(ps, type)) return els.map(read);
  const hit = target ? els.find((el) => el === target || el.contains(target)) : void 0;
  if (!hit) return [];
  const first = read(hit);
  const group = ps.live && ps.live !== true ? ps.live.group : void 0;
  const g = group ? first[group] : void 0;
  if (!group || g === void 0 || g === null || g === "") return [first];
  return (
    /** @type {Array<Record<string, unknown>>} */
    els.map((el) => el === hit ? first : readField(el, group) === g ? read(el) : null).filter(Boolean)
  );
}
