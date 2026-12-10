/* DOM 효과 실행기 — 코어가 낸 효과(초점, 모달·popover 열고 닫기, 나가는 움직임 기다리기, 이벤트 내기, 타이머)를 DOM 에서 한다.
   부품 이름을 모른다. 효과의 종류로만 갈라진다. 바닐라·React(그리고 나중의 Vue·Svelte) 연결 층이 같이 쓴다.
   연결 층은 resolve(ref) → 요소(들) 와 send(event) 만 넘긴다. */

/** @typedef {import("../core/contract").Effect} Effect */
/** @typedef {import("../core/contract").Ref} Ref */
/** @typedef {import("../core/contract").MachineEvent} MachineEvent */
import { asOwnWrite } from "./own-write.js";
import { moveInto as moveMarked, moveBack, holderOf } from "./move.js";
import { baselineOf } from "./baseline.js";
import { REQUEST_EVENT } from "./request.js";

/** Tab 으로 갈 수 있는 요소. 지금 src/js 의 Cherrie.focus.selector 와 같다 */

export const TABBABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** 끌기를 시작하지 않는 자리: 입력 칸과 작성자가 data-no-drag 를 단 요소. EventInfo.inField 가 이것으로 정해진다 */
export const FIELD = "input,textarea,select,[contenteditable]:not([contenteditable=\"false\"]),[data-no-drag]";

/**
 * 이벤트 대상이 듣개를 단 요소(el) 안에서 입력 칸 안에 있나
 * @param {EventTarget | null | undefined} target @param {Element | null | undefined} el
 */
export function inField(target, el) {
  try {
    const f = target && /** @type {Node} */ (target).nodeType === 1 ? /** @type {Element} */ (target).closest(FIELD) : null;
    return !!f && (!el || el.contains(f));
  } catch { return false; }
}

/**
 * 듣개 단 요소 안에 열린 popover 가 있나. EventInfo.popoverInside 가 이것으로 정해진다(그 안의 Esc 는 popover 가 먼저 받는다)
 * @param {Element | null | undefined} el
 */
export function popoverInside(el) {
  try { return !!el && !!el.querySelector(":popover-open"); } catch { return false; }
}

/** 문서마다 모달이 열린 차례(아래부터). dialog 의 beforetoggle 사건(showModal() 안에서 바로 온다)으로 적으므로 누가 열었든 차례를 안다 */
/** @type {WeakMap<Document, Element[]>} */
const modalOrders = new WeakMap();

/**
 * 문서의 모달 열림 차례를 적기 시작한다(문서마다 한 번)
 * @param {Document | null | undefined} doc
 */
export function watchModals(doc) {
  if (!doc || modalOrders.has(doc)) return;
  /** @type {Element[]} */
  const order = [];
  modalOrders.set(doc, order);
  doc.addEventListener("beforetoggle", e => {
    const t = /** @type {Element | null} */ (e.target);
    if (!t || t.tagName !== "DIALOG") return;
    const i = order.indexOf(t);
    if (i >= 0) order.splice(i, 1);
    if (/** @type {ToggleEvent} */ (e).newState === "open") order.push(t);
  }, true);
}

/**
 * 맨 위 모달(:modal). 열린 차례로 정한다(옛 Cherrie.modal.top() 의 쌓임 차례). 차례를 적기 전에 열린 모달은 가장 나중에 열린 것으로 본다
 * @param {Document} doc
 * @returns {Element | null}
 */
function topModal(doc) {
  /** @type {Element[]} */
  let list = [];
  try { list = [...doc.querySelectorAll(":modal")]; } catch { list = []; }
  if (!list.length) return null;
  const order = modalOrders.get(doc) || [];
  const unseen = list.filter(m => !order.includes(m));
  if (unseen.length) return unseen[unseen.length - 1];
  for (let i = order.length - 1; i >= 0; i--) if (list.includes(order[i])) return order[i];
  return list[list.length - 1];
}

/** 나가는 움직임이 없을 때 기다리는 끝(지금 Cherrie.motion.leave 와 같다) */
const EXIT_FALLBACK_MS = 600;

