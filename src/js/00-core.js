/* Armatura 코어 — 행동 등록, 자동 연결, 움직임 도우미.
   컴포넌트 행동은 마크업의 data-ui="<이름>" 에 붙는다. 문서에 새 요소가 들어와도 자동으로 붙는다. */
const Armatura = (() => {
  const behaviors = {};
  const bound = new WeakMap();
  const selectorBehaviors = []; // {selector, fn, seen}

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* 이름 하나에 행동 하나를 등록한다. fn(el) 은 정리 함수를 돌려줄 수 있다.
     opts.selector 를 주면 data-ui 대신 그 선택자에 맞는 요소마다 한 번 붙는다(예: 아이콘 i[data-icon]). */
  function register(name, fn, opts) {
    if (opts && opts.selector) selectorBehaviors.push({ selector: opts.selector, fn, seen: new WeakSet() });
    else behaviors[name] = fn;
    if (document.readyState !== "loading") init(document);
  }

  function bind(el) {
    const names = (el.getAttribute("data-ui") || "").split(/\s+/);
    const done = bound.get(el) || {};
    bound.set(el, done); // 행동 안에서 init(el) 을 다시 불러도 두 번 붙지 않게 먼저 기록한다
    names.forEach(n => {
      if (!n || done[n] || !behaviors[n]) return;
      done[n] = true;
      done[n] = behaviors[n](el) || true;
    });
  }

  function init(root) {
    root ??= document;
    selectorBehaviors.forEach(b => {
      let hits = [];
      if (root.nodeType === 1 && root.matches(b.selector)) hits.push(root);
      if (root.querySelectorAll) hits = hits.concat([].slice.call(root.querySelectorAll(b.selector)));
      hits.forEach(el => { if (!b.seen.has(el)) { b.seen.add(el); b.fn(el); } });
    });
    if (root.nodeType === 1 && root.hasAttribute("data-ui")) bind(root);
    const list = (root.querySelectorAll ? root.querySelectorAll("[data-ui]") : []);
    for (let i = 0; i < list.length; i++) bind(list[i]);
  }

  /* 나가는 움직임을 끝까지 보여 준 뒤 done 을 부른다.
     el 에 data-state="closing" 을 걸고, CSS 의 animation 이 끝나면 지운다. 움직임 줄이기면 바로 끝낸다. */
  function leave(el, done) {
    if (reducedMotion()) { done && done(); return; }
    el.setAttribute("data-state", "closing");
    let finished = false;
    function end() {
      if (finished) return;
      finished = true;
      el.removeEventListener("animationend", end);
      el.removeAttribute("data-state");
      done && done();
    }
    el.addEventListener("animationend", end);
    setTimeout(end, 600); // animation 이 없을 때의 안전장치
  }

  /* 같은 animation 을 다시 돌린다(흔들림·숫자 등장 같은 일회성 움직임). */
  function replay(el, cls) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    el.addEventListener("animationend", function off() {
      el.classList.remove(cls);
      el.removeEventListener("animationend", off);
    });
  }

  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

  /* 열린 층 안에서만 Tab 이 돈다. 돌려준 함수를 부르면 풀린다. */
  function trapFocus(container) {
    function onKey(e) {
      if (e.key !== "Tab") return;
      const items = container.querySelectorAll(FOCUSABLE);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    container.addEventListener("keydown", onKey);
    return () => { container.removeEventListener("keydown", onKey); };
  }

  function byId(idOrEl) {
    return typeof idOrEl === "string" ? document.getElementById(idOrEl) : idOrEl;
  }

  /* ── 기준 시각 ──
     Calendar·DateInput·DateRangeInput 의 「오늘」과 Timestamp 의 상대 시각은 이 시각을 기준으로 센다.
     값은 Date·밀리초·ISO 글자·시각을 돌려주는 함수 중 하나다. 기본(설정 없음)은 기기의 실제 시계다.
     <html data-ui-now="2026-12-04T14:00:00+09:00"> 속성으로도 정한다(config 가 우선). 고정된 시각이라 흐르지 않는다. */
  const cfg = { now: null };
  function toDateValue(v) {
    if (v == null || v === "") return null;
    if (typeof v === "function") v = v();
    const d = v instanceof Date ? new Date(v.getTime()) : new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }
  function config(opts) {
    if (opts && "now" in opts) cfg.now = opts.now == null ? null : opts.now;
    return { now: cfg.now };
  }
  function now() {
    let d = toDateValue(cfg.now);
    if (!d && document.documentElement) d = toDateValue(document.documentElement.getAttribute("data-ui-now"));
    return d || new Date();
  }
  /* 요소(또는 조상)의 data-now 로 기준 시각을 덮어쓴다. 없으면 전역 기준 시각 */
  function nowFor(el) {
    const host = el && el.closest ? el.closest("[data-now]") : null;
    return (host && toDateValue(host.getAttribute("data-now"))) || now();
  }

  /* ── 오류 문장 자리 ──
     모든 부품이 같은 자리에 오류 문장을 붙인다: 필드 묶음(.ui-field)의 맨 끝, 도움말(.ui-field__help) 아래.
     묶음이 없으면 fallback 요소 바로 뒤. 이미 있는 칸도 도움말 위에 있으면 끝으로 옮긴다. */
  function placeError(box, field, fallback) {
    if (field) {
      let misplaced = box.parentNode !== field;
      if (!misplaced) {
        const helps = field.querySelectorAll(":scope > .ui-field__help");
        for (let i = 0; i < helps.length; i++) {
          if (box.compareDocumentPosition(helps[i]) & Node.DOCUMENT_POSITION_FOLLOWING) { misplaced = true; break; }
        }
      }
      if (misplaced) field.appendChild(box);
    } else if (fallback && fallback.insertAdjacentElement && box.previousElementSibling !== fallback) {
      fallback.insertAdjacentElement("afterend", box);
    }
    return box;
  }


  /* ── 가로 넘침 표시 ──
     가로로 스크롤되는 칸에 앞·뒤로 더 있는지를 [data-overflow-start]·[data-overflow-end] 로 알린다.
     CSS 가 그 끝을 흐리게 하거나(탭·분할 단추·코드) 그림자를 그린다(표). 크기·내용이 바뀌거나 스크롤하면 다시 잰다.
     아래 OVERFLOW_SCROLLERS 에 맞는 칸에는 자동으로 붙는다. 다른 칸은 Armatura.overflow.watch(el) 로 붙인다. */
  const OVERFLOW_SCROLLERS = ".ui-tabs__list, .ui-segmented, .ui-table-wrap, .ui-code-block pre, .ui-diagram__scroll";
  const OVERFLOW_HINT = "그림이 넓어 옆으로 넘겨 보아야 합니다(가로 스크롤).";
  const overflowWatched = new WeakSet();
  let overflowRO = null;
  function measureOverflow(el) {
    const max = el.scrollWidth - el.clientWidth;
    const x = Math.abs(el.scrollLeft); // 오른쪽에서 왼쪽으로 쓰는 문서에서는 scrollLeft 가 음수다
    const start = max > 1 && x > 1;
    const end = max > 1 && x < max - 1;
    if (start !== el.hasAttribute("data-overflow-start")) el.toggleAttribute("data-overflow-start", start);
    if (end !== el.hasAttribute("data-overflow-end")) el.toggleAttribute("data-overflow-end", end);
  }
  function watchOverflow(el) {
    if (!el || overflowWatched.has(el)) return;
    overflowWatched.add(el);
    if (el.matches(".ui-diagram__scroll") && !el.closest(".ui-mermaid")) {
      const fig = el.parentElement;
      if (fig && !fig.querySelector(":scope > .ui-diagram__overflow-hint")) {
        const hint = document.createElement("p");
        hint.className = "ui-diagram__overflow-hint";
        hint.textContent = OVERFLOW_HINT;
        el.insertAdjacentElement("afterend", hint);
      }
    }
    el.addEventListener("scroll", () => { measureOverflow(el); }, { passive: true });
    if (typeof ResizeObserver === "function") {
      overflowRO ??= new ResizeObserver(entries => {
        entries.forEach(en => {
          const t = overflowWatched.has(en.target) ? en.target : en.target.parentElement;
          if (t && overflowWatched.has(t)) measureOverflow(t);
        });
      });
      overflowRO.observe(el);
      // 칸 크기는 그대로인데 안의 내용만 넓어지는 경우(표 행이 바뀜, 코드가 들어옴)도 잰다
      Array.prototype.forEach.call(el.children, c => { overflowRO.observe(c); });
    }
    measureOverflow(el);
  }
  register("overflow", watchOverflow, { selector: OVERFLOW_SCROLLERS });

  /* 배지 글자 칸: 배지는 줄어들지 않지만, 칸 자체가 배지보다 좁으면 글자가 말줄임표로 끝나야 한다.
     flex 안의 맨 글자에는 말줄임표가 붙지 않으므로 글자를 .ui-badge__text 로 감싼다. 이미 감쌌으면 두지 않는다 */
  function wrapBadgeText(el) {
    if (el.querySelector(":scope > .ui-badge__text")) return;
    const texts = Array.prototype.filter.call(el.childNodes, n => n.nodeType === 3 && n.nodeValue.trim());
    if (texts.length !== 1) return; // 글자가 요소 사이에 흩어져 있으면 순서를 바꾸지 않게 그대로 둔다
    const span = document.createElement("span");
    span.className = "ui-badge__text";
    texts[0].before(span);
    span.appendChild(texts[0]);
  }
  register("badge-text", wrapBadgeText, { selector: ".ui-badge:not(.ui-badge--count)" });

  function start() {
    // 감시를 먼저 건다 — 첫 init 안에서 행동이 그린 마크업(아이콘 등)도 놓치지 않게
    new MutationObserver(records => {
      records.forEach(r => {
        r.addedNodes.forEach(n => { if (n.nodeType === 1) init(n); });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
    init(document);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  return {
    version: "0.2.0",
    register,
    init,
    motion: { leave, replay, reduced: reducedMotion },
    focus: { trap: trapFocus, selector: FOCUSABLE },
    byId,
    config,
    now,
    nowFor,
    fieldError: { place: placeError },
    overflow: { watch: watchOverflow, update: measureOverflow }
  };
})();
window.Armatura = Armatura;
