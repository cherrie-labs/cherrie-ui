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
 *   ownsDom?: boolean,
 * }} io
 *   ownsDom: 연결 층이 요소 자리를 직접 다룬다(바닐라). 참일 때만 요소를 옮기는 효과(into-modal)를 한다.
 *   React·Vue 는 요소 자리를 프레임워크가 쥐므로 거짓이고, into-modal 은 아무것도 하지 않는다
 */
export function createEffectRunner(io) {
  const timers = new Map();
  const exits = new Set();
  /** into-modal 이 옮긴 요소의 원래 자리 */
  const homes = new WeakMap();
  /** 문서에 단 키 듣개(listen-key). id → 떼는 함수 */
  const keyListeners = new Map();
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

  /** 맨 위 모달(:modal). 열린 차례는 실행기가 모른다: 문서 순서의 마지막 모달을 쓴다 */
  function topModal(doc) {
    let list = [];
    try { list = [...doc.querySelectorAll(":modal")]; } catch { list = []; }
    return list[list.length - 1] || null;
  }

  /** 클립보드에 쓰기. 권한 거절·1초 안에 답이 없으면 실패다 */
  function writeClipboard(win, text) {
    const nav = win && win.navigator;
    if (!(nav && nav.clipboard && nav.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      nav.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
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
      case "into-modal": {
        // 바닐라 전용. 열린 모달 밖의 popover 는 맨 위 층에 있어도 눌리지 않으므로 모달 안으로 옮긴다.
        // 모달 안에 같은 부품(data-cherrie 값이 같은) 뿌리가 이미 있으면 옮기지 않는다(그쪽이 그 모달의 영역이다).
        // 모달이 없으면 옮겨 두었던 요소를 원래 자리로 돌린다
        if (!io.ownsDom) return;
        const el = one(fx.target);
        if (!el) return;
        const modal = topModal(el.ownerDocument);
        const home = homes.get(el);
        if (modal && !modal.contains(el)) {
          const kind = el.getAttribute("data-cherrie");
          const own = kind ? [...modal.querySelectorAll("[data-cherrie]")].some(x => x !== el && x.getAttribute("data-cherrie") === kind) : false;
          if (own) return;
          if (!home) homes.set(el, { parent: el.parentNode, next: el.nextSibling });
          if (el.matches(":popover-open")) el.hidePopover();
          modal.appendChild(el);
        } else if (!modal && home) {
          homes.delete(el);
          if (el.matches(":popover-open")) el.hidePopover();
          if (home.parent && home.parent.isConnected) home.parent.insertBefore(el, home.next && home.next.parentNode === home.parent ? home.next : null);
        }
        return;
      }
      case "show-popover": {
        const el = one(fx.target);
        if (!el) return;
        // raise: 이미 떠 있어도 열린 모달이 있으면 닫았다 다시 띄워 맨 위 층의 끝(모달 위)으로 올린다. DOM 자리는 그대로다
        if (el.matches(":popover-open") && fx.raise && topModal(el.ownerDocument)) el.hidePopover();
        if (!el.matches(":popover-open")) el.showPopover();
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
        const n = one(fx.target), list = one(fx.container);
        if (!n || !list) return;
        const m = fx.margin || 0;
        const top = n.offsetTop, bottom = top + n.offsetHeight;
        if (top < list.scrollTop) list.scrollTop = top - m;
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
        const detail = {};
        Object.entries(fx.detail || {}).forEach(([k, v]) => {
          detail[k] = v && typeof v === "object" && "$part" in v ? one(/** @type {Ref} */ (v)) : v;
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
      case "listen-key": {
        // 문서 전체의 키(초점이 부품 밖이어도 받는 Esc). 같은 id 는 하나만 둔다
        const el = one(fx.target);
        if (!el || keyListeners.has(fx.id)) return;
        const doc = el.ownerDocument;
        const capture = !!fx.capture;
        const fn = e => {
          if (!fx.keys.includes(e.key)) return;
          if (fx.prevent) { e.preventDefault(); e.stopPropagation(); }
          send({ ...fx.then, key: e.key });
        };
        doc.addEventListener("keydown", fn, capture);
        keyListeners.set(fx.id, () => doc.removeEventListener("keydown", fn, capture));
        return;
      }
      case "unlisten": {
        const off = keyListeners.get(fx.id);
        if (off) { off(); keyListeners.delete(fx.id); }
        return;
      }
      case "clipboard": {
        const el = one(fx.target);
        writeClipboard(el ? viewOf(el) : null, fx.text).then(() => send(fx.then), () => send(fx.otherwise));
        return;
      }
      case "select-text": {
        // 입력 칸이면 select(), 아니면 글자 범위를 고른다(복사하지 못했을 때 사용자가 직접 복사하게)
        const el = one(fx.target);
        if (!el) return;
        if (typeof el.select === "function") { el.select(); return; }
        const doc = el.ownerDocument, win = viewOf(el);
        const r = doc.createRange();
        r.selectNodeContents(el);
        const sel = win && win.getSelection();
        if (sel) { sel.removeAllRanges(); sel.addRange(r); }
        return;
      }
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
      keyListeners.forEach(off => off());
      keyListeners.clear();
      exits.clear();
    }
  };
}
