/* DOM 효과 실행기 — 코어가 낸 효과(초점, 모달·popover 열고 닫기, 나가는 움직임 기다리기, 이벤트 내기, 타이머)를 DOM 에서 한다.
   부품 이름을 모른다. 효과의 종류로만 갈라진다. 바닐라·React(그리고 나중의 Vue·Svelte) 연결 층이 같이 쓴다.
   연결 층은 resolve(ref) → 요소(들) 와 send(event) 만 넘긴다. */

/** @typedef {import("../core/contract").Effect} Effect */
/** @typedef {import("../core/contract").Ref} Ref */
/** @typedef {import("../core/contract").MachineEvent} MachineEvent */

/** Tab 으로 갈 수 있는 요소. 지금 src/js 의 Cherrie.focus.selector 와 같다 */
export const TABBABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** 나가는 움직임이 없을 때 기다리는 끝(지금 Cherrie.motion.leave 와 같다) */
const EXIT_FALLBACK_MS = 600;

/**
 * @param {{
 *   resolve: (ref: Ref) => Element | Element[] | null,
 *   send: (event: MachineEvent) => void,
 * }} io
 */
export function createEffectRunner(io) {
  const timers = new Map();
  const exits = new Set();
  /** @type {Map<string, () => void>} 지켜보는 미디어 쿼리(media 효과) */
  const medias = new Map();
  const stopMedia = (/** @type {string} */ id) => { const off = medias.get(id); if (off) { off(); medias.delete(id); } };
  let dead = false;

  /** @returns {any} */
  const one = r => {
    const v = r ? io.resolve(r) : null;
    return Array.isArray(v) ? v[0] || null : v || null;
  };
  /** @returns {any[]} */
  const all = r => {
    const v = r ? io.resolve(r) : null;
    return Array.isArray(v) ? v : v ? [v] : [];
  };
  const send = e => { if (!dead && e) io.send(e); };
  const within = (box, el) => !!box && !!el && (box === el || box.contains(el));

  /** 전역 document·window 대신 요소가 든 문서와 창을 쓴다(iframe·여러 문서) */
  const viewOf = el => el.ownerDocument.defaultView;

  function reducedMotion(el) {
    const win = viewOf(el);
    return !!win && typeof win.matchMedia === "function" && win.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /** @param {Extract<Effect, { type: "focus-initial" }>} fx */
  function focusInitial(fx) {
    for (const s of fx.strategies) {
      const scope = s.within ? one(s.within) : null;
      if (s.within && !scope) continue;
      const excluded = ("exclude" in s && s.exclude ? s.exclude : []).flatMap(all);
      const usable = el => !el.disabled && el.type !== "hidden" && !el.closest("[hidden]") && !excluded.some(x => within(x, el));
      let found = null;
      if (s.match === "autofocus") found = scope && scope.querySelector("[data-autofocus],[autofocus]");
      else if (s.match === "tabbable") found = scope && [...scope.querySelectorAll(TABBABLE)].find(usable);
      else if (s.match === "ref") found = all(s.ref).find(el => (!scope || within(scope, el)) && usable(el));
      if (found) { found.focus(); return; }
    }
    const fb = one(fx.fallback);
    if (!fb) return;
    // 조작 요소가 아닌 상자에 초점을 줄 수 있게 tabindex=-1 을 단다(이미 있으면 그대로)
    if (!fb.hasAttribute("tabindex") && fb.tagName !== "DIALOG") fb.setAttribute("tabindex", "-1");
    fb.focus({ preventScroll: !!fx.preventScroll });
  }

  /** anchor positioning 이 없는 브라우저: 기준 요소 아래(자리가 없으면 위)에 둔다 */
  function place(pop, anchor) {
    const win = viewOf(pop);
    if (win && win.CSS && win.CSS.supports && win.CSS.supports("anchor-name: --a")) return;
    const r = anchor.getBoundingClientRect(), p = pop.getBoundingClientRect(), vw = pop.ownerDocument.documentElement.clientWidth;
    let top = r.bottom + 4;
    if (top + p.height > (win ? win.innerHeight : Infinity) && r.top - p.height - 4 > 0) top = r.top - p.height - 4;
    pop.style.top = `${top}px`;
    pop.style.left = `${Math.max(8, Math.min(r.left, vw - p.width - 8))}px`;
  }

  /** @param {Effect} fx */
  function run1(fx) {
    switch (fx.type) {
      case "focus": {
        const el = one(fx.target);
        if (!el) return;
        if (fx.onlyIfFocusIn) {
          const doc = el.ownerDocument, a = doc.activeElement;
          const ok = (fx.orBody && (!a || a === doc.body)) || fx.onlyIfFocusIn.some(r => all(r).some(box => within(box, a)));
          if (!ok) return;
        }
        el.focus({ preventScroll: !!fx.preventScroll });
        return;
      }
      case "focus-initial":
        focusInitial(fx);
        return;
      case "show-modal": {
        const el = one(fx.target);
        if (el && !el.open) el.showModal();
        return;
      }
      case "close-modal": {
        const el = one(fx.target);
        if (el && el.open) el.close();
        return;
      }
      case "show-popover": {
        const el = one(fx.target);
        if (el && !el.matches(":popover-open")) el.showPopover();
        return;
      }
      case "hide-popover": {
        const el = one(fx.target);
        if (el && el.matches(":popover-open")) el.hidePopover();
        return;
      }
      case "exit": {
        const el = one(fx.target);
        if (!el || reducedMotion(el)) { send(fx.then); return; }
        let finished = false;
        const end = () => {
          if (finished) return;
          finished = true;
          exits.delete(end);
          el.removeEventListener("animationend", end);
          clearTimeout(t);
          send(fx.then);
        };
        el.addEventListener("animationend", end);
        const t = setTimeout(end, EXIT_FALLBACK_MS);
        exits.add(end);
        return;
      }
      case "scroll-top": {
        const el = one(fx.target);
        if (el) el.scrollTop = 0;
        return;
      }
      case "scroll-into-view": {
        const n = one(fx.target);
        if (!n) return;
        const block = fx.block || "nearest";
        // 담는 칸이 없으면 브라우저에 맡긴다(창·조상 스크롤 모두). 움직임 줄이기면 바로 간다
        if (!fx.container) {
          n.scrollIntoView({ block, behavior: reducedMotion(n) ? "auto" : "smooth" });
          return;
        }
        const list = one(fx.container);
        if (!list) return;
        const m = fx.margin || 0;
        const top = n.offsetTop, bottom = top + n.offsetHeight;
        if (block === "center") list.scrollTop = Math.max(0, top - list.clientHeight / 2 + n.offsetHeight / 2);
        else if (block === "start") list.scrollTop = Math.max(0, top - m);
        else if (block === "end") list.scrollTop = Math.max(0, bottom - list.clientHeight + m);
        else if (top < list.scrollTop) list.scrollTop = top - m;
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + m;
        return;
      }
      case "position": {
        const pop = one(fx.target), anchor = one(fx.anchor);
        if (pop && anchor) place(pop, anchor);
        return;
      }
      case "announce": {
        const el = one(fx.target);
        if (!el) return;
        el.textContent = "";
        el.textContent = fx.text;
        return;
      }
      case "emit": {
        const el = one(fx.target);
        if (!el) { send(fx.then); return; }
        /** @type {Record<string, unknown>} */
        const detail = {};
        Object.entries(fx.detail || {}).forEach(([k, v]) => {
          // 최상위 Ref 와 Ref 의 배열(파일 올리기의 rows, 폼 검사의 fields)은 요소로 바꾼다. 배열은 계약 변경(0.2 7단계 input)
          const isRef = (/** @type {any} */ x) => x && typeof x === "object" && "$part" in x;
          detail[k] = isRef(v) ? one(/** @type {Ref} */ (v)) : Array.isArray(v) && v.length && v.every(isRef) ? v.map(one) : v;
        });
        const init = { bubbles: true, cancelable: !!fx.cancelable };
        const ev = fx.native ? new Event(fx.name, init) : new CustomEvent(fx.name, { ...init, detail });
        const ok = el.dispatchEvent(ev);
        send(fx.cancelable && !ok ? fx.otherwise : fx.then);
        return;
      }
      case "timer": {
        clearTimeout(timers.get(fx.id));
        timers.set(fx.id, setTimeout(() => { timers.delete(fx.id); send(fx.then); }, fx.ms));
        return;
      }
      case "cancel-timer":
        clearTimeout(timers.get(fx.id));
        timers.delete(fx.id);
        return;
      case "validity":
        all(fx.target).forEach(el => { if (typeof el.setCustomValidity === "function") el.setCustomValidity(fx.message || ""); });
        return;
      case "replay":
        // closest: 대상에서 가장 가까운 이 선택자의 조상(없으면 대상 자신)을 흔든다. 계약 변경(0.2 7단계 input)
        all(fx.target).map(t => (fx.closest && t.closest(fx.closest)) || t).forEach(el => {
          el.removeAttribute(fx.attr);
          if (reducedMotion(el)) return;
          void el.offsetWidth; // 같은 움직임을 처음부터 다시 돌린다
          el.setAttribute(fx.attr, "");
          el.addEventListener("animationend", function off() { el.removeAttribute(fx.attr); el.removeEventListener("animationend", off); });
        });
        return;
      case "select": {
        const el = one(fx.target);
        if (el && typeof el.select === "function") el.select();
        return;
      }
      case "pick": {
        const el = one(fx.target);
        if (el) el.click();
        return;
      }
      case "fill": {
        // 사용자가 친 것처럼 글자를 넣는다: value 를 바꾸고 input·change 를 낸다(다른 부품이 품은 칸의 글자를 바꿀 때)
        const el = /** @type {any} */ (one(fx.target));
        if (!el || !("value" in el)) return;
        // 원형(HTMLInputElement 등)의 setter 로 넣는다. React 는 요소 자신의 value setter 로 값을 기억해 두고, 기억과 같으면
        // 뒤따르는 input 사건을 바뀜이 아니라고 보고 버린다(사용자가 친 것과 같게 하려면 기억을 건너야 한다)
        const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value");
        if (desc && desc.set) desc.set.call(el, fx.value); else el.value = fx.value;
        const View = el.ownerDocument.defaultView;
        el.dispatchEvent(new View.Event("input", { bubbles: true }));
        el.dispatchEvent(new View.Event("change", { bubbles: true }));
        return;
      }
      case "media": {
        // 지켜볼 창은 첫 해석 가능한 요소의 창이 아니라 전역 창이다. 실행기는 요소 없이도 돌아야 하므로 globalThis 를 쓴다
        stopMedia(fx.id);
        const win = /** @type {any} */ (globalThis);
        if (!win.matchMedia) return;
        const mq = win.matchMedia(fx.query);
        const fire = () => send({ type: fx.event, matches: mq.matches });
        mq.addEventListener("change", fire);
        medias.set(fx.id, () => mq.removeEventListener("change", fire));
        fire();
        return;
      }
      case "cancel-media":
        stopMedia(fx.id);
        return;
      default:
        // 모르는 효과는 조용히 넘기지 않는다: 코어와 실행기의 판이 어긋났다는 뜻이다
        throw new Error(`Cherrie headless: 모르는 효과 ${/** @type {any} */ (fx).type}`);
    }
  }

  return {
    /** @param {Effect[]} effects */
    run(effects) { effects.forEach(run1); },
    destroy() {
      dead = true;
      timers.forEach(t => clearTimeout(t));
      timers.clear();
      exits.clear();
      [...medias.keys()].forEach(stopMedia);
    }
  };
}
