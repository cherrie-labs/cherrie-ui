/* 생성물 — 고치지 않는다. 원천: src/headless/core/stack.js. 다시 만들기: node scripts/build_packages.mjs */
export function createStack(max) {
  let entries = [];
  const listeners = /* @__PURE__ */ new Set();
  const notify = () => listeners.forEach((fn) => fn());
  return {
    max,
    list: () => entries,
    full: () => entries.length >= max,
    /** @param {string} id */
    has: (id) => entries.some((e) => e.id === id),
    /** @param {StackEntry} entry */
    push(entry) {
      entries = entries.concat([entry]);
      notify();
    },
    /** @param {string} id */
    remove(id) {
      if (!entries.some((e) => e.id === id)) return;
      entries = entries.filter((e) => e.id !== id);
      notify();
    },
    /** 이 항목보다 위에 쌓인 항목(위에서부터) @param {string} id */
    above(id) {
      const i = entries.findIndex((e) => e.id === id);
      return i < 0 ? [] : entries.slice(i + 1).reverse();
    },
    /** 단 번호(1부터), 위에 쌓인 단 수, 바로 아래 단 @param {string} id */
    position(id) {
      const i = entries.findIndex((e) => e.id === id);
      if (i < 0) return null;
      return { level: i + 1, depth: entries.length - 1 - i, below: entries[i - 1] || null };
    },
    /** @param {() => void} fn @returns {() => void} 구독을 끊는 함수 */
    subscribe(fn) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    }
  };
}
