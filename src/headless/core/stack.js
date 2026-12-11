/* 쌓이는 층의 기록 — 서랍처럼 여러 단이 겹쳐 열리는 부품이 함께 본다. DOM 을 모른다.
   항목은 { id, label, close } 이고 아래 단부터 쌓인다. 바뀌면 구독자를 부른다.
   모듈 전역 기록은 두지 않는다. 부품은 연결 층이 준 공유 저장소(MachineInit.shared)에서 키로 꺼내 쓴다.
   그래서 연결 층 하나(바닐라 start 한 번, React Provider 하나)마다 기록이 하나다. */

/** @typedef {{ id: string, label: string, close: () => void }} StackEntry */

/** @param {number} max 한 번에 쌓을 수 있는 단 수 */
export function createStack(max) {
  /** @type {StackEntry[]} */
  let entries = [];
  /** @type {Set<() => void>} */
  const listeners = new Set();
  const notify = () => listeners.forEach(fn => fn());

  return {
    max,
    list: () => entries,
    full: () => entries.length >= max,
    /** @param {string} id */
    has: id => entries.some(e => e.id === id),
    /** @param {StackEntry} entry */
    push(entry) {
      entries = entries.concat([entry]);
      notify();
    },
    /** @param {string} id */
    remove(id) {
      if (!entries.some(e => e.id === id)) return;
      entries = entries.filter(e => e.id !== id);
      notify();
    },
    /** 이 항목보다 위에 쌓인 항목(위에서부터) @param {string} id */
    above(id) {
      const i = entries.findIndex(e => e.id === id);
      return i < 0 ? [] : entries.slice(i + 1).reverse();
    },
    /** 단 번호(1부터), 위에 쌓인 단 수, 바로 아래 단 @param {string} id */
    position(id) {
      const i = entries.findIndex(e => e.id === id);
      if (i < 0) return null;
      return { level: i + 1, depth: entries.length - 1 - i, below: entries[i - 1] || null };
    },
    /** @param {() => void} fn @returns {() => void} 구독을 끊는 함수 */
    subscribe(fn) {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    }
  };
}

