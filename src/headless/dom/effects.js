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
 * 요소의 글자를 줄 단위로 읽는다(클립보드 from). 글자를 모두 담은 외자식(pre > code)은 걸러 들어가고,
 * 자식이 모두 블록이고 사이에 맨 글자가 없으면 자식 하나를 한 줄로 보고 textContent 를 "\n" 으로 잇는다(빈 줄도 남는다).
 * 줄로 나뉘지 않았으면 textContent 그대로다. innerText 는 빈 블록 줄을 버려 쓰지 않는다.
 * @param {Element} el
 * @returns {string}
 */
export function lineText(el) {
  let box = el;
  while (box.children.length === 1 && box.textContent === box.children[0].textContent) box = box.children[0];
  const kids = Array.from(box.children);
  const win = box.ownerDocument.defaultView;
  const block = (/** @type {Element} */ k) => { const d = win ? win.getComputedStyle(k).display : "inline"; return !d.startsWith("inline") && d !== "contents"; };
  const bareText = Array.from(box.childNodes).some(n => n.nodeType === 3 && /\S/.test(n.textContent || ""));
  if (kids.length > 1 && !bareText && kids.every(block)) return kids.map(k => k.textContent || "").join("\n");
  return el.textContent || "";
}

/**
 * @param {{
 *   resolve: (ref: Ref) => Element | Element[] | null,
 *   send: (event: MachineEvent) => void,
 * }} io
 */
