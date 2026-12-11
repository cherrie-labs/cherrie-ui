/* cherrie — MIT License. 생성물이라 고치지 않는다. 원천: src/headless/core/stack.js. 다시 만들기: node scripts/build_packages.mjs */
export function createStack(max) {
  let entries = [];
  const listeners = /* @__PURE__ */ new Set();
  const notify = () => listeners.forEach((fn) => fn());
  return { max, list: () => entries, full: () => entries.length >= max, has: (id) => entries.some((e) => e.id === id), push(entry) {
    entries = entries.concat([entry]);
    notify();
  }, remove(id) {
    if (!entries.some((e) => e.id === id)) return;
    entries = entries.filter((e) => e.id !== id);
    notify();
  }, above(id) {
    const i = entries.findIndex((e) => e.id === id);
    return i < 0 ? [] : entries.slice(i + 1).reverse();
  }, position(id) {
    const i = entries.findIndex((e) => e.id === id);
    if (i < 0) return null;
    return { level: i + 1, depth: entries.length - 1 - i, below: entries[i - 1] || null };
  }, subscribe(fn) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  } };
}
