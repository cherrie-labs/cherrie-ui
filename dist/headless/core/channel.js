/* 생성물 — 고치지 않는다. 원천: src/headless/core/channel.js. 다시 만들기: node scripts/build_packages.mjs */
export function createChannel() {
  let last = null;
  const listeners = /* @__PURE__ */ new Set();
  return {
    get: () => last ? last.value : void 0,
    publish(value, from) {
      last = { value, from };
      listeners.forEach((fn) => fn(value, from));
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => {
        listeners.delete(fn);
      };
    }
  };
}