export function createEffectRunner(io) {
  const timers = new Map();
  const exits = new Set();
  /** observe-overflow 의 id → 끊는 함수 */
  const watches = new Map();
  /** remember-focus 의 id → 그때 초점이 있던 요소 */
  const remembered = new Map();
  let dead = false;

  /** 부위 이름표로 찾는 선택자. 연결 층과 디자인 그리기가 다는 data-cherrie-part 를 본다 */
  const partSel = name => `[data-cherrie-part="${String(name).replace(/["\\]/g, "\\$&")}"]`;
  /** @returns {any} */
  const one = r => {
    const v = r ? io.resolve(r) : null;
    let el = Array.isArray(v) ? v[0] || null : v || null;
    // closest: 그 요소를 품은 가장 가까운 부위(메시지 안 단추 → 메시지). inner: 그 안의 부위(없으면 그대로)
    if (el && r.closest) el = el.closest(partSel(r.closest));
    if (el && r.inner) el = el.querySelector(partSel(r.inner)) || el;
    return el;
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

  function stopWatch(id) {
    const off = watches.get(id);
    if (off) { off(); watches.delete(id); }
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
      case "remember-focus": {
        // 지금 초점이 있는 요소를 기억한다(문서 몸통이면 기억하지 않는다)
        const el = one(fx.target);
        const a = el ? el.ownerDocument.activeElement : null;
        if (a && a !== el.ownerDocument.body) remembered.set(fx.id, a); else remembered.delete(fx.id);
        return;
      }
      case "restore-focus": {
        // prefer 가 있으면 그리로, 없으면 기억한 요소로. 기억한 요소가 문서에서 빠졌으면 옮기지 않는다
        const back = remembered.get(fx.id);
        remembered.delete(fx.id);
        // 문서에 붙어 있는 요소만 쓴다(React 의 부위 참조는 떼어 낸 요소를 아직 쥐고 있을 수 있다)
        const pref = fx.prefer ? one(fx.prefer) : null;
        const el = (pref && pref.isConnected ? pref : null) || (back && back.isConnected ? back : null);
        if (el && el.focus) el.focus({ preventScroll: !!fx.preventScroll });
        return;
      }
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
          if (!(v && typeof v === "object" && "$part" in v)) { detail[k] = v; return; }
          const target = one(/** @type {Ref} */ (v));
          // text: 요소 대신 그 보이는 글자(innerText)
          detail[k] = /** @type {any} */ (v).text ? (target ? target.innerText ?? target.textContent : "") : target;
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
      case "clipboard": {
        // 글자를 클립보드에 쓴다. 성공하면 then, 못 하면(클립보드 없음·거절·timeout ms 안에 답이 없음) otherwise
        const nav = /** @type {any} */ (globalThis).navigator;
        if (!nav || !nav.clipboard || typeof nav.clipboard.writeText !== "function") { send(fx.otherwise); return; }
        // from 이 있으면 그 요소의 글자를 줄 단위로 읽어 쓴다(lineText: 블록으로 나눈 줄마다 한 줄, 빈 줄도 남는다)
        const src = fx.from ? one(fx.from) : null;
        if (fx.from && !src) { send(fx.otherwise); return; }
        const write = nav.clipboard.writeText(src ? lineText(src) : fx.text);
        const wait = fx.timeout ? Promise.race([write, new Promise((_, no) => { setTimeout(() => no(new Error("timeout")), fx.timeout); })]) : write;
        wait.then(() => send(fx.then), () => send(fx.otherwise));
        return;
      }
      case "select-text": {
        // 요소의 글자를 모두 고른다(복사를 못 했을 때 직접 복사하게)
        const el = one(fx.target);
        const doc = el && el.ownerDocument;
        const sel = doc && doc.defaultView && doc.defaultView.getSelection();
        if (!el || !sel) return;
        const r = doc.createRange();
        r.selectNodeContents(el);
        sel.removeAllRanges();
        sel.addRange(r);
        return;
      }
      case "fill": {
        // 입력 칸에 글을 넣고 input 이벤트를 내고 초점을 준다(그 칸을 맡은 부품이 input 으로 값을 받는다)
        const el = one(fx.target);
        if (!el) return;
        // 원형의 value 설정자로 쓴다. 요소에 바로 쓰면 React 가 값이 바뀐 줄 몰라 onChange 를 부르지 않는다
        const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value");
        if (desc && desc.set) desc.set.call(el, fx.value); else el.value = fx.value;
        el.dispatchEvent(new (viewOf(el).Event)("input", { bubbles: true }));
        el.focus();
        return;
      }
      case "request-submit": {
        const el = one(fx.target);
        if (el && typeof el.requestSubmit === "function") el.requestSubmit();
        return;
      }
      case "autosize": {
        // 글 칸 높이를 글에 맞춘다(한 번 auto 로 줄였다가 scrollHeight 로)
        const el = one(fx.target);
        if (!el) return;
        el.style.height = "auto";
        el.style.height = `${el.scrollHeight}px`;
        return;
      }
      case "scroll-end": {
        // 끝(맨 아래)으로 넘긴다. smooth 면 부드럽게, 움직임 줄이기면 바로
        const el = one(fx.target);
        if (!el) return;
        el.scrollTo({ top: el.scrollHeight, behavior: fx.smooth && !reducedMotion(el) ? "smooth" : "auto" });
        return;
      }
      case "observe-overflow": {
        // 크기·스크롤 치수를 사건(then)으로 보낸다: 처음 한 번, 넘길 때, 크기가 바뀔 때(children 이면 자식 크기도), content 면 안에 요소·글자가 더해질 때
        const el = one(fx.target);
        stopWatch(fx.id);
        if (!el) return;
        const win = viewOf(el);
        const report = reason => send({
          type: fx.then, reason,
          scrollTop: el.scrollTop, scrollLeft: el.scrollLeft, scrollWidth: el.scrollWidth, scrollHeight: el.scrollHeight,
          clientWidth: el.clientWidth, clientHeight: el.clientHeight
        });
        const onScroll = () => report("scroll");
        el.addEventListener("scroll", onScroll, { passive: true });
        const ro = win && win.ResizeObserver ? new win.ResizeObserver(() => report("resize")) : null;
        if (ro) ro.observe(el);
        // children 이면 자식의 크기도 본다(칸 크기는 그대로인데 안의 표·코드만 넓어질 때). 자식이 바뀌면 새 자식으로 다시 건다
        /** @type {Set<Element>} */
        const watched = new Set();
        const watchKids = () => {
          if (!ro || !fx.children) return;
          const now = new Set(Array.from(el.children));
          watched.forEach(c => { if (!now.has(c)) { ro.unobserve(c); watched.delete(c); } });
          now.forEach(c => { if (!watched.has(c)) { ro.observe(c); watched.add(c); } });
        };
        watchKids();
        const kidsMo = ro && fx.children && win && win.MutationObserver ? new win.MutationObserver(watchKids) : null;
        if (kidsMo) kidsMo.observe(el, { childList: true });
        const mo = fx.content && win && win.MutationObserver ? new win.MutationObserver(records => {
          // 글이 든 글자 노드도 센다. React 는 같은 요소를 두고 안의 글자 노드만 바꿔 넣기도 한다(쓰는 중 → 답)
          const grew = records.some(r => r.type === "characterData" || Array.from(r.addedNodes).some(n => n.nodeType === 1 || (n.nodeType === 3 && !!(n.textContent || "").trim())));
          if (grew) report("content");
        }) : null;
        if (mo) mo.observe(el, { childList: true, subtree: true, characterData: true });
        watches.set(fx.id, () => { el.removeEventListener("scroll", onScroll); if (ro) ro.disconnect(); if (kidsMo) kidsMo.disconnect(); if (mo) mo.disconnect(); });
        report("start");
        return;
      }
      case "unobserve":
        stopWatch(fx.id);
        return;
      case "cancel-timer":
        clearTimeout(timers.get(fx.id));
        timers.delete(fx.id);
        return;
      case "navigate": {
        // 계약 변경(0.2 7단계 DataTable): 행 열기를 막지 않았을 때 그 주소로 간다
        const win = typeof window !== "undefined" ? window : null;
        if (win && fx.href) win.location.assign(fx.href);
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
      exits.clear();
      watches.forEach(off => off());
      watches.clear();
      remembered.clear();
    }
  };
}