/**
 * 폼 조작부를 처음 값으로 되돌린다(처음 값은 연결 층이 정한다, dom/baseline.js). 바뀐 것만 사용자 입력처럼 바꾼다:
 * 체크 칸·라디오는 실제로 누르고(click. React 의 onChange 는 click 을 듣는다), select 는 고름을 바꾸고 change,
 * 그 밖의 칸은 원형 setter 로 값을 넣고 input 다음 change(React 가 기억한 값을 건너 onChange 가 한 번 불린다). 계약 변경(0.2 7단계 FilterBar)
 * @param {Element} target
 * @param {import("./baseline.js").BaselineMode} mode
 */
function restoreDefault(target, mode) {
  const View = target.ownerDocument.defaultView;
  if (!View) return;
  const fire = (/** @type {string} */ name) => target.dispatchEvent(new View.Event(name, { bubbles: true }));
  const base = baselineOf(target, mode);
  // 요소 종류는 살아 있는 값으로 가른다(다른 창의 요소도 같게). 선택 상자만 selectedOptions, 입력 칸·글 칸만 defaultValue 와 setRangeText 가 함께 있다
  if ("selectedOptions" in target) {
    const opts = [.../** @type {HTMLSelectElement} */ (target).options];
    if (!opts.some((o, i) => o.selected !== !!base.selected[i])) return;
    opts.forEach((o, i) => { o.selected = !!base.selected[i]; });
    fire("change");
    return;
  }
  if (!("defaultValue" in target) || !("setRangeText" in target)) return;
  const el = /** @type {HTMLInputElement} */ (target);
  const proto = Object.getPrototypeOf(el);
  if (el.type === "checkbox" || el.type === "radio") {
    if (el.checked === base.checked) return;
    // 누르면 바뀌는 쪽이면 누른다. 켜진 라디오는 눌러도 꺼지지 않으므로(처음에 고른 라디오가 없던 묶음) 값만 끄고 change 를 낸다
    if (el.type === "checkbox" || base.checked) { el.click(); return; }
    const d = Object.getOwnPropertyDescriptor(proto, "checked");
    if (d && d.set) d.set.call(el, false); else el.checked = false;
    fire("change");
    return;
  }
  if (el.value === base.value) return;
  // 원형의 setter 로 넣는다(React 가 기억한 값과 견주어 사건을 버리지 않게. fill 효과와 같은 까닭)
  const d = Object.getOwnPropertyDescriptor(proto, "value");
  if (d && d.set) d.set.call(el, base.value); else el.value = base.value;
  fire("input");
  fire("change");
}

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
 *   ownsDom?: boolean,
 *   sendTo?: (root: Element, event: MachineEvent) => boolean,
 *   baseline?: import("./baseline.js").BaselineMode,
 * }} io
 *   ownsDom: 연결 층이 요소 자리를 직접 다룬다(바닐라). 참일 때만 요소를 옮기는 효과(into-modal·place)를 한다.
 *   React·Vue 는 요소 자리를 프레임워크가 쥐므로 거짓이고, into-modal 은 then 만 보낸다.
 *   sendTo: 같은 부품의 다른 뿌리 root 의 기계에 사건을 보낸다(바닐라). 보냈으면 참
 *   baseline: restore-default 가 되돌릴 처음 값(바닐라 "default" 기본값, React·Vue "first". dom/baseline.js)
 */
