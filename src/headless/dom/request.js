/* 다른 부품이 보낸 부탁 받기 — 효과 request 의 받는 쪽. 부품을 모른다.
   보내는 실행기가 받는 부품의 뿌리 요소에 "cherrie:request" 사건(detail 이 MachineEvent)을 낸다. 받는 부품 명세의 requests 에 든
   사건 이름만 그 기계에 보낸다(바닐라·React·Vue 연결 층이 같이 쓴다). 계약 변경(0.2 7단계 FilterBar 반대 검토) */

/** 타입 인자를 가리지 않는 명세 @typedef {import("../core/contract").AnySpec} ComponentSpec */
/** @typedef {import("../core/contract").MachineEvent} MachineEvent */

/** 부탁 사건 이름 */
export const REQUEST_EVENT = "cherrie:request";

/**
 * 뿌리 요소에서 부탁을 듣는다. 받을 사건이 없는 명세면 아무것도 하지 않는다
 * @param {ComponentSpec} spec
 * @param {Element} root
 * @param {(e: MachineEvent) => void} send
 * @returns {() => void} 떼기
 */
export function listenRequests(spec, root, send) {
  const ok = spec.requests || [];
  if (!ok.length) return () => {};
  /** @param {Event} ev */
  const on = ev => {
    const detail = /** @type {CustomEvent<unknown>} */ (ev).detail;
    if (!detail || typeof detail !== "object") return;
    const e = /** @type {MachineEvent} */ (detail);
    if (typeof e.type === "string" && ok.includes(e.type)) send(e);
  };
  root.addEventListener(REQUEST_EVENT, on);
  return () => root.removeEventListener(REQUEST_EVENT, on);
}
