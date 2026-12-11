/* 생성물 — 고치지 않는다. 원천: src/headless/dom/request.js. 다시 만들기: node scripts/build_packages.mjs */
export const REQUEST_EVENT = "cherrie:request";
export function listenRequests(spec, root, send) {
  const ok = spec.requests || [];
  if (!ok.length) return () => {
  };
  const on = (ev) => {
    const detail = (
      /** @type {CustomEvent<unknown>} */
      ev.detail
    );
    if (!detail || typeof detail !== "object") return;
    const e = (
      /** @type {MachineEvent} */
      detail
    );
    if (typeof e.type === "string" && ok.includes(e.type)) send(e);
  };
  root.addEventListener(REQUEST_EVENT, on);
  return () => root.removeEventListener(REQUEST_EVENT, on);
}
