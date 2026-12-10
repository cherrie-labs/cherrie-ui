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
  /** remember-focus 의 id → 그때 초점이 있던 요소 */
  const remembered = new Map();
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
      if (!found) continue;
      // 제목처럼 초점을 받지 못하는 요소: 그때 tabindex=-1 을 단다(작성자가 단 tabindex 는 그대로)
      if (s.match === "ref" && s.makeFocusable && !found.matches(TABBABLE) && !found.hasAttribute("tabindex")) found.setAttribute("tabindex", "-1");
      found.focus();
      return;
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

  /**
   * 요소 하나의 자리와 크기, 고른 계산 스타일. 코어는 이 값만 보고 판단한다(요소를 쥐지 않는다)
   * @param {any} el @param {string[] | undefined} css
   */
  function measure(el, css) {
    const r = el.getBoundingClientRect();
    const out = {
      offsetLeft: el.offsetLeft || 0, offsetTop: el.offsetTop || 0, offsetWidth: el.offsetWidth || 0, offsetHeight: el.offsetHeight || 0,
      rect: { top: r.top, bottom: r.bottom, left: r.left, right: r.right, width: r.width, height: r.height },
      scrollTop: el.scrollTop || 0, scrollLeft: el.scrollLeft || 0, scrollHeight: el.scrollHeight || 0, scrollWidth: el.scrollWidth || 0, clientHeight: el.clientHeight || 0, clientWidth: el.clientWidth || 0,
      css: /** @type {Record<string, string>} */ ({})
    };
    if (css && css.length) {
      const cs = viewOf(el).getComputedStyle(el);
      css.forEach(name => { out.css[name] = cs.getPropertyValue(name).trim(); });
    }
    return out;
  }

  /** 스크롤 상태. 창이면 문서 전체
   * @param {HTMLElement | Window} box */
  function scrollState(box) {
    /** @param {Element} el */
    const pad = el => { const v = parseFloat(viewOf(el).getComputedStyle(el).scrollPaddingTop); return isNaN(v) ? 0 : v; };
    if ("nodeType" in box) {
      return { window: false, top: box.getBoundingClientRect().top, scrollPaddingTop: pad(box), scrollTop: box.scrollTop, scrollLeft: box.scrollLeft, clientHeight: box.clientHeight, clientWidth: box.clientWidth, scrollHeight: box.scrollHeight, scrollWidth: box.scrollWidth };
    }
    const de = box.document.documentElement;
    return { window: true, top: 0, scrollPaddingTop: pad(de), scrollTop: box.scrollY, scrollLeft: box.scrollX, clientHeight: box.innerHeight, clientWidth: de.clientWidth, scrollHeight: de.scrollHeight, scrollWidth: de.scrollWidth };
  }

  /** 가장 가까운 스크롤 상자(overflow-y auto·scroll), 없으면 창
   * @param {Element} el @returns {HTMLElement | Window} */
  function scrollParent(el) {
    const win = viewOf(el);
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = win.getComputedStyle(p).overflowY;
      if (o === "auto" || o === "scroll") return p;
    }
    return win;
  }

  /** 지켜보기: 이름 붙은 것 하나마다 끊는 함수 하나 */
  /** @type {Map<string, () => void>} */
  const watches = new Map();
  /** @param {string} id */
  function stopWatch(id) {
    const off = watches.get(id);
    if (off) { watches.delete(id); off(); }
  }

  /** @param {Extract<Effect, { type: "observe" }>} fx */
  function observe(fx) {
    stopWatch(fx.id);
    const targets = all(fx.target);
    const first = targets[0] || null;
    /** @type {Array<() => void>} */
    const offs = [];
    if (fx.on === "scroll") {
      // 스크롤 상자: 대상 자신(scroller 가 "self"), 대상에서 가장 가까운 스크롤 상자("nearest"),
      // 대상이 없으면(data-scroll-target 이 없는 id 를 가리킴) orWindow 부위가 든 창
      const alt = !first && fx.orWindow ? one(fx.orWindow) : null;
      const win = first ? viewOf(first) : alt ? viewOf(alt) : null;
      const box = !first ? win : fx.scroller === "nearest" ? scrollParent(first) : fx.scroller === "window" ? win : first;
      if (!box) return;
      const fire = () => send({ ...fx.then, scroll: scrollState(box) });
      box.addEventListener("scroll", fire, { passive: true });
      offs.push(() => box.removeEventListener("scroll", fire));
      if (fx.initial !== false) fire();
    } else if (fx.on === "resize") {
      const win = first ? viewOf(first) : null;
      if (!win) return;
      const fire = () => send({ ...fx.then });
      if (typeof win.ResizeObserver === "function") {
        const ro = new win.ResizeObserver(fire);
        targets.forEach(el => ro.observe(el));
        offs.push(() => ro.disconnect());
      }
      if (fx.viewport) { win.addEventListener("resize", fire); offs.push(() => win.removeEventListener("resize", fire)); }
    } else if (fx.on === "tab-loop") {
      // 열린 동안 Tab 이 끝에서 처음으로, Shift+Tab 이 처음(또는 칸 자체)에서 끝으로 돈다. 보이는 초점 자리만 센다
      if (!first) return;
      const doc = first.ownerDocument;
      /** @param {KeyboardEvent} e */
      const onKey = e => {
        if (e.key !== "Tab") return;
        const items = [.../** @type {NodeListOf<HTMLElement>} */ (first.querySelectorAll(TABBABLE))].filter(el => (el.checkVisibility ? el.checkVisibility() : true));
        if (!items.length) return;
        const head = items[0], tail = items[items.length - 1], at = doc.activeElement;
        if (e.shiftKey && (at === head || at === first)) { e.preventDefault(); tail.focus(); }
        else if (!e.shiftKey && at === tail) { e.preventDefault(); head.focus(); }
      };
      first.addEventListener("keydown", onKey);
      offs.push(() => first.removeEventListener("keydown", onKey));
    } else if (fx.on === "media") {
      const win = first ? viewOf(first) : null;
      if (!win || typeof win.matchMedia !== "function" || !fx.query) return;
      const mq = win.matchMedia(fx.query);
      const fire = () => send({ ...fx.then, matches: mq.matches });
      mq.addEventListener("change", fire);
      offs.push(() => mq.removeEventListener("change", fire));
      fire();
    } else {
      throw new Error(`Cherrie headless: 모르는 지켜보기 ${fx.on}`);
    }
    watches.set(fx.id, () => offs.forEach(f => f()));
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
      case "read-headings": {
        // 목차 만들기: 제목의 id·이름·단계. 이름에서 제목 자신을 가리키는 고리 링크(Markdown 의 #)와 aria-hidden 은 뺀다
        const base = one(fx.target);
        if (!base) return;
        const scope = fx.within ? one(fx.within) : base.ownerDocument;
        const heads = scope ? [...scope.querySelectorAll(fx.selector || "h2[id], h3[id]")] : [];
        const items = heads.map(h => {
          const given = h.getAttribute("data-toc-label");
          let label = given !== null ? given.trim() : "";
          if (given === null) {
            const c = /** @type {Element} */ (h.cloneNode(true));
            c.querySelectorAll('[aria-hidden="true"]').forEach(n => n.remove());
            if (h.id) c.querySelectorAll("a[href]").forEach(a => {
              const href = a.getAttribute("href") || "";
              let to = "";
              try { to = decodeURIComponent(href.slice(1)); } catch (e) { to = ""; }
              if (href.charAt(0) === "#" && to === h.id) a.remove();
            });
            label = (c.textContent || "").replace(/\s+/g, " ").trim();
          }
          return { id: h.id, label, level: Number(h.localName.charAt(1)) || 2 };
        }).filter(it => it.id && it.label);
        send({ ...fx.then, items });
        return;
      }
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
      case "measure":
        send({ ...fx.then, boxes: all(fx.target).map(el => measure(el, fx.css)) });
        return;
      case "observe":
        observe(fx);
        return;
      case "unobserve":
        stopWatch(fx.id);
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
      [...watches.keys()].forEach(stopWatch);
      remembered.clear();
    }
  };
}
