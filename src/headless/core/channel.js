/* 부품끼리 값 하나를 나누는 통로 — 같은 앱 틀의 두 사이드바(데스크톱 자리·서랍)가 고른 항목을 맞출 때 쓴다. DOM 을 모른다.
   모듈 전역 기록은 두지 않는다. 부품은 연결 층이 준 공유 저장소(MachineInit.shared)에서 키로 꺼내 쓴다.
   보낸 쪽(from)을 함께 알리므로 보낸 기계는 제 알림을 건너뛴다. */

/**
 * @typedef {(value: unknown, from: unknown) => void} ChannelListener
 * @typedef {{ get(): unknown, publish(value: unknown, from: unknown): void, subscribe(fn: ChannelListener): () => void }} Channel
 */

/** @returns {Channel} */
export function createChannel() {
  /** @type {{ value: unknown, from: unknown } | null} */
  let last = null;
  /** @type {Set<ChannelListener>} */
  const listeners = new Set();
  return {
    get: () => (last ? last.value : undefined),
    publish(value, from) {
      last = { value, from };
      listeners.forEach(fn => fn(value, from));
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    }
  };
}
