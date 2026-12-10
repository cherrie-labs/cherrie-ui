/* 쌓이는 층의 기록 — 서랍처럼 여러 단이 겹쳐 열리는 부품이 함께 본다. DOM 을 모른다.
   항목은 { id, label, close } 이고 아래 단부터 쌓인다. 바뀌면 구독자를 부른다. */

export function createStack(max) {
  /** @type {Array<{ id: string, label: string, close: () => void }>} */
  let entries = [];
  const listeners = new Set();
  const notify = () => listeners.forEach(fn => fn());

  return {
    max,
    list: () => entries,
    full: () => entries.length >= max,
    has: id => entries.some(e => e.id === id),
    push(entry) {
      entries = entries.concat([entry]);
      notify();
    },
    remove(id) {
      if (!entries.some(e => e.id === id)) return;
      entries = entries.filter(e => e.id !== id);
      notify();
    },
    /** 이 항목보다 위에 쌓인 항목(위에서부터) */
    above(id) {
      const i = entries.findIndex(e => e.id === id);
      return i < 0 ? [] : entries.slice(i + 1).reverse();
    },
    /** 단 번호(1부터), 위에 쌓인 단 수, 바로 아래 단 */
    position(id) {
      const i = entries.findIndex(e => e.id === id);
      if (i < 0) return null;
      return { level: i + 1, depth: entries.length - 1 - i, below: entries[i - 1] || null };
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    }
  };
}

/** 서랍은 세 단까지 쌓인다 */
export const drawerStack = createStack(3);