export function createEffectRunner(io) {
  if (typeof document !== "undefined") watchModals(document);
  const timers = new Map();
  const exits = new Set();
  /** into-modal 이 옮긴 요소의 원래 자리 */
  const homes = new WeakMap();
  /** 문서에 단 키 듣개(listen-key). id → 떼는 함수 */
  const keyListeners = new Map();
  /** remember-focus 의 id → 그때 초점이 있던 요소 */
  const remembered = new Map();
  /** 지켜보기(id → 끊기): observe·observe-resize·observe-overflow·watch-overflow 가 한 표를 쓰고 unobserve 가 같은 id 로 끊는다 */
  const watchers = new Map();
  /** @type {Map<string, () => void>} listen 효과의 떼기 */
  const listeners = new Map();
  /** @type {Set<Element>} move 효과로 옮겨 가 있는 요소(그릇이면 그릇) */
  const moved = new Set();
  /** @type {Map<Element, Element>} 옮긴 요소 → 옮겨 간 곳이 든 dialog. 떼면 열린 채 남지 않게 닫는다 */
  const hosts = new Map();
  /** @type {Map<string, Set<Element>>} mark 효과가 기억한 요소(id → 요소들) */
  const marked = new Map();
  /** restore-default 가 되돌릴 처음 값 */
  const baseline = io.baseline || "default";
  /**
   * move 가 실제로 옮길 노드. 프레임워크가 그린 요소는 연결 층의 그릇(포털 대상)을 옮긴다. 그릇이 없으면 요소를 직접 다루는
   * 연결 층(바닐라)일 때만 요소를 옮긴다(프레임워크가 쥔 요소를 옮기면 그 프레임워크의 다음 그리기가 깨진다)
   * @param {Element} el
   * @returns {Element | null}
   */
  const movable = el => holderOf(el) || (io.ownsDom ? el : null);
  let dead = false;

  /** 부위 이름표로 찾는 선택자. 연결 층과 디자인 그리기가 다는 data-cherrie-part 를 본다 */
  const partSel = (/** @type {string} */ name) => `[data-cherrie-part="${String(name).replace(/["\\]/g, "\\$&")}"]`;
  /** @param {Ref | null | undefined} r @returns {any} */
  const one = r => {
    const v = r ? io.resolve(r) : null;
    let el = Array.isArray(v) ? v[0] || null : v || null;
    // closest: 그 요소를 품은 가장 가까운 부위(메시지 안 단추 → 메시지). inner: 그 안의 부위(없으면 그대로)
    // el 이 있으면 r 도 있다
    if (el && /** @type {Ref} */ (r).closest) el = el.closest(partSel(/** @type {Ref} */ (r).closest));
    if (el && /** @type {Ref} */ (r).inner) el = el.querySelector(partSel(/** @type {Ref} */ (r).inner)) || el;
    return el;
  };
  /** @param {Ref | null | undefined} r @returns {any[]} */
  const all = r => {
    const v = r ? io.resolve(r) : null;
    return Array.isArray(v) ? v : v ? [v] : [];
  };
  /** @param {MachineEvent | undefined} e */
  const send = e => { if (!dead && e) io.send(e); };
  /** @param {Element | null | undefined} box @param {Node | null | undefined} el */
  const within = (box, el) => !!box && !!el && (box === el || box.contains(el));

  /**
   * 전역 document·window 대신 요소가 든 문서와 창을 쓴다(iframe·여러 문서)
   * @param {Element} el
   * @returns {Window & typeof globalThis}
   */
  const viewOf = el => /** @type {Window & typeof globalThis} */ (/** @type {Document} */ (el.ownerDocument).defaultView);

  /** @param {Element} el */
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
      /** @param {any} el */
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

  /**
   * anchor positioning 이 없는 브라우저: 기준 요소 아래(자리가 없으면 위)에 둔다
   * @param {HTMLElement} pop @param {Element} anchor
   */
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
   * 모달 안의 같은 부품(data-cherrie 값이 같은) 뿌리. el 자신은 빼고 본다
   * @param {Element} modal @param {Element} el @returns {Element | null}
   */
  function sameKindIn(modal, el) {
    const kind = el.getAttribute("data-cherrie");
    if (!kind) return null;
    return [...modal.querySelectorAll("[data-cherrie]")].find(x => x !== el && x.getAttribute("data-cherrie") === kind) || null;
  }

  /** 옮겨 둔 요소를 원래 자리로 돌린다 @param {Element} el */
  function restore(el) {
    const home = homes.get(el);
    if (!home) return;
    homes.delete(el);
    if (home.parent && home.parent.isConnected) home.parent.insertBefore(el, home.next && home.next.parentNode === home.parent ? home.next : null);
  }

  /**
   * 요소를 모달 안으로 옮기고, 그 모달이 닫히면 다음 맨 위 모달(없으면 원래 자리)로 옮긴다. 떠 있던 popover 는 옮긴 뒤 다시 띄운다
   * (닫힌 dialog 안의 popover 는 열린 채로 안 보이고, 문서에서 뺐다 넣으면 닫힌다). 옛 src/js/toast.js 의 home() 과 같다
   * @param {Element} el @param {Element} modal
   */
  function moveInto(el, modal) {
    if (!homes.has(el)) homes.set(el, { parent: el.parentNode, next: el.nextSibling });
    const pop = /** @type {HTMLElement} */ (el);
    const open = el.matches(":popover-open");
    if (open) pop.hidePopover();
    modal.appendChild(el);
    if (open) pop.showPopover();
    modal.addEventListener("close", function off() {
      modal.removeEventListener("close", off);
      if (dead || !modal.contains(el)) return;
      const wasOpen = el.matches(":popover-open");
      if (wasOpen) pop.hidePopover();
      const next = topModal(el.ownerDocument);
      if (next && next !== modal && !sameKindIn(next, el)) moveInto(el, next);
      else restore(el);
      if (wasOpen && el.isConnected && !el.matches(":popover-open")) pop.showPopover();
    });
  }

  /**
   * 클립보드에 쓰기. 권한 거절·ms(기본 1초) 안에 답이 없으면 실패다
   * @param {Window | null} win @param {string} text @param {number} [ms]
   */
  function writeClipboard(win, text, ms = 1000) {
    const nav = win && win.navigator;
    if (!(nav && nav.clipboard && nav.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      nav.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, ms); })
    ]);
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
  /** @param {string} id */
  function stopWatch(id) {
    const off = watchers.get(id);
    if (off) { watchers.delete(id); off(); }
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
      if (!win || typeof win.matchMedia !== "function") { send({ ...fx.then, matches: false }); return; }
      if (!fx.query) return;
      const mq = win.matchMedia(fx.query);
      const fire = () => send({ ...fx.then, matches: mq.matches });
      mq.addEventListener("change", fire);
      offs.push(() => mq.removeEventListener("change", fire));
      fire();
    } else {
      throw new Error(`Cherrie headless: 모르는 지켜보기 ${fx.on}`);
    }
    watchers.set(fx.id, () => offs.forEach(f => f()));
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
        if (el) watchModals(el.ownerDocument);
        if (el && !el.open) el.showModal();
        return;
      }
      case "close-modal": {
        const el = one(fx.target);
        if (el && el.open) el.close();
        return;
      }
      case "into-modal": {
        // 바닐라 전용. 열린 모달 밖의 popover 는 맨 위 층에 있어도 눌리지 않으므로 맨 위 모달 안으로 옮긴다.
        // 모달 안에 같은 부품(data-cherrie 값이 같은) 뿌리가 따로 있으면 옮기지 않는다(그쪽이 그 모달의 영역이다). handoff 를 그쪽 기계에 보내고
        // 보냈으면 then 을 이 기계에 보낸다. 모달이 없으면 옮겨 두었던 요소를 원래 자리로 돌린다. React·Vue 는 아무것도 하지 않는다
        if (!io.ownsDom) return;
        const el = one(fx.target);
        if (!el) return;
        const modal = topModal(el.ownerDocument);
        if (modal && !modal.contains(el)) {
          const other = sameKindIn(modal, el);
          if (!other) moveInto(el, modal);
          else if (fx.handoff && io.sendTo && io.sendTo(other, fx.handoff)) send(fx.then);
        } else if (!modal && homes.has(el)) {
          if (el.matches(":popover-open")) /** @type {HTMLElement} */ (el).hidePopover();
          restore(el);
        }
        return;
      }
      case "place": {
        // 바닐라 전용. 요소를 container 안 before 앞(없으면 끝)으로 옮긴다. 이미 그 자리면 두어 초점이 빠지지 않게 한다.
        // 원본 노드를 옮기므로 이름·처리기·상태가 그대로다
        if (!io.ownsDom) return;
        const box = one(fx.container);
        if (!box) return;
        const found = fx.before ? one(fx.before) : null;
        const before = found && found.parentElement === box ? found : null;
        all(fx.target).forEach(el => {
          if (el.parentElement === box && el.nextElementSibling === before) return;
          box.insertBefore(el, before);
        });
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
        if (el) el.scrollTop = fx.top || 0;
        return;
      }
      case "pointer-capture": {
        // 끌기 동안 포인터가 요소 밖으로 나가도 그 요소가 사건을 받게 한다. 이미 놓인 포인터면 브라우저가 던지므로 삼킨다
        const el = one(fx.target);
        if (!el) return;
        try {
          if (fx.release) el.releasePointerCapture(fx.pointerId);
          else el.setPointerCapture(fx.pointerId);
        } catch { /* 무시 */ }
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
        // 비웠다가 30ms 뒤에 적는다. 같은 글자를 바로 다시 적으면 화면 낭독기가 바뀜으로 듣지 않는다(옛 복사 단추와 같다)
        el.textContent = "";
        const key = "\u0000announce";
        clearTimeout(timers.get(key));
        timers.set(key, setTimeout(() => { timers.delete(key); if (!dead) el.textContent = fx.text; }, 30));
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
          // Ref 의 text: 요소 대신 그 보이는 글자(innerText). 계약 변경(0.2 7단계 Chat)
          if (isRef(v) && /** @type {any} */ (v).text) { const t = one(/** @type {Ref} */ (v)); detail[k] = t ? t.innerText ?? t.textContent : ""; return; }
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
        const report = (/** @type {string} */ reason) => send({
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
        watchers.set(fx.id, () => { el.removeEventListener("scroll", onScroll); if (ro) ro.disconnect(); if (kidsMo) kidsMo.disconnect(); if (mo) mo.disconnect(); });
        report("start");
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
        /** @param {KeyboardEvent} e */
        const fn = e => {
          if (!fx.keys.includes(e.key)) return;
          if (fx.prevent) { e.preventDefault(); e.stopPropagation(); }
          send({ ...fx.then, key: e.key });
        };
        doc.addEventListener("keydown", fn, capture);
        keyListeners.set(fx.id, () => doc.removeEventListener("keydown", fn, capture));
        return;
      }
      case "clipboard": {
        // 글자를 클립보드에 쓴다. 되면 then, 못 하면(클립보드 없음·거절·timeout ms(기본 1초) 안에 답이 없음) otherwise.
        // from 이 있으면 그 요소의 글자를 줄 단위로 읽어 쓴다(lineText: 블록으로 나눈 줄마다 한 줄, 빈 줄도 남는다)
        const src = "from" in fx ? one(fx.from) : null;
        const at = src || ("target" in fx && fx.target ? one(fx.target) : null);
        const win = at ? viewOf(at) : /** @type {any} */ (globalThis).window || null;
        const done = (/** @type {MachineEvent | undefined} */ ev) => { if (ev) send(ev); };
        if ("from" in fx && !src) { done(fx.otherwise); return; }
        writeClipboard(win, src ? lineText(src) : /** @type {{ text: string }} */ (fx).text, fx.timeout).then(() => done(fx.then), () => done(fx.otherwise));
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
      case "read-text": {
        // 누른 때의 값. 입력 칸은 value, 그 밖은 글자(단추의 value 는 글자가 아니다. 옛 복사 단추와 같다)
        const el = one(fx.target);
        const text = !el ? "" : typeof el.value === "string" && el.tagName !== "BUTTON" ? el.value : el.textContent || "";
        send({ ...fx.then, text });
        return;
      }
      case "measure":
        send({ ...fx.then, boxes: all(fx.target).map(el => measure(el, fx.css)) });
        return;
      case "observe":
        observe(fx);
        return;
      case "unobserve":
        stopWatch(fx.id);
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
        // select 가 있으면 대상들 안에서 그 선택자에 맞는 요소를 문서 차례로 모두 누른다. 누를 때마다 다시 찾지 않는다(앞 요소를 누른 결과로 바뀐 것은
        // 다음 pick 효과가 본다). 계약 변경(0.2 7단계 FilterBar)
        if (fx.select) {
          const sel = fx.select;
          const among = fx.among ? marked.get(fx.among) || new Set() : null;
          all(fx.target).flatMap(t => [...t.querySelectorAll(sel)]).filter(el => !among || among.has(el)).forEach(el => { if (!dead) el.click(); });
          return;
        }
        const el = one(fx.target);
        if (el) el.click();
        return;
      }
      case "mark": {
        const set = marked.get(fx.id) || new Set();
        all(fx.target).forEach(t => t.querySelectorAll(fx.select).forEach((/** @type {Element} */ el) => set.add(el)));
        marked.set(fx.id, set);
        return;
      }
      case "unmark":
        marked.delete(fx.id);
        return;
      case "warn":
        if (typeof console !== "undefined") console.warn(`Cherrie: ${fx.message}`);
        return;
      case "request": {
        // 다른 부품의 뿌리에 사건을 부탁한다. 받는 연결 층이 그 부품 명세의 requests 에 든 사건만 그 기계에 보낸다
        const roots = fx.select ? all(fx.target).flatMap(t => [...t.querySelectorAll(fx.select)]) : all(fx.target);
        roots.forEach(el => {
          const View = el.ownerDocument.defaultView;
          if (View) el.dispatchEvent(new View.CustomEvent(REQUEST_EVENT, { detail: fx.event }));
        });
        return;
      }
      case "restore-default":
        all(fx.target).flatMap(t => (fx.select ? [...t.querySelectorAll(fx.select)] : [t])).forEach(el => { if (!dead) restoreDefault(el, baseline); });
        return;
      case "move": {
        const into = one(fx.into);
        if (!into) return;
        all(fx.target).forEach(el => {
          const node = movable(el);
          if (!node || !moveMarked(node, into)) return;
          moved.add(node);
          // 옮겨 간 곳이 든 네이티브 dialog(showModal 이 있는 요소)
          /** @type {Element | null} */
          let host = into;
          while (host && !("showModal" in host)) host = host.parentElement;
          if (host) hosts.set(node, host); else hosts.delete(node);
        });
        return;
      }
      case "move-back":
        all(fx.target).forEach(el => {
          const node = movable(el) || el;
          moveBack(node);
          moved.delete(node);
          hosts.delete(node);
        });
        return;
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
      case "measure-into": {
        const item = one(fx.target), box = one(fx.into);
        if (!item || !box || !item.offsetWidth) return;
        /* 소수점 폭까지 잰다(offsetWidth 는 정수로 반올림한다). 누르는 동안 줄어 있으면(scale) 화면 상자가 작으니 offset 값을 쓴다 */
        const ir = item.getBoundingClientRect(), rr = box.getBoundingClientRect();
        const exact = Math.abs(ir.width - item.offsetWidth) <= 1;
        if (fx.vars.left) box.style.setProperty(fx.vars.left, `${exact ? ir.left - rr.left - box.clientLeft + box.scrollLeft : item.offsetLeft}px`);
        if (fx.vars.width) box.style.setProperty(fx.vars.width, `${exact ? ir.width : item.offsetWidth}px`);
        if (fx.reveal && box.scrollWidth > box.clientWidth) {
          const win = viewOf(box);
          if (!win) return;
          const cs = win.getComputedStyle(box);
          /** @param {string} scrollPad @param {string} pad */
          const edge = (scrollPad, pad) => {
            const sp = parseFloat(scrollPad);
            return Number.isFinite(sp) ? sp : Math.max(8, parseFloat(pad) || 0);
          };
          const padStart = edge(cs.scrollPaddingInlineStart, cs.paddingInlineStart);
          const padEnd = edge(cs.scrollPaddingInlineEnd, cs.paddingInlineEnd);
          const left = item.offsetLeft, right = left + item.offsetWidth;
          if (left - padStart < box.scrollLeft) box.scrollLeft = left - padStart;
          else if (right + padEnd > box.scrollLeft + box.clientWidth) box.scrollLeft = right + padEnd - box.clientWidth;
        }
        return;
      }
      case "observe-resize": {
        const prev = watchers.get(fx.id);
        if (prev) prev();
        const els = fx.targets.flatMap(all);
        if (!els.length) { watchers.delete(fx.id); return; }
        const win = viewOf(els[0]);
        const doc = els[0].ownerDocument;
        const ping = () => send(fx.then);
        const ro = win && win.ResizeObserver ? new win.ResizeObserver(ping) : null;
        if (ro) els.forEach(el => ro.observe(el));
        const fonts = doc.fonts;
        let live = true;
        if (fonts && fonts.ready) fonts.ready.then(() => { if (live) ping(); });
        if (fonts && fonts.addEventListener) fonts.addEventListener("loadingdone", ping);
        watchers.set(fx.id, () => {
          live = false;
          if (ro) ro.disconnect();
          if (fonts && fonts.removeEventListener) fonts.removeEventListener("loadingdone", ping);
        });
        return;
      }
      case "watch-overflow": {
        // 가로 넘침 표시(옛 00-core.js 「가로 넘침 표시」를 옮김): 앞·뒤로 더 있으면 data-overflow-start·end. 스크롤·크기 바뀜마다 다시 잰다
        const el = one(fx.target);
        const prev = watchers.get(fx.id);
        if (prev) prev();
        if (!el) { watchers.delete(fx.id); return; }
        const SLACK = 8;
        const measure = () => {
          const max = el.scrollWidth - el.clientWidth;
          const x = Math.abs(el.scrollLeft);
          const start = max > SLACK && x > 1, end = max > SLACK && x < max - 1;
          if (start !== el.hasAttribute("data-overflow-start")) el.toggleAttribute("data-overflow-start", start);
          if (end !== el.hasAttribute("data-overflow-end")) el.toggleAttribute("data-overflow-end", end);
        };
        const win = viewOf(el);
        const ro = win && win.ResizeObserver ? new win.ResizeObserver(measure) : null;
        if (ro) { ro.observe(el); [...el.children].forEach(c => ro.observe(c)); }
        el.addEventListener("scroll", measure, { passive: true });
        measure();
        watchers.set(fx.id, () => { if (ro) ro.disconnect(); el.removeEventListener("scroll", measure); });
        return;
      }
      case "fit": {
        const box = one(fx.container);
        if (!box) return;
        const items = all(fx.items), along = fx.alongside ? all(fx.alongside) : [], reserve = fx.reserve ? one(fx.reserve) : null;
        items.forEach(el => { el.hidden = false; });
        along.forEach(el => { el.hidden = false; });
        if (reserve) reserve.hidden = false;
        const over = () => box.scrollWidth > box.clientWidth + 1;
        let count = 0;
        if (over()) {
          for (let i = items.length - 1; i >= (fx.keep || 0) && over(); i--) {
            items[i].hidden = true;
            if (along[i - 1]) along[i - 1].hidden = true;
            count++;
          }
        }
        if (reserve && !count) reserve.hidden = true;
        send({ ...fx.then, count });
        return;
      }
      case "set-prop":
        // 요소의 살아 있는 값(property)을 다를 때만 한 번 쓴다(원본 select 의 selectedIndex, radio 의 checked). 다시 그릴 때 되쓰지 않는다
        all(fx.target).forEach(el => { if (el[fx.prop] !== fx.value) asOwnWrite(() => { el[fx.prop] = fx.value; }); });
        return;
      case "place-point": {
        const el = one(fx.target);
        if (!el) return;
        const m = fx.margin === undefined ? 8 : fx.margin;
        let x = fx.x || 0, y = fx.y || 0;
        const at = fx.at ? one(fx.at) : null;
        if (at) { const r = at.getBoundingClientRect(); x = r.left + Math.min(r.width / 2, 48); y = r.bottom; }
        const win = viewOf(el);
        el.style.left = "0px"; el.style.top = "0px";
        const w = el.offsetWidth, h = el.offsetHeight, vw = win ? win.innerWidth : Infinity, vh = win ? win.innerHeight : Infinity;
        let left = x, top = y, flipX = false, flipY = false;
        if (left + w > vw - m) { left = x - w; flipX = true; }
        if (top + h > vh - m) { top = y - h; flipY = true; }
        el.style.left = `${Math.max(m, left)}px`;
        el.style.top = `${Math.max(m, top)}px`;
        send({ ...fx.then, flipX, flipY, x, y });
        return;
      }
      case "measure-fit": {
        const el = one(fx.target);
        if (!el) return;
        const m = fx.margin === undefined ? 8 : fx.margin;
        const win = viewOf(el);
        const vw = win ? win.innerWidth : Infinity, vh = win ? win.innerHeight : Infinity;
        const r = el.getBoundingClientRect();
        const flip = r.right > vw - m;
        let shift = 0;
        if (r.bottom > vh - m) shift = vh - m - r.bottom;
        if (r.top + shift < m) shift = m - r.top;
        send({ ...fx.then, flip, shift });
        return;
      }
      case "listen": {
        const prev = listeners.get(fx.id);
        if (prev) prev();
        // 듣는 곳: target 부위가 든 문서·창
        const base = one(fx.target);
        if (!base) return;
        const doc = base.ownerDocument;
        const where = fx.on === "window" ? doc.defaultView : doc;
        if (!where) return;
        /** @param {any} e 문서·창의 아무 이벤트(키 이벤트면 key·수정 키를 읽는다) */
        const fn = e => {
          if (fx.outside && all(fx.target).some(box => within(box, e.target))) return;
          if (fx.key) {
            if (String(e.key).toLowerCase() !== fx.key.key || e.altKey || e.shiftKey || e.isComposing) return;
            if (fx.key.mod && !(e.metaKey || e.ctrlKey)) return;
          }
          if (fx.prevent) e.preventDefault();
          send(fx.then);
        };
        fx.events.forEach(n => where.addEventListener(n, fn, !!fx.capture));
        // frames: 이 문서 안 iframe 이 넘긴 같은 키(armatura:shortcut 메시지, components/standalone.js 가 보낸다)도 받는다
        const win = doc.defaultView;
        /** @param {MessageEvent} e */
        const onMsg = e => {
          if (!e.data || e.data.type !== "armatura:shortcut" || !fx.key || e.data.key !== fx.key.key) return;
          if (![...doc.querySelectorAll("iframe")].some(f => f.contentWindow === e.source)) return;
          send(fx.then);
        };
        if (fx.frames && fx.key && win) win.addEventListener("message", onMsg);
        listeners.set(fx.id, () => {
          fx.events.forEach(n => where.removeEventListener(n, fn, !!fx.capture));
          if (fx.frames && fx.key && win) win.removeEventListener("message", onMsg);
          listeners.delete(fx.id);
        });
        return;
      }
      case "unlisten": {
        // listen-key(문서 Esc)와 listen(문서·창 듣개) 둘 다 id 로 뗀다
        const offKey = keyListeners.get(fx.id);
        if (offKey) { offKey(); keyListeners.delete(fx.id); }
        const off = listeners.get(fx.id);
        if (off) off();
        return;
      }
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
      keyListeners.forEach(off => off());
      keyListeners.clear();
      exits.clear();
      [...watchers.keys()].forEach(stopWatch);
      [...listeners.values()].forEach(off => off());
      remembered.clear();
      // 옮긴 요소는 떼어질 때 원래 자리로 되돌린다(옮겨 간 곳 — 연결 층이 만든 시트 — 과 함께 지워지지 않게).
      // 옮겨 간 곳이 든 dialog 가 열려 있으면 닫는다(작성자가 둔 시트가 빈 채 열려 남지 않게. 옛 스크립트의 정리와 같다)
      const open = new Set([...hosts.values()].filter(d => /** @type {HTMLDialogElement} */ (d).open));
      moved.forEach(el => moveBack(el));
      moved.clear();
      hosts.clear();
      marked.clear();
      open.forEach(d => { if (d.isConnected) /** @type {HTMLDialogElement} */ (d).close(); });
    }
  };
}
