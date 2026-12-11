/* Armatura 코어 — 행동 등록, 자동 연결, 움직임 도우미, 기준 시각, 가로 넘침 표시.
   컴포넌트 행동은 마크업의 data-cherrie="<이름>" 에 붙는다. 문서에 새 요소가 들어와도 자동으로 붙는다. */
const Cherrie = (() => {
  const behaviors = {};
  const bound = new WeakMap();
  const selectorBehaviors = []; // {selector, fn, seen}
  /* 선택자 행동이 돌려준 정리 함수. 요소가 문서에서 빠지면 부른다(Select 의 시트·감시 듣개 정리) */
  const selectorCleanups = new Map(); // el → { b, fn }

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* 이름 하나에 행동 하나를 등록한다. fn(el) 은 정리 함수를 돌려줄 수 있다.
     정리 함수는 요소가 문서에서 빠지면 불리고, 같은 요소가 다시 붙으면 fn 이 다시 돈다(teardown·init).
     그래서 정리 함수는 document·window·body 에 단 것을 떼고, 요소 안에 지은 칸을 걷어 처음 마크업으로 되돌린다.
     opts.selector 를 주면 data-cherrie 대신 그 선택자에 맞는 요소마다 한 번 붙는다(예: 아이콘 i[data-icon]). */
  function register(name, fn, opts) {
    if (opts && opts.selector) selectorBehaviors.push({ selector: opts.selector, fn, seen: new WeakSet() });
    else behaviors[name] = fn;
    if (document.readyState !== "loading") init(document);
  }

  function bind(el) {
    const names = (el.getAttribute("data-cherrie") || "").split(/\s+/);
    const done = bound.get(el) || {};
    bound.set(el, done); // 행동 안에서 init(el) 을 다시 불러도 두 번 붙지 않게 먼저 기록한다
    names.forEach(n => {
      if (!n || done[n] || !behaviors[n]) return;
      done[n] = true;
      done[n] = behaviors[n](el) || true;
    });
  }

  /* 문서에서 빠진 요소의 data-cherrie 행동을 정리한다. setup 이 돌려준 정리 함수를 부르고, 그 이름의 기록을 지워
     같은 요소가 다시 문서에 붙으면 init 이 그 행동을 새로 붙이게 한다.
     정리 함수가 없는 행동은 요소에 직접 단 듣개·상태가 요소와 함께 남으므로 기록을 두어 두 번 붙지 않게 한다. */
  function teardownOne(el) {
    if (el.isConnected) return;
    const done = bound.get(el);
    if (!done) return;
    const offs = Object.keys(done).filter(n => typeof done[n] === "function");
    if (!offs.length) return;
    bound.set(el, Object.fromEntries(Object.entries(done).filter(([n]) => !offs.includes(n))));
    offs.forEach(n => {
      try { done[n](); } catch (err) { setTimeout(() => { throw err; }); } // 한 행동의 정리 실패가 다른 정리를 막지 않게
    });
  }
  /* data-cherrie 없이 명령형으로 붙인 행동(Cherrie.chart.render 등)의 정리. 요소가 문서에서 빠지면 fn 을 한 번 부른다.
     fn 이 함수를 돌려주면 같은 요소가 다시 문서에 붙을 때 그 함수를 한 번 부른다(감시를 다시 걸 때).
     onRemove 가 돌려준 함수를 부르면 등록을 지운다(행동이 먼저 스스로 정리될 때) */
  const removalHooks = new Map(); // el → Set(fn)
  const reattach = new WeakMap(); // el → [fn]. 다시 붙을 때 부를 함수
  const reattachRefs = new Set(); // WeakRef(el). 빠진 요소를 붙잡아 두지 않으려고 약한 참조로 둔다
  function onRemove(el, fn) {
    if (!removalHooks.has(el)) removalHooks.set(el, new Set());
    removalHooks.get(el).add(fn);
    return () => {
      const set = removalHooks.get(el);
      if (!set) return;
      set.delete(fn);
      if (!set.size) removalHooks.delete(el);
    };
  }
  function runRemovalHooks(node) {
    removalHooks.forEach((set, el) => {
      if (el.isConnected || (el !== node && !node.contains(el))) return;
      removalHooks.delete(el);
      set.forEach(fn => {
        let back = null;
        try { back = fn(); } catch (err) { setTimeout(() => { throw err; }); }
        if (typeof back !== "function") return;
        if (!reattach.has(el)) { reattach.set(el, []); reattachRefs.add(new WeakRef(el)); }
        reattach.get(el).push(back);
      });
    });
  }
  function runReattach() {
    reattachRefs.forEach(ref => {
      const el = ref.deref();
      if (!el) { reattachRefs.delete(ref); return; }
      if (!el.isConnected) return;
      reattachRefs.delete(ref);
      const fns = reattach.get(el) || [];
      reattach.delete(el);
      fns.forEach(fn => {
        try { fn(); } catch (err) { setTimeout(() => { throw err; }); }
      });
    });
  }

  function teardown(node) {
    if (node.nodeType !== 1 || node.isConnected) return;
    if (removalHooks.size) runRemovalHooks(node);
    // 자손 목록을 먼저 모은다. 바깥 행동의 정리 함수가 자기가 지은 자손을 떼어 내도 그 안 행동까지 정리한다
    const list = [].slice.call(node.querySelectorAll("[data-cherrie]"));
    if (node.hasAttribute("data-cherrie")) list.unshift(node);
    list.forEach(teardownOne);
  }

  function init(root) {
    root ??= document;
    selectorBehaviors.forEach(b => {
      let hits = [];
      if (root.nodeType === 1 && root.matches(b.selector)) hits.push(root);
      if (root.querySelectorAll) hits = hits.concat([].slice.call(root.querySelectorAll(b.selector)));
      hits.forEach(el => {
        if (b.seen.has(el)) return;
        b.seen.add(el);
        const off = b.fn(el);
        if (typeof off === "function") selectorCleanups.set(el, { b, fn: off });
      });
    });
    if (root.nodeType === 1 && root.hasAttribute("data-cherrie")) bind(root);
    const list = (root.querySelectorAll ? root.querySelectorAll("[data-cherrie]") : []);
    for (let i = 0; i < list.length; i++) bind(list[i]);
  }

  /* 나가는 움직임을 끝까지 보여 준 뒤 done 을 부른다.
     el 에 data-closing 을 걸고, CSS 의 animation 이 끝나면 지운다. 움직임 줄이기면 바로 끝낸다. */
  function leave(el, done) {
    if (reducedMotion()) { done && done(); return; }
    el.setAttribute("data-closing", "");
    let finished = false;
    function end() {
      if (finished) return;
      finished = true;
      el.removeEventListener("animationend", end);
      el.removeAttribute("data-closing");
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

  function byId(idOrEl) {
    return typeof idOrEl === "string" ? document.getElementById(idOrEl) : idOrEl;
  }

  /* ── 기준 시각 ──
     Calendar·DateInput·DateRangeInput 의 「오늘」과 Timestamp 의 상대 시각은 이 시각을 기준으로 센다.
     값은 Date·밀리초·ISO 글자·시각을 돌려주는 함수 중 하나다. 기본(설정 없음)은 기기의 실제 시계다.
     <html data-cherrie-now="2026-12-04T14:00:00+09:00"> 속성으로도 정한다(config 가 우선). 고정된 시각이라 흐르지 않는다. */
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
    if (!d && document.documentElement) d = toDateValue(document.documentElement.getAttribute("data-cherrie-now"));
    return d || new Date();
  }

  /* ── 가로 넘침 표시 ──
     가로로 스크롤되는 칸에 앞·뒤로 더 있는지를 [data-overflow-start]·[data-overflow-end] 로 알린다.
     CSS 가 그 끝을 흐리게 하거나(탭·분할 단추·코드) 그림자를 그린다(표). 크기·내용이 바뀌거나 스크롤하면 다시 잰다.
     아래 OVERFLOW_SCROLLERS 에 맞는 칸에는 자동으로 붙는다. */
  /* 코드 블록의 코드 칸(.cherrie-code-block pre)은 CodeBlock 동작(code-block-actions.js)이 붙인다. 헤드리스에서는 코어 code-block 이 같은 표시를 단다 */
  const OVERFLOW_SCROLLERS = ".cherrie-tabs__list, .cherrie-segmented, .cherrie-table-wrap, .cherrie-diagram__scroll";
  const OVERFLOW_HINT = "그림이 넓어 옆으로 넘겨 보아야 합니다(가로 스크롤).";
  const overflowWatched = new WeakSet();
  let overflowRO = null;
  /* 넘침으로 볼 최소 폭. 그림 오른쪽 여백·반올림 몇 px 만 넘쳐도 「옆으로 넘겨 보라」는 안내와 그림자가 켜지지 않게 한다 */
  const OVERFLOW_SLACK = 8;
  function measureOverflow(el) {
    const max = el.scrollWidth - el.clientWidth;
    const x = Math.abs(el.scrollLeft); // 오른쪽에서 왼쪽으로 쓰는 문서에서는 scrollLeft 가 음수다
    const start = max > OVERFLOW_SLACK && x > 1;
    const end = max > OVERFLOW_SLACK && x < max - 1;
    if (start !== el.hasAttribute("data-overflow-start")) el.toggleAttribute("data-overflow-start", start);
    if (end !== el.hasAttribute("data-overflow-end")) el.toggleAttribute("data-overflow-end", end);
    /* 세로: 높이를 정한 스크롤 상자(표 --scroll)는 아래에 더 있음을 알린다. 상자 끝에서 반쯤 잘린 행이 결함처럼 보이지 않게 한다 */
    const maxY = el.scrollHeight - el.clientHeight;
    const bottom = maxY > OVERFLOW_SLACK && el.scrollTop < maxY - 1;
    if (bottom !== el.hasAttribute("data-overflow-bottom")) el.toggleAttribute("data-overflow-bottom", bottom);
  }
  function watchOverflow(el) {
    // 헤드리스 넘침 명세(React·Vue 의 Table.Wrap 등)가 맡은 칸은 그쪽이 표시를 단다
    if (!el || overflowWatched.has(el) || el.hasAttribute("data-overflow-headless")) return;
    overflowWatched.add(el);
    if (el.matches(".cherrie-diagram__scroll") && !el.closest(".cherrie-mermaid")) {
      const fig = el.parentElement;
      if (fig && !fig.querySelector(":scope > .cherrie-diagram__overflow-hint")) {
        const hint = document.createElement("p");
        hint.className = "cherrie-diagram__overflow-hint";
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
     flex 안의 맨 글자에는 말줄임표가 붙지 않으므로 글자를 .cherrie-badge__text 로 감싼다. 이미 감쌌으면 두지 않는다 */
  function wrapBadgeText(el) {
    if (el.querySelector(":scope > .cherrie-badge__text")) return;
    const texts = Array.prototype.filter.call(el.childNodes, n => n.nodeType === 3 && n.nodeValue.trim());
    if (texts.length !== 1) return; // 글자가 요소 사이에 흩어져 있으면 순서를 바꾸지 않게 그대로 둔다
    const span = document.createElement("span");
    span.className = "cherrie-badge__text";
    texts[0].before(span);
    span.appendChild(texts[0]);
  }
  register("badge-text", wrapBadgeText, { selector: ".cherrie-badge:not(.cherrie-badge--count)" });

  /* 칸 묶음 표지: 폼 검사(field-validate)는 오류 문장 칸을 칸을 감싼 [data-cherrie-part="field"] 끝(도움말 아래)에 둔다.
     헤드리스는 클래스를 읽지 않으므로, 표지 없이 칸 묶음 클래스만 단 0.1 마크업(.cherrie-field)에는 디자인 층이 표지를 달아 준다.
     다는 때는 폼 검사 폼을 제출하는 순간이다. 문서의 잡기 단계라 폼 검사(폼의 잡기 단계)보다 먼저 돈다.
     쪽을 열 때 달지 않는 것은 서버가 그린 React 마크업을 수화 전에 바꾸지 않기 위해서다. 다른 부위 표지를 이미 단 묶음은 그대로 둔다 */
  const FIELD_GROUP = ".cherrie-field:not([data-cherrie-part])";
  document.addEventListener("submit", e => {
    const form = e.target;
    if (!(form instanceof Element) || !form.matches('[data-cherrie~="field-validate"]')) return;
    form.querySelectorAll(FIELD_GROUP).forEach(el => el.setAttribute("data-cherrie-part", "field"));
  }, true);

  /* 불러오는 중(aria-busy="true")인 단추는 다시 눌리지 않는다. CSS 의 pointer-events: none 은 포인터만 막으므로,
     키보드(Enter·Space)와 스크립트 클릭(el.click()), 폼 안 Enter 로 생기는 제출 클릭은 문서 캡처 단계에서 끊는다 */
  const BUSY_BUTTON = '.cherrie-btn[aria-busy="true"]';
  function blockBusy(e) {
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    if (!(e.target instanceof Element) || !e.target.closest(BUSY_BUTTON)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  document.addEventListener("click", blockBusy, true);
  document.addEventListener("keydown", blockBusy, true);

  function start() {
    // 감시를 먼저 건다 — 첫 init 안에서 행동이 그린 마크업(아이콘 등)도 놓치지 않게
    new MutationObserver(records => {
      let removed = false;
      // 빠진 요소를 먼저 정리한다. 옮겨진 요소는 이 시점에 다시 문서 안이라 teardown 이 건너뛴다.
      // 빠졌다가 같은 묶음 안에서 다시 붙은 요소도 문서 안이므로 그대로 둔다(정리도 재설정도 없음)
      records.forEach(r => {
        if (!r.removedNodes.length) return;
        removed = true;
        r.removedNodes.forEach(teardown);
      });
      // 같은 묶음 안에서 붙었다가 다시 빠진 요소(innerHTML 을 연달아 바꾼 경우 등)는 이미 문서 밖이다. 붙이면 정리할 기회가 없어 듣개가 남으므로 건너뛴다
      records.forEach(r => {
        r.addedNodes.forEach(n => { if (n.nodeType === 1 && n.isConnected) init(n); });
      });
      if (reattachRefs.size && records.some(r => r.addedNodes.length)) runReattach();
      // 선택자 행동도 정말 빠진 요소만 정리하고, 다시 들어오면 새로 붙게 seen 에서 지운다
      if (removed && selectorCleanups.size) {
        selectorCleanups.forEach((c, el) => {
          if (el.isConnected) return;
          selectorCleanups.delete(el);
          c.b.seen.delete(el);
          c.fn();
        });
      }
    }).observe(document.documentElement, { childList: true, subtree: true });
    init(document);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  return {
    register,
    init,
    motion: { leave, replay, reduced: reducedMotion },
    focus: { selector: FOCUSABLE },
    byId,
    config,
    now,
    onRemove
  };
})();
window.Cherrie = Cherrie;
