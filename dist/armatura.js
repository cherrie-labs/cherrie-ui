/* @ds-bundle: {"format": 4, "namespace": "Cherrie", "components": [{"name": "Catalog"}, {"name": "Icon"}, {"name": "Typography"}, {"name": "Accordion"}, {"name": "AppShell"}, {"name": "AspectRatio"}, {"name": "Card"}, {"name": "Cluster"}, {"name": "Container"}, {"name": "Divider"}, {"name": "FormLayout"}, {"name": "Frame"}, {"name": "Grid"}, {"name": "Lines"}, {"name": "Link"}, {"name": "Page"}, {"name": "ScrollArea"}, {"name": "Section"}, {"name": "Stack"}, {"name": "Table"}, {"name": "Tabs"}, {"name": "Breadcrumb"}, {"name": "MobileNav"}, {"name": "Pagination"}, {"name": "SectionSummary"}, {"name": "SidebarNav"}, {"name": "Stepper"}, {"name": "TableOfContents"}, {"name": "TopNav"}, {"name": "ActionBar"}, {"name": "Button"}, {"name": "ButtonGroup"}, {"name": "CopyButton"}, {"name": "SegmentedControl"}, {"name": "ToggleButton"}, {"name": "ToggleGroup"}, {"name": "Toolbar"}, {"name": "Calendar"}, {"name": "Checkbox"}, {"name": "Combobox"}, {"name": "Composer"}, {"name": "DateInput"}, {"name": "DateRangeInput"}, {"name": "DateTimeInput"}, {"name": "FileUpload"}, {"name": "MultiSelect"}, {"name": "NumberInput"}, {"name": "OtpInput"}, {"name": "Radio"}, {"name": "Select"}, {"name": "SelectableCard"}, {"name": "Slider"}, {"name": "Switch"}, {"name": "TagInput"}, {"name": "TextField"}, {"name": "TimeInput"}, {"name": "Alert"}, {"name": "Badge"}, {"name": "Banner"}, {"name": "EmptyState"}, {"name": "InlineConfirm"}, {"name": "Progress"}, {"name": "Skeleton"}, {"name": "Spinner"}, {"name": "StatusDot"}, {"name": "Tag"}, {"name": "Toast"}, {"name": "BottomSheet"}, {"name": "ChatPanel"}, {"name": "CommandPalette"}, {"name": "ContextMenu"}, {"name": "Dialog"}, {"name": "Drawer"}, {"name": "HoverCard"}, {"name": "Menu"}, {"name": "Popover"}, {"name": "Tooltip"}, {"name": "Chart"}, {"name": "DataTable"}, {"name": "FilterBar"}, {"name": "List"}, {"name": "MetadataList"}, {"name": "OverflowList"}, {"name": "RowList"}, {"name": "Stat"}, {"name": "StatusBar"}, {"name": "Timeline"}, {"name": "Timer"}, {"name": "Timestamp"}, {"name": "TreeList"}, {"name": "Blockquote"}, {"name": "Chat"}, {"name": "CodeBlock"}, {"name": "Diagram"}, {"name": "DoDont"}, {"name": "Example"}, {"name": "Heading"}, {"name": "Kbd"}, {"name": "Markdown"}, {"name": "Mermaid"}, {"name": "Text"}, {"name": "Avatar"}, {"name": "TemplateAgentWork"}, {"name": "TemplateAiStart"}, {"name": "TemplateAnalytics"}, {"name": "TemplateArticle"}, {"name": "TemplateAuth"}, {"name": "TemplateBoard"}, {"name": "TemplateCalendar"}, {"name": "TemplateChat"}, {"name": "TemplateDashboard"}, {"name": "TemplateDocs"}, {"name": "TemplateEditor"}, {"name": "TemplateEmpty"}, {"name": "TemplateError"}, {"name": "TemplateForm"}, {"name": "TemplateGallery"}, {"name": "TemplateInbox"}, {"name": "TemplateListDetail"}, {"name": "TemplatePricing"}, {"name": "TemplateProfile"}, {"name": "TemplateSettings"}, {"name": "TemplateTable"}]} */
/* Armatura — 컴포넌트 행동. src/js 에서 만든다 — 이 파일을 고치지 않는다. */
/* ── 00-core.js ── */
/* Armatura 코어 — 행동 등록, 자동 연결, 움직임 도우미.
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

  /* 모달 층 — <dialog> 의 showModal() 을 쓴다. 최상위 층·바깥 비활성·Tab 가두기·Esc·연 요소로 포커스 복귀는 브라우저가 한다.
     여기서는 나가는 움직임과 막 누르기만 더한다. 층 요소 자체가 화면을 덮는 막이고 패널은 그 안에 있다. */
  const modals = []; // 열린 모달, 아래부터(최상위 층의 쌓임 순서)
  function modalOpen(dlg) {
    if (!dlg || dlg.open) return false;
    dlg.removeAttribute("data-closing");
    dlg.showModal();
    modals.push(dlg);
    dlg.addEventListener("close", function off() {
      dlg.removeEventListener("close", off);
      const i = modals.indexOf(dlg);
      if (i >= 0) modals.splice(i, 1);
    });
    return true;
  }
  /* 맨 위 모달. 모달이 열린 동안 그 바깥은 비활성이므로, 그 위에 떠야 하는 것(토스트)은 이 안으로 옮겨 단다.
     열린 채 문서에서 빠진 dialog 는 close 이벤트 없이 사라질 수 있으므로 여기서 걸러 버린다 */
  function modalTop() {
    for (let i = modals.length - 1; i >= 0; i--) {
      if (modals[i].isConnected && modals[i].open) return modals[i];
      modals.splice(i, 1);
    }
    return null;
  }
  function modalClose(dlg, done) {
    if (!dlg || !dlg.open || dlg.hasAttribute("data-closing")) return false;
    leave(dlg, () => { if (dlg.open) dlg.close(); done && done(); });
    return true;
  }
  /* request() 는 닫아 달라는 요청(Esc·막 누르기)이 올 때 불린다. 막은 누르기와 떼기가 둘 다 막 위여야 한다(글자 끌어 고르기 보호). */
  function modalBind(dlg, request) {
    let downOnBackdrop = false;
    function onCancel(e) { e.preventDefault(); request(e); }
    function onDown(e) { downOnBackdrop = e.target === dlg; }
    function onClick(e) { if (downOnBackdrop && e.target === dlg) request(e); downOnBackdrop = false; }
    dlg.addEventListener("cancel", onCancel);
    dlg.addEventListener("pointerdown", onDown);
    dlg.addEventListener("click", onClick);
    return () => {
      dlg.removeEventListener("cancel", onCancel);
      dlg.removeEventListener("pointerdown", onDown);
      dlg.removeEventListener("click", onClick);
    };
  }

  /* 떠 있는 층 — popover 속성으로 최상위 층(top layer)에 띄우고 CSS anchor positioning 으로 기준 요소에 붙인다.
     부모의 overflow·z-index 에 잘리거나 가려지지 않는다. 자리 잡기(아래에 자리가 없으면 위로 뒤집기 등)는 CSS 가 한다.
     mode "auto"(기본): 바깥 누르기·Esc 로 브라우저가 닫는다. "manual": 닫기는 부른 쪽이 맡는다. */
  let anchorSeq = 0;
  const hasAnchor = !!(window.CSS && CSS.supports && CSS.supports("anchor-name: --a"));
  const fallbacks = new WeakSet();
  function floatTo(pop, ref, mode) {
    if (!pop.hasAttribute("popover")) pop.setAttribute("popover", mode || "auto");
    pop.removeAttribute("hidden");
    let name = ref.style.getPropertyValue("anchor-name");
    if (!name) { name = "--cherrie-anchor-" + (++anchorSeq); ref.style.setProperty("anchor-name", name); }
    pop.style.setProperty("position-anchor", name);
    if (!hasAnchor && !fallbacks.has(pop)) {
      fallbacks.add(pop);
      pop.addEventListener("toggle", e => { if (e.newState === "open") fallbackPlace(pop, ref); });
    }
  }
  /* anchor positioning 이 없는 브라우저: 열릴 때 한 번 기준 요소 아래(자리가 없으면 위)에 둔다 */
  function fallbackPlace(pop, ref) {
    const r = ref.getBoundingClientRect(), p = pop.getBoundingClientRect(), vw = document.documentElement.clientWidth;
    let top = r.bottom + 4;
    if (top + p.height > window.innerHeight && r.top - p.height - 4 > 0) top = r.top - p.height - 4;
    pop.style.top = top + "px";
    pop.style.left = Math.max(8, Math.min(r.left, vw - p.width - 8)) + "px";
  }
  function isShown(pop) { return pop.matches(":popover-open"); }
  function show(pop) { if (!isShown(pop)) pop.showPopover(); }
  function hide(pop) { if (isShown(pop)) pop.hidePopover(); }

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
  /* 요소(또는 조상)의 data-now 로 기준 시각을 덮어쓴다. 없으면 전역 기준 시각 */
  function nowFor(el) {
    const host = el && el.closest ? el.closest("[data-now]") : null;
    return (host && toDateValue(host.getAttribute("data-now"))) || now();
  }

  /* ── 오류 문장 자리 ──
     모든 부품이 같은 자리에 오류 문장을 붙인다: 필드 묶음(.cherrie-field)의 맨 끝, 도움말(.cherrie-field__help) 아래.
     묶음이 없으면 fallback 요소 바로 뒤. 이미 있는 칸도 도움말 위에 있으면 끝으로 옮긴다. */
  function placeError(box, field, fallback) {
    if (field) {
      let misplaced = box.parentNode !== field;
      if (!misplaced) {
        const helps = field.querySelectorAll(":scope > .cherrie-field__help");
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
     아래 OVERFLOW_SCROLLERS 에 맞는 칸에는 자동으로 붙는다. 다른 칸은 Cherrie.overflow.watch(el) 로 붙인다. */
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
    if (!el || overflowWatched.has(el)) return;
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
    modal: { open: modalOpen, close: modalClose, bind: modalBind, top: modalTop },
    float: { to: floatTo, show, hide, isOpen: isShown },
    byId,
    config,
    now,
    nowFor,
    fieldError: { place: placeError },
    onRemove,
    overflow: { watch: watchOverflow, update: measureOverflow }
  };
})();
window.Cherrie = Cherrie;

/* ── 01-icons.js ── */
/* Phosphor 아이콘(MIT, @phosphor-icons/core 2.1.1) — scripts/build_icons.py 가 만든다. 고치지 않는다.
   <i class="cherrie-icon" data-icon="trash"></i> 를 실제 svg 로 바꾼다. 굵기는 data-weight="regular|bold|fill".
   이름(aria-label)이 있으면 role="img", 없으면 장식으로 aria-hidden 이다. */
(function () {
  const ICONS = {"archive":{"regular":"<path d=\"M224,48H32A16,16,0,0,0,16,64V88a16,16,0,0,0,16,16v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V104a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM208,192H48V104H208ZM224,88H32V64H224V88ZM96,136a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,136Z\"/>","bold":"<path d=\"M224,44H32A20,20,0,0,0,12,64V88a20,20,0,0,0,16,19.6V192a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V107.6A20,20,0,0,0,244,88V64A20,20,0,0,0,224,44ZM36,68H220V84H36ZM52,188V108H204v80Zm112-52a12,12,0,0,1-12,12H104a12,12,0,0,1,0-24h48A12,12,0,0,1,164,136Z\"/>","fill":"<path d=\"M224,48H32A16,16,0,0,0,16,64V88a16,16,0,0,0,16,16v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V104a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48Zm-72,96H104a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm72-56H32V64H224V88Z\"/>"},"arrow-clockwise":{"regular":"<path d=\"M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1,0-16H211.4L184.81,71.64l-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,0,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60L224,85.8V56a8,8,0,1,1,16,0Z\"/>","bold":"<path d=\"M244,56v48a12,12,0,0,1-12,12H184a12,12,0,1,1,0-24H201.1l-19-17.38c-.13-.12-.26-.24-.38-.37A76,76,0,1,0,127,204h1a75.53,75.53,0,0,0,52.15-20.72,12,12,0,0,1,16.49,17.45A99.45,99.45,0,0,1,128,228h-1.37A100,100,0,1,1,198.51,57.06L220,76.72V56a12,12,0,0,1,24,0Z\"/>","fill":"<path d=\"M240,56v48a8,8,0,0,1-8,8H184a8,8,0,0,1-5.66-13.66l17-17-10.55-9.65-.25-.24a80,80,0,1,0-1.67,114.78,8,8,0,1,1,11,11.63A95.44,95.44,0,0,1,128,224h-1.32A96,96,0,1,1,195.75,60l10.93,10L226.34,50.3A8,8,0,0,1,240,56Z\"/>"},"arrow-counter-clockwise":{"regular":"<path d=\"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z\"/>","bold":"<path d=\"M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z\"/>","fill":"<path d=\"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z\"/>"},"arrow-down":{"regular":"<path d=\"M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72a8,8,0,0,1,11.32-11.32L120,196.69V40a8,8,0,0,1,16,0V196.69l58.34-58.35a8,8,0,0,1,11.32,11.32Z\"/>","bold":"<path d=\"M208.49,152.49l-72,72a12,12,0,0,1-17,0l-72-72a12,12,0,0,1,17-17L116,187V40a12,12,0,0,1,24,0V187l51.51-51.52a12,12,0,0,1,17,17Z\"/>","fill":"<path d=\"M205.66,149.66l-72,72a8,8,0,0,1-11.32,0l-72-72A8,8,0,0,1,56,136h64V40a8,8,0,0,1,16,0v96h64a8,8,0,0,1,5.66,13.66Z\"/>"},"arrow-left":{"regular":"<path d=\"M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z\"/>","bold":"<path d=\"M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z\"/>","fill":"<path d=\"M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z\"/>"},"arrow-right":{"regular":"<path d=\"M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z\"/>","bold":"<path d=\"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z\"/>","fill":"<path d=\"M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z\"/>"},"arrow-u-up-left":{"regular":"<path d=\"M232,144a64.07,64.07,0,0,1-64,64H80a8,8,0,0,1,0-16h88a48,48,0,0,0,0-96H51.31l34.35,34.34a8,8,0,0,1-11.32,11.32l-48-48a8,8,0,0,1,0-11.32l48-48A8,8,0,0,1,85.66,45.66L51.31,80H168A64.07,64.07,0,0,1,232,144Z\"/>","bold":"<path d=\"M236,144a68.07,68.07,0,0,1-68,68H80a12,12,0,0,1,0-24h88a44,44,0,0,0,0-88H61l27.52,27.51a12,12,0,0,1-17,17l-48-48a12,12,0,0,1,0-17l48-48a12,12,0,1,1,17,17L61,76H168A68.08,68.08,0,0,1,236,144Z\"/>","fill":"<path d=\"M232,144a64.07,64.07,0,0,1-64,64H80a8,8,0,0,1,0-16h88a48,48,0,0,0,0-96H88v40a8,8,0,0,1-13.66,5.66l-48-48a8,8,0,0,1,0-11.32l48-48A8,8,0,0,1,88,40V80h80A64.07,64.07,0,0,1,232,144Z\"/>"},"arrow-u-up-right":{"regular":"<path d=\"M170.34,130.34,204.69,96H88a48,48,0,0,0,0,96h88a8,8,0,0,1,0,16H88A64,64,0,0,1,88,80H204.69L170.34,45.66a8,8,0,0,1,11.32-11.32l48,48a8,8,0,0,1,0,11.32l-48,48a8,8,0,0,1-11.32-11.32Z\"/>","bold":"<path d=\"M167.51,127.51,195,100H88a44,44,0,0,0,0,88h88a12,12,0,0,1,0,24H88A68,68,0,0,1,88,76H195L167.51,48.49a12,12,0,1,1,17-17l48,48a12,12,0,0,1,0,17l-48,48a12,12,0,0,1-17-17Z\"/>","fill":"<path d=\"M168,136V96H88a48,48,0,0,0,0,96h88a8,8,0,0,1,0,16H88A64,64,0,0,1,88,80h80V40a8,8,0,0,1,13.66-5.66l48,48a8,8,0,0,1,0,11.32l-48,48A8,8,0,0,1,168,136Z\"/>"},"arrow-up":{"regular":"<path d=\"M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z\"/>","bold":"<path d=\"M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z\"/>","fill":"<path d=\"M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z\"/>"},"article":{"regular":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM184,96a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,96Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,128Zm0,32a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h96A8,8,0,0,1,184,160Z\"/>","bold":"<path d=\"M216,36H40A20,20,0,0,0,20,56V200a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A20,20,0,0,0,216,36Zm-4,160H44V60H212ZM68,92A12,12,0,0,1,80,80h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,92Zm0,36a12,12,0,0,1,12-12h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,128Zm0,36a12,12,0,0,1,12-12h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,164Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM176,168H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z\"/>"},"bell":{"regular":"<path d=\"M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z\"/>","bold":"<path d=\"M225.29,165.93C216.61,151,212,129.57,212,104a84,84,0,0,0-168,0c0,25.58-4.59,47-13.27,61.93A20.08,20.08,0,0,0,30.66,186,19.77,19.77,0,0,0,48,196H84.18a44,44,0,0,0,87.64,0H208a19.77,19.77,0,0,0,17.31-10A20.08,20.08,0,0,0,225.29,165.93ZM128,212a20,20,0,0,1-19.6-16h39.2A20,20,0,0,1,128,212ZM54.66,172C63.51,154,68,131.14,68,104a60,60,0,0,1,120,0c0,27.13,4.48,50,13.33,68Z\"/>","fill":"<path d=\"M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z\"/>"},"bounding-box":{"regular":"<path d=\"M208,96a16,16,0,0,0,16-16V48a16,16,0,0,0-16-16H176a16,16,0,0,0-16,16v8H96V48A16,16,0,0,0,80,32H48A16,16,0,0,0,32,48V80A16,16,0,0,0,48,96h8v64H48a16,16,0,0,0-16,16v32a16,16,0,0,0,16,16H80a16,16,0,0,0,16-16v-8h64v8a16,16,0,0,0,16,16h32a16,16,0,0,0,16-16V176a16,16,0,0,0-16-16h-8V96ZM176,48h32V80H176ZM48,48H80V63.9a.51.51,0,0,0,0,.2V80H48ZM80,208H48V176H80v15.9a.51.51,0,0,0,0,.2V208Zm128,0H176V176h32Zm-24-48h-8a16,16,0,0,0-16,16v8H96v-8a16,16,0,0,0-16-16H72V96h8A16,16,0,0,0,96,80V72h64v8a16,16,0,0,0,16,16h8Z\"/>","bold":"<path d=\"M208,100a20,20,0,0,0,20-20V48a20,20,0,0,0-20-20H176a20,20,0,0,0-20,20v4H100V48A20,20,0,0,0,80,28H48A20,20,0,0,0,28,48V80a20,20,0,0,0,20,20h4v56H48a20,20,0,0,0-20,20v32a20,20,0,0,0,20,20H80a20,20,0,0,0,20-20v-4h56v4a20,20,0,0,0,20,20h32a20,20,0,0,0,20-20V176a20,20,0,0,0-20-20h-4V100ZM180,52h24V76H180ZM52,52H76V76H52ZM76,204H52V180H76Zm128,0H180V180h24Zm-24-48h-4a20,20,0,0,0-20,20v4H100v-4a20,20,0,0,0-20-20H76V100h4a20,20,0,0,0,20-20V76h56v4a20,20,0,0,0,20,20h4Z\"/>","fill":"<path d=\"M208,96a16,16,0,0,0,16-16V48a16,16,0,0,0-16-16H176a16,16,0,0,0-16,16v8H96V48A16,16,0,0,0,80,32H48A16,16,0,0,0,32,48V80A16,16,0,0,0,48,96h8v64H48a16,16,0,0,0-16,16v32a16,16,0,0,0,16,16H80a16,16,0,0,0,16-16v-8h64v8a16,16,0,0,0,16,16h32a16,16,0,0,0,16-16V176a16,16,0,0,0-16-16h-8V96Zm-24,64h-8a16,16,0,0,0-16,16v8H96v-8a16,16,0,0,0-16-16H72V96h8A16,16,0,0,0,96,80V72h64v8a16,16,0,0,0,16,16h8Z\"/>"},"brackets-curly":{"regular":"<path d=\"M43.18,128a29.78,29.78,0,0,1,8,10.26c4.8,9.9,4.8,22,4.8,33.74,0,24.31,1,36,24,36a8,8,0,0,1,0,16c-17.48,0-29.32-6.14-35.2-18.26-4.8-9.9-4.8-22-4.8-33.74,0-24.31-1-36-24-36a8,8,0,0,1,0-16c23,0,24-11.69,24-36,0-11.72,0-23.84,4.8-33.74C50.68,38.14,62.52,32,80,32a8,8,0,0,1,0,16C57,48,56,59.69,56,84c0,11.72,0,23.84-4.8,33.74A29.78,29.78,0,0,1,43.18,128ZM240,120c-23,0-24-11.69-24-36,0-11.72,0-23.84-4.8-33.74C205.32,38.14,193.48,32,176,32a8,8,0,0,0,0,16c23,0,24,11.69,24,36,0,11.72,0,23.84,4.8,33.74a29.78,29.78,0,0,0,8,10.26,29.78,29.78,0,0,0-8,10.26c-4.8,9.9-4.8,22-4.8,33.74,0,24.31-1,36-24,36a8,8,0,0,0,0,16c17.48,0,29.32-6.14,35.2-18.26,4.8-9.9,4.8-22,4.8-33.74,0-24.31,1-36,24-36a8,8,0,0,0,0-16Z\"/>","bold":"<path d=\"M54.8,119.49A35.06,35.06,0,0,1,49.05,128a35.06,35.06,0,0,1,5.75,8.51C60,147.24,60,159.83,60,172c0,25.94,1.84,32,20,32a12,12,0,0,1,0,24c-19.14,0-32.2-6.9-38.8-20.51C36,196.76,36,184.17,36,172c0-25.94-1.84-32-20-32a12,12,0,0,1,0-24c18.16,0,20-6.06,20-32,0-12.17,0-24.76,5.2-35.49C47.8,34.9,60.86,28,80,28a12,12,0,0,1,0,24c-18.16,0-20,6.06-20,32C60,96.17,60,108.76,54.8,119.49ZM240,116c-18.16,0-20-6.06-20-32,0-12.17,0-24.76-5.2-35.49C208.2,34.9,195.14,28,176,28a12,12,0,0,0,0,24c18.16,0,20,6.06,20,32,0,12.17,0,24.76,5.2,35.49A35.06,35.06,0,0,0,207,128a35.06,35.06,0,0,0-5.75,8.51C196,147.24,196,159.83,196,172c0,25.94-1.84,32-20,32a12,12,0,0,0,0,24c19.14,0,32.2-6.9,38.8-20.51C220,196.76,220,184.17,220,172c0-25.94,1.84-32,20-32a12,12,0,0,0,0-24Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM88,155.84c.29,14.26.41,20.16,16,20.16a8,8,0,0,1,0,16c-31.27,0-31.72-22.43-32-35.84C71.71,141.9,71.59,136,56,136a8,8,0,0,1,0-16c15.59,0,15.71-5.9,16-20.16C72.28,86.43,72.73,64,104,64a8,8,0,0,1,0,16c-15.59,0-15.71,5.9-16,20.16-.17,8.31-.41,20.09-8,27.84C87.59,135.75,87.83,147.53,88,155.84ZM200,136c-15.59,0-15.71,5.9-16,20.16-.28,13.41-.73,35.84-32,35.84a8,8,0,0,1,0-16c15.59,0,15.71-5.9,16-20.16.17-8.31.41-20.09,8-27.84-7.6-7.75-7.84-19.53-8-27.84C167.71,85.9,167.59,80,152,80a8,8,0,0,1,0-16c31.27,0,31.72,22.43,32,35.84.29,14.26.41,20.16,16,20.16a8,8,0,0,1,0,16Z\"/>"},"calendar-blank":{"regular":"<path d=\"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z\"/>","bold":"<path d=\"M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z\"/>","fill":"<path d=\"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z\"/>"},"calendar-plus":{"regular":"<path d=\"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-48-56a8,8,0,0,1-8,8H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16A8,8,0,0,1,160,152Z\"/>","bold":"<path d=\"M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Zm112-52a12,12,0,0,1-12,12H140v12a12,12,0,0,1-24,0V164H104a12,12,0,0,1,0-24h12V128a12,12,0,0,1,24,0v12h12A12,12,0,0,1,164,152Z\"/>","fill":"<path d=\"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM152,160H136v16a8,8,0,0,1-16,0V160H104a8,8,0,0,1,0-16h16V128a8,8,0,0,1,16,0v16h16a8,8,0,0,1,0,16ZM48,80V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80Z\"/>"},"calendar-x":{"regular":"<path d=\"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-50.34-74.34L139.31,152l18.35,18.34a8,8,0,0,1-11.32,11.32L128,163.31l-18.34,18.35a8,8,0,0,1-11.32-11.32L116.69,152,98.34,133.66a8,8,0,0,1,11.32-11.32L128,140.69l18.34-18.35a8,8,0,0,1,11.32,11.32Z\"/>","bold":"<path d=\"M160.49,136.49,145,152l15.52,15.51a12,12,0,0,1-17,17L128,169l-15.51,15.52a12,12,0,0,1-17-17L111,152,95.51,136.49a12,12,0,1,1,17-17L128,135l15.51-15.52a12,12,0,1,1,17,17ZM228,48V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28H68V24a12,12,0,0,1,24,0v4h72V24a12,12,0,0,1,24,0v4h20A20,20,0,0,1,228,48ZM52,52V76H204V52H188a12,12,0,0,1-24,0H92a12,12,0,0,1-24,0ZM204,204V100H52V204Z\"/>","fill":"<path d=\"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM157.66,170.34a8,8,0,0,1-11.32,11.32L128,163.31l-18.34,18.35a8,8,0,0,1-11.32-11.32L116.69,152,98.34,133.66a8,8,0,0,1,11.32-11.32L128,140.69l18.34-18.35a8,8,0,0,1,11.32,11.32L139.31,152ZM208,80H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z\"/>"},"cards":{"regular":"<path d=\"M184,72H40A16,16,0,0,0,24,88V200a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V88A16,16,0,0,0,184,72Zm0,128H40V88H184V200ZM232,56V176a8,8,0,0,1-16,0V56H64a8,8,0,0,1,0-16H216A16,16,0,0,1,232,56Z\"/>","bold":"<path d=\"M180,72H36A20,20,0,0,0,16,92V204a20,20,0,0,0,20,20H180a20,20,0,0,0,20-20V92A20,20,0,0,0,180,72Zm-4,128H40V96H176ZM240,52V176a12,12,0,0,1-24,0V56H64a12,12,0,0,1,0-24H220A20,20,0,0,1,240,52Z\"/>","fill":"<path d=\"M200,88V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V88A16,16,0,0,1,40,72H184A16,16,0,0,1,200,88Zm16-48H64a8,8,0,0,0,0,16H216V176a8,8,0,0,0,16,0V56A16,16,0,0,0,216,40Z\"/>"},"caret-down":{"regular":"<path d=\"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z\"/>","bold":"<path d=\"M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z\"/>","fill":"<path d=\"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z\"/>"},"caret-left":{"regular":"<path d=\"M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z\"/>","bold":"<path d=\"M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z\"/>","fill":"<path d=\"M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z\"/>"},"caret-right":{"regular":"<path d=\"M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z\"/>","bold":"<path d=\"M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z\"/>","fill":"<path d=\"M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z\"/>"},"caret-up":{"regular":"<path d=\"M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z\"/>","bold":"<path d=\"M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z\"/>","fill":"<path d=\"M215.39,163.06A8,8,0,0,1,208,168H48a8,8,0,0,1-5.66-13.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,215.39,163.06Z\"/>"},"chart-bar":{"regular":"<path d=\"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z\"/>","bold":"<path d=\"M224,196h-4V40a12,12,0,0,0-12-12H152a12,12,0,0,0-12,12V76H96A12,12,0,0,0,84,88v36H48a12,12,0,0,0-12,12v60H32a12,12,0,0,0,0,24H224a12,12,0,0,0,0-24ZM164,52h32V196H164Zm-56,48h32v96H108ZM60,148H84v48H60Z\"/>","fill":"<path d=\"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z\"/>"},"chat-circle":{"regular":"<path d=\"M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z\"/>","bold":"<path d=\"M128,20A108,108,0,0,0,31.85,177.23L21,209.66A20,20,0,0,0,46.34,235l32.43-10.81A108,108,0,1,0,128,20Zm0,192a84,84,0,0,1-42.06-11.27,12,12,0,0,0-6-1.62,12.1,12.1,0,0,0-3.8.62l-29.79,9.93,9.93-29.79a12,12,0,0,0-1-9.81A84,84,0,1,1,128,212Z\"/>","fill":"<path d=\"M232,128A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Z\"/>"},"chat-text":{"regular":"<path d=\"M216,48H40A16,16,0,0,0,24,64V224a15.85,15.85,0,0,0,9.24,14.5A16.13,16.13,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM40,224h0ZM216,192H80a8,8,0,0,0-5.23,1.95L40,224V64H216ZM88,112a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H96A8,8,0,0,1,88,112Zm0,32a8,8,0,0,1,8-8h64a8,8,0,1,1,0,16H96A8,8,0,0,1,88,144Z\"/>","bold":"<path d=\"M216,44H40A20,20,0,0,0,20,64V224A19.82,19.82,0,0,0,31.56,242.1a20.14,20.14,0,0,0,8.49,1.9,19.91,19.91,0,0,0,12.82-4.72l.12-.11L84.47,212H216a20,20,0,0,0,20-20V64A20,20,0,0,0,216,44Zm-4,144H80a11.93,11.93,0,0,0-7.84,2.92L44,215.23V68H212ZM84,108A12,12,0,0,1,96,96h64a12,12,0,1,1,0,24H96A12,12,0,0,1,84,108Zm0,40a12,12,0,0,1,12-12h64a12,12,0,0,1,0,24H96A12,12,0,0,1,84,148Z\"/>","fill":"<path d=\"M216,48H40A16,16,0,0,0,24,64V224a15.84,15.84,0,0,0,9.25,14.5A16.05,16.05,0,0,0,40,240a15.89,15.89,0,0,0,10.25-3.78l.09-.07L83,208H216a16,16,0,0,0,16-16V64A16,16,0,0,0,216,48ZM160,152H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z\"/>"},"check":{"regular":"<path d=\"M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z\"/>","bold":"<path d=\"M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z\"/>"},"check-circle":{"regular":"<path d=\"M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z\"/>","bold":"<path d=\"M176.49,95.51a12,12,0,0,1,0,17l-56,56a12,12,0,0,1-17,0l-24-24a12,12,0,1,1,17-17L112,143l47.51-47.52A12,12,0,0,1,176.49,95.51ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z\"/>"},"check-square":{"regular":"<path d=\"M173.66,98.34a8,8,0,0,1,0,11.32l-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35A8,8,0,0,1,173.66,98.34ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM208,208V48H48V208H208Z\"/>","bold":"<path d=\"M79.51,144.49a12,12,0,1,1,17-17L112,143l47.51-47.52a12,12,0,0,1,17,17l-56,56a12,12,0,0,1-17,0ZM228,48V208a20,20,0,0,1-20,20H48a20,20,0,0,1-20-20V48A20,20,0,0,1,48,28H208A20,20,0,0,1,228,48Zm-24,4H52V204H204Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm-34.34,77.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z\"/>"},"clock":{"regular":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z\"/>","bold":"<path d=\"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z\"/>"},"clock-counter-clockwise":{"regular":"<path d=\"M136,80v43.47l36.12,21.67a8,8,0,0,1-8.24,13.72l-40-24A8,8,0,0,1,120,128V80a8,8,0,0,1,16,0Zm-8-48A95.44,95.44,0,0,0,60.08,60.15C52.81,67.51,46.35,74.59,40,82V64a8,8,0,0,0-16,0v40a8,8,0,0,0,8,8H72a8,8,0,0,0,0-16H49c7.15-8.42,14.27-16.35,22.39-24.57a80,80,0,1,1,1.66,114.75,8,8,0,1,0-11,11.64A96,96,0,1,0,128,32Z\"/>","bold":"<path d=\"M140,80v41.21l34.17,20.5a12,12,0,1,1-12.34,20.58l-40-24A12,12,0,0,1,116,128V80a12,12,0,0,1,24,0ZM128,28A99.38,99.38,0,0,0,57.24,57.34c-4.69,4.74-9,9.37-13.24,14V64a12,12,0,0,0-24,0v40a12,12,0,0,0,12,12H72a12,12,0,0,0,0-24H57.77C63,86,68.37,80.22,74.26,74.26a76,76,0,1,1,1.58,109,12,12,0,0,0-16.48,17.46A100,100,0,1,0,128,28Z\"/>","fill":"<path d=\"M224,128A96,96,0,0,1,62.11,197.82a8,8,0,1,1,11-11.64A80,80,0,1,0,71.43,71.43C67.9,75,64.58,78.51,61.35,82L77.66,98.34A8,8,0,0,1,72,112H32a8,8,0,0,1-8-8V64a8,8,0,0,1,13.66-5.66L50,70.7c3.22-3.49,6.54-7,10.06-10.55A96,96,0,0,1,224,128ZM128,72a8,8,0,0,0-8,8v48a8,8,0,0,0,3.88,6.86l40,24a8,8,0,1,0,8.24-13.72L136,123.47V80A8,8,0,0,0,128,72Z\"/>"},"columns":{"regular":"<path d=\"M104,32H64A16,16,0,0,0,48,48V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,104,32Zm0,176H64V48h40ZM192,32H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Zm0,176H152V48h40Z\"/>","bold":"<path d=\"M100,28H64A20,20,0,0,0,44,48V208a20,20,0,0,0,20,20h36a20,20,0,0,0,20-20V48A20,20,0,0,0,100,28ZM96,204H68V52H96ZM192,28H156a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h36a20,20,0,0,0,20-20V48A20,20,0,0,0,192,28Zm-4,176H160V52h28Z\"/>","fill":"<path d=\"M120,48V208a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V48A16,16,0,0,1,64,32h40A16,16,0,0,1,120,48Zm72-16H152a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,192,32Z\"/>"},"compass":{"regular":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM172.42,72.84l-64,32a8.05,8.05,0,0,0-3.58,3.58l-32,64A8,8,0,0,0,80,184a8.1,8.1,0,0,0,3.58-.84l64-32a8.05,8.05,0,0,0,3.58-3.58l32-64a8,8,0,0,0-10.74-10.74ZM138,138,97.89,158.11,118,118l40.15-20.07Z\"/>","bold":"<path d=\"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM163.27,77l-56,24a12,12,0,0,0-6.3,6.3l-24,56A12,12,0,0,0,92.73,179l56-24a12,12,0,0,0,6.3-6.3l24-56A12,12,0,0,0,163.27,77Zm-28.41,57.89-24,10.29,10.29-24,24-10.29Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm51.58,57.79-32,64a4.08,4.08,0,0,1-1.79,1.79l-64,32a4,4,0,0,1-5.37-5.37l32-64a4.08,4.08,0,0,1,1.79-1.79l64-32A4,4,0,0,1,179.58,81.79Z\"/>"},"copy":{"regular":"<path d=\"M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z\"/>","bold":"<path d=\"M216,28H88A12,12,0,0,0,76,40V76H40A12,12,0,0,0,28,88V216a12,12,0,0,0,12,12H168a12,12,0,0,0,12-12V180h36a12,12,0,0,0,12-12V40A12,12,0,0,0,216,28ZM156,204H52V100H156Zm48-48H180V88a12,12,0,0,0-12-12H100V52H204Z\"/>","fill":"<path d=\"M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32Zm-8,128H176V88a8,8,0,0,0-8-8H96V48H208Z\"/>"},"corners-in":{"regular":"<path d=\"M152,96V48a8,8,0,0,1,16,0V88h40a8,8,0,0,1,0,16H160A8,8,0,0,1,152,96ZM96,152H48a8,8,0,0,0,0,16H88v40a8,8,0,0,0,16,0V160A8,8,0,0,0,96,152Zm112,0H160a8,8,0,0,0-8,8v48a8,8,0,0,0,16,0V168h40a8,8,0,0,0,0-16ZM96,40a8,8,0,0,0-8,8V88H48a8,8,0,0,0,0,16H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z\"/>","bold":"<path d=\"M148,96V48a12,12,0,0,1,24,0V84h36a12,12,0,0,1,0,24H160A12,12,0,0,1,148,96ZM96,148H48a12,12,0,0,0,0,24H84v36a12,12,0,0,0,24,0V160A12,12,0,0,0,96,148Zm112,0H160a12,12,0,0,0-12,12v48a12,12,0,0,0,24,0V172h36a12,12,0,0,0,0-24ZM96,36A12,12,0,0,0,84,48V84H48a12,12,0,0,0,0,24H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Z\"/>","fill":"<path d=\"M152,96V48a8,8,0,0,1,13.66-5.66l48,48A8,8,0,0,1,208,104H160A8,8,0,0,1,152,96ZM96,152H48a8,8,0,0,0-5.66,13.66l48,48A8,8,0,0,0,104,208V160A8,8,0,0,0,96,152ZM99.06,40.61a8,8,0,0,0-8.72,1.73l-48,48A8,8,0,0,0,48,104H96a8,8,0,0,0,8-8V48A8,8,0,0,0,99.06,40.61ZM208,152H160a8,8,0,0,0-8,8v48a8,8,0,0,0,13.66,5.66l48-48A8,8,0,0,0,208,152Z\"/>"},"cube":{"regular":"<path d=\"M223.68,66.15,135.68,18h0a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,32h0l80.34,44L128,120,47.66,76ZM40,90l80,43.78v85.79L40,175.82Zm96,129.57V133.82L216,90v85.78Z\"/>","bold":"<path d=\"M225.6,62.64l-88-48.17a19.91,19.91,0,0,0-19.2,0l-88,48.17A20,20,0,0,0,20,80.19v95.62a20,20,0,0,0,10.4,17.55l88,48.17a19.89,19.89,0,0,0,19.2,0l88-48.17A20,20,0,0,0,236,175.81V80.19A20,20,0,0,0,225.6,62.64ZM128,36.57,200,76,128,115.4,56,76ZM44,96.79l72,39.4v76.67L44,173.44Zm96,116.07V136.19l72-39.4v76.65Z\"/>","fill":"<path d=\"M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z\"/>"},"cursor-click":{"regular":"<path d=\"M88,24V16a8,8,0,0,1,16,0v8a8,8,0,0,1-16,0ZM16,104h8a8,8,0,0,0,0-16H16a8,8,0,0,0,0,16ZM124.42,39.16a8,8,0,0,0,10.74-3.58l8-16a8,8,0,0,0-14.31-7.16l-8,16A8,8,0,0,0,124.42,39.16Zm-96,81.69-16,8a8,8,0,0,0,7.16,14.31l16-8a8,8,0,1,0-7.16-14.31ZM219.31,184a16,16,0,0,1,0,22.63l-12.68,12.68a16,16,0,0,1-22.63,0L132.7,168,115,214.09c0,.1-.08.21-.13.32a15.83,15.83,0,0,1-14.6,9.59l-.79,0a15.83,15.83,0,0,1-14.41-11L32.8,52.92A16,16,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.32.13L168,132.69ZM208,195.31,156.69,144h0a16,16,0,0,1,4.93-26l.32-.14,45.95-17.64L48,48l52.2,159.86,17.65-46c0-.11.08-.22.13-.33a16,16,0,0,1,11.69-9.34,16.72,16.72,0,0,1,3-.28,16,16,0,0,1,11.3,4.69L195.31,208Z\"/>","bold":"<path d=\"M224.15,179.17l-46.82-46.82,37.92-13.51c.26-.09.51-.19.76-.3a20,20,0,0,0-1.76-37.27L54.16,29A20,20,0,0,0,29,54.16L81.27,214.24A20,20,0,0,0,118.54,216c.11-.25.21-.5.3-.76l13.51-37.92,46.83,46.82a20,20,0,0,0,28.28,0l16.69-16.68A20,20,0,0,0,224.15,179.17Zm-30.83,25.17-48.48-48.48A20,20,0,0,0,130.7,150a20.47,20.47,0,0,0-3.73.35A20,20,0,0,0,112.35,162c-.11.25-.2.5-.3.76L100.4,195.5,54.29,54.29,195.5,100.4l-32.71,11.65c-.25.09-.51.19-.76.3a20,20,0,0,0-6.16,32.48h0l48.48,48.48ZM84,16V12a12,12,0,0,1,24,0v4a12,12,0,0,1-24,0ZM12,108a12,12,0,0,1,0-24h4a12,12,0,0,1,0,24ZM120.62,24.21l4-12a12,12,0,0,1,22.77,7.58l-4,12a12,12,0,0,1-22.77-7.58Zm-81.23,104a12,12,0,0,1-7.59,15.17l-12,4a12,12,0,1,1-7.59-22.76l12-4A12,12,0,0,1,39.39,128.21Z\"/>","fill":"<path d=\"M220.49,190.83a12,12,0,0,1,0,17L207.8,220.49a12,12,0,0,1-17,0l-56.56-56.57L115,214.09c0,.1-.08.21-.13.32a15.83,15.83,0,0,1-14.6,9.59l-.79,0a15.83,15.83,0,0,1-14.41-11L32.8,52.92A16,16,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.32.13-50.17,19.27ZM96,32a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0v8A8,8,0,0,0,96,32ZM16,104h8a8,8,0,0,0,0-16H16a8,8,0,0,0,0,16ZM124.42,39.16a8,8,0,0,0,10.74-3.58l8-16a8,8,0,0,0-14.31-7.16l-8,16A8,8,0,0,0,124.42,39.16Zm-96,81.69-16,8a8,8,0,0,0,7.16,14.31l16-8a8,8,0,1,0-7.16-14.31Z\"/>"},"dots-three":{"regular":"<path d=\"M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z\"/>","bold":"<path d=\"M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z\"/>","fill":"<path d=\"M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z\"/>"},"dots-three-vertical":{"regular":"<path d=\"M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128ZM128,72a12,12,0,1,0-12-12A12,12,0,0,0,128,72Zm0,112a12,12,0,1,0,12,12A12,12,0,0,0,128,184Z\"/>","bold":"<path d=\"M112,60a16,16,0,1,1,16,16A16,16,0,0,1,112,60Zm16,52a16,16,0,1,0,16,16A16,16,0,0,0,128,112Zm0,68a16,16,0,1,0,16,16A16,16,0,0,0,128,180Z\"/>","fill":"<path d=\"M160,16H96A16,16,0,0,0,80,32V224a16,16,0,0,0,16,16h64a16,16,0,0,0,16-16V32A16,16,0,0,0,160,16ZM128,208a12,12,0,1,1,12-12A12,12,0,0,1,128,208Zm0-68a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm0-68a12,12,0,1,1,12-12A12,12,0,0,1,128,72Z\"/>"},"download-simple":{"regular":"<path d=\"M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40a8,8,0,0,0-11.32-11.32L136,124.69V32a8,8,0,0,0-16,0v92.69L93.66,98.34a8,8,0,0,0-11.32,11.32Z\"/>","bold":"<path d=\"M228,144v64a12,12,0,0,1-12,12H40a12,12,0,0,1-12-12V144a12,12,0,0,1,24,0v52H204V144a12,12,0,0,1,24,0Zm-108.49,8.49a12,12,0,0,0,17,0l40-40a12,12,0,0,0-17-17L140,115V32a12,12,0,0,0-24,0v83L96.49,95.51a12,12,0,0,0-17,17Z\"/>","fill":"<path d=\"M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z\"/>"},"export":{"regular":"<path d=\"M216,112v96a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V112A16,16,0,0,1,56,96H80a8,8,0,0,1,0,16H56v96H200V112H176a8,8,0,0,1,0-16h24A16,16,0,0,1,216,112ZM93.66,69.66,120,43.31V136a8,8,0,0,0,16,0V43.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,69.66Z\"/>","bold":"<path d=\"M220,112v96a20,20,0,0,1-20,20H56a20,20,0,0,1-20-20V112A20,20,0,0,1,56,92H76a12,12,0,0,1,0,24H60v88H196V116H180a12,12,0,0,1,0-24h20A20,20,0,0,1,220,112ZM96.49,72.49,116,53v83a12,12,0,0,0,24,0V53l19.51,19.52a12,12,0,1,0,17-17l-40-40a12,12,0,0,0-17,0l-40,40a12,12,0,1,0,17,17Z\"/>","fill":"<path d=\"M216,112v96a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V112A16,16,0,0,1,56,96h64v48a8,8,0,0,0,16,0V96h64A16,16,0,0,1,216,112ZM136,43.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,69.66L120,43.31V96h16Z\"/>"},"eye":{"regular":"<path d=\"M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z\"/>","bold":"<path d=\"M251,123.13c-.37-.81-9.13-20.26-28.48-39.61C196.63,57.67,164,44,128,44S59.37,57.67,33.51,83.52C14.16,102.87,5.4,122.32,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212s68.63-13.66,94.48-39.51c19.36-19.35,28.12-38.79,28.49-39.61A12.08,12.08,0,0,0,251,123.13Zm-46.06,33C183.47,177.27,157.59,188,128,188s-55.47-10.73-76.91-31.88A130.36,130.36,0,0,1,29.52,128,130.45,130.45,0,0,1,51.09,99.89C72.54,78.73,98.41,68,128,68s55.46,10.73,76.91,31.89A130.36,130.36,0,0,1,226.48,128,130.45,130.45,0,0,1,204.91,156.12ZM128,84a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,84Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,148Z\"/>","fill":"<path d=\"M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z\"/>"},"eye-slash":{"regular":"<path d=\"M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.83l22,24.21a8,8,0,1,0,11.84-10.76Zm47.33,75.84,41.67,45.85a32,32,0,0,1-41.67-45.85ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75a48,48,0,0,0,63.66,70l14.73,16.2A112,112,0,0,1,128,192Zm6-95.43a8,8,0,0,1,3-15.72,48.16,48.16,0,0,1,38.77,42.64,8,8,0,0,1-7.22,8.71,6.39,6.39,0,0,1-.75,0,8,8,0,0,1-8-7.26A32.09,32.09,0,0,0,134,96.57Zm113.28,34.69c-.42.94-10.55,23.37-33.36,43.8a8,8,0,1,1-10.67-11.92A132.77,132.77,0,0,0,231.05,128a133.15,133.15,0,0,0-23.12-30.77C185.67,75.19,158.78,64,128,64a118.37,118.37,0,0,0-19.36,1.57A8,8,0,1,1,106,49.79,134,134,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.26Z\"/>","bold":"<path d=\"M56.88,31.93A12,12,0,1,0,39.12,48.07l16,17.65C20.67,88.66,5.72,121.58,5,123.13a12.08,12.08,0,0,0,0,9.75c.37.82,9.13,20.26,28.49,39.61C59.37,198.34,92,212,128,212a131.34,131.34,0,0,0,51-10l20.09,22.1a12,12,0,0,0,17.76-16.14ZM128,188c-29.59,0-55.47-10.73-76.91-31.88A130.69,130.69,0,0,1,29.52,128c5.27-9.31,18.79-29.9,42-44.29l90.09,99.11A109.33,109.33,0,0,1,128,188Zm123-55.12c-.36.81-9,20-28,39.16a12,12,0,1,1-17-16.9A130.48,130.48,0,0,0,226.48,128a130.36,130.36,0,0,0-21.57-28.12C183.46,78.73,157.59,68,128,68c-3.35,0-6.7.14-10,.42a12,12,0,1,1-2-23.91c3.93-.34,8-.51,12-.51,36,0,68.63,13.67,94.49,39.52,19.35,19.35,28.11,38.8,28.48,39.61A12.08,12.08,0,0,1,251,132.88Z\"/>","fill":"<path d=\"M96.68,57.87a4,4,0,0,1,2.08-6.6A130.13,130.13,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41a8,8,0,0,1,0,6.5c-.35.79-8.82,19.57-27.65,38.4q-4.28,4.26-8.79,8.07a4,4,0,0,1-5.55-.36ZM213.92,210.62a8,8,0,1,1-11.84,10.76L180,197.13A127.21,127.21,0,0,1,128,208c-34.88,0-66.57-13.26-91.66-38.34C17.51,150.83,9,132.05,8.69,131.26a8,8,0,0,1,0-6.5C9,124,17.51,105.18,36.34,86.35a135,135,0,0,1,25-19.78L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-65.49-48.25-52.69-58a40,40,0,0,0,52.69,58Z\"/>"},"file":{"regular":"<path d=\"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Z\"/>","bold":"<path d=\"M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Z\"/>","fill":"<path d=\"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM152,88V44l44,44Z\"/>"},"file-text":{"regular":"<path d=\"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z\"/>","bold":"<path d=\"M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z\"/>","fill":"<path d=\"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z\"/>"},"folder":{"regular":"<path d=\"M216,72H131.31L104,44.69A15.86,15.86,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.4,15.4,0,0,0,39.38,216H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40ZM216,200H40V88H216Z\"/>","bold":"<path d=\"M216,68H133.39l-26-29.29a20,20,0,0,0-15-6.71H40A20,20,0,0,0,20,52V200.62A19.41,19.41,0,0,0,39.38,220H216.89A19.13,19.13,0,0,0,236,200.89V88A20,20,0,0,0,216,68ZM44,56H90.61l10.67,12H44ZM212,196H44V92H212Z\"/>","fill":"<path d=\"M216,72H131.31L104,44.69A15.88,15.88,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.41,15.41,0,0,0,39.39,216h177.5A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40Z\"/>"},"folder-open":{"regular":"<path d=\"M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208h0a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Zm112,136H43.1l26.67-80H232Z\"/>","bold":"<path d=\"M248.23,112.31A20,20,0,0,0,232,104H220V88a20,20,0,0,0-20-20H132L105.34,48a20.12,20.12,0,0,0-12-4H40A20,20,0,0,0,20,64V208a12,12,0,0,0,12,12H211.1a12,12,0,0,0,11.33-8l28.49-81.47.06-.17A20,20,0,0,0,248.23,112.31ZM92,68l28.8,21.6A12,12,0,0,0,128,92h68v12H69.77a20,20,0,0,0-18.94,13.58L44,137.15V68ZM202.59,196H48.89l23.72-68H226.37Z\"/>","fill":"<path d=\"M245,110.64A16,16,0,0,0,232,104H216V88a16,16,0,0,0-16-16H130.67L102.94,51.2a16.14,16.14,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V208h0a8,8,0,0,0,8,8H211.1a8,8,0,0,0,7.59-5.47l28.49-85.47A16.05,16.05,0,0,0,245,110.64ZM93.34,64,123.2,86.4A8,8,0,0,0,128,88h72v16H69.77a16,16,0,0,0-15.18,10.94L40,158.7V64Z\"/>"},"funnel":{"regular":"<path d=\"M230.6,49.53A15.81,15.81,0,0,0,216,40H40A16,16,0,0,0,28.19,66.76l.08.09L96,139.17V216a16,16,0,0,0,24.87,13.32l32-21.34A16,16,0,0,0,160,194.66V139.17l67.74-72.32.08-.09A15.8,15.8,0,0,0,230.6,49.53ZM40,56h0Zm106.18,74.58A8,8,0,0,0,144,136v58.66L112,216V136a8,8,0,0,0-2.16-5.47L40,56H216Z\"/>","bold":"<path d=\"M234.29,47.91A20,20,0,0,0,216,36H40A20,20,0,0,0,25.2,69.45l.12.14L92,140.75V216a20,20,0,0,0,31.1,16.64l32-21.33A20,20,0,0,0,164,194.66V140.75l66.67-71.16.12-.14A20,20,0,0,0,234.29,47.91Zm-91,79.89A12,12,0,0,0,140,136v56.52l-24,16V136a12,12,0,0,0-3.25-8.2L49.23,60H206.77Z\"/>","fill":"<path d=\"M227.81,66.76l-.08.09L160,139.17v55.49A16,16,0,0,1,152.87,208l-32,21.34A16,16,0,0,1,96,216V139.17L28.27,66.85l-.08-.09A16,16,0,0,1,40,40H216a16,16,0,0,1,11.84,26.76Z\"/>"},"gear":{"regular":"<path d=\"M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z\"/>","bold":"<path d=\"M128,76a52,52,0,1,0,52,52A52.06,52.06,0,0,0,128,76Zm0,80a28,28,0,1,1,28-28A28,28,0,0,1,128,156Zm92-27.21v-1.58l14-17.51a12,12,0,0,0,2.23-10.59A111.75,111.75,0,0,0,225,71.89,12,12,0,0,0,215.89,66L193.61,63.5l-1.11-1.11L190,40.1A12,12,0,0,0,184.11,31a111.67,111.67,0,0,0-27.23-11.27A12,12,0,0,0,146.3,22L128.79,36h-1.58L109.7,22a12,12,0,0,0-10.59-2.23A111.75,111.75,0,0,0,71.89,31.05,12,12,0,0,0,66,40.11L63.5,62.39,62.39,63.5,40.1,66A12,12,0,0,0,31,71.89,111.67,111.67,0,0,0,19.77,99.12,12,12,0,0,0,22,109.7l14,17.51v1.58L22,146.3a12,12,0,0,0-2.23,10.59,111.75,111.75,0,0,0,11.29,27.22A12,12,0,0,0,40.11,190l22.28,2.48,1.11,1.11L66,215.9A12,12,0,0,0,71.89,225a111.67,111.67,0,0,0,27.23,11.27A12,12,0,0,0,109.7,234l17.51-14h1.58l17.51,14a12,12,0,0,0,10.59,2.23A111.75,111.75,0,0,0,184.11,225a12,12,0,0,0,5.91-9.06l2.48-22.28,1.11-1.11L215.9,190a12,12,0,0,0,9.06-5.91,111.67,111.67,0,0,0,11.27-27.23A12,12,0,0,0,234,146.3Zm-24.12-4.89a70.1,70.1,0,0,1,0,8.2,12,12,0,0,0,2.61,8.22l12.84,16.05A86.47,86.47,0,0,1,207,166.86l-20.43,2.27a12,12,0,0,0-7.65,4,69,69,0,0,1-5.8,5.8,12,12,0,0,0-4,7.65L166.86,207a86.47,86.47,0,0,1-10.49,4.35l-16.05-12.85a12,12,0,0,0-7.5-2.62c-.24,0-.48,0-.72,0a70.1,70.1,0,0,1-8.2,0,12.06,12.06,0,0,0-8.22,2.6L99.63,211.33A86.47,86.47,0,0,1,89.14,207l-2.27-20.43a12,12,0,0,0-4-7.65,69,69,0,0,1-5.8-5.8,12,12,0,0,0-7.65-4L49,166.86a86.47,86.47,0,0,1-4.35-10.49l12.84-16.05a12,12,0,0,0,2.61-8.22,70.1,70.1,0,0,1,0-8.2,12,12,0,0,0-2.61-8.22L44.67,99.63A86.47,86.47,0,0,1,49,89.14l20.43-2.27a12,12,0,0,0,7.65-4,69,69,0,0,1,5.8-5.8,12,12,0,0,0,4-7.65L89.14,49a86.47,86.47,0,0,1,10.49-4.35l16.05,12.85a12.06,12.06,0,0,0,8.22,2.6,70.1,70.1,0,0,1,8.2,0,12,12,0,0,0,8.22-2.6l16.05-12.85A86.47,86.47,0,0,1,166.86,49l2.27,20.43a12,12,0,0,0,4,7.65,69,69,0,0,1,5.8,5.8,12,12,0,0,0,7.65,4L207,89.14a86.47,86.47,0,0,1,4.35,10.49l-12.84,16.05A12,12,0,0,0,195.88,123.9Z\"/>","fill":"<path d=\"M216,130.16q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.6,107.6,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.29,107.29,0,0,0-26.25-10.86,8,8,0,0,0-7.06,1.48L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.6,107.6,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z\"/>"},"git-pull-request":{"regular":"<path d=\"M104,64A32,32,0,1,0,64,95v66a32,32,0,1,0,16,0V95A32.06,32.06,0,0,0,104,64ZM56,64A16,16,0,1,1,72,80,16,16,0,0,1,56,64ZM88,192a16,16,0,1,1-16-16A16,16,0,0,1,88,192Zm120-31V110.63a23.85,23.85,0,0,0-7-17L163.31,56H192a8,8,0,0,0,0-16H144a8,8,0,0,0-8,8V96a8,8,0,0,0,16,0V67.31L189.66,105a8,8,0,0,1,2.34,5.66V161a32,32,0,1,0,16,0Zm-8,47a16,16,0,1,1,16-16A16,16,0,0,1,200,208Z\"/>","bold":"<path d=\"M108,64A36,36,0,1,0,60,97.94v60.12a36,36,0,1,0,24,0V97.94A36.07,36.07,0,0,0,108,64ZM72,52A12,12,0,1,1,60,64,12,12,0,0,1,72,52Zm0,152a12,12,0,1,1,12-12A12,12,0,0,1,72,204Zm140-45.94V110.63a27.81,27.81,0,0,0-8.2-19.8L173,60h19a12,12,0,0,0,0-24H144a12,12,0,0,0-12,12V96a12,12,0,0,0,24,0V77l30.83,30.83a4,4,0,0,1,1.17,2.83v47.43a36,36,0,1,0,24,0ZM200,204a12,12,0,1,1,12-12A12,12,0,0,1,200,204Z\"/>","fill":"<path d=\"M104,64A32,32,0,1,0,64,95v66a32,32,0,1,0,16,0V95A32.06,32.06,0,0,0,104,64ZM88,192a16,16,0,1,1-16-16A16,16,0,0,1,88,192Zm144,0a32,32,0,1,1-40-31V110.63a8,8,0,0,0-2.34-5.66L152,67.31V96a8,8,0,0,1-16,0V48a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H163.31L201,93.66a23.85,23.85,0,0,1,7,17V161A32.06,32.06,0,0,1,232,192Z\"/>"},"github-logo":{"regular":"<path d=\"M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z\"/>","bold":"<path d=\"M212.62,75.17A63.7,63.7,0,0,0,206.39,26,12,12,0,0,0,196,20a63.71,63.71,0,0,0-50,24H126A63.71,63.71,0,0,0,76,20a12,12,0,0,0-10.39,6,63.7,63.7,0,0,0-6.23,49.17A61.5,61.5,0,0,0,52,104v8a60.1,60.1,0,0,0,45.76,58.28A43.66,43.66,0,0,0,92,192v4H76a20,20,0,0,1-20-20,44.05,44.05,0,0,0-44-44,12,12,0,0,0,0,24,20,20,0,0,1,20,20,44.05,44.05,0,0,0,44,44H92v12a12,12,0,0,0,24,0V192a20,20,0,0,1,40,0v40a12,12,0,0,0,24,0V192a43.66,43.66,0,0,0-5.76-21.72A60.1,60.1,0,0,0,220,112v-8A61.5,61.5,0,0,0,212.62,75.17ZM196,112a36,36,0,0,1-36,36H112a36,36,0,0,1-36-36v-8a37.87,37.87,0,0,1,6.13-20.12,11.65,11.65,0,0,0,1.58-11.49,39.9,39.9,0,0,1-.4-27.72,39.87,39.87,0,0,1,26.41,17.8A12,12,0,0,0,119.82,68h32.35a12,12,0,0,0,10.11-5.53,39.84,39.84,0,0,1,26.41-17.8,39.9,39.9,0,0,1-.4,27.72,12,12,0,0,0,1.61,11.53A37.85,37.85,0,0,1,196,104Z\"/>","fill":"<path d=\"M216,104v8a56.06,56.06,0,0,1-48.44,55.47A39.8,39.8,0,0,1,176,192v40a8,8,0,0,1-8,8H104a8,8,0,0,1-8-8V216H72a40,40,0,0,1-40-40A24,24,0,0,0,8,152a8,8,0,0,1,0-16,40,40,0,0,1,40,40,24,24,0,0,0,24,24H96v-8a39.8,39.8,0,0,1,8.44-24.53A56.06,56.06,0,0,1,56,112v-8a58.14,58.14,0,0,1,7.69-28.32A59.78,59.78,0,0,1,69.07,28,8,8,0,0,1,76,24a59.75,59.75,0,0,1,48,24h24a59.75,59.75,0,0,1,48-24,8,8,0,0,1,6.93,4,59.74,59.74,0,0,1,5.37,47.68A58,58,0,0,1,216,104Z\"/>"},"globe-hemisphere-east":{"regular":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,16a87.5,87.5,0,0,1,48,14.28V74L153.83,99.74,122.36,104l-.31-.22L102.38,90.92A16,16,0,0,0,79.87,95.1L58.93,126.4a16,16,0,0,0-2.7,8.81L56,171.44l-3.27,2.15A88,88,0,0,1,128,40ZM62.29,186.47l2.52-1.65A16,16,0,0,0,72,171.53l.21-36.23L93.17,104a3.62,3.62,0,0,0,.32.22l19.67,12.87a15.94,15.94,0,0,0,11.35,2.77L156,115.59a16,16,0,0,0,10-5.41l22.17-25.76A16,16,0,0,0,192,74V67.67A87.87,87.87,0,0,1,211.77,155l-16.14-14.76a16,16,0,0,0-16.93-3l-30.46,12.65a16.08,16.08,0,0,0-9.68,12.45l-2.39,16.19a16,16,0,0,0,11.77,17.81L169.4,202l2.36,2.37A87.88,87.88,0,0,1,62.29,186.47ZM185,195l-4.3-4.31a16,16,0,0,0-7.26-4.18L152,180.85l2.39-16.19L184.84,152,205,170.48A88.43,88.43,0,0,1,185,195Z\"/>","bold":"<path d=\"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,24a83.57,83.57,0,0,1,44,12.48v16L151.79,96l-28.47,3.85L104.62,87.6a20,20,0,0,0-28.07,5.28l-20.94,31.3a19.89,19.89,0,0,0-3.38,11l-.16,28.69A84,84,0,0,1,128,44ZM68.41,187.14A20,20,0,0,0,76,171.55l.2-35,18.07-27,16.62,10.88a19.92,19.92,0,0,0,14.14,3.42l31.47-4.26A20,20,0,0,0,169,112.79L191.16,87a20.15,20.15,0,0,0,4.39-8.9,83.78,83.78,0,0,1,14.12,69.48l-11.34-10.37a20.08,20.08,0,0,0-21.17-3.71l-30.45,12.66a20.1,20.1,0,0,0-12.11,15.55l-2.39,16.2a20,20,0,0,0,14.71,22.26l16,4.18a83.78,83.78,0,0,1-94.47-17.24Zm116.77,2.32-1.63-1.63a20.05,20.05,0,0,0-9.08-5.22l-18-4.72L158,167.48l26-10.81L200,171.26A84.84,84.84,0,0,1,185.18,189.46Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM62.29,186.47l2.52-1.65A16,16,0,0,0,72,171.53l.21-36.23L93.17,104a3.62,3.62,0,0,0,.32.22l19.67,12.87a15.94,15.94,0,0,0,11.35,2.77L156,115.59a16,16,0,0,0,10-5.41l22.17-25.76A16,16,0,0,0,192,74V67.67A87.87,87.87,0,0,1,211.77,155l-16.14-14.76a16,16,0,0,0-16.93-3l-30.46,12.65a16.08,16.08,0,0,0-9.68,12.45l-2.39,16.19a16,16,0,0,0,11.77,17.81L169.4,202l2.36,2.37A87.88,87.88,0,0,1,62.29,186.47Z\"/>"},"globe-simple":{"regular":"<path d=\"M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm87.62,96H175.79C174,83.49,159.94,57.67,148.41,42.4A88.19,88.19,0,0,1,215.63,120ZM96.23,136h63.54c-2.31,41.61-22.23,67.11-31.77,77C118.45,203.1,98.54,177.6,96.23,136Zm0-16C98.54,78.39,118.46,52.89,128,43c9.55,9.93,29.46,35.43,31.77,77Zm11.36-77.6C96.06,57.67,82,83.49,80.21,120H40.37A88.19,88.19,0,0,1,107.59,42.4ZM40.37,136H80.21c1.82,36.51,15.85,62.33,27.38,77.6A88.19,88.19,0,0,1,40.37,136Zm108,77.6c11.53-15.27,25.56-41.09,27.38-77.6h39.84A88.19,88.19,0,0,1,148.41,213.6Z\"/>","bold":"<path d=\"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm83.13,96H179.56a144.3,144.3,0,0,0-21.35-66.36A84.22,84.22,0,0,1,211.13,116ZM128,207c-9.36-10.81-24.46-33.13-27.45-67h54.94a119.74,119.74,0,0,1-17.11,52.77A108.61,108.61,0,0,1,128,207Zm-27.45-91a119.74,119.74,0,0,1,17.11-52.77A108.61,108.61,0,0,1,128,49c9.36,10.81,24.46,33.13,27.45,67ZM97.79,49.64A144.3,144.3,0,0,0,76.44,116H44.87A84.22,84.22,0,0,1,97.79,49.64ZM44.87,140H76.44a144.3,144.3,0,0,0,21.35,66.36A84.22,84.22,0,0,1,44.87,140Zm113.34,66.36A144.3,144.3,0,0,0,179.56,140h31.57A84.22,84.22,0,0,1,158.21,206.36Z\"/>","fill":"<path d=\"M128,24h0A104,104,0,1,0,232,128,104.12,104.12,0,0,0,128,24Zm87.62,96H175.79C174,83.49,159.94,57.67,148.41,42.4A88.19,88.19,0,0,1,215.63,120ZM96.23,136h63.54c-2.31,41.61-22.23,67.11-31.77,77C118.45,203.1,98.54,177.6,96.23,136Zm0-16C98.54,78.39,118.46,52.89,128,43c9.55,9.93,29.46,35.43,31.77,77Zm52.18,93.6c11.53-15.27,25.56-41.09,27.38-77.6h39.84A88.19,88.19,0,0,1,148.41,213.6Z\"/>"},"heart":{"regular":"<path d=\"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z\"/>","bold":"<path d=\"M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z\"/>","fill":"<path d=\"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z\"/>"},"house":{"regular":"<path d=\"M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z\"/>","bold":"<path d=\"M222.14,105.85l-80-80a20,20,0,0,0-28.28,0l-80,80A19.86,19.86,0,0,0,28,120v96a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V164h24v52a12,12,0,0,0,12,12h64a12,12,0,0,0,12-12V120A19.86,19.86,0,0,0,222.14,105.85ZM204,204H164V152a12,12,0,0,0-12-12H104a12,12,0,0,0-12,12v52H52V121.65l76-76,76,76Z\"/>","fill":"<path d=\"M224,120v96a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V164a4,4,0,0,0-4-4H108a4,4,0,0,0-4,4v52a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V120a16,16,0,0,1,4.69-11.31l80-80a16,16,0,0,1,22.62,0l80,80A16,16,0,0,1,224,120Z\"/>"},"image":{"regular":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V158.75l-26.07-26.06a16,16,0,0,0-22.63,0l-20,20-44-44a16,16,0,0,0-22.62,0L40,149.37V56ZM40,172l52-52,80,80H40Zm176,28H194.63l-36-36,20-20L216,181.38V200ZM144,100a12,12,0,1,1,12,12A12,12,0,0,1,144,100Z\"/>","bold":"<path d=\"M144,96a16,16,0,1,1,16,16A16,16,0,0,1,144,96Zm92-40V200a20,20,0,0,1-20,20H40a20,20,0,0,1-20-20V56A20,20,0,0,1,40,36H216A20,20,0,0,1,236,56ZM44,60v79.72l33.86-33.86a20,20,0,0,1,28.28,0L147.31,147l17.18-17.17a20,20,0,0,1,28.28,0L212,149.09V60Zm0,136H162.34L92,125.66l-48,48Zm168,0V183l-33.37-33.37L164.28,164l32,32Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM156,88a12,12,0,1,1-12,12A12,12,0,0,1,156,88Zm60,112H40V160.69l46.34-46.35a8,8,0,0,1,11.32,0h0L165,181.66a8,8,0,0,0,11.32-11.32l-17.66-17.65L173,138.34a8,8,0,0,1,11.31,0L216,170.07V200Z\"/>"},"info":{"regular":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z\"/>","bold":"<path d=\"M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-4,48a12,12,0,1,1-12,12A12,12,0,0,1,124,72Zm12,112a16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40a8,8,0,0,1,0,16Z\"/>"},"layout":{"regular":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,16V96H40V56ZM40,112H96v88H40Zm176,88H112V112H216v88Z\"/>","bold":"<path d=\"M216,36H40A20,20,0,0,0,20,56V200a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A20,20,0,0,0,216,36Zm-4,24V92H44V60ZM44,116H92v80H44Zm72,80V116h96v80Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM40,56H216V96H40ZM216,200H112V112H216v88Z\"/>"},"link-simple":{"regular":"<path d=\"M165.66,90.34a8,8,0,0,1,0,11.32l-64,64a8,8,0,0,1-11.32-11.32l64-64A8,8,0,0,1,165.66,90.34ZM215.6,40.4a56,56,0,0,0-79.2,0L106.34,70.45a8,8,0,0,0,11.32,11.32l30.06-30a40,40,0,0,1,56.57,56.56l-30.07,30.06a8,8,0,0,0,11.31,11.32L215.6,119.6a56,56,0,0,0,0-79.2ZM138.34,174.22l-30.06,30.06a40,40,0,1,1-56.56-56.57l30.05-30.05a8,8,0,0,0-11.32-11.32L40.4,136.4a56,56,0,0,0,79.2,79.2l30.06-30.07a8,8,0,0,0-11.32-11.31Z\"/>","bold":"<path d=\"M87.5,151.52l64-64a12,12,0,0,1,17,17l-64,64a12,12,0,0,1-17-17Zm131-114a60.08,60.08,0,0,0-84.87,0L103.51,67.61a12,12,0,0,0,17,17l30.07-30.06a36,36,0,0,1,50.93,50.92L171.4,135.52a12,12,0,1,0,17,17l30.08-30.06A60.09,60.09,0,0,0,218.45,37.55ZM135.52,171.4l-30.07,30.08a36,36,0,0,1-50.92-50.93l30.06-30.07a12,12,0,0,0-17-17L37.55,133.58a60,60,0,0,0,84.88,84.87l30.06-30.07a12,12,0,0,0-17-17Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM144.56,173.66l-21.45,21.45a44,44,0,0,1-62.22-62.22l21.45-21.46a8,8,0,0,1,11.32,11.31L72.2,144.2a28,28,0,0,0,39.6,39.6l21.45-21.46a8,8,0,0,1,11.31,11.32Zm-34.9-16a8,8,0,0,1-11.32-11.32l48-48a8,8,0,0,1,11.32,11.32Zm85.45-34.55-21.45,21.45a8,8,0,0,1-11.32-11.31L183.8,111.8a28,28,0,0,0-39.6-39.6L122.74,93.66a8,8,0,0,1-11.31-11.32l21.46-21.45a44,44,0,0,1,62.22,62.22Z\"/>"},"list":{"regular":"<path d=\"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z\"/>","bold":"<path d=\"M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128ZM40,76H216a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24ZM216,180H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-48H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z\"/>"},"list-bullets":{"regular":"<path d=\"M80,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H88A8,8,0,0,1,80,64Zm136,56H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,64H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16ZM44,52A12,12,0,1,0,56,64,12,12,0,0,0,44,52Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,116Zm0,64a12,12,0,1,0,12,12A12,12,0,0,0,44,180Z\"/>","bold":"<path d=\"M76,64A12,12,0,0,1,88,52H216a12,12,0,0,1,0,24H88A12,12,0,0,1,76,64Zm140,52H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm0,64H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24ZM44,112a16,16,0,1,0,16,16A16,16,0,0,0,44,112Zm0-64A16,16,0,1,0,60,64,16,16,0,0,0,44,48Zm0,128a16,16,0,1,0,16,16A16,16,0,0,0,44,176Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM68,188a12,12,0,1,1,12-12A12,12,0,0,1,68,188Zm0-48a12,12,0,1,1,12-12A12,12,0,0,1,68,140Zm0-48A12,12,0,1,1,80,80,12,12,0,0,1,68,92Zm124,92H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Zm0-48H104a8,8,0,0,1,0-16h88a8,8,0,0,1,0,16Z\"/>"},"lock-simple":{"regular":"<path d=\"M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z\"/>","bold":"<path d=\"M208,76H180V56A52,52,0,0,0,76,56V76H48A20,20,0,0,0,28,96V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V96A20,20,0,0,0,208,76ZM100,56a28,28,0,0,1,56,0V76H100ZM204,204H52V100H204Z\"/>","fill":"<path d=\"M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96Z\"/>"},"magnifying-glass":{"regular":"<path d=\"M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z\"/>","bold":"<path d=\"M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z\"/>","fill":"<path d=\"M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z\"/>"},"magnifying-glass-minus":{"regular":"<path d=\"M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z\"/>","bold":"<path d=\"M156,112a12,12,0,0,1-12,12H80a12,12,0,0,1,0-24h64A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z\"/>","fill":"<path d=\"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H80a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z\"/>"},"magnifying-glass-plus":{"regular":"<path d=\"M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z\"/>","bold":"<path d=\"M156,112a12,12,0,0,1-12,12H124v20a12,12,0,0,1-24,0V124H80a12,12,0,0,1,0-24h20V80a12,12,0,0,1,24,0v20h20A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z\"/>","fill":"<path d=\"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24a8,8,0,0,1,0,16Z\"/>"},"map-pin":{"regular":"<path d=\"M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z\"/>","bold":"<path d=\"M128,60a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,60Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,124Zm0-112a92.1,92.1,0,0,0-92,92c0,77.36,81.64,135.4,85.12,137.83a12,12,0,0,0,13.76,0,259,259,0,0,0,42.18-39C205.15,170.57,220,136.37,220,104A92.1,92.1,0,0,0,128,12Zm31.3,174.71A249.35,249.35,0,0,1,128,216.89a249.35,249.35,0,0,1-31.3-30.18C80,167.37,60,137.31,60,104a68,68,0,0,1,136,0C196,137.31,176,167.37,159.3,186.71Z\"/>","fill":"<path d=\"M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z\"/>"},"minus":{"regular":"<path d=\"M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z\"/>","bold":"<path d=\"M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H72a8,8,0,0,1,0-16H184a8,8,0,0,1,0,16Z\"/>"},"moon":{"regular":"<path d=\"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z\"/>","bold":"<path d=\"M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z\"/>","fill":"<path d=\"M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z\"/>"},"palette":{"regular":"<path d=\"M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89Zm13,93.71A15.89,15.89,0,0,1,198.21,160H152a32,32,0,0,0-32,32,16,16,0,0,1-21.31,15.07C62.49,194.3,40,164,40,128a88,88,0,0,1,87.09-88h.9a88.35,88.35,0,0,1,88,87.25A88.86,88.86,0,0,1,213.81,147.6ZM140,76a12,12,0,1,1-12-12A12,12,0,0,1,140,76ZM96,100A12,12,0,1,1,84,88,12,12,0,0,1,96,100Zm0,56a12,12,0,1,1-12-12A12,12,0,0,1,96,156Zm88-56a12,12,0,1,1-12-12A12,12,0,0,1,184,100Z\"/>","bold":"<path d=\"M203.57,51A107.9,107.9,0,0,0,20,128c0,44.72,27.6,82.25,72,97.94A36,36,0,0,0,140,192a12,12,0,0,1,12-12h46.21a35.79,35.79,0,0,0,35.1-28A108.6,108.6,0,0,0,236,127.09,107.23,107.23,0,0,0,203.57,51Zm6.34,95.67a11.91,11.91,0,0,1-11.7,9.3H152a36,36,0,0,0-36,36,12,12,0,0,1-16,11.3c-16.65-5.88-30.65-15.76-40.48-28.56A76,76,0,0,1,44,128a84,84,0,0,1,83.13-84H128a84.35,84.35,0,0,1,84,83.29A84.72,84.72,0,0,1,209.91,146.71ZM144,76a16,16,0,1,1-16-16A16,16,0,0,1,144,76Zm-44,24A16,16,0,1,1,84,84,16,16,0,0,1,100,100Zm0,56a16,16,0,1,1-16-16A16,16,0,0,1,100,156Zm88-56a16,16,0,1,1-16-16A16,16,0,0,1,188,100Z\"/>","fill":"<path d=\"M200.77,53.89A103.27,103.27,0,0,0,128,24h-1.07A104,104,0,0,0,24,128c0,43,26.58,79.06,69.36,94.17A32,32,0,0,0,136,192a16,16,0,0,1,16-16h46.21a31.81,31.81,0,0,0,31.2-24.88,104.43,104.43,0,0,0,2.59-24A103.28,103.28,0,0,0,200.77,53.89ZM84,168a12,12,0,1,1,12-12A12,12,0,0,1,84,168Zm0-56a12,12,0,1,1,12-12A12,12,0,0,1,84,112Zm44-24a12,12,0,1,1,12-12A12,12,0,0,1,128,88Zm44,24a12,12,0,1,1,12-12A12,12,0,0,1,172,112Z\"/>"},"paperclip":{"regular":"<path d=\"M209.66,122.34a8,8,0,0,1,0,11.32l-82.05,82a56,56,0,0,1-79.2-79.21L147.67,35.73a40,40,0,1,1,56.61,56.55L105,193A24,24,0,1,1,71,159L154.3,74.38A8,8,0,1,1,165.7,85.6L82.39,170.31a8,8,0,1,0,11.27,11.36L192.93,81A24,24,0,1,0,159,47L59.76,147.68a40,40,0,1,0,56.53,56.62l82.06-82A8,8,0,0,1,209.66,122.34Z\"/>","bold":"<path d=\"M212.48,136.49l-82.06,82a60,60,0,0,1-84.85-84.88l98.16-97.89a40,40,0,0,1,56.56,56.59l-.17.16-95.8,92.22a12,12,0,1,1-16.64-17.3l95.71-92.12a16,16,0,0,0-22.7-22.56L62.53,150.57a36,36,0,0,0,50.93,50.91l82.06-82a12,12,0,0,1,17,17Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,50.34a8,8,0,0,0-11.32,0L87.09,143A24,24,0,1,0,121,177l49.32-50.32a8,8,0,1,1,11.42,11.2l-49.37,50.38a40,40,0,1,1-56.62-56.51L143,63.09A24,24,0,1,1,177,97L109.71,165.6a8,8,0,1,1-11.42-11.2L165.6,85.71a8,8,0,0,0,.06-11.37Z\"/>"},"pause":{"regular":"<path d=\"M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z\"/>","bold":"<path d=\"M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z\"/>","fill":"<path d=\"M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z\"/>"},"pencil-simple":{"regular":"<path d=\"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z\"/>","bold":"<path d=\"M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z\"/>","fill":"<path d=\"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z\"/>"},"person-arms-spread":{"regular":"<path d=\"M160,40a32,32,0,1,0-32,32A32,32,0,0,0,160,40ZM128,56a16,16,0,1,1,16-16A16,16,0,0,1,128,56ZM231.5,87.71A19.62,19.62,0,0,0,212,72H44a20,20,0,0,0-8.38,38.16l.13,0,50.75,22.35-21,79.72A20,20,0,0,0,102,228.8l26-44.87,26,44.87a20,20,0,0,0,36.4-16.52l-21-79.72,50.75-22.35.13,0A19.64,19.64,0,0,0,231.5,87.71Zm-17.8,7.9-56.93,25.06a8,8,0,0,0-4.51,9.36L175.13,217a7,7,0,0,0,.49,1.35,4,4,0,0,1-5,5.45,4,4,0,0,1-2.25-2.07,6.31,6.31,0,0,0-.34-.63L134.92,164a8,8,0,0,0-13.84,0L88,221.05a6.31,6.31,0,0,0-.34.63,4,4,0,0,1-2.25,2.07,4,4,0,0,1-5-5.45,7,7,0,0,0,.49-1.35L103.74,130a8,8,0,0,0-4.51-9.36L42.3,95.61A4,4,0,0,1,44,88H212a4,4,0,0,1,1.73,7.61Z\"/>","bold":"<path d=\"M235.4,86.85A23.55,23.55,0,0,0,212,68H150.59a36,36,0,1,0-45.18,0H44A24,24,0,0,0,34,113.79l.19.09,47.63,21L61.76,211a24,24,0,0,0,12.11,30.74A23.77,23.77,0,0,0,84,244a24,24,0,0,0,21.52-13.29L128,191.91l22.51,38.8A24,24,0,0,0,194.24,211l-20-76.15,47.63-21,.19-.09A23.55,23.55,0,0,0,235.4,86.85ZM128,28a12,12,0,1,1-12,12A12,12,0,0,1,128,28Zm27.16,89a12,12,0,0,0-6.77,14L171.26,218a11.87,11.87,0,0,0,.73,2c-.15-.32-.32-.64-.5-.95L138.38,162a12,12,0,0,0-20.76,0L84.51,219.05c-.18.31-.35.63-.5.95a11.87,11.87,0,0,0,.73-2l22.87-86.92a12,12,0,0,0-6.77-14L44,92H212Z\"/>","fill":"<path d=\"M100,36a28,28,0,1,1,28,28A28,28,0,0,1,100,36ZM227.6,92.57A15.7,15.7,0,0,0,212,80H44a16,16,0,0,0-6.7,30.53l.06,0,53.89,23.73-21.92,83.3a16,16,0,0,0,7.9,20.91A15.83,15.83,0,0,0,84,240a16,16,0,0,0,14.44-9.06L128,180l29.58,51a16,16,0,0,0,29.07-13.35l-21.92-83.3,54-23.76A15.7,15.7,0,0,0,227.6,92.57Z\"/>"},"play":{"regular":"<path d=\"M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z\"/>","bold":"<path d=\"M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z\"/>","fill":"<path d=\"M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z\"/>"},"plus":{"regular":"<path d=\"M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z\"/>","bold":"<path d=\"M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z\"/>"},"puzzle-piece":{"regular":"<path d=\"M220.27,158.54a8,8,0,0,0-7.7-.46,20,20,0,1,1,0-36.16A8,8,0,0,0,224,114.69V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36.11,36.11,0,0,0-11.36-26.24,36,36,0,0,0-60.55,23.62,36.56,36.56,0,0,0,.14,6.62H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36.12,36.12,0,0,0-26.24,11.36,35.7,35.7,0,0,0-9.69,27,36.08,36.08,0,0,0,33.31,33.6,35.68,35.68,0,0,0,6.62-.14V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V165.31A8,8,0,0,0,220.27,158.54ZM208,208H64V165.31a8,8,0,0,0-11.43-7.23,20,20,0,1,1,0-36.16A8,8,0,0,0,64,114.69V72h46.69a8,8,0,0,0,7.23-11.43,20,20,0,1,1,36.16,0A8,8,0,0,0,161.31,72H208v32.23a35.68,35.68,0,0,0-6.62-.14A36,36,0,0,0,204,176a35.36,35.36,0,0,0,4-.22Z\"/>","bold":"<path d=\"M222.41,155.16a12,12,0,0,0-11.56-.69A16,16,0,0,1,188,139,16.2,16.2,0,0,1,202.8,124a15.83,15.83,0,0,1,8,1.5A12,12,0,0,0,228,114.7V72a20,20,0,0,0-20-20H176a40.15,40.15,0,0,0-12.62-29.16,39.67,39.67,0,0,0-29.94-10.76,40.08,40.08,0,0,0-37.34,37C96,50.07,96,51,96,52H64A20,20,0,0,0,44,72v28a40.15,40.15,0,0,0-29.16,12.62A40,40,0,0,0,41.1,179.9a28.3,28.3,0,0,0,2.9.1v28a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V165.31A12,12,0,0,0,222.41,155.16ZM204,204H68V165.31a12,12,0,0,0-17.15-10.84A15.9,15.9,0,0,1,42.8,156,16.2,16.2,0,0,1,28,141.06a16,16,0,0,1,22.82-15.52A12,12,0,0,0,68,114.7V76h42.7a12,12,0,0,0,10.83-17.15A15.9,15.9,0,0,1,120,50.8,16.19,16.19,0,0,1,134.94,36a16,16,0,0,1,15.53,22.81A12,12,0,0,0,161.31,76H204v24c-1,0-1.93,0-2.9.11A40,40,0,0,0,204,180h0Z\"/>","fill":"<path d=\"M165.78,224H208a16,16,0,0,0,16-16V170.35A8,8,0,0,0,212.94,163a23.37,23.37,0,0,1-8.94,1.77c-13.23,0-24-11.1-24-24.73s10.77-24.73,24-24.73a23.37,23.37,0,0,1,8.94,1.77A8,8,0,0,0,224,109.65V72a16,16,0,0,0-16-16H171.78a35.36,35.36,0,0,0,.22-4,36,36,0,0,0-72,0,35.36,35.36,0,0,0,.22,4H64A16,16,0,0,0,48,72v32.22a35.36,35.36,0,0,0-4-.22,36,36,0,0,0,0,72,35.36,35.36,0,0,0,4-.22V208a16,16,0,0,0,16,16h42.22\"/>"},"question":{"regular":"<path d=\"M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z\"/>","bold":"<path d=\"M144,180a16,16,0,1,1-16-16A16,16,0,0,1,144,180Zm92-52A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128ZM128,64c-24.26,0-44,17.94-44,40v4a12,12,0,0,0,24,0v-4c0-8.82,9-16,20-16s20,7.18,20,16-9,16-20,16a12,12,0,0,0-12,12v8a12,12,0,0,0,23.73,2.56C158.31,137.88,172,122.37,172,104,172,81.94,152.26,64,128,64Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,168a12,12,0,1,1,12-12A12,12,0,0,1,128,192Zm8-48.72V144a8,8,0,0,1-16,0v-8a8,8,0,0,1,8-8c13.23,0,24-9,24-20s-10.77-20-24-20-24,9-24,20v4a8,8,0,0,1-16,0v-4c0-19.85,17.94-36,40-36s40,16.15,40,36C168,125.38,154.24,139.93,136,143.28Z\"/>"},"quotes":{"regular":"<path d=\"M100,56H40A16,16,0,0,0,24,72v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,100,56Zm0,80H40V72h60ZM216,56H156a16,16,0,0,0-16,16v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,216,56Zm0,80H156V72h60Z\"/>","bold":"<path d=\"M100,52H40A20,20,0,0,0,20,72v64a20,20,0,0,0,20,20H96v4a28,28,0,0,1-28,28,12,12,0,0,0,0,24,52.06,52.06,0,0,0,52-52V72A20,20,0,0,0,100,52Zm-4,80H44V76H96ZM216,52H156a20,20,0,0,0-20,20v64a20,20,0,0,0,20,20h56v4a28,28,0,0,1-28,28,12,12,0,0,0,0,24,52.06,52.06,0,0,0,52-52V72A20,20,0,0,0,216,52Zm-4,80H160V76h52Z\"/>","fill":"<path d=\"M116,72v88a48.05,48.05,0,0,1-48,48,8,8,0,0,1,0-16,32,32,0,0,0,32-32v-8H40a16,16,0,0,1-16-16V72A16,16,0,0,1,40,56h60A16,16,0,0,1,116,72ZM216,56H156a16,16,0,0,0-16,16v64a16,16,0,0,0,16,16h60v8a32,32,0,0,1-32,32,8,8,0,0,0,0,16,48.05,48.05,0,0,0,48-48V72A16,16,0,0,0,216,56Z\"/>"},"receipt":{"regular":"<path d=\"M72,104a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,104Zm8,40h96a8,8,0,0,0,0-16H80a8,8,0,0,0,0,16ZM232,56V208a8,8,0,0,1-11.58,7.15L192,200.94l-28.42,14.21a8,8,0,0,1-7.16,0L128,200.94,99.58,215.15a8,8,0,0,1-7.16,0L64,200.94,35.58,215.15A8,8,0,0,1,24,208V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Zm-16,0H40V195.06l20.42-10.22a8,8,0,0,1,7.16,0L96,199.06l28.42-14.22a8,8,0,0,1,7.16,0L160,199.06l28.42-14.22a8,8,0,0,1,7.16,0L216,195.06Z\"/>","bold":"<path d=\"M68,100A12,12,0,0,1,80,88h96a12,12,0,0,1,0,24H80A12,12,0,0,1,68,100Zm12,52h96a12,12,0,0,0,0-24H80a12,12,0,0,0,0,24ZM236,56V208a12,12,0,0,1-17.37,10.73L192,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L128,205.42l-26.63,13.31a12,12,0,0,1-10.74,0L64,205.42,37.37,218.73A12,12,0,0,1,20,208V56A20,20,0,0,1,40,36H216A20,20,0,0,1,236,56Zm-24,4H44V188.58l14.63-7.31a12,12,0,0,1,10.74,0L96,194.58l26.63-13.31a12,12,0,0,1,10.74,0L160,194.58l26.63-13.31a12,12,0,0,1,10.74,0L212,188.58Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z\"/>"},"rocket-launch":{"regular":"<path d=\"M223.85,47.12a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.41,27.07L132.69,64H74.36A15.91,15.91,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A15.91,15.91,0,0,0,192,181.64V123.31l4.77-4.77C223.45,91.86,224.6,59.71,223.85,47.12ZM74.36,80h42.33L77.16,119.52,40,114.34Zm74.41-9.45a76.65,76.65,0,0,1,59.11-22.47,76.46,76.46,0,0,1-22.42,59.16L128,164.68,91.32,128ZM176,181.64,141.67,216l-5.19-37.17L176,139.31Zm-74.16,9.5C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Z\"/>","bold":"<path d=\"M227.85,46.89a20,20,0,0,0-18.74-18.74c-13.13-.77-46.65.42-74.48,28.24L131,60H74.36a19.83,19.83,0,0,0-14.14,5.86L25.87,100.19a20,20,0,0,0,11.35,33.95l37.14,5.18,42.32,42.32,5.19,37.18A19.88,19.88,0,0,0,135.34,235a20.13,20.13,0,0,0,6.37,1,19.9,19.9,0,0,0,14.1-5.87l34.34-34.35A19.85,19.85,0,0,0,196,181.64V125l3.6-3.59C227.43,93.54,228.62,60,227.85,46.89ZM76,84h31L75.75,115.28l-27.23-3.8ZM151.6,73.37A72.27,72.27,0,0,1,204,52a72.17,72.17,0,0,1-21.38,52.41L128,159,97,128ZM172,180l-27.49,27.49-3.8-27.23L172,149Zm-72,22c-8.71,11.85-26.19,26-60,26a12,12,0,0,1-12-12c0-33.84,14.12-51.32,26-60A12,12,0,1,1,68.18,175.3C62.3,179.63,55.51,187.8,53,203c15.21-2.51,23.37-9.3,27.7-15.18A12,12,0,1,1,100,202Z\"/>","fill":"<path d=\"M101.85,191.14C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Zm122-144a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.4,27.07h0L88,108.7A8,8,0,0,1,76.67,97.39l26.56-26.57A4,4,0,0,0,100.41,64H74.35A15.9,15.9,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A16,16,0,0,0,192,181.65V155.59a4,4,0,0,0-6.83-2.82l-26.57,26.56a8,8,0,0,1-11.71-.42,8.2,8.2,0,0,1,.6-11.1l49.27-49.27h0C223.45,91.86,224.6,59.71,223.85,47.12Z\"/>"},"ruler":{"regular":"<path d=\"M235.32,73.37,182.63,20.69a16,16,0,0,0-22.63,0L20.68,160a16,16,0,0,0,0,22.63l52.69,52.68a16,16,0,0,0,22.63,0L235.32,96A16,16,0,0,0,235.32,73.37ZM84.68,224,32,171.31l32-32,26.34,26.35a8,8,0,0,0,11.32-11.32L75.31,128,96,107.31l26.34,26.35a8,8,0,0,0,11.32-11.32L107.31,96,128,75.31l26.34,26.35a8,8,0,0,0,11.32-11.32L139.31,64l32-32L224,84.69Z\"/>","bold":"<path d=\"M238.15,70.54,185.46,17.86a20,20,0,0,0-28.29,0L17.85,157.17a20,20,0,0,0,0,28.29l52.69,52.68a20,20,0,0,0,28.29,0L238.15,98.83A20,20,0,0,0,238.15,70.54ZM84.68,218.34l-47-47L64,145l23.52,23.52a12,12,0,0,0,17-17L81,128l15-15,23.51,23.52a12,12,0,0,0,17-17L113,96l15-15,23.52,23.52a12,12,0,0,0,17-17L145,64l26.35-26.34,47,47Z\"/>","fill":"<path d=\"M235.32,96,96,235.31a16,16,0,0,1-22.63,0L20.68,182.63a16,16,0,0,1,0-22.63l29.17-29.17a4,4,0,0,1,5.66,0l34.83,34.83a8,8,0,0,0,11.71-.43,8.18,8.18,0,0,0-.6-11.09L66.82,119.51a4,4,0,0,1,0-5.65l15-15a4,4,0,0,1,5.66,0l34.83,34.83a8,8,0,0,0,11.71-.43,8.18,8.18,0,0,0-.6-11.09L98.83,87.51a4,4,0,0,1,0-5.65l15-15a4,4,0,0,1,5.65,0l34.83,34.83a8,8,0,0,0,11.72-.43,8.18,8.18,0,0,0-.61-11.09L130.83,55.51a4,4,0,0,1,0-5.65L160,20.69a16,16,0,0,1,22.63,0l52.69,52.68A16,16,0,0,1,235.32,96Z\"/>"},"shapes":{"regular":"<path d=\"M71.59,61.47a8,8,0,0,0-15.18,0l-40,120A8,8,0,0,0,24,192h80a8,8,0,0,0,7.59-10.53ZM35.1,176,64,89.3,92.9,176ZM208,76a52,52,0,1,0-52,52A52.06,52.06,0,0,0,208,76Zm-88,0a36,36,0,1,1,36,36A36,36,0,0,1,120,76Zm104,68H136a8,8,0,0,0-8,8v56a8,8,0,0,0,8,8h88a8,8,0,0,0,8-8V152A8,8,0,0,0,224,144Zm-8,56H144V160h72Z\"/>","bold":"<path d=\"M71.49,60.55a12,12,0,0,0-23,0l-36,120A12,12,0,0,0,24,196H96a12,12,0,0,0,11.49-15.45ZM40.13,172,60,105.76,79.87,172ZM212,74a54,54,0,1,0-54,54A54.06,54.06,0,0,0,212,74Zm-84,0a30,30,0,1,1,30,30A30,30,0,0,1,128,74Zm96,70H136a12,12,0,0,0-12,12v52a12,12,0,0,0,12,12h88a12,12,0,0,0,12-12V156A12,12,0,0,0,224,144Zm-12,52H148V168h64Z\"/>","fill":"<path d=\"M111.59,181.47A8,8,0,0,1,104,192H24a8,8,0,0,1-7.59-10.53l40-120a8,8,0,0,1,15.18,0ZM208,76a52,52,0,1,0-52,52A52.06,52.06,0,0,0,208,76Zm16,68H136a8,8,0,0,0-8,8v56a8,8,0,0,0,8,8h88a8,8,0,0,0,8-8V152A8,8,0,0,0,224,144Z\"/>"},"shield-check":{"regular":"<path d=\"M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z\"/>","bold":"<path d=\"M208,36H48A20,20,0,0,0,28,56v56c0,54.29,26.32,87.22,48.4,105.29,23.71,19.39,47.44,26,48.44,26.29a12.1,12.1,0,0,0,6.32,0c1-.28,24.73-6.9,48.44-26.29,22.08-18.07,48.4-51,48.4-105.29V56A20,20,0,0,0,208,36Zm-4,76c0,35.71-13.09,64.69-38.91,86.15A126.28,126.28,0,0,1,128,219.38a126.14,126.14,0,0,1-37.09-21.23C65.09,176.69,52,147.71,52,112V60H204ZM79.51,144.49a12,12,0,1,1,17-17L112,143l47.51-47.52a12,12,0,0,1,17,17l-56,56a12,12,0,0,1-17,0Z\"/>","fill":"<path d=\"M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z\"/>"},"shopping-bag":{"regular":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z\"/>","bold":"<path d=\"M216,36H40A20,20,0,0,0,20,56V200a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A20,20,0,0,0,216,36Zm-4,160H44V60H212ZM76,88a12,12,0,0,1,24,0,28,28,0,0,0,56,0,12,12,0,0,1,24,0A52,52,0,0,1,76,88Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-88,96A48.05,48.05,0,0,1,80,88a8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0A48.05,48.05,0,0,1,128,136Z\"/>"},"shopping-cart":{"regular":"<path d=\"M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Zm4-74.57A8,8,0,0,1,196.1,136H77.22L65.59,72H214.41Z\"/>","bold":"<path d=\"M233.21,56.31A12,12,0,0,0,224,52H66L60.53,21.85A12,12,0,0,0,48.73,12H24a12,12,0,0,0,0,24H38.71L63.62,173a28,28,0,0,0,4.07,10.21A32,32,0,1,0,123,196h34a32,32,0,1,0,31-24H91.17a4,4,0,0,1-3.93-3.28L84.92,156H196.1a28,28,0,0,0,27.55-23l12.16-66.86A12,12,0,0,0,233.21,56.31ZM100,204a8,8,0,1,1-8-8A8,8,0,0,1,100,204Zm88,8a8,8,0,1,1,8-8A8,8,0,0,1,188,212Zm12-83.28A4,4,0,0,1,196.1,132H80.56L70.38,76H209.62Z\"/>","fill":"<path d=\"M230.14,58.87A8,8,0,0,0,224,56H62.68L56.6,22.57A8,8,0,0,0,48.73,16H24a8,8,0,0,0,0,16h18L67.56,172.29a24,24,0,0,0,5.33,11.27,28,28,0,1,0,44.4,8.44h45.42A27.75,27.75,0,0,0,160,204a28,28,0,1,0,28-28H91.17a8,8,0,0,1-7.87-6.57L80.13,152h116a24,24,0,0,0,23.61-19.71l12.16-66.86A8,8,0,0,0,230.14,58.87ZM104,204a12,12,0,1,1-12-12A12,12,0,0,1,104,204Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,200,204Z\"/>"},"sidebar-simple":{"regular":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM40,56H80V200H40ZM216,200H96V56H216V200Z\"/>","bold":"<path d=\"M216,36H40A20,20,0,0,0,20,56V200a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A20,20,0,0,0,216,36ZM44,60H76V196H44ZM212,196H100V60H212Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H88V56H216V200Z\"/>"},"sign-out":{"regular":"<path d=\"M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z\"/>","bold":"<path d=\"M124,216a12,12,0,0,1-12,12H48a12,12,0,0,1-12-12V40A12,12,0,0,1,48,28h64a12,12,0,0,1,0,24H60V204h52A12,12,0,0,1,124,216Zm108.49-96.49-40-40a12,12,0,0,0-17,17L195,116H112a12,12,0,0,0,0,24h83l-19.52,19.51a12,12,0,0,0,17,17l40-40A12,12,0,0,0,232.49,119.51Z\"/>","fill":"<path d=\"M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40A8,8,0,0,0,176,88v32H112a8,8,0,0,0,0,16h64v32a8,8,0,0,0,13.66,5.66l40-40A8,8,0,0,0,229.66,122.34Z\"/>"},"signpost":{"regular":"<path d=\"M246,106.65,212.33,69.3A16,16,0,0,0,200.44,64H136V32a8,8,0,0,0-16,0V64H40A16,16,0,0,0,24,80v64a16,16,0,0,0,16,16h80v64a8,8,0,0,0,16,0V160h64.44a16,16,0,0,0,11.89-5.3L246,117.35A8,8,0,0,0,246,106.65ZM200.44,144H40V80H200.44l28.8,32Z\"/>","bold":"<path d=\"M248.92,104,215.3,66.62A20,20,0,0,0,200.44,60H140V32a12,12,0,0,0-24,0V60H40A20,20,0,0,0,20,80v64a20,20,0,0,0,20,20h76v60a12,12,0,0,0,24,0V164h60.44a20,20,0,0,0,14.86-6.62L248.92,120A12,12,0,0,0,248.92,104Zm-50.26,36H44V84H198.66l25.2,28Z\"/>","fill":"<path d=\"M246,117.35,212.33,154.7a16,16,0,0,1-11.89,5.3H136v64a8,8,0,0,1-16,0V160H40a16,16,0,0,1-16-16V80A16,16,0,0,1,40,64h80V32a8,8,0,0,1,16,0V64h64.44a16,16,0,0,1,11.89,5.3L246,106.65A8,8,0,0,1,246,117.35Z\"/>"},"sort-ascending":{"regular":"<path d=\"M128,128a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16h72A8,8,0,0,1,128,128ZM48,72H184a8,8,0,0,0,0-16H48a8,8,0,0,0,0,16Zm56,112H48a8,8,0,0,0,0,16h56a8,8,0,0,0,0-16Zm125.66-21.66a8,8,0,0,0-11.32,0L192,188.69V112a8,8,0,0,0-16,0v76.69l-26.34-26.35a8,8,0,0,0-11.32,11.32l40,40a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,229.66,162.34Z\"/>","bold":"<path d=\"M128,128a12,12,0,0,1-12,12H48a12,12,0,0,1,0-24h68A12,12,0,0,1,128,128ZM48,76H180a12,12,0,0,0,0-24H48a12,12,0,0,0,0,24Zm52,104H48a12,12,0,0,0,0,24h52a12,12,0,0,0,0-24Zm132.49-20.49a12,12,0,0,0-17,0L196,179V112a12,12,0,0,0-24,0v67l-19.51-19.52a12,12,0,0,0-17,17l40,40a12,12,0,0,0,17,0l40-40A12,12,0,0,0,232.49,159.51Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,72h96a8,8,0,0,1,0,16H72a8,8,0,0,1,0-16Zm40,112H72a8,8,0,0,1,0-16h40a8,8,0,0,1,0,16Zm8-48H72a8,8,0,0,1,0-16h48a8,8,0,0,1,0,16Zm77.66,29.66-24,24a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L160,164.69V120a8,8,0,0,1,16,0v44.69l10.34-10.35a8,8,0,0,1,11.32,11.32Z\"/>"},"sparkle":{"regular":"<path d=\"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z\"/>","bold":"<path d=\"M199,125.31l-49.88-18.39L130.69,57a19.92,19.92,0,0,0-37.38,0L74.92,106.92,25,125.31a19.92,19.92,0,0,0,0,37.38l49.88,18.39L93.31,231a19.92,19.92,0,0,0,37.38,0l18.39-49.88L199,162.69a19.92,19.92,0,0,0,0-37.38Zm-63.38,35.16a12,12,0,0,0-7.11,7.11L112,212.28l-16.47-44.7a12,12,0,0,0-7.11-7.11L43.72,144l44.7-16.47a12,12,0,0,0,7.11-7.11L112,75.72l16.47,44.7a12,12,0,0,0,7.11,7.11L180.28,144ZM140,40a12,12,0,0,1,12-12h12V16a12,12,0,0,1,24,0V28h12a12,12,0,0,1,0,24H188V64a12,12,0,0,1-24,0V52H152A12,12,0,0,1,140,40ZM252,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,252,88Z\"/>","fill":"<path d=\"M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z\"/>"},"squares-four":{"regular":"<path d=\"M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z\"/>","bold":"<path d=\"M100,36H56A20,20,0,0,0,36,56v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V56A20,20,0,0,0,100,36ZM96,96H60V60H96ZM200,36H156a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V56A20,20,0,0,0,200,36Zm-4,60H160V60h36Zm-96,40H56a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V156A20,20,0,0,0,100,136Zm-4,60H60V160H96Zm104-60H156a20,20,0,0,0-20,20v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V156A20,20,0,0,0,200,136Zm-4,60H160V160h36Z\"/>","fill":"<path d=\"M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z\"/>"},"stack":{"regular":"<path d=\"M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z\"/>","bold":"<path d=\"M234.36,170A12,12,0,0,1,230,186.37l-96,56a12,12,0,0,1-12.1,0l-96-56a12,12,0,0,1,12.09-20.74l90,52.48L218,165.63A12,12,0,0,1,234.36,170ZM218,117.63,128,170.11,38.05,117.63A12,12,0,0,0,26,138.37l96,56a12,12,0,0,0,12.1,0l96-56A12,12,0,0,0,218,117.63ZM20,80a12,12,0,0,1,6-10.37l96-56a12.06,12.06,0,0,1,12.1,0l96,56a12,12,0,0,1,0,20.74l-96,56a12,12,0,0,1-12.1,0l-96-56A12,12,0,0,1,20,80Zm35.82,0L128,122.11,200.18,80,128,37.89Z\"/>","fill":"<path d=\"M220,169.09l-92,53.65L36,169.09A8,8,0,0,0,28,182.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,169.09Z\"/><path d=\"M220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09Z\"/><path d=\"M28,86.91l96,56a8,8,0,0,0,8.06,0l96-56a8,8,0,0,0,0-13.82l-96-56a8,8,0,0,0-8.06,0l-96,56a8,8,0,0,0,0,13.82Z\"/>"},"star":{"regular":"<path d=\"M239.18,97.26A16.38,16.38,0,0,0,224.92,86l-59-4.76L143.14,26.15a16.36,16.36,0,0,0-30.27,0L90.11,81.23,31.08,86a16.46,16.46,0,0,0-9.37,28.86l45,38.83L53,211.75a16.38,16.38,0,0,0,24.5,17.82L128,198.49l50.53,31.08A16.4,16.4,0,0,0,203,211.75l-13.76-58.07,45-38.83A16.43,16.43,0,0,0,239.18,97.26Zm-15.34,5.47-48.7,42a8,8,0,0,0-2.56,7.91l14.88,62.8a.37.37,0,0,1-.17.48c-.18.14-.23.11-.38,0l-54.72-33.65a8,8,0,0,0-8.38,0L69.09,215.94c-.15.09-.19.12-.38,0a.37.37,0,0,1-.17-.48l14.88-62.8a8,8,0,0,0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16A8,8,0,0,0,103,91.86l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153,91.86a8,8,0,0,0,6.75,4.92l63.92,5.16c.15,0,.24,0,.33.29S224,102.63,223.84,102.73Z\"/>","bold":"<path d=\"M243,96a20.33,20.33,0,0,0-17.74-14l-56.59-4.57L146.83,24.62a20.36,20.36,0,0,0-37.66,0L87.35,77.44,30.76,82A20.45,20.45,0,0,0,19.1,117.88l43.18,37.24-13.2,55.7A20.37,20.37,0,0,0,79.57,233L128,203.19,176.43,233a20.39,20.39,0,0,0,30.49-22.15l-13.2-55.7,43.18-37.24A20.43,20.43,0,0,0,243,96ZM172.53,141.7a12,12,0,0,0-3.84,11.86L181.58,208l-47.29-29.08a12,12,0,0,0-12.58,0L74.42,208l12.89-54.4a12,12,0,0,0-3.84-11.86L41.2,105.24l55.4-4.47a12,12,0,0,0,10.13-7.38L128,41.89l21.27,51.5a12,12,0,0,0,10.13,7.38l55.4,4.47Z\"/>","fill":"<path d=\"M234.29,114.85l-45,38.83L203,211.75a16.4,16.4,0,0,1-24.5,17.82L128,198.49,77.47,229.57A16.4,16.4,0,0,1,53,211.75l13.76-58.07-45-38.83A16.46,16.46,0,0,1,31.08,86l59-4.76,22.76-55.08a16.36,16.36,0,0,1,30.27,0l22.75,55.08,59,4.76a16.46,16.46,0,0,1,9.37,28.86Z\"/>"},"storefront":{"regular":"<path d=\"M232,96a7.89,7.89,0,0,0-.3-2.2L217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.8A7.89,7.89,0,0,0,24,96h0v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96ZM54,48H202l11.42,40H42.61Zm50,56h48v8a24,24,0,0,1-48,0Zm-16,0v8a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8ZM200,208H56V151.2a40.57,40.57,0,0,0,8,.8,40,40,0,0,0,32-16,40,40,0,0,0,64,0,40,40,0,0,0,32,16,40.57,40.57,0,0,0,8-.8Zm4.93-75.8a8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48v8A24,24,0,0,1,204.93,132.2Z\"/>","bold":"<path d=\"M236,96a12,12,0,0,0-.44-3.3L221.2,42.51A20.08,20.08,0,0,0,202,28H54A20.08,20.08,0,0,0,34.8,42.51L20.46,92.7A12,12,0,0,0,20,96h0v16a43.94,43.94,0,0,0,16,33.92V216a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V145.92A43.94,43.94,0,0,0,236,112V96ZM57.05,52H199l9.14,32H47.91Zm91,56v4a20,20,0,0,1-40,0v-4ZM53,128.71A20,20,0,0,1,44,112v-4H84v4a20,20,0,0,1-20,20,19.76,19.76,0,0,1-9.07-2.2A11.54,11.54,0,0,0,53,128.71ZM196,204H60V155.81c1.32.12,2.65.19,4,.19a43.86,43.86,0,0,0,32-13.85,43.89,43.89,0,0,0,64,0A43.86,43.86,0,0,0,192,156c1.35,0,2.68-.07,4-.19Zm16-92a20,20,0,0,1-9,16.71,11.66,11.66,0,0,0-1.88,1.09A20,20,0,0,1,172,112v-4h40Z\"/>","fill":"<path d=\"M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z\"/>"},"sun":{"regular":"<path d=\"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z\"/>","bold":"<path d=\"M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z\"/>","fill":"<path d=\"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z\"/>"},"swatches":{"regular":"<path d=\"M88,180a12,12,0,1,1-12-12A12,12,0,0,1,88,180Zm152-23.81V208a16,16,0,0,1-16,16H76a46.36,46.36,0,0,1-7.94-.68,44,44,0,0,1-35.43-50.95l25-143.13a15.94,15.94,0,0,1,18.47-13L130.84,26a16,16,0,0,1,12.92,18.52l-12.08,69L199.49,89a16,16,0,0,1,20.45,9.52L239,150.69A18.35,18.35,0,0,1,240,156.19ZM103,184.87,128,41.74,73.46,32l-25,143.1A28,28,0,0,0,70.9,207.57,27.29,27.29,0,0,0,91.46,203,27.84,27.84,0,0,0,103,184.87ZM116.78,195,224,156.11,204.92,104,128.5,131.7l-9.78,55.92A44.63,44.63,0,0,1,116.78,195ZM224,173.12,127.74,208H224Z\"/>","bold":"<path d=\"M242.79,149.32,223.7,97.11A20,20,0,0,0,198.12,85.2l-61.31,22.22L147.7,45.18A20,20,0,0,0,131.55,22L76.87,12.31A19.94,19.94,0,0,0,53.76,28.55l-25,143.13A48,48,0,0,0,67.4,227.26a51.19,51.19,0,0,0,8.7.74H224a20,20,0,0,0,20-20V156.19A21.74,21.74,0,0,0,242.79,149.32ZM99,184.18a23.84,23.84,0,0,1-9.86,15.56,23.28,23.28,0,0,1-17.56,3.89,24,24,0,0,1-19.23-27.82L76.71,36.66,123.37,45,99,184.18Zm23.64,4.13,9.39-53.64,70.49-25.54,16.3,44.59-96.23,34.87C122.62,188.5,122.65,188.41,122.66,188.31ZM220,204H150.52L220,178.82ZM89.22,174.07l-1.4,8A12,12,0,0,1,76,192a12.35,12.35,0,0,1-2.08-.18,12,12,0,0,1-9.75-13.89l1.4-8a12,12,0,0,1,23.64,4.14Z\"/>","fill":"<path d=\"M240,155.91a16,16,0,0,0-1-5.22L219.94,98.48A16,16,0,0,0,199.49,89l-67.81,24.57,12.08-69A16,16,0,0,0,130.84,26L76.17,16.25a15.94,15.94,0,0,0-18.47,13l-25,143.12A43.82,43.82,0,0,0,75.78,224H224a16,16,0,0,0,16-16ZM76,196a16,16,0,1,1,16-16A16,16,0,0,1,76,196Zm42.72-8.38,9.78-55.92L204.92,104,224,156.11,116.78,195A44.89,44.89,0,0,0,118.72,187.62ZM224,208H127.74L224,173.11Z\"/>"},"table":{"regular":"<path d=\"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM216,64V96H40V64ZM40,160H80v32H40Zm176,32H96V160H216v32Z\"/>","bold":"<path d=\"M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM44,116H76v24H44Zm56,0H212v24H100ZM212,68V92H44V68ZM44,164H76v24H44Zm56,24V164H212v24Z\"/>","fill":"<path d=\"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM40,112H80v32H40Zm56,0H216v32H96ZM40,160H80v32H40Zm176,32H96V160H216v32Z\"/>"},"text-aa":{"regular":"<path d=\"M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z\"/>","bold":"<path d=\"M90.86,50.89a12,12,0,0,0-21.72,0l-64,136a12,12,0,0,0,21.71,10.22L42.44,164h75.12l15.58,33.11a12,12,0,0,0,21.72-10.22ZM53.74,140,80,84.18,106.27,140ZM200,84c-13.85,0-24.77,3.86-32.45,11.48a12,12,0,1,0,16.9,17c3-3,8.26-4.52,15.55-4.52,11,0,20,7.18,20,16v4.39A47.28,47.28,0,0,0,200,124c-24.26,0-44,17.94-44,40s19.74,40,44,40a47.18,47.18,0,0,0,22-5.38A12,12,0,0,0,244,192V124C244,101.94,224.26,84,200,84Zm0,96c-11,0-20-7.18-20-16s9-16,20-16,20,7.18,20,16S211,180,200,180Z\"/>","fill":"<path d=\"M200,156c0,6.5-7.33,12-16,12s-16-5.5-16-12,7.33-12,16-12S200,149.5,200,156ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM143.37,172.88l-44-104a8,8,0,0,0-14.74,0l-44,104a8,8,0,0,0,14.74,6.24L66.84,152h50.32l11.47,27.12a8,8,0,0,0,14.74-6.24ZM216,124c0-15.44-14.36-28-32-28a34.86,34.86,0,0,0-20.78,6.68,8,8,0,0,0,9.56,12.83A18.84,18.84,0,0,1,184,112c8.56,0,15.8,5.36,16,11.76v8A35.24,35.24,0,0,0,184,128c-17.64,0-32,12.56-32,28s14.36,28,32,28a35.13,35.13,0,0,0,16.93-4.26A8,8,0,0,0,216,176ZM73.61,136h36.78L92,92.53Z\"/>"},"text-align-center":{"regular":"<path d=\"M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM64,96a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Zm152,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-24,40H64a8,8,0,0,0,0,16H192a8,8,0,0,0,0-16Z\"/>","bold":"<path d=\"M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64ZM64,92a12,12,0,0,0,0,24H192a12,12,0,0,0,0-24Zm152,40H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm-24,40H64a12,12,0,0,0,0,24H192a12,12,0,0,0,0-24Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM176,184H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm16-32H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16ZM72,112a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H80A8,8,0,0,1,72,112ZM192,88H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z\"/>"},"text-align-left":{"regular":"<path d=\"M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64Zm8,48H168a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16Zm176,24H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm-48,40H40a8,8,0,0,0,0,16H168a8,8,0,0,0,0-16Z\"/>","bold":"<path d=\"M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64Zm12,52H168a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24Zm176,16H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm-48,40H40a12,12,0,0,0,0,24H168a12,12,0,0,0,0-24Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM160,184H64a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm32-32H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16ZM56,112a8,8,0,0,1,8-8h96a8,8,0,0,1,0,16H64A8,8,0,0,1,56,112ZM192,88H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z\"/>"},"text-align-right":{"regular":"<path d=\"M32,64a8,8,0,0,1,8-8H216a8,8,0,0,1,0,16H40A8,8,0,0,1,32,64ZM216,96H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Zm0,40H88a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z\"/>","bold":"<path d=\"M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64ZM216,92H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm0,40H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm0,40H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM192,184H96a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H64a8,8,0,0,1,0-16H192a8,8,0,0,1,0,16Z\"/>"},"text-b":{"regular":"<path d=\"M178.48,115.7A44,44,0,0,0,148,40H80a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8h80a48,48,0,0,0,18.48-92.3ZM88,56h60a28,28,0,0,1,0,56H88Zm72,136H88V128h72a32,32,0,0,1,0,64Z\"/>","bold":"<path d=\"M185.08,114.46A48,48,0,0,0,148,36H80A12,12,0,0,0,68,48V200a12,12,0,0,0,12,12h80a52,52,0,0,0,25.08-97.54ZM92,60h56a24,24,0,0,1,0,48H92Zm68,128H92V132h68a28,28,0,0,1,0,56Z\"/>","fill":"<path d=\"M168,156a20,20,0,0,1-20,20H96V136h52A20,20,0,0,1,168,156ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM184,156a36,36,0,0,0-18-31.15A36,36,0,0,0,140,64H88a8,8,0,0,0-8,8V184a8,8,0,0,0,8,8h60A36,36,0,0,0,184,156Zm-24-56a20,20,0,0,0-20-20H96v40h44A20,20,0,0,0,160,100Z\"/>"},"text-italic":{"regular":"<path d=\"M200,56a8,8,0,0,1-8,8H157.77L115.1,192H144a8,8,0,0,1,0,16H64a8,8,0,0,1,0-16H98.23L140.9,64H112a8,8,0,0,1,0-16h80A8,8,0,0,1,200,56Z\"/>","bold":"<path d=\"M204,56a12,12,0,0,1-12,12H160.65l-40,120H144a12,12,0,0,1,0,24H64a12,12,0,0,1,0-24H95.35l40-120H112a12,12,0,0,1,0-24h80A12,12,0,0,1,204,56Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM176,80H153.64l-34.29,96H136a8,8,0,0,1,0,16H80a8,8,0,0,1,0-16h22.36l34.29-96H120a8,8,0,0,1,0-16h56a8,8,0,0,1,0,16Z\"/>"},"text-underline":{"regular":"<path d=\"M200,224a8,8,0,0,1-8,8H64a8,8,0,0,1,0-16H192A8,8,0,0,1,200,224Zm-72-24a64.07,64.07,0,0,0,64-64V56a8,8,0,0,0-16,0v80a48,48,0,0,1-96,0V56a8,8,0,0,0-16,0v80A64.07,64.07,0,0,0,128,200Z\"/>","bold":"<path d=\"M204,224a12,12,0,0,1-12,12H64a12,12,0,0,1,0-24H192A12,12,0,0,1,204,224Zm-76-28a68.07,68.07,0,0,0,68-68V56a12,12,0,0,0-24,0v72a44,44,0,0,1-88,0V56a12,12,0,0,0-24,0v72A68.07,68.07,0,0,0,128,196Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM80,72a8,8,0,0,1,16,0v48a32,32,0,0,0,64,0V72a8,8,0,0,1,16,0v48a48,48,0,0,1-96,0Zm96,128H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z\"/>"},"textbox":{"regular":"<path d=\"M112,40a8,8,0,0,0-8,8V64H24A16,16,0,0,0,8,80v96a16,16,0,0,0,16,16h80v16a8,8,0,0,0,16,0V48A8,8,0,0,0,112,40ZM24,176V80h80v96ZM248,80v96a16,16,0,0,1-16,16H144a8,8,0,0,1,0-16h88V80H144a8,8,0,0,1,0-16h88A16,16,0,0,1,248,80ZM88,112a8,8,0,0,1-8,8H72v24a8,8,0,0,1-16,0V120H48a8,8,0,0,1,0-16H80A8,8,0,0,1,88,112Z\"/>","bold":"<path d=\"M112,36a12,12,0,0,0-12,12V60H24A20,20,0,0,0,4,80v96a20,20,0,0,0,20,20h76v12a12,12,0,0,0,24,0V48A12,12,0,0,0,112,36ZM28,172V84h72v88ZM252,80v96a20,20,0,0,1-20,20H152a12,12,0,0,1,0-24h76V84H152a12,12,0,0,1,0-24h80A20,20,0,0,1,252,80ZM88,112a12,12,0,0,1-12,12v20a12,12,0,0,1-24,0V124a12,12,0,0,1,0-24H76A12,12,0,0,1,88,112Z\"/>","fill":"<path d=\"M248,80v96a16,16,0,0,1-16,16H140a4,4,0,0,1-4-4V68a4,4,0,0,1,4-4h92A16,16,0,0,1,248,80ZM120,48V208a8,8,0,0,1-16,0V192H24A16,16,0,0,1,8,176V80A16,16,0,0,1,24,64h80V48a8,8,0,0,1,16,0ZM88,112a8,8,0,0,0-8-8H48a8,8,0,0,0,0,16h8v24a8,8,0,0,0,16,0V120h8A8,8,0,0,0,88,112Z\"/>"},"timer":{"regular":"<path d=\"M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm0,176a80,80,0,1,1,80-80A80.09,80.09,0,0,1,128,216ZM173.66,90.34a8,8,0,0,1,0,11.32l-40,40a8,8,0,0,1-11.32-11.32l40-40A8,8,0,0,1,173.66,90.34ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z\"/>","bold":"<path d=\"M128,44a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,44Zm0,168a72,72,0,1,1,72-72A72.08,72.08,0,0,1,128,212ZM164.49,99.51a12,12,0,0,1,0,17l-28,28a12,12,0,0,1-17-17l28-28A12,12,0,0,1,164.49,99.51ZM92,16A12,12,0,0,1,104,4h48a12,12,0,0,1,0,24H104A12,12,0,0,1,92,16Z\"/>","fill":"<path d=\"M128,40a96,96,0,1,0,96,96A96.11,96.11,0,0,0,128,40Zm45.66,61.66-40,40a8,8,0,0,1-11.32-11.32l40-40a8,8,0,0,1,11.32,11.32ZM96,16a8,8,0,0,1,8-8h48a8,8,0,0,1,0,16H104A8,8,0,0,1,96,16Z\"/>"},"trash":{"regular":"<path d=\"M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z\"/>","bold":"<path d=\"M216,48H180V36A28,28,0,0,0,152,8H104A28,28,0,0,0,76,36V48H40a12,12,0,0,0,0,24h4V208a20,20,0,0,0,20,20H192a20,20,0,0,0,20-20V72h4a12,12,0,0,0,0-24ZM100,36a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4V48H100Zm88,168H68V72H188ZM116,104v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Zm48,0v64a12,12,0,0,1-24,0V104a12,12,0,0,1,24,0Z\"/>","fill":"<path d=\"M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM112,168a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm0-120H96V40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8Z\"/>"},"tray":{"regular":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,16V152h-28.7A15.86,15.86,0,0,0,168,156.69L148.69,176H107.31L88,156.69A15.86,15.86,0,0,0,76.69,152H48V48Zm0,160H48V168H76.69L96,187.31A15.86,15.86,0,0,0,107.31,192h41.38A15.86,15.86,0,0,0,160,187.31L179.31,168H208v40Z\"/>","bold":"<path d=\"M208,28H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28Zm-4,24v92H179.31a19.86,19.86,0,0,0-14.14,5.86L147,168H109L90.83,149.86A19.86,19.86,0,0,0,76.69,144H52V52ZM52,204V168H75l18.14,18.14A19.86,19.86,0,0,0,107.31,192h41.38a19.86,19.86,0,0,0,14.14-5.86L181,168h23v36Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,176H48V168H76.69L96,187.32A15.89,15.89,0,0,0,107.31,192h41.38A15.86,15.86,0,0,0,160,187.31L179.31,168H208v40Z\"/>"},"truck":{"regular":"<path d=\"M255.42,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A7.94,7.94,0,0,0,255.42,117ZM192,88h34.58l9.6,24H192ZM32,72H176v64H32ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208Zm81-24H111a32,32,0,0,0-62,0H32V152H176v12.31A32.11,32.11,0,0,0,161,184Zm31,24a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm48-24H223a32.06,32.06,0,0,0-31-24V128h48Z\"/>","bold":"<path d=\"M255.14,115.54l-14-35A19.89,19.89,0,0,0,222.58,68H196V64a12,12,0,0,0-12-12H32A20,20,0,0,0,12,72V184a20,20,0,0,0,20,20H46.06a36,36,0,0,0,67.88,0h44.12a36,36,0,0,0,67.88,0H236a20,20,0,0,0,20-20V120A21.7,21.7,0,0,0,255.14,115.54ZM196,92h23.88l6.4,16H196ZM80,204a12,12,0,1,1,12-12A12,12,0,0,1,80,204Zm92-41.92A36.32,36.32,0,0,0,158.06,180H113.94a36,36,0,0,0-67.88,0H36V140H172ZM172,116H36V76H172Zm20,88a12,12,0,1,1,12-12A12,12,0,0,1,192,204Zm40-24h-6.06A36.09,36.09,0,0,0,196,156.23V132h36Z\"/>","fill":"<path d=\"M255.43,117l-14-35A15.93,15.93,0,0,0,226.58,72H192V64a8,8,0,0,0-8-8H32A16,16,0,0,0,16,72V184a16,16,0,0,0,16,16H49a32,32,0,0,0,62,0h50a32,32,0,0,0,62,0h17a16,16,0,0,0,16-16V120A8.13,8.13,0,0,0,255.43,117ZM80,208a16,16,0,1,1,16-16A16,16,0,0,1,80,208ZM32,136V72H176v64Zm160,72a16,16,0,1,1,16-16A16,16,0,0,1,192,208Zm0-96V88h34.58l9.6,24Z\"/>"},"upload-simple":{"regular":"<path d=\"M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM93.66,77.66,120,51.31V144a8,8,0,0,0,16,0V51.31l26.34,26.35a8,8,0,0,0,11.32-11.32l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,93.66,77.66Z\"/>","bold":"<path d=\"M228,144v64a12,12,0,0,1-12,12H40a12,12,0,0,1-12-12V144a12,12,0,0,1,24,0v52H204V144a12,12,0,0,1,24,0ZM96.49,80.49,116,61v83a12,12,0,0,0,24,0V61l19.51,19.52a12,12,0,1,0,17-17l-40-40a12,12,0,0,0-17,0l-40,40a12,12,0,1,0,17,17Z\"/>","fill":"<path d=\"M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM88,80h32v64a8,8,0,0,0,16,0V80h32a8,8,0,0,0,5.66-13.66l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,88,80Z\"/>"},"user":{"regular":"<path d=\"M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z\"/>","bold":"<path d=\"M234.38,210a123.36,123.36,0,0,0-60.78-53.23,76,76,0,1,0-91.2,0A123.36,123.36,0,0,0,21.62,210a12,12,0,1,0,20.77,12c18.12-31.32,50.12-50,85.61-50s67.49,18.69,85.61,50a12,12,0,0,0,20.77-12ZM76,96a52,52,0,1,1,52,52A52.06,52.06,0,0,1,76,96Z\"/>","fill":"<path d=\"M230.93,220a8,8,0,0,1-6.93,4H32a8,8,0,0,1-6.92-12c15.23-26.33,38.7-45.21,66.09-54.16a72,72,0,1,1,73.66,0c27.39,8.95,50.86,27.83,66.09,54.16A8,8,0,0,1,230.93,220Z\"/>"},"user-circle":{"regular":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z\"/>","bold":"<path d=\"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20ZM79.57,196.57a60,60,0,0,1,96.86,0,83.72,83.72,0,0,1-96.86,0ZM100,120a28,28,0,1,1,28,28A28,28,0,0,1,100,120ZM194,179.94a83.48,83.48,0,0,0-29-23.42,52,52,0,1,0-74,0,83.48,83.48,0,0,0-29,23.42,84,84,0,1,1,131.9,0Z\"/>","fill":"<path d=\"M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z\"/>"},"users":{"regular":"<path d=\"M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z\"/>","bold":"<path d=\"M125.18,156.94a64,64,0,1,0-82.36,0,100.23,100.23,0,0,0-39.49,32,12,12,0,0,0,19.35,14.2,76,76,0,0,1,122.64,0,12,12,0,0,0,19.36-14.2A100.33,100.33,0,0,0,125.18,156.94ZM44,108a40,40,0,1,1,40,40A40,40,0,0,1,44,108Zm206.1,97.67a12,12,0,0,1-16.78-2.57A76.31,76.31,0,0,0,172,172a12,12,0,0,1,0-24,40,40,0,1,0-10.3-78.67,12,12,0,1,1-6.16-23.19,64,64,0,0,1,57.64,110.8,100.23,100.23,0,0,1,39.49,32A12,12,0,0,1,250.1,205.67Z\"/>","fill":"<path d=\"M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z\"/>"},"wallet":{"regular":"<path d=\"M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z\"/>","bold":"<path d=\"M196,136a16,16,0,1,1-16-16A16,16,0,0,1,196,136Zm40-36v80a32,32,0,0,1-32,32H60a32,32,0,0,1-32-32V60.92A32,32,0,0,1,60,28H192a12,12,0,0,1,0,24H60a8,8,0,0,0-8,8.26v.08A8.32,8.32,0,0,0,60.48,68H204A32,32,0,0,1,236,100Zm-24,0a8,8,0,0,0-8-8H60.48A33.72,33.72,0,0,1,52,90.92V180a8,8,0,0,0,8,8H204a8,8,0,0,0,8-8Z\"/>","fill":"<path d=\"M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z\"/>"},"warning":{"regular":"<path d=\"M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM222.93,203.8a8.5,8.5,0,0,1-7.48,4.2H40.55a8.5,8.5,0,0,1-7.48-4.2,7.59,7.59,0,0,1,0-7.72L120.52,44.21a8.75,8.75,0,0,1,15,0l87.45,151.87A7.59,7.59,0,0,1,222.93,203.8ZM120,144V104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,180Z\"/>","bold":"<path d=\"M240.26,186.1,152.81,34.23h0a28.74,28.74,0,0,0-49.62,0L15.74,186.1a27.45,27.45,0,0,0,0,27.71A28.31,28.31,0,0,0,40.55,228h174.9a28.31,28.31,0,0,0,24.79-14.19A27.45,27.45,0,0,0,240.26,186.1Zm-20.8,15.7a4.46,4.46,0,0,1-4,2.2H40.55a4.46,4.46,0,0,1-4-2.2,3.56,3.56,0,0,1,0-3.73L124,46.2a4.77,4.77,0,0,1,8,0l87.44,151.87A3.56,3.56,0,0,1,219.46,201.8ZM116,136V104a12,12,0,0,1,24,0v32a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,176Z\"/>","fill":"<path d=\"M236.8,188.09,149.35,36.22h0a24.76,24.76,0,0,0-42.7,0L19.2,188.09a23.51,23.51,0,0,0,0,23.72A24.35,24.35,0,0,0,40.55,224h174.9a24.35,24.35,0,0,0,21.33-12.19A23.51,23.51,0,0,0,236.8,188.09ZM120,104a8,8,0,0,1,16,0v40a8,8,0,0,1-16,0Zm8,88a12,12,0,1,1,12-12A12,12,0,0,1,128,192Z\"/>"},"warning-circle":{"regular":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-8-80V80a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm20,36a12,12,0,1,1-12-12A12,12,0,0,1,140,172Z\"/>","bold":"<path d=\"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm-12-80V80a12,12,0,0,1,24,0v52a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,172Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm-8,56a8,8,0,0,1,16,0v56a8,8,0,0,1-16,0Zm8,104a12,12,0,1,1,12-12A12,12,0,0,1,128,184Z\"/>"},"wave-sine":{"regular":"<path d=\"M239.24,131.4c-22,46.8-41.4,68.6-61.2,68.6-25.1,0-40.73-33.32-57.28-68.6C107.7,103.56,92.9,72,78,72c-16.4,0-36.31,37.21-46.72,59.4a8,8,0,0,1-14.48-6.8C38.71,77.8,58.16,56,78,56c25.1,0,40.73,33.32,57.28,68.6C148.3,152.44,163.1,184,178,184c16.4,0,36.31-37.21,46.72-59.4a8,8,0,0,1,14.48,6.8Z\"/>","bold":"<path d=\"M242.86,133.1c-23,49-43,70.9-64.82,70.9-27.64,0-43.8-34.44-60.9-70.9C110,117.78,102.53,102,94.92,90.73,88.39,81.09,82.53,76,78,76c-3.82,0-18.24,4.12-43.09,57.1a12,12,0,0,1-21.73-10.2c23-49,43-70.9,64.82-70.9,27.64,0,43.8,34.44,60.9,70.9,7.19,15.32,14.61,31.15,22.22,42.37,6.53,9.64,12.39,14.73,17,14.73,3.82,0,18.24-4.12,43.09-57.1a12,12,0,0,1,21.73,10.2Z\"/>","fill":"<path d=\"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm-4.78,91.44c-16.68,35-31.06,50.56-46.65,50.56-19.68,0-31.39-24.56-43.79-50.56C112,113,101,90,91.43,90c-3.74,0-14.37,4-32.21,41.44a8,8,0,0,1-14.44-6.88C61.46,89.59,75.84,74,91.43,74c19.68,0,31.39,24.56,43.79,50.56C144,143,155,166,164.57,166c3.74,0,14.37-4,32.21-41.44a8,8,0,1,1,14.44,6.88Z\"/>"},"wifi-slash":{"regular":"<path d=\"M213.92,210.62a8,8,0,1,1-11.84,10.76l-52-57.15a60,60,0,0,0-57.41,7.24,8,8,0,1,1-9.42-12.93A75.43,75.43,0,0,1,128,144c1.28,0,2.55,0,3.82.1L104.9,114.49A108,108,0,0,0,61,135.31,8,8,0,0,1,49.73,134,8,8,0,0,1,51,122.77a124.27,124.27,0,0,1,41.71-21.66L69.37,75.4a155.43,155.43,0,0,0-40.29,24A8,8,0,0,1,18.92,87,171.87,171.87,0,0,1,58,62.86L42.08,45.38A8,8,0,1,1,53.92,34.62ZM128,192a12,12,0,1,0,12,12A12,12,0,0,0,128,192ZM237.08,87A172.3,172.3,0,0,0,106,49.4a8,8,0,1,0,2,15.87A158.33,158.33,0,0,1,128,64a156.25,156.25,0,0,1,98.92,35.37A8,8,0,0,0,237.08,87ZM195,135.31a8,8,0,0,0,11.24-1.3,8,8,0,0,0-1.3-11.24,124.25,124.25,0,0,0-51.73-24.2A8,8,0,1,0,150,114.24,108.12,108.12,0,0,1,195,135.31Z\"/>","bold":"<path d=\"M216.88,207.93a12,12,0,1,1-17.76,16.14L147.78,167.6a56.06,56.06,0,0,0-52.71,7.1,12,12,0,0,1-14.14-19.4,79.35,79.35,0,0,1,41.92-15.12L103.51,118.9a104.18,104.18,0,0,0-40.06,19.55,12,12,0,0,1-14.9-18.81A128.46,128.46,0,0,1,85.61,99.21l-17.31-19a151.14,151.14,0,0,0-36.68,22.28A12,12,0,1,1,16.39,83.91a175.52,175.52,0,0,1,35-22.38L39.12,48.07A12,12,0,1,1,56.88,31.93ZM128,188a16,16,0,1,0,16,16A16,16,0,0,0,128,188Zm64.55-49.55a12,12,0,0,0,14.9-18.81A127.27,127.27,0,0,0,170,99.05a12,12,0,0,0-7.87,22.67A103.62,103.62,0,0,1,192.55,138.45Zm47.06-54.54A176.33,176.33,0,0,0,128,44c-3.94,0-7.93.13-11.86.39a12,12,0,1,0,1.59,24c3.4-.23,6.86-.34,10.27-.34a152.24,152.24,0,0,1,96.38,34.46,12,12,0,1,0,15.23-18.55Z\"/>","fill":"<path d=\"M213.92,210.62a8,8,0,1,1-11.84,10.76l-33.67-37-28.1,33.88A15.93,15.93,0,0,1,128,224h0a15.93,15.93,0,0,1-12.31-5.77L11.65,92.8A15.65,15.65,0,0,1,8.11,80.91,15.93,15.93,0,0,1,14.28,70.1,188.26,188.26,0,0,1,46.6,50.35l-4.29-4.72a8.22,8.22,0,0,1,.13-11.38,8,8,0,0,1,11.48.37Zm34-129.71a15.93,15.93,0,0,0-6.17-10.81A186.67,186.67,0,0,0,128,32a191,191,0,0,0-42.49,4.75,4,4,0,0,0-2,6.59L186,156.07a4,4,0,0,0,6-.14L244.35,92.8A15.65,15.65,0,0,0,247.89,80.91Z\"/>"},"x":{"regular":"<path d=\"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z\"/>","bold":"<path d=\"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z\"/>","fill":"<path d=\"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z\"/>"},"x-circle":{"regular":"<path d=\"M165.66,101.66,139.31,128l26.35,26.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32ZM232,128A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z\"/>","bold":"<path d=\"M168.49,104.49,145,128l23.52,23.51a12,12,0,0,1-17,17L128,145l-23.51,23.52a12,12,0,0,1-17-17L111,128,87.51,104.49a12,12,0,0,1,17-17L128,111l23.51-23.52a12,12,0,0,1,17,17ZM236,128A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Z\"/>","fill":"<path d=\"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm37.66,130.34a8,8,0,0,1-11.32,11.32L128,139.31l-26.34,26.35a8,8,0,0,1-11.32-11.32L116.69,128,90.34,101.66a8,8,0,0,1,11.32-11.32L128,116.69l26.34-26.35a8,8,0,0,1,11.32,11.32L139.31,128Z\"/>"}};
  const NS = "http://www.w3.org/2000/svg";

  function icon(name, opts) {
    opts ??= {};
    const set = ICONS[name];
    /* 묶음 주소(dist/parts)로 받으면 부품 미리보기에 나온 아이콘만 든다. 빠진 아이콘을 더하는 길을 경고에 적는다 */
    if (!set) { console.warn(`Armatura: 없는 아이콘 ${name} — 묶음 주소로 받았으면 JS 묶음의 01-icons 앞에 icons/${name}.min.js 를 더한다`); return null; }
    const weight = set[opts.weight] ? opts.weight : "regular";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 256 256");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("class", `cherrie-icon${opts.className ? ` ${opts.className}` : ""}`);
    svg.setAttribute("data-icon", name);
    svg.setAttribute("data-weight", weight);
    svg.innerHTML = set[weight];
    if (opts.label) { svg.setAttribute("role", "img"); svg.setAttribute("aria-label", opts.label); }
    else svg.setAttribute("aria-hidden", "true");
    return svg;
  }

  Cherrie.register("icon", el => {
    if (el.namespaceURI === NS) return;
    const cls = (el.getAttribute("class") || "").split(/\s+/).filter(c => c && c !== "cherrie-icon").join(" ");
    const svg = icon(el.getAttribute("data-icon"), {
      weight: el.getAttribute("data-weight"),
      label: el.getAttribute("aria-label"),
      className: cls
    });
    if (svg && el.hasAttribute("data-fill-on")) svg.setAttribute("data-fill-on", el.getAttribute("data-fill-on")); // ToggleButton 이 켤 때 채울지
    if (svg) el.replaceWith(svg);
  }, { selector: "i[data-icon], span[data-icon]" });

  Cherrie.icon = icon;
  Cherrie.icons = Object.keys(ICONS);
})();

/* ── 02-format.js ── */
/* Cherrie.format — 날짜·숫자·크기·시간 길이와 한국어 조사를 한 곳에서 같은 꼴로 만든다.
   Intl 만 쓴다. 기본 로캘 ko-KR, 시간대는 실행 환경. 잘못된 값은 「—」. */
(() => {
  const DASH = "—";
  let locale = "ko-KR";
  let timeZone; // undefined = 실행 환경
  let cache = {};

  function setLocale(l, tz) {
    if (l) locale = l;
    timeZone = tz || undefined;
    cache = {};
  }

  function toDate(v) {
    if (v === null || v === undefined || v === "") return null;
    const d = v instanceof Date ? v : new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }

  function dtf(key, opts) {
    const k = `${key}|${locale}|${timeZone || ""}`;
    if (!cache[k]) {
      const o = {};
      for (const p in opts) o[p] = opts[p];
      if (timeZone) o.timeZone = timeZone;
      cache[k] = new Intl.DateTimeFormat(locale, o);
    }
    return cache[k];
  }

  /* 시간대를 반영한 연·월·일·시·분 (숫자 문자열, 두 자리) */
  function parts(d) {
    const f = dtf("parts", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    const out = {};
    f.formatToParts(d).forEach(p => { out[p.type] = p.value; });
    if (out.hour === "24") out.hour = "00";
    return out;
  }

  function date(v, style) {
    const d = toDate(v);
    if (!d) return DASH;
    const p = parts(d);
    switch (style || "datetime") {
      case "short": return `${p.month}-${p.day}`;
      case "full": return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute}`;
      case "time": return `${p.hour}:${p.minute}`;
      case "long":
        if (/^ko/i.test(locale)) return `${p.year}년 ${Number(p.month)}월 ${Number(p.day)}일`;
        return dtf("long", { dateStyle: "long" }).format(d);
      default: return `${p.month}-${p.day} ${p.hour}:${p.minute}`;
    }
  }

  function relative(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || Cherrie.now();
    const diff = d.getTime() - base.getTime();
    const abs = Math.abs(diff);
    const future = diff > 0;
    if (abs < 60000) return "방금";
    const suffix = future ? " 후" : " 전";
    const min = Math.floor(abs / 60000);
    if (min < 60) return `${min}분${suffix}`;
    const hour = Math.floor(abs / 3600000);
    if (hour < 24) return `${hour}시간${suffix}`;
    return day(d, base);
  }

  /* 하루가 넘은 시각은 날짜로 쓴다: 「12월 3일」, 해가 다르면 「2025년 12월 3일」.
     「10일 전」은 날짜를 찾기 어렵고, 전체 시각을 title 말풍선에 숨기면 손가락 화면에서 볼 수 없다 */
  function day(v, now) {
    const d = toDate(v);
    if (!d) return DASH;
    const base = toDate(now) || Cherrie.now();
    const p = parts(d);
    const same = p.year === parts(base).year;
    if (/^ko/i.test(locale)) return `${same ? "" : `${p.year}년 `}${Number(p.month)}월 ${Number(p.day)}일`;
    return dtf(same ? "md" : "ymd", same ? { month: "short", day: "numeric" } : { year: "numeric", month: "short", day: "numeric" }).format(d);
  }

  function nf(key, opts) {
    const k = `${key}|${locale}`;
    if (!cache[k]) cache[k] = new Intl.NumberFormat(locale, opts);
    return cache[k];
  }

  function num(n) {
    if (n === null || n === undefined || n === "") return null;
    const x = Number(n);
    return isFinite(x) ? x : null;
  }

  function dec(o) {
    const d = o && o.decimals;
    return d > 0 ? Math.min(20, Math.floor(d)) : 0;
  }

  function number(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`n${d}`, { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  /* n 은 비율이다(0.256 → 25.6%). Intl 의 percent 와 같다 */
  function percent(n, o) {
    const x = num(n);
    if (x === null) return DASH;
    const d = dec(o);
    return nf(`p${d}`, { style: "percent", minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  function currency(n, code) {
    const x = num(n);
    if (x === null) return DASH;
    code = code || "KRW";
    if (code === "KRW") return `${number(Math.round(x))}원`;
    try {
      return nf(`c${code}`, { style: "currency", currency: code }).format(x);
    } catch (e) { return DASH; }
  }

  function bytes(n) {
    let x = num(n);
    if (x === null || x < 0) return DASH;
    const units = ["B", "KB", "MB", "GB", "TB"];
    let i = 0;
    while (x >= 1024 && i < units.length - 1) { x /= 1024; i++; }
    if (i === 0) return `${Math.round(x)}B`;
    let s = x.toFixed(1);
    if (s === "1024.0" && i < units.length - 1) { s = "1.0"; i++; }
    return s.replace(/\.0$/, "") + units[i];
  }

  function duration(ms) {
    const x = num(ms);
    if (x === null || x < 0) return DASH;
    const total = Math.floor(x / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const out = [];
    if (h) out.push(`${h}시간`);
    if (m) out.push(`${m}분`);
    if (s && !h) out.push(`${s}초`);
    return out.length ? out.join(" ") : "0초";
  }


  /* 큰 수를 줄여 쓴다. 영어 1,234 → 1.2K · 10,000 → 10.0K · 2,500,000 → 2.5M (K·M·B·T)
     한국어 12,345 → 1.2만 · 350,000,000 → 3.5억 (만·억·조·경)
     o.locale: 기본은 setLocale 값. o.style: "auto"(로캘 따라) | "latin"(늘 K·M) | "korean"(늘 만·억)
     o.decimals: 기본 1. o.trim: true 면 끝의 .0 을 뗀다(10.0K → 10K).
     단위보다 작은 수(영어 1,000 미만·한국어 1만 미만)는 줄이지 않고 천 단위 쉼표로 쓴다. */
  const LATIN_UNITS = [[1e12, "T"], [1e9, "B"], [1e6, "M"], [1e3, "K"]];
  const KOREAN_UNITS = [[1e16, "경"], [1e12, "조"], [1e8, "억"], [1e4, "만"]];

  function compact(n, o) {
    o ??= {};
    const x = num(n);
    if (x === null) return DASH;
    const loc = o.locale || locale;
    const style = o.style || "auto";
    const korean = style === "korean" || (style === "auto" && /^ko/i.test(loc));
    const units = korean ? KOREAN_UNITS : LATIN_UNITS;
    const d = o.decimals === undefined ? 1 : Math.max(0, Math.min(3, Math.floor(o.decimals)));
    const sign = x < 0 ? "-" : "";
    const a = Math.abs(x);
    const fmt = new Intl.NumberFormat(korean ? "ko-KR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    for (let i = 0; i < units.length; i++) {
      let size = units[i][0];
      if (a < size) continue;
      let v = Math.round(a / size * Math.pow(10, d)) / Math.pow(10, d);
      // 반올림해서 다음 단위에 닿으면(999,950 → 1000.0K) 한 단위 올린다
      if (i > 0 && v * size >= units[i - 1][0]) { size = units[i - 1][0]; v = Math.round(a / size * Math.pow(10, d)) / Math.pow(10, d); i = i - 1; }
      let text = fmt.format(v);
      if (o.trim) text = text.replace(/\.0+$/, "");
      return sign + text + units[i][1];
    }
    return sign + new Intl.NumberFormat(korean ? "ko-KR" : "en-US").format(Math.round(a));
  }

  /* 조사: 낱말 끝 받침에 맞춰 「은/는」「이/가」「을/를」「과/와」「으로/로」 가운데 하나를 붙인다.
     particle("국그릇", "은/는") → "국그릇은". 받침 있는 쪽을 앞에 쓴다. 「으로/로」는 ㄹ 받침도 「로」다.
     한글로 끝나지 않으면(영문·숫자·기호) 받침을 알 수 없어 「은(는)」처럼 둘을 적는 대신 받침 없는 쪽을 쓴다.
     화면에 「은(는)」을 그대로 내면 템플릿 문자열을 보인 티가 난다.
     josa(word, pair) 는 조사만 돌려준다 — 낱말과 조사 사이에 따옴표가 낄 때 쓴다: `「${t}」${josa(t, "은/는")}` */
  function josa(word, pair) {
    const w = String(word == null ? "" : word), p = String(pair).split("/");
    const code = w.charCodeAt(w.length - 1) - 0xac00;
    if (!(code >= 0 && code < 11172)) return p[1];
    const jong = code % 28;
    const useFirst = p[0] === "으로" ? jong !== 0 && jong !== 8 : jong !== 0;
    return useFirst ? p[0] : p[1];
  }
  function particle(word, pair) {
    return String(word == null ? "" : word) + josa(word, pair);
  }

  Cherrie.format = {
    date, relative, day, number, percent,
    currency, bytes, duration, compact, particle, josa, setLocale
  };
})();

/* ── 03-listbox.js ── */
/* Listbox — Combobox·MultiSelect·TagInput 이 같이 쓰는 목록 상자.
   입력 칸(role=combobox)에 붙는 role=listbox 하나를 만들고, 옵션 그리기·활성 항목·키보드·열고 닫기를 맡는다.
   Cherrie.listbox.create({ input, anchor, multiple, onSelect, onOpen }) → 컨트롤러. */
(() => {
  let uid = 0;

  function norm(s) { return String(s == null ? "" : s).toLowerCase(); }

  /* <select> 의 option·optgroup 을 옵션 배열로 바꾼다. 옵션 속성: data-icon · data-meta, optgroup 의 label 이 묶음 이름이다. */
  function parseSource(src) {
    const out = [];
    if (!src) return out;
    Array.prototype.forEach.call(src.querySelectorAll("option"), o => {
      const g = o.parentNode && o.parentNode.tagName === "OPTGROUP" ? o.parentNode.label : "";
      out.push({
        value: o.value, label: o.textContent.trim(), icon: o.getAttribute("data-icon") || "",
        meta: o.getAttribute("data-meta") || "", group: g || "", disabled: o.disabled, selected: o.hasAttribute("selected")
      });
    });
    return out;
  }

  /* 포함 검색(대소문자 무시). 한글 초성 검색은 하지 않는다. */
  function filter(options, q) {
    q = norm(q).trim();
    if (!q) return options.slice();
    return options.filter(o => norm(o.label).includes(q));
  }

  /* 일치한 부분을 굵게. 글자는 텍스트 노드로 넣어 마크업이 끼어들지 못한다. */
  function highlight(parent, text, q) {
    q = norm(q).trim();
    const i = q ? norm(text).indexOf(q) : -1;
    if (i < 0) { parent.textContent = text; return; }
    parent.textContent = "";
    parent.appendChild(document.createTextNode(text.slice(0, i)));
    const b = document.createElement("b");
    b.className = "cherrie-listbox__hit";
    b.textContent = text.slice(i, i + q.length);
    parent.appendChild(b);
    parent.appendChild(document.createTextNode(text.slice(i + q.length)));
  }

  function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }

  function create(cfg) {
    const input = cfg.input, anchor = cfg.anchor;
    const id = cfg.id || `cherrie-lb-${++uid}`;
    const list = el("div", "cherrie-listbox");
    list.id = id;
    list.setAttribute("role", "listbox");
    if (cfg.multiple) list.setAttribute("aria-multiselectable", "true");
    if (cfg.label) list.setAttribute("aria-label", cfg.label);
    anchor.appendChild(list);
    // 최상위 층에 띄워 부모의 overflow 에 잘리지 않게 한다. 포커스는 입력 칸에 있으므로 닫기는 컴포넌트가 맡는다(manual)
    Cherrie.float.to(list, anchor, "manual");
    const live = el("div", "cherrie-sr-only");
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");
    anchor.appendChild(live);

    input.setAttribute("aria-controls", id);
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-haspopup", "listbox");

    let rows = [];       // 고를 수 있는 항목: { el, opt, create }
    let active = -1;
    let selected = {};   // String(value) → true
    let isOpen = false;
    let seq = 0;

    function announce(msg) { live.textContent = ""; live.textContent = msg; }

    function isSel(v) { return selected[String(v)] === true; }

    function optionEl(o, ctx, isCreate) {
      const n = el("div", "cherrie-listbox__option");
      n.id = `${id}-o${seq++}`;
      n.setAttribute("role", "option");
      if (isCreate) {
        n.setAttribute("data-create", "");
        n.setAttribute("aria-selected", "false");
        const ic = el("span", "cherrie-listbox__icon cherrie-listbox__icon--create");
        ic.appendChild(Cherrie.icon("plus", { weight: "bold" }));
        n.appendChild(ic);
        const t = el("span", "cherrie-listbox__label");
        t.appendChild(document.createTextNode("“"));
        const b = el("b", "cherrie-listbox__hit");
        b.textContent = o.label;
        t.appendChild(b);
        t.appendChild(document.createTextNode("” 새로 만들기"));
        n.appendChild(t);
        return n;
      }
      n.setAttribute("aria-selected", isSel(o.value) ? "true" : "false");
      if (o.disabled) n.setAttribute("aria-disabled", "true");
      if (o.icon) {
        const ico = el("span", "cherrie-listbox__icon");
        const svg = Cherrie.icon(o.icon);
        if (svg) ico.appendChild(svg);
        n.appendChild(ico);
      }
      const lab = el("span", "cherrie-listbox__label");
      highlight(lab, o.label, ctx.query);
      n.appendChild(lab);
      if (o.meta) { const m = el("span", "cherrie-listbox__meta"); m.textContent = o.meta; n.appendChild(m); }
      const ck = el("span", "cherrie-listbox__check");
      ck.setAttribute("aria-hidden", "true");
      ck.appendChild(Cherrie.icon("check", { weight: "bold" }));
      n.appendChild(ck);
      return n;
    }

    function statusRow(text, spinner) {
      const s = el("div", "cherrie-listbox__status");
      s.setAttribute("role", "presentation");
      if (spinner) { const sp = el("span", "cherrie-spinner"); sp.setAttribute("aria-hidden", "true"); s.appendChild(sp); }
      s.appendChild(document.createTextNode(text));
      return s;
    }

    /* items: [{value,label,icon,meta,group,disabled}]
       ctx: { query, loading, create: "새 항목 글자"(있으면 만들기 행), emptyText, loadingText } */
    function render(items, ctx) {
      ctx ??= {};
      list.textContent = "";
      rows = [];
      active = -1;
      input.removeAttribute("aria-activedescendant");
      list.removeAttribute("aria-busy");
      if (ctx.loading) {
        list.setAttribute("aria-busy", "true");
        list.appendChild(statusRow(ctx.loadingText || "검색하는 중", true));
        announce(ctx.loadingText || "검색하는 중");
        return;
      }
      const order = [], byGroup = new Map();
      items.forEach(o => {
        const g = o.group || "";
        if (!byGroup.has(g)) { byGroup.set(g, []); order.push(g); }
        byGroup.get(g).push(o);
      });
      order.forEach(g => {
        let host = list;
        if (g) {
          host = el("div", "cherrie-listbox__groupbox");
          host.setAttribute("role", "group");
          const gh = el("div", "cherrie-listbox__group");
          gh.id = `${id}-g${seq++}`;
          gh.setAttribute("role", "presentation");
          gh.textContent = g;
          host.setAttribute("aria-labelledby", gh.id);
          host.appendChild(gh);
          list.appendChild(host);
        }
        byGroup.get(g).forEach(o => {
          const n = optionEl(o, ctx, false);
          host.appendChild(n);
          if (!o.disabled) rows.push({ el: n, opt: o, create: false });
        });
      });
      if (ctx.create) {
        if (items.length) { const sep = el("div", "cherrie-listbox__sep"); sep.setAttribute("role", "presentation"); list.appendChild(sep); }
        const co = { value: ctx.create, label: ctx.create, created: true };
        const cn = optionEl(co, ctx, true);
        list.appendChild(cn);
        rows.push({ el: cn, opt: co, create: true });
      }
      if (!items.length && !ctx.create) {
        list.appendChild(statusRow(ctx.emptyText || "결과가 없습니다"));
        announce(ctx.emptyText || "결과가 없습니다");
      } else {
        announce(`${items.length}개 결과`);
      }
    }

    function setActive(i, scroll) {
      if (active >= 0 && rows[active]) rows[active].el.removeAttribute("data-highlighted");
      active = i;
      if (i < 0 || !rows[i]) { active = -1; input.removeAttribute("aria-activedescendant"); return; }
      const n = rows[i].el;
      n.setAttribute("data-highlighted", "");
      input.setAttribute("aria-activedescendant", n.id);
      if (scroll !== false) {
        const top = n.offsetTop, bottom = top + n.offsetHeight;
        if (top < list.scrollTop) list.scrollTop = top - 4;
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 4;
      }
    }

    function firstSelectedIndex() {
      for (let i = 0; i < rows.length; i++) if (!rows[i].create && isSel(rows[i].opt.value)) return i;
      return -1;
    }

    function open() {
      if (isOpen) return;
      isOpen = true;
      if (cfg.onOpen) cfg.onOpen();
      Cherrie.float.show(list);
      input.setAttribute("aria-expanded", "true");
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      input.setAttribute("aria-expanded", "false");
      setActive(-1);
      Cherrie.float.hide(list);
    }

    function move(delta) {
      if (!rows.length) return;
      let next;
      if (active < 0) next = delta > 0 ? 0 : rows.length - 1;
      else next = (active + delta + rows.length) % rows.length;
      setActive(next);
    }

    function choose(i) {
      const row = rows[i];
      if (!row) return;
      cfg.onSelect && cfg.onSelect(row.opt, { create: row.create });
    }

    /* 키보드. 처리했으면 true. */
    function keydown(e) {
      const k = e.key;
      if (e.isComposing) return false;
      if (k === "ArrowDown" || k === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) {
          open();
          const s = firstSelectedIndex();
          if (k === "ArrowDown") setActive(s >= 0 ? s : 0);
          else setActive(rows.length - 1);
        } else move(k === "ArrowDown" ? 1 : -1);
        return true;
      }
      if (k === "Enter" && isOpen && active >= 0) { e.preventDefault(); choose(active); return true; }
      if (k === "Escape" && isOpen) { e.preventDefault(); e.stopPropagation(); close(); return true; }
      if ((k === "Home" || k === "End") && isOpen && active >= 0) {
        e.preventDefault();
        setActive(k === "Home" ? 0 : rows.length - 1);
        return true;
      }
      if (k === "Tab" && isOpen) close();
      return false;
    }

    function onListDown(e) { e.preventDefault(); }
    function onListClick(e) {
      const n = e.target.closest ? e.target.closest(".cherrie-listbox__option") : null;
      if (!n || !list.contains(n) || n.getAttribute("aria-disabled") === "true") return;
      for (let i = 0; i < rows.length; i++) if (rows[i].el === n) { choose(i); return; }
    }
    function onListMove(e) {
      const n = e.target.closest ? e.target.closest(".cherrie-listbox__option") : null;
      if (!n) return;
      for (let i = 0; i < rows.length; i++) if (rows[i].el === n) { if (i !== active) setActive(i, false); return; }
    }
    list.addEventListener("mousedown", onListDown);
    list.addEventListener("click", onListClick);
    list.addEventListener("mousemove", onListMove);

    return {
      element: list,
      render,
      open,
      close,
      isOpen() { return isOpen; },
      keydown,
      move,
      setActive,
      hasActive() { return active >= 0; },
      activeIndex() { return active; },
      rowCount() { return rows.length; },
      place() { /* 자리는 CSS anchor positioning 이 따라간다 */ },
      announce,
      setSelected(values) {
        selected = {};
        values.forEach(v => { selected[String(v)] = true; });
        rows.forEach(r => { if (!r.create) r.el.setAttribute("aria-selected", isSel(r.opt.value) ? "true" : "false"); });
      },
      destroy() {
        list.removeEventListener("mousedown", onListDown);
        list.removeEventListener("click", onListClick);
        list.removeEventListener("mousemove", onListMove);
        list.remove();
        live.remove();
      }
    };
  }

  Cherrie.listbox = { create, parseSource, filter, highlight };
})();

/* ── 04-date-util.js ── */
/* date-util — 날짜·시각 컴포넌트(Calendar·DateInput·DateRangeInput·TimeInput·DateTimeInput)의 공통 계산.
   외부 라이브러리 없이 Date 와 Intl 만 쓴다. 모든 날짜는 사용자 기기의 시간대 기준 「벽시계 날짜」다.
   문자열 꼴: 날짜 YYYY-MM-DD, 시각 HH:MM, 날짜+시각 YYYY-MM-DDTHH:MM (시간대 표시 없음). */
(() => {
  function pad(n, w) {
    let s = String(n);
    while (s.length < (w || 2)) s = `0${s}`;
    return s;
  }

  /* ── 날짜 ── */
  function make(y, m, d) { return new Date(y, m, d); }
  function valid(y, mo, d) {
    if (y < 1000 || y > 9999) return null;
    const dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return dt;
  }
  function toISO(d) { return `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function parseISO(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s == null ? "" : s).trim());
    return m ? valid(+m[1], +m[2], +m[3]) : null;
  }
  /* 오늘. 기준 시각(Cherrie.config({now}) · <html data-cherrie-now>)을 따르고, el 을 주면 그 요소나 조상의
     data-today="YYYY-MM-DD" 가 먼저다. 설정이 없으면 기기의 실제 시계다. */
  function today(el) {
    const host = el && el.closest ? el.closest("[data-today]") : null;
    const own = host && parseISO(host.getAttribute("data-today"));
    if (own) return own;
    const n = Cherrie.now();
    return make(n.getFullYear(), n.getMonth(), n.getDate());
  }
  function addDays(d, n) { return make(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function daysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
  /* 같은 날짜를 유지하되 그 달에 없으면 말일로 줄인다(1월 31일 + 1달 = 2월 28일). */
  function addMonths(d, n) {
    const t = d.getMonth() + n;
    const y = d.getFullYear() + Math.floor(t / 12);
    const m = ((t % 12) + 12) % 12;
    return make(y, m, Math.min(d.getDate(), daysInMonth(y, m)));
  }
  function startOfWeek(d, weekStart) { return addDays(d, -((d.getDay() - weekStart + 7) % 7)); }
  function endOfWeek(d, weekStart) { return addDays(startOfWeek(d, weekStart), 6); }
  function startOfMonth(d) { return make(d.getFullYear(), d.getMonth(), 1); }
  function endOfMonth(d) { return make(d.getFullYear(), d.getMonth() + 1, 0); }

  let WEEKDAY_SHORT = null, WEEKDAY_LONG = null, FULL_FMT = null;
  function weekdayNames() {
    if (WEEKDAY_SHORT) return;
    const s = new Intl.DateTimeFormat("ko-KR", { weekday: "short" });
    const l = new Intl.DateTimeFormat("ko-KR", { weekday: "long" });
    WEEKDAY_SHORT = []; WEEKDAY_LONG = [];
    for (let i = 0; i < 7; i++) {
      const d = make(2026, 9, 18 + i); /* 2026-10-18 은 일요일 */
      WEEKDAY_SHORT.push(s.format(d));
      WEEKDAY_LONG.push(l.format(d));
    }
    FULL_FMT = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long", day: "numeric", weekday: "long" });
  }
  function weekdayShort(i) { weekdayNames(); return WEEKDAY_SHORT[i]; }
  function weekdayLong(i) { weekdayNames(); return WEEKDAY_LONG[i]; }
  /* 화면 낭독기용 전체 이름: 2026년 10월 17일 토요일 */
  function fullName(d) { weekdayNames(); return FULL_FMT.format(d); }

  /* 화면에 보이는 꼴. iso = 2026-10-17, long = 2026년 10월 17일 (토). 제품 안에서 한 꼴만 쓴다. */
  function format(d, kind) {
    if (kind === "long") return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${weekdayShort(d.getDay())})`;
    return toISO(d);
  }

  /* 직접 입력한 글자를 날짜로 읽는다. 2026-10-17 · 2026. 10. 17. · 2026/10/17 · 20261017 · 2026년 10월 17일.
     돌려주는 값: {empty:true} | {date} | {error:"format"|"invalid"} */
  function parseDateText(text) {
    const t = String(text == null ? "" : text).trim();
    if (!t) return { empty: true };
    const m = /^(\d{4})\D+(\d{1,2})\D+(\d{1,2})\D*$/.exec(t) || /^(\d{4})(\d{2})(\d{2})$/.exec(t);
    if (!m) return { error: "format" };
    const d = valid(+m[1], +m[2], +m[3]);
    return d ? { date: d } : { error: "invalid" };
  }

  /* ── 시각 ── */
  function toHHMM(h, m) { return `${pad(h)}:${pad(m)}`; }
  function parseHHMM(s) {
    const m = /^(\d{2}):(\d{2})$/.exec(String(s == null ? "" : s).trim());
    if (!m || +m[1] > 23 || +m[2] > 59) return null;
    return { h: +m[1], m: +m[2] };
  }
  /* 24시간 14:30, 12시간 오후 2:30 */
  function formatTime(t, hour12) {
    if (!hour12) return toHHMM(t.h, t.m);
    const h = t.h % 12 === 0 ? 12 : t.h % 12;
    return `${(t.h < 12 ? "오전 " : "오후 ") + h}:${pad(t.m)}`;
  }
  /* 14:30 · 1430 · 14 · 2:30 · 오후 2:30 · 오후 2시 30분 · 2:30 PM · 14시 30분 을 읽는다.
     돌려주는 값: {empty:true} | {h,m} | {error:"format"|"invalid"} */
  function parseTimeText(text) {
    let t = String(text == null ? "" : text).trim().toLowerCase();
    if (!t) return { empty: true };
    let mer = null;
    if (/(오전|a\.?m\.?)/.test(t)) mer = "am";
    else if (/(오후|p\.?m\.?)/.test(t)) mer = "pm";
    t = t.replace(/오전|오후|a\.?m\.?|p\.?m\.?/g, "").trim();
    let h, mi, m;
    if ((m = /^(\d{1,2})\s*(?:[:.]\s*(\d{1,2})|시\s*(?:(\d{1,2})\s*분?)?)?\s*$/.exec(t))) {
      h = +m[1]; mi = m[2] != null ? +m[2] : (m[3] != null ? +m[3] : 0);
    } else if ((m = /^(\d{1,2})(\d{2})$/.exec(t))) {
      h = +m[1]; mi = +m[2];
    } else return { error: "format" };
    if (mi > 59) return { error: "invalid" };
    if (mer) {
      if (h < 1 || h > 12) return { error: "invalid" };
      if (mer === "pm" && h < 12) h += 12;
      if (mer === "am" && h === 12) h = 0;
    } else if (h > 23) return { error: "invalid" };
    return { h, m: mi };
  }

  /* ── 날짜+시각 ── */
  function splitDateTime(s) {
    const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})$/.exec(String(s == null ? "" : s).trim());
    return m ? { date: m[1], time: m[2] } : null;
  }

  /* ── 시간대 이름 ──
     Intl 이 주는 긴 이름(대한민국 표준시)이 제품 용어와 다른 두 곳만 이름표를 고친다. 나머지는 Intl 그대로다. */
  const ZONE_LABEL = { "Asia/Seoul": ["한국 표준시", "KST"], "Asia/Tokyo": ["일본 표준시", "JST"] };
  function timeZoneLabel(zone) {
    let id;
    try { id = zone || Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { id = "UTC"; }
    if (ZONE_LABEL[id]) return `${ZONE_LABEL[id][0]}(${ZONE_LABEL[id][1]})`;
    try {
      const now = new Date();
      const long = new Intl.DateTimeFormat("ko-KR", { timeZone: id, timeZoneName: "long" }).formatToParts(now).filter(p => p.type === "timeZoneName")[0];
      const off = new Intl.DateTimeFormat("en-US", { timeZone: id, timeZoneName: "shortOffset" }).formatToParts(now).filter(p => p.type === "timeZoneName")[0];
      const o = off ? off.value.replace("GMT", "UTC") : "";
      return (long ? long.value : id) + (o ? `(${o})` : "");
    } catch (e) { return id; }
  }

  /* ── 어림 ── */
  function clampISO(iso, min, max) {
    if (min && iso < min) return min;
    if (max && iso > max) return max;
    return iso;
  }
  let seq = 0;
  function uid(prefix) { return `${prefix || "cherrie-date"}-${++seq}`; }

  /* 오류 문장 칸. field.js 와 같은 모양(cherrie-field__error)을 쓰고, 입력 칸에 aria-describedby 로 잇는다. */
  function errorBox(field, input) {
    let box = field.querySelector(":scope > .cherrie-field__error");
    if (!box) {
      box = document.createElement("div");
      box.className = "cherrie-field__error";
      box.id = uid("cherrie-date-err");
      box.hidden = true;
      const icon = document.createElement("i");
      icon.className = "cherrie-icon"; icon.setAttribute("data-icon", "warning-circle");
      box.appendChild(icon);
      box.appendChild(document.createElement("span"));
      field.appendChild(box);
      Cherrie.init(box);
    } else if (!box.id) box.id = uid("cherrie-date-err");
    Cherrie.fieldError.place(box, field);
    return box;
  }
  function describe(input, id, on) {
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    const at = ids.indexOf(id);
    if (on && at < 0) ids.push(id);
    if (!on && at >= 0) ids.splice(at, 1);
    if (ids.length) input.setAttribute("aria-describedby", ids.join(" ")); else input.removeAttribute("aria-describedby");
  }
  /* 오류를 보이거나(message 가 글자) 지운다. shakeEl 은 흔들릴 칸. inputs 는 aria-invalid 를 거는 칸들.
     같은 문장을 입력 칸의 setCustomValidity 에도 걸어, FieldValidate 가 제출 때 이 오류를 알아본다. */
  function showError(field, inputs, message, shakeEl) {
    inputs = [].concat(inputs);
    const box = errorBox(field, inputs[0]);
    if (message) {
      box.querySelector("span").textContent = message;
      const was = !box.hidden;
      box.hidden = false;
      inputs.forEach(i => { i.setAttribute("aria-invalid", "true"); i.setCustomValidity(message); describe(i, box.id, true); });
      if (shakeEl && !was) Cherrie.motion.replay(shakeEl, "cherrie-shake");
    } else {
      box.hidden = true;
      inputs.forEach(i => { i.removeAttribute("aria-invalid"); i.setCustomValidity(""); describe(i, box.id, false); });
    }
  }

  /* ── 떠 있는 상자 ──
     host(칸 틀) 에 붙는 pop 을 최상위 층에 연다(popover="manual"). 자리 잡기와 뒤집기는 CSS anchor positioning 이 한다.
     바깥 누르기·Esc·포커스가 칸을 떠나면 닫는다(칸과 상자를 한 덩어리로 보므로 브라우저의 light dismiss 대신 직접 한다).
     opts: {focusEl: 닫을 때 포커스를 돌려줄 요소, onOpen, onClose} */
  function floating(host, pop, opts) {
    opts ??= {};
    let isOpen = false;
    const field = opts.field || host;
    Cherrie.float.to(pop, host, "manual");

    function place() { /* 자리는 CSS 가 따라간다. 내용이 바뀌어도 할 일이 없다 */ }
    function onDown(e) { if (!field.contains(e.target)) close(false); }
    function onKey(e) {
      if (e.key === "Escape" && isOpen) { e.stopPropagation(); e.preventDefault(); close(true); }
    }
    function onOut(e) {
      const to = e.relatedTarget;
      if (isOpen && to && !field.contains(to)) close(false);
    }
    function open() {
      if (isOpen) return;
      isOpen = true;
      Cherrie.float.show(pop);
      opts.onOpen && opts.onOpen();
      document.addEventListener("pointerdown", onDown, true);
      field.addEventListener("keydown", onKey);
      field.addEventListener("focusout", onOut);
    }
    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      document.removeEventListener("pointerdown", onDown, true);
      field.removeEventListener("keydown", onKey);
      field.removeEventListener("focusout", onOut);
      Cherrie.float.hide(pop);
      opts.onClose && opts.onClose();
      if (returnFocus && opts.focusEl) opts.focusEl.focus();
    }
    function destroy() {
      document.removeEventListener("pointerdown", onDown, true);
      field.removeEventListener("keydown", onKey);
      field.removeEventListener("focusout", onOut);
    }
    return { open, close, place, destroy, isOpen() { return isOpen; } };
  }

  /* 칸 틀을 만든다: 입력 칸을 .cherrie-date-box 로 감싸고 단추를 붙인다. */
  function button(cls, icon, label) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm ${cls}`;
    b.setAttribute("aria-label", label);
    const i = document.createElement("i");
    i.className = "cherrie-icon"; i.setAttribute("data-icon", icon);
    b.appendChild(i);
    return b;
  }

  function breakpoint(name) {
    const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--cherrie-bp-${name}`));
    return v > 0 ? v : 768;
  }
  function microtask(fn) { Promise.resolve().then(fn); }

  Cherrie.dateUtil = {
    pad, toISO, parseISO, today, addDays, addMonths,
    daysInMonth, startOfWeek, endOfWeek, startOfMonth, endOfMonth,
    weekdayShort, weekdayLong, fullName, format, parseDateText,
    toHHMM, parseHHMM, formatTime, parseTimeText, splitDateTime,
    timeZoneLabel, clampISO, uid, showError, floating, button,
    breakpoint, microtask
  };
})();

/* ── accordion.js ── */
/* Accordion — 행동은 <details>·<summary> 가 한다(열고 닫기, Enter·Space, 같은 name 끼리 하나만 열기, 찾기로 닫힌 절 열기).
   여기에는 명령형 도우미만 둔다. */
(() => {
  Cherrie.accordion = {
    toggle(item, force) {
      let d = Cherrie.byId(item);
      if (d && d.tagName !== "DETAILS") d = d.closest && d.closest("details");
      if (!d) return;
      d.open = typeof force === "boolean" ? force : !d.open;
    }
  };
})();

/* ── app-shell.js ── */
/* AppShell — 앱 바깥 틀의 행동.
   마크업: <div class="cherrie-app-shell" data-cherrie="app-shell">… 사이드바(.cherrie-sidebar)가 데스크톱 자리와 서랍(.cherrie-app-shell__drawer)에 한 벌씩 있다.
   - 서랍은 Drawer 의 규약 그대로다: 상단 막대의 단추 data-cherrie-open="서랍 id".
   - 두 사이드바의 선택 항목을 맞춘다(한쪽에서 고르면 다른 쪽도 같은 순서의 항목이 선택됨).
   - 서랍 안에서 항목을 고르면 서랍이 닫힌다.
   - 오른쪽 상세 패널: 단추 data-cherrie-toggle="상세 패널 id" 로 열고 닫는다(aria-expanded 를 맞춘다). 패널 안 [data-cherrie-close] 로도 닫힌다. */
(() => {
  const ITEM = ".cherrie-sidebar__item, .cherrie-sidebar__sublink";

  function items(nav) {
    return [].slice.call(nav.querySelectorAll(`a${ITEM.replace(", ", ", a")}`));
  }

  const openers = new WeakMap();

  /* 상세 칸은 모달이 아니다: 막이 없고 목록은 계속 눌린다. 열면 칸의 머리로 포커스가 가고,
     닫으면(Esc·닫기 단추) 연 요소로 돌아간다. opener 를 주면 그 요소로 돌아간다(행을 눌러 연 경우). */
  function setDetail(panel, open, opener) {
    if (!panel) return;
    const root = panel.closest(".cherrie-app-shell");
    if (open) {
      if (opener || panel.hidden) openers.set(panel, opener || document.activeElement);
      const was = panel.hidden;
      panel.hidden = false;
      if (was) {
        Cherrie.motion.replay(panel, "is-entering");
        const head = panel.querySelector(".cherrie-app-shell__detail-title, h2, h3") || panel;
        if (!head.hasAttribute("tabindex")) head.tabIndex = -1;
        head.focus({ preventScroll: true });
      }
    } else if (!panel.hidden) {
      panel.hidden = true;
      const back = openers.get(panel);
      if (back && document.contains(back) && back.focus) back.focus();
    }
    if (!root) return;
    [].forEach.call(root.querySelectorAll(`[data-cherrie-toggle="${panel.id}"]`), b => {
      b.setAttribute("aria-expanded", open ? "true" : "false");
    });
    panel.dispatchEvent(new CustomEvent(open ? "cherrie-app-shell:detail-open" : "cherrie-app-shell:detail-close", { bubbles: true }));
  }
  function openDetail(idOrEl, opener) { setDetail(Cherrie.byId(idOrEl), true, opener); }
  function closeDetail(idOrEl) { setDetail(Cherrie.byId(idOrEl), false); }

  function toggleDetail(idOrEl) {
    const panel = Cherrie.byId(idOrEl);
    if (panel) setDetail(panel, panel.hidden);
  }

  Cherrie.register("app-shell", root => {
    function onSelect(e) {
      const nav = e.target.closest ? e.target.closest(".cherrie-sidebar") : null;
      if (!nav || !e.detail || !e.detail.item) return;
      const idx = items(nav).indexOf(e.detail.item);
      [].forEach.call(root.querySelectorAll(".cherrie-sidebar"), other => {
        if (other === nav) return;
        const list = items(other);
        if (idx < 0 || !list[idx]) return;
        [].forEach.call(other.querySelectorAll('[aria-current="page"]'), n => { n.removeAttribute("aria-current"); });
        list[idx].setAttribute("aria-current", "page");
      });
      const drawer = nav.closest(".cherrie-app-shell__drawer");
      if (drawer && Cherrie.drawer) Cherrie.drawer.close(drawer);
    }
    function onClick(e) {
      const t = e.target.closest && e.target.closest("[data-cherrie-toggle]");
      if (t && root.contains(t)) { toggleDetail(t.getAttribute("data-cherrie-toggle")); return; }
      const c = e.target.closest && e.target.closest(".cherrie-app-shell__detail [data-cherrie-close]");
      if (c && root.contains(c)) setDetail(c.closest(".cherrie-app-shell__detail"), false);
    }
    // 상세 칸 안에서 Esc: 칸을 닫는다(서랍·메뉴가 위에 떠 있으면 그쪽이 먼저 받는다)
    function onKey(e) {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      const p = e.target.closest && e.target.closest(".cherrie-app-shell__detail");
      if (p && root.contains(p)) { e.preventDefault(); setDetail(p, false); }
    }
    root.addEventListener("cherrie-sidebar:select", onSelect);
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return function cleanup() {
      root.removeEventListener("cherrie-sidebar:select", onSelect);
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
    };
  });

  Cherrie.appShell = { toggleDetail, setDetail, openDetail, closeDetail };
})();

/* ── banner.js ── */
/* Banner — 닫기 단추와 닫힘 움직임. 닫았다는 사실은 이벤트 cherrie-banner:dismiss 로만 알린다(기억은 소비자 몫).
   마크업: <div class="cherrie-banner cherrie-banner--info" data-cherrie="banner" role="status"> … <button class="cherrie-banner__close" data-cherrie-close aria-label="닫기"> */
(() => {
  Cherrie.register("banner", el => {
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && el.contains(c)) dismiss(el);
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  function dismiss(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (!el || el.hidden) return;
    const ev = new CustomEvent("cherrie-banner:dismiss", { bubbles: true, cancelable: true, detail: { banner: el } });
    if (!el.dispatchEvent(ev)) return; // 소비자가 막으면 그대로 둔다
    Cherrie.motion.leave(el, () => { el.hidden = true; });
  }

  function show(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (!el) return;
    el.removeAttribute("data-closing");
    el.hidden = false;
  }

  Cherrie.banner = { dismiss, show };
})();

/* ── bottom-sheet.js ── */
/* BottomSheet — 휴대폰 아래에서 올라오는 시트. 높이 단계(half·full), 끌어 내려 닫기, 본문 스크롤과 끌기 구분.
   마크업: <dialog class="cherrie-bottom-sheet" id="id" data-cherrie="bottom-sheet" data-snap="half" aria-labelledby="…">
             <section class="cherrie-bottom-sheet__panel"> 손잡이(button.__grabber) · __head · __body </section></dialog>
   <dialog> 의 showModal() 로 열린다. 바깥 비활성·포커스 가두기·연 요소로 복귀는 브라우저가 한다.
   여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close. cherrie-bottom-sheet--adaptive 는 768px 이상에서 가운데 상자로 보인다. */
(() => {
  const TOP_GAP = 32;          // CSS 의 --cherrie-space-32 (full 일 때 위에 남는 틈)
  const DRAG_START = 6;

  function isSheet(el) { return !!el && el.nodeType === 1 && /(^|\s)bottom-sheet(\s|$)/.test(el.getAttribute("data-cherrie") || ""); }
  function modalMode(root) {
    return root.classList.contains("cherrie-bottom-sheet--adaptive") && window.matchMedia("(min-width: 768px)").matches;
  }
  function dispatch(root, name, detail) { root.dispatchEvent(new CustomEvent(`cherrie-bottom-sheet:${name}`, { bubbles: true, detail: detail || {} })); }

  function setup(root) {
    const panel = root.querySelector(".cherrie-bottom-sheet__panel");
    const body = root.querySelector(".cherrie-bottom-sheet__body");
    const grabber = root.querySelector(".cherrie-bottom-sheet__grabber");
    if (root.tagName !== "DIALOG" || !panel) return null;
    let isOpen = false;
    let drag = null;       // 진행 중인 포인터 제스처
    let swallowClick = false;
    const dismissible = root.getAttribute("data-dismissible") !== "false";

    if (!panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    if (grabber) {
      grabber.setAttribute("type", "button");
      if (!grabber.hasAttribute("aria-label")) grabber.setAttribute("aria-label", "시트 높이 바꾸기");
    }
    if (!root.hasAttribute("data-snap")) root.setAttribute("data-snap", "half");

    function snapName() { return root.getAttribute("data-snap") === "full" ? "full" : "half"; }
    function heights() {
      const O = root.clientHeight, H = panel.offsetHeight;
      return { O, H, full: 0, half: Math.max(0, H - Math.round(O * 0.5)), closed: H };
    }
    function yFor(name) { const h = heights(); return name === "full" ? h.full : h.half; }
    function applySnap() {
      if (modalMode(root)) { panel.style.removeProperty("--_y"); return; }
      panel.style.setProperty("--_y", `${yFor(snapName())}px`);
    }
    function setSnap(name, silent) {
      name = name === "full" ? "full" : "half";
      root.setAttribute("data-snap", name);
      applySnap();
      if (!silent) dispatch(root, "snap", { snap: name });
    }
    function updateTop() { if (body) body.setAttribute("data-at-top", body.scrollTop <= 0 ? "true" : "false"); }

    /* ---- 끌기 ---- */
    function onDown(e) {
      if (!isOpen || modalMode(root) || e.button > 0) return;
      if (e.target.closest && e.target.closest("input,textarea,select,[contenteditable],[data-no-drag]")) return;
      const fromBody = !!(body && body.contains(e.target));
      drag = { id: e.pointerId, y0: e.clientY, t0: performance.now(), last: e.clientY, lastT: performance.now(), v: 0, base: yFor(snapName()), fromBody, scroll0: body ? body.scrollTop : 0, active: false, touch: e.pointerType === "touch" };
    }
    function startDrag() {
      drag.active = true;
      root.setAttribute("data-dragging", "");
      try { panel.setPointerCapture(drag.id); } catch (err) { /* 무시 */ }
    }
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const dy = e.clientY - drag.y0;
      const now = performance.now();
      if (now - drag.lastT > 0) { drag.v = (e.clientY - drag.last) / (now - drag.lastT); }
      drag.last = e.clientY; drag.lastT = now;
      if (!drag.active) {
        if (Math.abs(dy) < DRAG_START) return;
        if (drag.fromBody) {
          if (drag.scroll0 > 0 || (body && body.scrollTop > 0)) { drag = null; return; }   // 본문이 맨 위가 아니면 본문 스크롤이 먼저다
          if (dy < 0 && snapName() === "full") {
            // 맨 위에서 위로 끌기: 시트는 이미 전체이므로 본문을 직접 민다(터치는 이 구간에서 기본 스크롤이 꺼져 있다)
            if (drag.touch && body) { body.scrollTop = -(dy + DRAG_START); }
            else if (!drag.touch) { drag = null; }
            return;
          }
        }
        startDrag();
      }
      e.preventDefault();
      let y = drag.base + dy;
      const h = heights();
      if (y < 0) y = 0;
      if (y > h.closed) y = h.closed;
      if (!dismissible && y > h.half) y = h.half;
      panel.style.setProperty("--_y", `${y}px`);
      drag.y = y;
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag; drag = null;
      if (!d.active) return;
      root.removeAttribute("data-dragging");
      try { panel.releasePointerCapture(d.id); } catch (err) { /* 무시 */ }
      swallowClick = true; setTimeout(() => { swallowClick = false; }, 0);
      const h = heights();
      const y = d.y != null ? d.y : d.base;
      const proj = y + d.v * 200; // 지금 속도가 200ms 더 이어졌을 때의 자리
      const targets = [{ n: "full", y: h.full }, { n: "half", y: h.half }];
      if (dismissible) targets.push({ n: "close", y: h.closed });
      let best = targets[0];
      targets.forEach(t => { if (Math.abs(t.y - proj) < Math.abs(best.y - proj)) best = t; });
      // 전체에서 한 번 휙 내린다고 바로 닫히지는 않는다: 실제 자리가 절반 아래 중간을 넘어야 닫힌다
      if (best.n === "close" && d.base === h.full && y < h.half + (h.closed - h.half) / 2) best = targets[1];
      if (best.n === "close") { close(true); return; }
      setSnap(best.n);
    }
    function onClickCapture(e) {
      if (swallowClick) { e.preventDefault(); e.stopPropagation(); swallowClick = false; }
    }

    function onGrabberKey(e) {
      if (e.key === "ArrowUp") { e.preventDefault(); setSnap("full"); }
      else if (e.key === "ArrowDown") { e.preventDefault(); setSnap("half"); }
    }
    function onGrabberClick() { setSnap(snapName() === "half" ? "full" : "half"); }

    /* ---- 열고 닫기 ---- */
    function onRootClick(e) {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && root.contains(c) && c.closest('[data-cherrie~="bottom-sheet"]') === root) close(true);
    }
    function onResize() { if (isOpen) applySnap(); }

    function open() {
      if (isOpen) return;
      isOpen = true;
      root.removeAttribute("data-dragging");
      Cherrie.modal.open(root);
      applySnap();
      updateTop();
      const first = panel.querySelector("[data-autofocus],[autofocus]") ||
        (body && body.querySelector(Cherrie.focus.selector)) || panel;
      first.focus({ preventScroll: true });
      dispatch(root, "open");
    }
    function close() {
      if (!isOpen) return;
      drag = null;
      root.removeAttribute("data-dragging");
      Cherrie.modal.close(root);
    }
    /* 닫힘의 끝. Esc 를 거푸 눌러 움직임 없이 바로 닫혀도 여기로 온다 */
    function onClose() {
      isOpen = false;
      dispatch(root, "close");
    }
    /* 닫을 수 없는 시트: Esc 를 브라우저보다 먼저 삼킨다(안에 뜬 팝오버가 있으면 그쪽이 Esc 를 받게 둔다) */
    function onKey(e) {
      if (e.key === "Escape" && !dismissible && !root.querySelector(":popover-open")) e.preventDefault();
    }

    root.addEventListener("click", onRootClick);
    root.addEventListener("close", onClose);
    root.addEventListener("keydown", onKey);
    const unbind = Cherrie.modal.bind(root, () => { if (dismissible) close(); });
    panel.addEventListener("pointerdown", onDown);
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerup", onUp);
    panel.addEventListener("pointercancel", onUp);
    panel.addEventListener("click", onClickCapture, true);
    if (grabber) { grabber.addEventListener("keydown", onGrabberKey); grabber.addEventListener("click", onGrabberClick); }
    if (body) body.addEventListener("scroll", updateTop, { passive: true });
    window.addEventListener("resize", onResize);

    const api = {
      open, close,
      snap(n) { if (n) setSnap(n); return snapName(); },
      isOpen() { return isOpen; }
    };
    inst.set(root, api);
    return function cleanup() {
      unbind();
      root.removeEventListener("click", onRootClick);
      root.removeEventListener("close", onClose);
      root.removeEventListener("keydown", onKey);
      panel.removeEventListener("pointerdown", onDown);
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerup", onUp);
      panel.removeEventListener("pointercancel", onUp);
      panel.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("resize", onResize);
      inst.delete(root);
    };
  }

  const inst = new WeakMap();
  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!btn) return;
    const t = Cherrie.byId(btn.getAttribute("data-cherrie-open"));
    if (isSheet(t)) { e.preventDefault(); const a = get(t); if (a) a.open(); }
  });

  Cherrie.register("bottom-sheet", setup);
  Cherrie.bottomSheet = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); },
    snap(idOrEl, name) { const a = get(idOrEl); return a ? a.snap(name) : undefined; }
  };
})();

/* ── calendar.js ── */
/* Calendar — 달력(WAI-ARIA grid).
   <div class="cherrie-calendar" data-cherrie="calendar" data-value="2026-10-17"></div>
   data-value · data-min · data-max (YYYY-MM-DD) · data-mode="single|range" · data-start/data-end(범위) · data-week-start="0|1"
   data-months="1|2" · data-disable-weekends · data-name(숨은 입력 이름) · data-name-start/data-name-end(범위)
   data-month="YYYY-MM"(값이 없을 때 처음 보이는 달. 없으면 이번 달)
   data-today="YYYY-MM-DD"(「오늘」 표시의 기준일. 없으면 Cherrie.config({now}) · <html data-cherrie-now>, 그것도 없으면 기기 시계)
   data-marks='{"2026-12-05":3}' · data-mark-label="일정 {n}건"(날마다 점·개수 표시와 낭독 문구)
   명령형: Cherrie.calendar.mount(el, opts) → 제어기. DateInput·DateRangeInput 이 이것을 쓴다.
          Cherrie.calendar.mark(el, { "2026-12-05": 3 }, { label: "일정 {n}건" }) → 날마다 표시. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // data-cherrie 달력이 문서에서 빠질 때의 상태(snapshot). 다시 붙으면 이어받는다
  let seq = 0;
  let U;

  function mount(el, userOpts) {
    U = Cherrie.dateUtil;
    const o = {
      mode: "single", weekStart: 0, months: 1, min: "", max: "", isDisabled: null,
      value: "", start: "", end: "", name: "", nameStart: "", nameEnd: "",
      onChange: null, onHover: null, onView: null, marks: null, markLabel: "", month: ""
    };
    Object.keys(userOpts || {}).forEach(k => { if (userOpts[k] !== undefined) o[k] = userOpts[k]; });

    const uid = `cherrie-cal-${++seq}`;
    const todayISO = U.toISO(U.today(el));
    const st = {
      mode: "days",                 /* days | months | years */
      value: o.value || "",         /* 단일 선택 */
      start: o.start || "", end: o.end || "",
      hover: "",
      focus: "",                    /* 포커스를 받는 날(ISO) */
      vy: 0, vm: 0,                 /* 보이는 첫 달 */
      py: 0,                        /* 달 고르기 보기의 연도 */
      ys: 0                         /* 연 고르기 보기의 첫 연도 */
    };

    /* ── 뼈대 ── */
    el.classList.add("cherrie-calendar");
    el.innerHTML =
      '<div class="cherrie-calendar__head">' +
        '<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--prev"><i class="cherrie-icon" data-icon="caret-left"></i></button>' +
        '<button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-calendar__title" data-i="0" aria-live="polite"></button>' +
        '<button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-calendar__title" data-i="1" aria-live="polite"></button>' +
        '<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-calendar__nav cherrie-calendar__nav--next"><i class="cherrie-icon" data-icon="caret-right"></i></button>' +
      '</div>' +
      '<div class="cherrie-calendar__body"><div class="cherrie-calendar__panes"></div></div>';
    Cherrie.init(el.querySelector(".cherrie-calendar__head"));
    const head = el.querySelector(".cherrie-calendar__head");
    const prevBtn = el.querySelector(".cherrie-calendar__nav--prev");
    const nextBtn = el.querySelector(".cherrie-calendar__nav--next");
    const titles = [].slice.call(el.querySelectorAll(".cherrie-calendar__title"));
    const body = el.querySelector(".cherrie-calendar__body");
    const panes = el.querySelector(".cherrie-calendar__panes");
    let hiddenA = null, hiddenB = null;
    let marks = {};

    /* ── 날짜 판정 ── */
    function disabledISO(iso) {
      if ((o.min && iso < o.min) || (o.max && iso > o.max)) return true;
      return !!(o.isDisabled && o.isDisabled(U.parseISO(iso), iso));
    }
    function isRange() { return o.mode === "range"; }
    function viewFirst() { return new Date(st.vy, st.vm, 1); }
    function inView(d) {
      const idx = (d.getFullYear() - st.vy) * 12 + d.getMonth() - st.vm;
      return idx >= 0 && idx < o.months;
    }
    function setView(d) { st.vy = d.getFullYear(); st.vm = d.getMonth(); }
    function clampFocus(d) {
      const iso = U.toISO(d);
      const c = U.clampISO(iso, o.min, o.max);
      return c === iso ? d : U.parseISO(c);
    }
    function initFocus() {
      const base = st.value || st.start || (st.focus) || (o.month ? `${o.month}-01` : todayISO);
      const raw = U.parseISO(base) || U.today(el);
      let d = clampFocus(raw);
      /* 시작 날이 꺼져 있으면 가까운 앞날 중 고를 수 있는 날로. 62일 안에 없으면 처음 날(이번 달)에 둔다 */
      let found = !disabledISO(U.toISO(d));
      for (let i = 0; i < 62 && !found; i++) {
        const nx = U.addDays(d, 1);
        if (o.max && U.toISO(nx) > o.max) break;
        d = nx;
        found = !disabledISO(U.toISO(d));
      }
      if (!found) d = raw; /* 고를 수 있는 날이 없으면 마지막 달이 아니라 이번 달(data-month)을 보인다 */
      st.focus = U.toISO(d);
      setView(d);
    }

    /* ── 그리기 ── */
    function daysHTML(y, m, paneIdx) {
      const first = new Date(y, m, 1);
      const from = U.startOfWeek(first, o.weekStart);
      let h = `<div class="cherrie-calendar__pane"><table class="cherrie-calendar__grid" role="grid" aria-labelledby="${uid}-t${paneIdx}" data-pane-month="${y}-${U.pad(m + 1)}"><thead><tr>`;
      for (let i = 0; i < 7; i++) {
        const wd = (o.weekStart + i) % 7;
        h += `<th scope="col" abbr="${U.weekdayLong(wd)}">${U.weekdayShort(wd)}</th>`;
      }
      h += '</tr></thead><tbody>';
      for (let r = 0; r < 6; r++) {
        h += '<tr>';
        for (let c = 0; c < 7; c++) {
          const d = U.addDays(from, r * 7 + c);
          const iso = U.toISO(d);
          h += `<td role="gridcell" data-date="${iso}"${d.getMonth() !== m ? ' data-outside' : ''}><button type="button" class="cherrie-calendar__day" tabindex="-1" data-date="${iso}" aria-label="${U.fullName(d)}">${d.getDate()}</button></td>`;
        }
        h += '</tr>';
      }
      return `${h}</tbody></table></div>`;
    }
    function monthsHTML() {
      let h = `<div class="cherrie-calendar__picker" role="group" aria-label="${st.py}년의 월">`;
      for (let m = 0; m < 12; m++) {
        const dis = o.max && `${st.py}-${U.pad(m + 1)}` > o.max.slice(0, 7) || o.min && `${st.py}-${U.pad(m + 1)}` < o.min.slice(0, 7);
        h += `<button type="button" class="cherrie-calendar__pick" data-month="${m}"${st.py === st.vy && m === st.vm ? ' aria-pressed="true"' : ' aria-pressed="false"'}${`${st.py}-${U.pad(m + 1)}` === todayISO.slice(0, 7) ? ' aria-current="date"' : ''}${dis ? ' aria-disabled="true"' : ''}>${m + 1}월</button>`;
      }
      return `${h}</div>`;
    }
    function yearsHTML() {
      let h = '<div class="cherrie-calendar__picker" role="group" aria-label="연도">';
      for (let i = 0; i < 12; i++) {
        const y = st.ys + i;
        const dis = o.max && y > +o.max.slice(0, 4) || o.min && y < +o.min.slice(0, 4);
        h += `<button type="button" class="cherrie-calendar__pick" data-year="${y}"${y === st.vy ? ' aria-pressed="true"' : ' aria-pressed="false"'}${y === +todayISO.slice(0, 4) ? ' aria-current="date"' : ''}${dis ? ' aria-disabled="true"' : ''}>${y}년</button>`;
      }
      return `${h}</div>`;
    }

    function renderHead() {
      el.setAttribute("data-view", st.mode); // 보는 판(날·달·연). 선택 방식 data-mode(single·range)와 겹치지 않게 이름을 따로 둔다
      el.setAttribute("data-months", String(o.months));
      const n = st.mode === "days" ? o.months : 1;
      titles.forEach((t, i) => {
        t.hidden = i >= n;
        t.id = `${uid}-t${i}`;
        if (i >= n) return;
        if (st.mode === "days") {
          const d = new Date(st.vy, st.vm + i, 1);
          t.textContent = `${d.getFullYear()}년 ${d.getMonth() + 1}월`;
          t.setAttribute("aria-label", `연·월 고르기, 현재 ${d.getFullYear()}년 ${d.getMonth() + 1}월`);
          t.setAttribute("aria-expanded", "false");
        } else if (st.mode === "months") {
          t.textContent = `${st.py}년`;
          t.setAttribute("aria-label", `연도 고르기, 현재 ${st.py}년`);
          t.setAttribute("aria-expanded", "true");
        } else {
          t.textContent = `${st.ys}년 – ${st.ys + 11}년`;
          t.setAttribute("aria-label", "달력으로 돌아가기");
          t.setAttribute("aria-expanded", "true");
        }
      });
      const unit = st.mode === "days" ? "달" : st.mode === "months" ? "해" : "12년";
      prevBtn.setAttribute("aria-label", `이전 ${unit}`);
      nextBtn.setAttribute("aria-label", `다음 ${unit}`);
      let pm, nm;
      if (st.mode === "days") {
        pm = o.min && U.toISO(viewFirst()).slice(0, 7) <= o.min.slice(0, 7);
        nm = o.max && U.toISO(new Date(st.vy, st.vm + o.months - 1, 1)).slice(0, 7) >= o.max.slice(0, 7);
      } else if (st.mode === "months") {
        pm = o.min && st.py <= +o.min.slice(0, 4);
        nm = o.max && st.py >= +o.max.slice(0, 4);
      } else {
        pm = o.min && st.ys <= +o.min.slice(0, 4);
        nm = o.max && st.ys + 11 >= +o.max.slice(0, 4);
      }
      prevBtn.disabled = !!pm;
      nextBtn.disabled = !!nm;
    }

    /* dir: "next" | "prev" | "none" | null(움직임 없음). 바뀐 쪽에서 들어오고 이전 쪽은 반대로 나간다. */
    function renderBody(dir) {
      let ghost = null;
      if (dir && dir !== "none" && panes.firstChild && !Cherrie.motion.reduced()) {
        ghost = document.createElement("div");
        ghost.className = "cherrie-calendar__ghost";
        ghost.setAttribute("aria-hidden", "true");
        ghost.setAttribute("data-dir", dir);
        ghost.innerHTML = panes.innerHTML;
        [].forEach.call(ghost.querySelectorAll("[tabindex],[id],[aria-labelledby]"), n => {
          n.removeAttribute("id"); n.removeAttribute("aria-labelledby"); n.setAttribute("tabindex", "-1");
        });
        ghost.inert = true;
      }
      if (st.mode === "days") {
        let h = "";
        for (let i = 0; i < o.months; i++) {
          const d = new Date(st.vy, st.vm + i, 1);
          h += daysHTML(d.getFullYear(), d.getMonth(), i);
        }
        panes.innerHTML = h;
      } else {
        panes.innerHTML = st.mode === "months" ? monthsHTML() : yearsHTML();
      }
      renderHead();
      refresh();
      if (dir) {
        panes.setAttribute("data-dir", dir);
        if (!Cherrie.motion.reduced()) Cherrie.motion.replay(panes, "cherrie-calendar__enter");
      }
      if (ghost) {
        body.appendChild(ghost);
        const gone = () => { if (ghost.parentNode) ghost.parentNode.removeChild(ghost); };
        ghost.addEventListener("animationend", gone);
        setTimeout(gone, 600);
      }
    }

    function rangeKind(iso) {
      const s = st.start;
      let e = st.end;
      let preview = false;
      if (!s) return null;
      if (!e) {
        if (!st.hover) return iso === s ? { kind: "single" } : null;
        e = st.hover; preview = true;
      }
      const lo = s < e ? s : e, hi = s < e ? e : s;
      if (iso < lo || iso > hi) return null;
      const kind = lo === hi ? "single" : iso === lo ? "start" : iso === hi ? "end" : "middle";
      return { kind, preview: preview && iso !== s };
    }

    function refresh() {
      if (st.mode !== "days") return;
      const cells = panes.querySelectorAll("td[data-date]");

      for (const td of cells) {
        const btn = td.firstChild, iso = td.getAttribute("data-date");
        /* 다른 달 날짜 표시는 그릴 때뿐 아니라 갱신 때마다 표의 달(data-pane-month)과 견줘 다시 붙인다 */
        const paneMonth = td.closest("table")?.getAttribute("data-pane-month");
        if (paneMonth) iso.slice(0, 7) !== paneMonth ? td.setAttribute("data-outside", "") : td.removeAttribute("data-outside");
        let sel = false, kind = null, pv = false;
        if (isRange()) {
          const rk = rangeKind(iso);
          if (rk) { kind = rk.kind; pv = !!rk.preview; sel = kind !== "middle" && !pv; }
        } else sel = iso === st.value;
        const ariaSel = isRange() ? !!(kind && !pv) : sel;
        td.setAttribute("aria-selected", ariaSel ? "true" : "false");
        td.toggleAttribute("data-selected", ariaSel);
        kind ? td.setAttribute("data-range", kind) : td.removeAttribute("data-range");
        pv ? td.setAttribute("data-preview", "") : td.removeAttribute("data-preview");
        const dis = disabledISO(iso);
        dis ? btn.setAttribute("aria-disabled", "true") : btn.removeAttribute("aria-disabled");
        iso === todayISO ? btn.setAttribute("aria-current", "date") : btn.removeAttribute("aria-current");
        markCell(td, btn, iso);
        btn.setAttribute("tabindex", iso === st.focus && !td.hasAttribute("data-outside") ? "0" : "-1");
      }

      /* 포커스 날이 이 화면에 없으면(2달 보기의 바깥 날 등) 첫 날이 받는다 */
      if (!panes.querySelector('.cherrie-calendar__day[tabindex="0"]')) {
        const first = panes.querySelector("td:not([data-outside]) .cherrie-calendar__day:not([aria-disabled])") || panes.querySelector(".cherrie-calendar__day");
        if (first) first.setAttribute("tabindex", "0");
      }
    }

    /* ── 날마다 표시 ── */
    function markCount(v) {
      if (v && typeof v === "object") v = v.count;
      if (v === true) return 1;
      v = Number(v);
      return v > 0 ? Math.floor(v) : 0;
    }
    function markText(iso) {
      const v = marks[iso], n = markCount(v);
      if (!n) return "";
      if (v && typeof v === "object" && v.label) return String(v.label).replace("{n}", n);
      if (v === true) return o.markLabel ? o.markLabel.replace("{n}", 1) : "표시 있음";
      return (o.markLabel || "{n}건").replace("{n}", n);
    }
    function markCell(td, btn, iso) {
      const n = markCount(marks[iso]);
      const base = btn.getAttribute("data-label") || btn.getAttribute("aria-label");
      if (!btn.hasAttribute("data-label")) btn.setAttribute("data-label", base);
      if (n) {
        td.setAttribute("data-mark", String(Math.min(n, 3)));
        btn.setAttribute("aria-label", `${base}, ${markText(iso)}`);
      } else {
        td.removeAttribute("data-mark");
        btn.setAttribute("aria-label", base);
      }
    }
    function setMarks(map, opts) {
      marks = {};
      Object.keys(map || {}).forEach(k => { if (U.parseISO(k)) marks[k] = map[k]; });
      if (opts && opts.label !== undefined) o.markLabel = opts.label || "";
      if (st.mode === "days") refresh();
    }

    function focusDay() {
      const b = panes.querySelector('.cherrie-calendar__day[tabindex="0"]');
      if (b) b.focus();
    }
    function focusPick() {
      const b = panes.querySelector('.cherrie-calendar__pick[aria-pressed="true"]') || panes.querySelector(".cherrie-calendar__pick");
      if (b) b.focus();
    }

    /* ── 값 바꾸기 ── */
    function syncHidden() {
      function put(node, name, v) {
        if (!name) { if (node) node.remove(); return null; }
        if (!node) { node = document.createElement("input"); node.type = "hidden"; el.appendChild(node); }
        node.name = name; node.value = v || "";
        return node;
      }
      if (isRange()) {
        hiddenA = put(hiddenA, o.nameStart, st.start);
        hiddenB = put(hiddenB, o.nameEnd, st.end);
      } else hiddenA = put(hiddenA, o.name, st.value);
    }
    function emit(extra) {
      syncHidden();
      const detail = isRange() ? { start: st.start, end: st.end, complete: !!(st.start && st.end) } : { value: st.value };
      if (extra) for (const k in extra) detail[k] = extra[k];
      o.onChange && o.onChange(detail);
      el.dispatchEvent(new CustomEvent("cherrie-calendar:change", { bubbles: true, detail })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ el.dispatchEvent(new CustomEvent("calendar:change", { bubbles: true, detail }));
    }

    function goToMonth(d, dir) {
      setView(d);
      renderBody(dir);
    }
    function choose(iso) {
      if (disabledISO(iso)) return;
      const d = U.parseISO(iso);
      st.focus = iso;
      if (isRange()) {
        if (!st.start || st.end) { st.start = iso; st.end = ""; st.hover = ""; }
        else {
          if (iso < st.start) { st.end = st.start; st.start = iso; } else st.end = iso;
          st.hover = "";
        }
      } else st.value = iso;
      if (!inView(d)) {
        goToMonth(d, iso > U.toISO(new Date(st.vy, st.vm + o.months - 1, 1)) ? "next" : "prev");
      } else refresh();
      focusDay();
      emit();
    }

    function moveFocus(d) {
      d = clampFocus(d);
      const iso = U.toISO(d);
      st.focus = iso;
      if (isRange() && st.start && !st.end) { st.hover = iso; o.onHover && o.onHover(iso); }
      if (!inView(d)) {
        const after = iso > U.toISO(new Date(st.vy, st.vm + o.months, 0));
        const target = after ? new Date(d.getFullYear(), d.getMonth() - (o.months - 1), 1) : new Date(d.getFullYear(), d.getMonth(), 1);
        setView(target);
        renderBody(after ? "next" : "prev");
      } else refresh();
      focusDay();
    }

    function shift(n) {
      if (st.mode === "days") {
        setView(new Date(st.vy, st.vm + n, 1));
        /* 포커스 날도 같은 만큼 옮겨 화면 안에 둔다(없는 날이면 말일) */
        st.focus = U.toISO(clampFocus(U.addMonths(U.parseISO(st.focus) || viewFirst(), n)));
        renderBody(n > 0 ? "next" : "prev");
        o.onView && o.onView({ year: st.vy, month: st.vm + 1 });
      } else if (st.mode === "months") {
        st.py += n; renderBody(n > 0 ? "next" : "prev");
      } else {
        st.ys += n * 12; renderBody(n > 0 ? "next" : "prev");
      }
    }

    function openPicker(paneIdx) {
      if (st.mode === "days") { st.mode = "months"; st.py = new Date(st.vy, st.vm + paneIdx, 1).getFullYear(); renderBody("none"); }
      else if (st.mode === "months") { st.mode = "years"; st.ys = st.py - 4; renderBody("none"); }
      else { st.mode = "days"; renderBody("none"); }
      if (st.mode === "days") focusDay(); else focusPick();
    }
    function backToDays(refocusTitle) {
      st.mode = "days";
      renderBody("none");
      if (refocusTitle) titles[0].focus(); else focusDay();
    }

    /* ── 이벤트 ── */
    function onClick(e) {
      const t = e.target;
      const day = t.closest && t.closest(".cherrie-calendar__day");
      if (day && panes.contains(day)) { choose(day.getAttribute("data-date")); return; }
      const pick = t.closest && t.closest(".cherrie-calendar__pick");
      if (pick && panes.contains(pick)) {
        if (pick.getAttribute("aria-disabled") === "true") return;
        if (pick.hasAttribute("data-month")) {
          const m = +pick.getAttribute("data-month");
          const f = U.parseISO(st.focus) || new Date(st.py, m, 1);
          const nf = clampFocus(new Date(st.py, m, Math.min(f.getDate(), U.daysInMonth(st.py, m))));
          st.focus = U.toISO(nf);
          setView(nf);
          st.mode = "days";
          renderBody("none");
          focusDay();
          o.onView && o.onView({ year: st.vy, month: st.vm + 1 });
        } else {
          st.py = +pick.getAttribute("data-year");
          st.mode = "months";
          renderBody("none");
          focusPick();
        }
        return;
      }
      if (t.closest(".cherrie-calendar__nav--prev")) { shift(-1); return; }
      if (t.closest(".cherrie-calendar__nav--next")) { shift(1); return; }
      const title = t.closest(".cherrie-calendar__title");
      if (title) openPicker(+title.getAttribute("data-i"));
    }

    function onKeyDown(e) {
      const t = e.target;
      if (e.key === "Escape" && st.mode !== "days") { e.stopPropagation(); e.preventDefault(); backToDays(false); return; }
      if (t.closest && t.closest(".cherrie-calendar__pick")) {
        const picks = [].slice.call(panes.querySelectorAll(".cherrie-calendar__pick"));
        const i = picks.indexOf(t.closest(".cherrie-calendar__pick"));
        const cols = o.months === 2 ? 4 : 3;
        let step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key];
        if (e.key === "Home") step = -i;
        if (e.key === "End") step = picks.length - 1 - i;
        if (step == null) return;
        e.preventDefault();
        const j = Math.max(0, Math.min(picks.length - 1, i + step));
        picks[j].focus();
        return;
      }
      const btn = t.closest && t.closest(".cherrie-calendar__day");
      if (!btn) return;
      const d = U.parseISO(btn.getAttribute("data-date"));
      let n = null;
      switch (e.key) {
        case "ArrowLeft": n = U.addDays(d, -1); break;
        case "ArrowRight": n = U.addDays(d, 1); break;
        case "ArrowUp": n = U.addDays(d, -7); break;
        case "ArrowDown": n = U.addDays(d, 7); break;
        case "PageUp": n = U.addMonths(d, e.shiftKey ? -12 : -1); break;
        case "PageDown": n = U.addMonths(d, e.shiftKey ? 12 : 1); break;
        case "Home": n = U.startOfWeek(d, o.weekStart); break;
        case "End": n = U.endOfWeek(d, o.weekStart); break;
        default: return;
      }
      e.preventDefault();
      moveFocus(n);
    }

    function onOver(e) {
      if (!isRange() || !st.start || st.end) return;
      const b = e.target.closest && e.target.closest(".cherrie-calendar__day");
      const iso = b ? b.getAttribute("data-date") : "";
      if (!iso || iso === st.hover) return;
      st.hover = iso; refresh();
      o.onHover && o.onHover(iso);
    }
    function onLeave() {
      if (!isRange() || !st.hover) return;
      st.hover = ""; refresh();
      o.onHover && o.onHover("");
    }
    function onFocusIn(e) {
      const b = e.target.closest && e.target.closest(".cherrie-calendar__day");
      if (!b) return;
      const iso = b.getAttribute("data-date");
      if (iso !== st.focus) {
        const old = panes.querySelector('.cherrie-calendar__day[tabindex="0"]');
        if (old) old.setAttribute("tabindex", "-1");
        b.setAttribute("tabindex", "0");
        st.focus = iso;
      }
    }

    el.addEventListener("click", onClick);
    el.addEventListener("keydown", onKeyDown);
    body.addEventListener("pointerover", onOver);
    body.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);

    /* ── 제어기 ── */
    function focusStart() {
      const d = U.parseISO(st.focus) || U.today(el);
      if (!inView(d)) { setView(d); renderBody(null); }
      focusDay();
    }
    function reset() {
      st.mode = "days"; st.hover = "";
      initFocus();
      const f = U.parseISO(st.focus);
      /* 범위 보기에서는 시작 달이 첫 달이 되게 */
      setView(f);
      renderBody(null);
    }
    const api = {
      el,
      getValue() { return st.value; },
      getRange() { return { start: st.start, end: st.end }; },
      setValue(iso) { st.value = iso || ""; if (iso) st.focus = iso; st.mode = "days"; const d = U.parseISO(st.focus); if (d && !inView(d)) setView(d); renderBody(null); syncHidden(); },
      setRange(s, e2) {
        st.start = s || ""; st.end = e2 || ""; st.hover = ""; st.mode = "days";
        if (s) st.focus = s;
        const d = U.parseISO(st.focus);
        if (d && !inView(d)) setView(d);
        renderBody(null); syncHidden();
      },
      setMarks,
      setView(y, m) { st.mode = "days"; setView(new Date(y, m - 1, 1)); renderBody(null); },
      setOptions(patch) {
        Object.keys(patch).forEach(k => { o[k] = patch[k]; });
        renderBody(null); syncHidden();
      },
      reset,
      focus: focusStart,
      /* 지금 설정·값·표시·보는 달. data-cherrie 달력이 문서에서 빠졌다가 다시 붙을 때 이것으로 다시 만든다 */
      snapshot() {
        const opts = {};
        Object.keys(o).forEach(k => { opts[k] = o[k]; });
        opts.value = st.value; opts.start = st.start; opts.end = st.end;
        opts.marks = Object.assign({}, marks);
        return { opts, vy: st.vy, vm: st.vm };
      },
      destroy() {
        el.removeEventListener("click", onClick);
        el.removeEventListener("keydown", onKeyDown);
        body.removeEventListener("pointerover", onOver);
        body.removeEventListener("pointerleave", onLeave);
        el.removeEventListener("focusin", onFocusIn);
        inst.delete(el);
      }
    };
    inst.set(el, api);
    if (o.marks) setMarks(o.marks);
    initFocus();
    renderBody(null);
    syncHidden();
    return api;
  }

  function fromData(el) {
    const d = el.dataset;
    const opts = {
      mode: d.mode === "range" ? "range" : "single",
      weekStart: d.weekStart === "1" ? 1 : 0,
      months: d.months === "2" ? 2 : 1,
      min: d.min || "", max: d.max || "",
      value: d.value || "", start: d.start || "", end: d.end || "",
      name: d.name || "", nameStart: d.nameStart || "", nameEnd: d.nameEnd || ""
    };
    if (d.disableWeekends !== undefined) opts.isDisabled = dt => { const w = dt.getDay(); return w === 0 || w === 6; };
    if (d.marks) { try { opts.marks = JSON.parse(d.marks); } catch (e) { /* 깨진 JSON 은 무시 */ } }
    if (d.markLabel) opts.markLabel = d.markLabel;
    if (/^\d{4}-\d{2}$/.test(d.month || "")) opts.month = d.month;
    return opts;
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    return el && inst.get(el);
  }

  Cherrie.dateUtil ? boot() : Promise.resolve().then(boot);
  function boot() {
    Cherrie.register("calendar", el => {
      // 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 떼기 직전의 설정(setOptions 포함)·고른 값·표시·보는 달을 잇는다
      const was = kept.get(el);
      kept.delete(el);
      const api = mount(el, was ? was.opts : fromData(el));
      if (was) api.setView(was.vy, was.vm + 1);
      return function cleanup() {
        kept.set(el, api.snapshot());
        api.destroy();
      };
    });
  }
  /* 날마다 표시를 건다. map: { "YYYY-MM-DD": 개수 | true | { count, label } }. 이전 표시는 모두 바뀐다. */
  function mark(idOrEl, map, opts) {
    const api = get(idOrEl);
    if (api) api.setMarks(map, opts);
    return api;
  }
  Cherrie.calendar = { mount, get, mark };
})();

/* ── chart-actions.js ── */
/* Chart 동작 — 범례로 계열 켜고 끄기, 키보드로 값 훑기. 그리기(chart.js)가 단 data-cherrie-part·data-key·data-count·data-chart-id 로 찾는다.
   문서에 위임으로 붙으므로 그리기보다 먼저 붙어도 된다. 헤드리스에서는 코어 chart 가 같은 일을 한다.
   알림: cherrie-chart:series { hidden: 꺼진 계열[] }, cherrie-chart:active { index(풀면 -1), key }. 그리기가 받아 다시 그리고 툴팁을 띄운다.
   그리기가 가리킨 점은 cherrie-chart:ask { name: "point"|"clear", index } 로 온다. */
(() => {
  const states = new WeakMap();
  const KEYS = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Home", "End", "Escape"];

  /** 그 차트의 상태. 다시 그리면(data-chart-id 가 바뀌면) 처음으로 */
  function stateOf(root) {
    const id = root.getAttribute("data-chart-id") || "";
    let st = states.get(root);
    if (!st || st.id !== id) { st = { id, hidden: {}, active: -1 }; states.set(root, st); }
    return st;
  }
  const items = root => Array.prototype.slice.call(root.querySelectorAll('[data-cherrie-part="legend-item"]'));
  const count = root => {
    const plot = root.querySelector('[data-cherrie-part="plot"]');
    return plot ? Number(plot.getAttribute("data-count")) || 0 : 0;
  };
  function emit(root, name, detail) { root.dispatchEvent(new CustomEvent(`cherrie-chart:${name}`, { detail, bubbles: true })); }
  function move(root, index, key) {
    const st = stateOf(root);
    if (index === st.active && !key) return;
    st.active = index;
    emit(root, "active", { index, key });
  }

  function syncLegend(root) {
    const st = stateOf(root);
    const bs = items(root);
    const vis = bs.filter(b => !st.hidden[b.getAttribute("data-key")]);
    bs.forEach(b => {
      const hid = !!st.hidden[b.getAttribute("data-key")];
      b.setAttribute("aria-pressed", hid ? "false" : "true");
      if (!hid && vis.length === 1) b.setAttribute("aria-disabled", "true"); else b.removeAttribute("aria-disabled");
    });
  }
  function toggle(root, key, isolate) {
    const st = stateOf(root);
    const keys = items(root).map(b => b.getAttribute("data-key"));
    const vis = keys.filter(k => !st.hidden[k]);
    const h = {};
    if (isolate) {
      const only = vis.length === 1 && vis[0] === key;
      keys.forEach(k => { h[k] = only ? false : k !== key; });
    } else {
      if (!st.hidden[key] && vis.length === 1) return; // 마지막 하나는 끄지 않는다
      Object.keys(st.hidden).forEach(k => { h[k] = st.hidden[k]; });
      h[key] = !h[key];
    }
    st.hidden = h;
    st.active = -1;
    syncLegend(root);
    emit(root, "series", { hidden: keys.filter(k => h[k]) });
  }

  const chartOf = el => el.closest('[data-chart-id]');
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest('[data-cherrie-part="legend-item"]');
    const root = b && chartOf(b);
    if (root) toggle(root, b.getAttribute("data-key"), e.shiftKey);
  });
  document.addEventListener("keydown", e => {
    const plot = e.target.closest && e.target.closest('[data-cherrie-part="plot"]');
    const root = plot && chartOf(plot);
    if (!root || KEYS.indexOf(e.key) < 0) return;
    const n = count(root), cur = stateOf(root).active;
    if (!n) return;
    if (e.key === "Escape") { if (cur >= 0) { e.preventDefault(); move(root, -1, true); } return; }
    const next = { ArrowLeft: cur < 0 ? n - 1 : Math.max(0, cur - 1), ArrowUp: cur < 0 ? n - 1 : Math.max(0, cur - 1),
      ArrowRight: cur < 0 ? 0 : Math.min(n - 1, cur + 1), ArrowDown: cur < 0 ? 0 : Math.min(n - 1, cur + 1), Home: 0, End: n - 1 }[e.key];
    e.preventDefault();
    move(root, next, true);
  });
  document.addEventListener("focusout", e => {
    const plot = e.target.closest && e.target.closest('[data-cherrie-part="plot"]');
    if (plot && plot === e.target && chartOf(plot) && stateOf(chartOf(plot)).active >= 0) move(chartOf(plot), -1, false);
  });
  document.addEventListener("cherrie-chart:ask", e => {
    const root = e.target, d = e.detail || {};
    if (d.name === "point") { if (d.index >= 0 && d.index < count(root)) move(root, d.index, false); }
    else if (d.name === "clear" && stateOf(root).active >= 0) move(root, -1, false);
  });
})();

/* ── chart.js ── */
/* Chart — 라이브러리 없이 그리는 인라인 SVG 차트. 막대(세로·가로, 묶음·누적·비율 누적), 선(면 채움 선택), 스파크라인.
   Cherrie.chart.render(el, spec) 와 선언형(요소에 data-cherrie="chart", 안의 JSON 스크립트 data-chart-spec 에 spec) 둘 다 된다.
   색은 전부 CSS 변수(data-1~8, data-other)라 테마가 바뀌어도 다시 그리지 않는다. 데이터를 읽는 그림이라 움직이지 않는다.
   spec: { type: "bar"|"line"|"sparkline"|"share", title, subtitle, data: [...],
           x: { key, type: "time"|"category"|"linear", format, label },
           series: [{ key, label, other, role: "current"|"comparison" }], partialFrom, highlight, y: { format: "number"|"compact"|"percent"|"currency", min, max, currency, unit },
           stacked: true|"percent", horizontal, area, texture, table, hover, locale, height, summary }
   지금 계열은 role: "current" 로 key 색, 비교 계열은 role: "comparison"(또는 other: true)으로 회색이다.
   role: "current" 는 견줄 계열이 함께 있을 때만 key 다. 계열이 하나뿐이면 data-1 로 그린다.
   계열 하나인 막대 차트는 spec.highlight(x 값)로 막대 하나만 key 로 칠할 수 있다(오늘·선택된 막대).
   끝나지 않은 구간은 spec.partialFrom(이 x 값부터) 또는 행의 partial: true 로 표시한다. 막대는 옅게 채우고 계열색 테두리, 선은 점선이다.
   비교 계열(지난해 등)은 이미 끝난 값이라 그 구간에서도 실선이다.
   상태 글자: 행에 note(글자)와 tone(danger·warning·success·info)을 주면 막대 값 라벨 뒤에 「 · note」를 tone 글자색 600 으로 붙인다.
   막대 색은 바꾸지 않는다 — 상태는 색이 아니라 글자로 알린다. 툴팁 제목에도 붙는다.
   막대 상수: 끝 모서리 2px, 폭 최대 20px, 칸의 60%. 그렇게 잰 폭이 8px 미만이면 칸의 70%·모서리 0 으로 그리고 막대에 is-thin 을 단다.
   좁은 판(그림 폭 400px 미만)은 x 축 눈금을 5개 이하로 솎는다. 막대는 모두 그린다.
   가로 막대(계열 하나)는 판이 480px 미만이면 이름·값을 막대 위 한 줄(이름 왼쪽, 값 오른쪽)로 올리고 막대가 폭 전체를 쓴다.
   선 차트에 끝 라벨(계열 이름)이 붙으면 범례를 숨긴다. */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  let uid = 0;
  const inst = new WeakMap();

  const TEXT = {
    ko: { chart: "차트", table: "표", other: "기타", total: "합계", share: "비율", view: "보기 방식", legend: "계열 표시",
          key: "좌우 방향키로 값을 옮겨 가며 읽습니다.", dateHead: "날짜", itemHead: "항목", none: "표시할 데이터가 없습니다.",
          bar: "막대 차트", line: "선 차트", spark: "추이", series: "계열", points: "개의 값", max: "가장 큰 값", last: "마지막 값",
          tableHint: "전체 값은 표 보기에서 읽을 수 있습니다.", partial: "집계 중" },
    en: { chart: "Chart", table: "Table", other: "Other", total: "Total", share: "Share", view: "View", legend: "Series",
          key: "Use the left and right arrow keys to move between values.", dateHead: "Date", itemHead: "Item", none: "No data to show.",
          bar: "Bar chart", line: "Line chart", spark: "Trend", series: "series", points: "values", max: "Highest", last: "Latest",
          tableHint: "Every value is available in the table view.", partial: "in progress" }
  };
  const MONTH_EN = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ── 작은 도구 ── */
  function svg(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    if (attrs) for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function html(tag, cls, parent, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }
  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    const x = Number(v);
    return isFinite(x) ? x : null;
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function lang(loc) { return /^ko/i.test(loc) ? TEXT.ko : TEXT.en; }
  function isKo(loc) { return /^ko/i.test(loc); }

  /* 글자 폭 어림(12px 기준 배율). 측정은 렌더 전이라 근사로 한다 */
  function textW(s, size) {
    let w = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      if (c >= 0x1100) w += 1.0;
      else if (c === 32) w += 0.3;
      else if (c >= 48 && c <= 57) w += 0.6;
      else if (c >= 65 && c <= 90) w += 0.68;
      else if (c === 46 || c === 44 || c === 58 || c === 105 || c === 108 || c === 73 || c === 124) w += 0.32;
      else w += 0.56;
    }
    return w * (size || 12);
  }
  function truncate(s, maxW, size) {
    if (textW(s, size) <= maxW) return s;
    let out = s;
    while (out.length > 1 && textW(`${out}…`, size) > maxW) out = out.slice(0, -1);
    return `${out}…`;
  }

  /* 1·2·5 계열의 보기 좋은 눈금 */
  function niceStep(raw) {
    const mag = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / mag;
    const nf = f <= 1.0001 ? 1 : f <= 2.0001 ? 2 : f <= 5.0001 ? 5 : 10;
    return nf * mag;
  }
  function niceTicks(lo, hi, n) {
    if (!(hi > lo)) hi = lo + 1;
    const step = niceStep((hi - lo) / Math.max(1, n));
    const a = Math.floor(lo / step + 1e-9) * step;
    const b = Math.ceil(hi / step - 1e-9) * step;
    const ticks = [];
    for (let v = a; v <= b + step * 1e-6; v += step) ticks.push(+v.toPrecision(12));
    return { ticks, min: ticks[0], max: ticks[ticks.length - 1], step };
  }

  /* 데이터 끝만 둥근 막대. end: 둥글릴 쪽(top·bottom·left·right), 없으면 네모 */
  function barPath(x, y, w, h, r, end) {
    r = Math.min(r, w / 2, h / 2);
    if (!end || r <= 0) return `M${x} ${y}h${w}v${h}h${-w}Z`;
    switch (end) {
      case "top": return `M${x} ${y + h}V${y + r}a${r} ${r} 0 0 1 ${r} ${-r}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h}Z`;
      case "bottom": return `M${x} ${y}V${y + h - r}a${r} ${r} 0 0 0 ${r} ${r}H${x + w - r}a${r} ${r} 0 0 0 ${r} ${-r}V${y}Z`;
      case "right": return `M${x} ${y}H${x + w - r}a${r} ${r} 0 0 1 ${r} ${r}V${y + h - r}a${r} ${r} 0 0 1 ${-r} ${r}H${x}Z`;
      default: return `M${x + w} ${y}H${x + r}a${r} ${r} 0 0 0 ${-r} ${r}V${y + h - r}a${r} ${r} 0 0 0 ${r} ${r}H${x + w}Z`;
    }
  }

  /* ── 날짜·값 꼴 ── */
  function parseDate(v) {
    if (v instanceof Date) return v;
    if (typeof v === "number") return new Date(v);
    const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(v));
    if (m) return new Date(+m[1], +m[2] - 1, m[3] ? +m[3] : 1);
    const d = new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }
  function fmtX(spec, v, loc, long) {
    const f = spec.x && spec.x.format;
    const xt = (spec.x && spec.x.type) || "category";
    if (typeof f === "function") return String(f(v));
    if (xt === "linear") return Cherrie.format.compact(v, { locale: loc, trim: true });
    if (xt !== "time") return String(v);
    const d = parseDate(v);
    if (!d) return String(v);
    const ko = isKo(loc), y = d.getFullYear(), mo = d.getMonth(), da = d.getDate();
    if (long) {
      const monthly = typeof v === "string" && /^\d{4}-\d{2}$/.test(v);
      if (ko) return monthly ? `${y}년 ${mo + 1}월` : `${y}년 ${mo + 1}월 ${da}일`;
      return monthly ? `${MONTH_EN[mo]} ${y}` : `${MONTH_EN[mo]} ${da}, ${y}`;
    }
    switch (f) {
      case "month": return ko ? `${mo + 1}월` : MONTH_EN[mo];
      case "ym": return `${y}-${pad2(mo + 1)}`;
      case "year": return String(y);
      case "long": return fmtX(spec, v, loc, true);
      default: return `${pad2(mo + 1)}-${pad2(da)}`;
    }
  }

  function makeValueFormat(spec, loc) {
    const ko = isKo(loc);
    const y = spec.y || {};
    const kind = y.format || "number";
    const unit = y.unit || "";
    const cur = y.currency || (ko ? "KRW" : "USD");
    const pct = new Intl.NumberFormat(loc, { style: "percent", maximumFractionDigits: 1 });
    const plain = new Intl.NumberFormat(loc, { maximumFractionDigits: 2 });
    function compact(v) { return Cherrie.format.compact(v, { locale: loc, trim: true }); }
    function money(text, v) {
      if (cur === "KRW") return `${text}원`;
      try { return new Intl.NumberFormat(loc, { style: "currency", currency: cur, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }).format(v).replace(/[\d.,\s]+/, "") + text; }
      catch (e) { return text; }
    }
    return {
      /* 정확한 값 */
      exact(v) {
        if (v === null || v === undefined) return "—";
        if (kind === "percent") return pct.format(v);
        if (kind === "currency") return cur === "KRW" ? Cherrie.format.currency(v, "KRW") : money(plain.format(v), v);
        return plain.format(v) + unit;
      },
      /* 줄인 값(툴팁·끝 라벨) */
      short(v) {
        if (v === null || v === undefined) return "—";
        if (kind === "percent") return pct.format(v);
        if (kind === "currency") return money(compact(v), v);
        return compact(v) + unit;
      },
      /* 축 눈금: 숫자만 줄여 쓴다 */
      tick(v) {
        if (kind === "percent") return `${+(v * 100).toFixed(1)}%`;
        return compact(v);
      },
      share(v) { return pct.format(v); }
    };
  }

  /* ── 데이터 정리 ── */
  function prepare(spec) {
    const xs = spec.x || {};
    const xkey = xs.key || "x";
    const xtype = xs.type || "category";
    const rows = (spec.data || []).map((r, i) => {
      const o = r;
      let xv;
      if (xtype === "time") { const d = parseDate(r[xkey]); xv = d ? d.getTime() : i; }
      else if (xtype === "linear") { const nx = num(r[xkey]); xv = nx === null ? i : nx; }
      else xv = i;
      return { raw: o, x: r[xkey], xv, i };
    });
    if (xtype !== "category") rows.sort((a, b) => a.xv - b.xv);
    const from = xPos(spec.partialFrom, rows, xtype, xkey);
    const hl = xPos(spec.highlight, rows, xtype, xkey);
    const at = r => (xtype === "category" ? r.i : r.xv);
    const marked = rows.map(r => ({ ...r, partial: r.raw.partial === true || (from !== null && at(r) >= from), highlight: hl !== null && at(r) === hl }));
    let series = spec.series;
    if (!series || !series.length) {
      series = [];
      if (rows.length) Object.keys(rows[0].raw).forEach(k => { if (k !== xkey && num(rows[0].raw[k]) !== null) series.push({ key: k }); });
    }
    const lone = series.length === 1;
    series = series.map((s, i) => ({
      key: s.key,
      label: s.label || s.key,
      color: seriesColor(s, i, lone),
      role: s.role,
      idx: i
    }));
    return { rows: marked, series, xtype };
  }
  /* 계열 색: 지금 계열은 key, 비교 계열·기타는 회색(data-other), 나머지는 순서대로 data-1~8.
     계열이 하나뿐이면(lone) 견줄 것이 없어 role: "current" 여도 data-1 이다. 차트 전체가 key 로 칠해지지 않게 한다 */
  function seriesColor(s, i, lone) {
    if (s.role === "current" && !lone) return "key";
    if (s.role === "comparison" || s.other || i >= 8) return "other";
    return String(i + 1);
  }
  /* partialFrom·highlight 를 비교할 값으로 바꾼다. 범주 축은 그 범주의 순서, 시간·수 축은 그 값이다. 못 찾으면 null */
  function xPos(v, rows, xtype, xkey) {
    if (v === undefined || v === null) return null;
    if (xtype === "time") { const d = parseDate(v); return d ? d.getTime() : null; }
    if (xtype === "linear") return num(v);
    const hit = rows.find(r => String(r.raw[xkey]) === String(v));
    return hit ? hit.i : null;
  }
  function val(row, s) { return num(row.raw[s.key]); }

  /* ── 인스턴스 ── */
  function create(root, spec) {
    const id = `cherrie-chart-${++uid}`;
    let loc = spec.locale || (document.documentElement.lang || "ko");
    if (!/^[a-z]{2}/i.test(loc)) loc = "ko";
    const T = lang(loc);
    const type = spec.type === "share" ? "bar" : (spec.type || "bar");
    const stacked = spec.type === "share" ? "percent" : spec.stacked;
    const horizontal = spec.type === "share" ? spec.horizontal !== false : !!spec.horizontal;
    const spark = type === "sparkline";
    const state = { hidden: {}, view: "chart", active: -1, width: 0, spec };
    const data = prepare(spec);
    const fmt = makeValueFormat(spec, loc);
    const texture = !!spec.texture;
    let model = null;
    let ro = null, disposed = false, paused = false, raf = 0;
    const els = {};
    const scriptNode = root.querySelector("script[data-chart-spec]");

    root.textContent = "";
    if (scriptNode) root.appendChild(scriptNode);
    root.classList.add("cherrie-chart");
    if (spark) root.classList.add("cherrie-chart--spark");
    if (texture) root.classList.add("cherrie-chart--texture");
    root.setAttribute("data-chart-type", type);
    // 그릴 때마다 새 값. 동작(헤드리스 코어·chart-actions.js)이 이 값이 바뀌면 꺼 둔 계열과 훑던 점을 비운다
    root.setAttribute("data-chart-id", id);
    if (root.tagName !== "FIGURE") root.setAttribute("role", "figure");

    /* 머리: 제목과 차트/표 전환 */
    if (!spark) {
      els.head = html("div", "cherrie-chart__head", root);
      const titles = html("div", "cherrie-chart__titles", els.head);
      if (spec.title) { els.title = html("div", "cherrie-chart__title", titles, spec.title); els.title.id = `${id}-t`; root.setAttribute("aria-labelledby", `${id}-t`); }
      if (spec.subtitle) html("div", "cherrie-chart__subtitle", titles, spec.subtitle);
      if (spec.table !== false) buildSwitch();
      buildLegend();
    } else if (spec.title) {
      root.setAttribute("aria-label", spec.title);
    }
    els.plot = html("div", "cherrie-chart__plot", root);
    els.plot.setAttribute("data-cherrie-part", "plot");
    els.plot.setAttribute("data-count", "0");
    els.plot.setAttribute("tabindex", "0");
    els.plot.setAttribute("role", "group");
    els.svg = svg("svg", { "aria-hidden": "true", focusable: "false" }, els.plot);
    els.tip = html("div", "cherrie-chart__tip", els.plot);
    els.tip.hidden = true;
    els.tip.setAttribute("aria-hidden", "true");
    if (!spark) { els.tableWrap = html("div", "cherrie-chart__table", root); els.tableWrap.hidden = true; }
    els.caption = html("div", "cherrie-sr-only", root);
    els.caption.id = `${id}-c`;
    els.live = html("div", "cherrie-sr-only", root);
    els.live.setAttribute("aria-live", "polite");
    els.plot.setAttribute("aria-describedby", `${id}-c`);
    els.plot.setAttribute("aria-label", (spec.title || (spark ? T.spark : T.chart)) + (spec.hover === false ? "" : `. ${T.key}`));
    els.caption.textContent = summary();

    function buildSwitch() {
      const seg = html("div", "cherrie-segmented cherrie-segmented--sm cherrie-chart__switch", els.head);
      seg.setAttribute("data-cherrie", "segmented");
      seg.setAttribute("role", "radiogroup");
      seg.setAttribute("aria-label", T.view);
      [["chart", T.chart], ["table", T.table]].forEach((p, i) => {
        const lab = html("label", "cherrie-segmented__item", seg);
        const inp = html("input", "cherrie-segmented__input", lab);
        inp.type = "radio"; inp.name = `${id}-view`; inp.value = p[0]; inp.checked = i === 0;
        html("span", "", lab, p[1]);
      });
      seg.addEventListener("change", e => {
        if (e.target && e.target.value) setView(e.target.value);
      });
      els.switchEl = seg;
    }

    function buildLegend() {
      if (data.series.length < 2) return;
      const lg = html("div", "cherrie-chart__legend", root);
      lg.setAttribute("role", "group");
      lg.setAttribute("aria-label", T.legend);
      els.legend = lg;
      const kind = type === "line" ? "line" : "rect";
      data.series.forEach(s => {
        const b = html("button", "cherrie-chart__legend-item", lg);
        b.type = "button";
        // 켜고 끄기(aria-pressed·aria-disabled)는 동작이 맡는다. 그리기는 처음 상태(모두 켜짐)만 적는다
        b.setAttribute("aria-pressed", "true");
        b.setAttribute("data-cherrie-part", "legend-item");
        b.setAttribute("data-c", s.color);
        b.setAttribute("data-key", s.key);
        const k = html("span", `cherrie-chart__key cherrie-chart__key--${kind}`, b);
        k.setAttribute("aria-hidden", "true");
        html("span", "cherrie-chart__legend-label", b, s.label);
      });
    }

    function visible() { return data.series.filter(s => !state.hidden[s.key]); }
    /** 훑을 수 있는 점 수를 그림 칸에 적고, 다시 그렸으니 훑던 점을 푼다(옛 스크립트도 다시 그리면 처음부터 훑었다) */
    function drawn() {
      els.plot.setAttribute("data-count", String(spec.hover === false || !model ? 0 : model.count));
      ask("clear");
    }
    /* 범례로 계열을 켜고 끄면 동작이 cherrie-chart:series { hidden } 을 낸다. 그 계열을 빼고 다시 그린다 */
    root.addEventListener("cherrie-chart:series", e => {
      const h = {};
      ((e.detail && e.detail.hidden) || []).forEach(k => { h[k] = true; });
      state.hidden = h;
      deactivate();
      draw();
    });
    /* 훑던 점이 바뀌면 동작이 cherrie-chart:active { index, key } 를 낸다 */
    root.addEventListener("cherrie-chart:active", e => {
      const d = e.detail || {};
      if (d.index < 0) deactivate(); else activate(d.index, !!d.key);
    });
    /** 가리킨 점을 동작에 알린다. 헤드리스 코어가 붙어 있으면 그 API, 아니면 옛 동작 스크립트(chart-actions.js)가 받는 사건 */
    function ask(name, index) {
      const H = window.CherrieHeadless;
      const api = H && H.get && H.get(root);
      if (api && api[name]) { api[name](index); return; }
      root.dispatchEvent(new CustomEvent("cherrie-chart:ask", { detail: { name, index }, bubbles: true }));
    }

    function setView(v) {
      state.view = v;
      const isTable = v === "table";
      els.plot.hidden = isTable;
      if (els.legend) els.legend.hidden = isTable || state.endLabels;
      els.tableWrap.hidden = !isTable;
      if (isTable && !els.tableWrap.firstChild) buildTable();
      root.setAttribute("data-view", v);
      ask("clear");
      if (!isTable) { state.width = 0; sizeCheck(); }
    }

    /* ── 화면 낭독기 요약 ── */
    function summary() {
      if (spec.summary) return spec.summary;
      const rows = data.rows, ss = data.series;
      if (!rows.length || !ss.length) return `${spec.title || ""} ${T.none}`;
      const first = fmtX(spec, rows[0].x, loc, true), lastRow = rows[rows.length - 1];
      let bestV = -Infinity, bestS = null, bestR = null;
      rows.forEach(r => { ss.forEach(s => { const v = val(r, s); if (v !== null && v > bestV) { bestV = v; bestS = s; bestR = r; } }); });
      const parts = [];
      parts.push(`${(spec.title ? `${spec.title}. ` : "") + (spark ? T.spark : type === "line" ? T.line : T.bar)}, ${rows.length}${T.points}${ss.length > 1 ? `, ${ss.length}${isKo(loc) ? "개 " : " "}${T.series}` : ""}.`);
      if (!spark && rows.length > 1) parts.push(`${first + (isKo(loc) ? "부터 " : " to ") + fmtX(spec, lastRow.x, loc, true)}.`);
      if (bestS) parts.push(`${T.max}: ${ss.length > 1 ? `${bestS.label}, ` : ""}${fmtX(spec, bestR.x, loc, true)}, ${fmt.exact(bestV)}.`);
      if (spark) { const lv = val(lastRow, ss[0]); parts.push(`${T.last}: ${fmt.exact(lv)}.`); }
      else parts.push(T.tableHint);
      return parts.join(" ");
    }

    /* ── 표 보기 ── */
    function buildTable() {
      const wrap = html("div", `cherrie-table-wrap${data.rows.length > 12 ? " cherrie-table-wrap--scroll" : ""}`, els.tableWrap);
      if (data.rows.length > 12) wrap.style.setProperty("--_max", "320px");
      const tb = html("table", "cherrie-table cherrie-table--compact", wrap);
      const cap = html("caption", "cherrie-sr-only", tb, spec.title || T.chart);
      const thead = html("thead", "", tb), tr = html("tr", "", thead);
      const xl = (spec.x && spec.x.label) || (data.xtype === "time" ? T.dateHead : T.itemHead);
      const th = html("th", "", tr, xl); th.scope = "col";
      data.series.forEach(s => { const h = html("th", "cherrie-table__num", tr, s.label); h.scope = "col"; });
      if (stacked) { const ht = html("th", "cherrie-table__num", tr, T.total); ht.scope = "col"; }
      const tbody = html("tbody", "", tb);
      data.rows.forEach(r => {
        const row = html("tr", "", tbody);
        html("td", "cherrie-table__primary", row, tipTitle(r));
        let sum = 0;
        data.series.forEach(s => { const v = val(r, s); if (v !== null) sum += v; html("td", "cherrie-table__num", row, fmt.exact(v)); });
        if (stacked) html("td", "cherrie-table__num", row, fmt.exact(sum));
      });
    }

    /* ── 툴팁 ── */
    function showTip(desc, anchor) {
      const tip = els.tip;
      tip.textContent = "";
      if (desc.title) html("div", "cherrie-chart__tip-title", tip, desc.title);
      desc.rows.forEach(r => {
        const row = html("div", `cherrie-chart__tip-row${r.strong ? " cherrie-chart__tip-row--on" : ""}`, tip);
        const k = html("span", "cherrie-chart__tip-key", row);
        k.setAttribute("data-c", r.color);
        html("span", "cherrie-chart__tip-label", row, r.label);
        const v = html("span", "cherrie-chart__tip-value", row, r.short);
        if (r.exact && r.exact !== r.short) html("span", "cherrie-chart__tip-exact", v, r.exact);
      });
      tip.hidden = false;
      const W = state.width;
      const H = state.height;
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      let x;
      let y;
      if (anchor.side === "above") {
        x = Math.min(Math.max(anchor.x - w / 2, 0), W - w);
        y = -h - 6;
      } else {
        x = anchor.x + 14;
        if (x + w > W - 2) x = anchor.x - 14 - w;
        x = Math.max(2, x);
        y = Math.min(Math.max(anchor.y - h / 2, 0), Math.max(0, H - h));
      }
      tip.style.left = `${Math.round(x)}px`;
      tip.style.top = `${Math.round(y)}px`;
    }
    /* 툴팁·표의 x 이름. 끝나지 않은 구간이면 「(집계 중)」을 붙인다 */
    function tipTitle(row) {
      const t = fmtX(spec, row.x, loc, true);
      const base = row.partial ? `${t} (${T.partial})` : t;
      return row.raw && row.raw.note ? `${base} · ${row.raw.note}` : base;
    }
    function descText(d) {
      return [d.title].concat(d.rows.map(r => `${r.label} ${r.exact}`)).join(", ");
    }
    /* 강조·툴팁만 그린다. 어느 점인지는 동작이 정한다(cherrie-chart:active) */
    function activate(i, byKey) {
      if (!model || i < 0 || i >= model.count || spec.hover === false) return;
      state.active = i;
      model.apply(i);
      const d = model.describe(i);
      showTip(d, model.anchor(i));
      if (byKey) els.live.textContent = descText(d);
    }
    function deactivate() {
      state.active = -1;
      if (model) model.clear();
      if (els.tip) els.tip.hidden = true;
    }

    // 키보드로 값 훑기(←→↑↓·Home·End·Esc)와 초점이 떠나면 풀기는 동작이 맡는다

    /* ── 그리기 ── */
    function draw() {
      if (disposed || !state.width) return;
      const svgEl = els.svg;
      svgEl.textContent = "";
      state.endLabels = false;
      const vis = visible();
      const ctx = { svg: svgEl, W: state.width, vis, rows: data.rows, T, texture, spark };
      let H = spark ? (spec.height || 32) : (spec.height || 240);
      if (!data.rows.length || !vis.length) {
        ctx.H = H; state.height = H; sizeSvg(H);
        const t = svg("text", { x: ctx.W / 2, y: H / 2, "text-anchor": "middle", class: "cherrie-chart__empty" }, svgEl); t.textContent = T.none;
        model = null;
        drawn();
        return;
      }
      defs(ctx);
      if (type === "bar") {
        const bandCount = data.rows.length;
        if (rowLabels(vis)) H = bandCount * ROW_STEP - ROW_GAP;
        else if (horizontal) H = spec.height || Math.max(120, 8 + bandCount * (stacked === "percent" ? 36 : 32) + 28);
        ctx.H = H; state.height = H; sizeSvg(H);
        model = drawBars(ctx);
      } else {
        ctx.H = H; state.height = H; sizeSvg(H);
        model = drawLine(ctx);
      }
      state.active = -1;
      els.tip.hidden = true;
      drawn();
      /* 선 끝에 계열 이름이 붙었으면 범례는 같은 말을 되풀이하므로 숨긴다. 표 보기에서는 늘 숨는다 */
      if (els.legend) els.legend.hidden = state.view === "table" || state.endLabels;
    }
    /* 좁은 가로 막대: 행 하나 = 이름·값 줄(20) + 틈 4 + 막대 12 + 다음 행까지 16 */
    const ROW_NAME = 20, ROW_BAR = 12, ROW_GAP = 16, ROW_STEP = ROW_NAME + 4 + ROW_BAR + ROW_GAP;
    function rowLabels(vis) { return type === "bar" && horizontal && !stacked && vis.length === 1 && state.width < 480; }
    function sizeSvg(H) {
      els.svg.setAttribute("width", state.width);
      els.svg.setAttribute("height", H);
      els.svg.setAttribute("viewBox", `0 0 ${state.width} ${H}`);
      els.plot.style.height = `${H}px`;
    }

    /* 질감용 무늬 */
    function defs(ctx) {
      if (!texture) return;
      const d = svg("defs", null, ctx.svg);
      data.series.forEach((s, i) => {
        const p = svg("pattern", { id: `${id}-p${i}`, width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: `rotate(${i % 2 ? 135 : 45})`, "data-c": s.color, class: "cherrie-chart__pattern" }, d);
        svg("rect", { width: 7, height: 7, class: "cherrie-chart__pattern-bg" }, p);
        svg("line", { x1: 0, y1: 0, x2: 0, y2: 7, class: "cherrie-chart__pattern-ink" }, p);
      });
    }
    function fillFor(s) { return texture ? `url(#${id}-p${s.idx})` : null; }

    /* ── 선 ── */
    function drawLine(ctx) {
      const W = ctx.W, H = ctx.H, vis = ctx.vis, rows = ctx.rows, n = rows.length, s0 = ctx.svg;
      const all = [];
      vis.forEach(s => { rows.forEach(r => { const v = val(r, s); if (v !== null) all.push(v); }); });
      if (!all.length) { model = null; return null; }
      const dmin = Math.min.apply(null, all), dmax = Math.max.apply(null, all);
      const y = spec.y || {};
      let lo = y.min !== undefined && y.min !== null ? y.min : ((spec.area || (dmin >= 0 && dmin <= dmax * 0.5)) ? Math.min(0, dmin) : dmin);
      let hi = y.max !== undefined && y.max !== null ? y.max : dmax;
      let top, bottom, left, right, ticks = [], yscale;
      if (spark) {
        top = 6; bottom = 6; left = 6; right = 6;
        if (!(hi > lo)) { lo -= 1; hi += 1; }
        yscale = { min: lo, max: hi };
      } else {
        const tn = Math.max(3, Math.min(6, Math.floor((H - 40) / 44)));
        const nt = niceTicks(lo, hi, tn);
        ticks = nt.ticks; yscale = nt;
        top = 14; bottom = 28;
        /* 판에 좌우 안쪽 여백이 없다: 세로축 눈금 글자가 왼쪽 끝(제목 시작선)에서 시작하고, 판은 오른쪽 끝(쪽 여백선)까지 간다.
           오른쪽은 끝 점의 반지름(4)만 남긴다 */
        let lw = 0;
        ticks.forEach(t => { lw = Math.max(lw, textW(fmt.tick(t), 11)); });
        left = Math.ceil(lw) + 8;
        right = 4;
      }
      /* 끝 라벨(계열 2~4개): 가장 긴 라벨 폭을 재서 그만큼 오른쪽 여백을 늘린다. 그러고도 판 폭이 60%(최소 160px) 남으면 그린다.
         넓은 화면과 좁은 화면에 같은 규칙이다. 자리가 없으면 그리지 않고 범례(계열이 둘 이상이면 늘 있다)가 대신한다 */
      let endLabels = false, labelW = 0;
      if (!spark && vis.length >= 2 && vis.length <= 4) {
        vis.forEach(s => { labelW = Math.max(labelW, Math.min(112, textW(s.label, 12))); });
        const r2 = Math.ceil(labelW) + 22;
        if (W - left - r2 >= Math.max(160, (W - left) * 0.6)) { right = r2; endLabels = true; }
      }
      const pw = W - left - right, ph = H - top - bottom;
      function py(v) { return top + (1 - (v - yscale.min) / (yscale.max - yscale.min)) * ph; }
      const xmin = rows[0].xv, xmax = rows[n - 1].xv;
      function px(i) {
        if (n === 1) return left + pw / 2;
        if (data.xtype === "category") return left + i / (n - 1) * pw;
        return left + (xmax > xmin ? (rows[i].xv - xmin) / (xmax - xmin) : 0.5) * pw;
      }
      const gGrid = svg("g", { class: "cherrie-chart__grid" }, s0);
      const gAxis = svg("g", { class: "cherrie-chart__axis" }, s0);
      if (!spark) {
        ticks.forEach(t => {
          const yy = Math.round(py(t)) + 0.5;
          svg("line", { x1: left, x2: left + pw, y1: yy, y2: yy, class: `cherrie-chart__gridline${(t === 0 || t === yscale.min) ? " cherrie-chart__gridline--base" : ""}` }, gGrid);
          const tx = svg("text", { x: left - 8, y: yy, "text-anchor": "end", "dominant-baseline": "central", class: "cherrie-chart__tick" }, gAxis);
          tx.textContent = fmt.tick(t);
        });
        /* x 눈금 */
        const xt = [];
        if (data.xtype === "linear") {
          const xn = niceTicks(xmin, xmax, Math.max(2, Math.floor(pw / 80)));
          xn.ticks.forEach(t => { if (t >= xmin && t <= xmax) xt.push({ x: left + (xmax > xmin ? (t - xmin) / (xmax - xmin) : 0.5) * pw, text: Cherrie.format.compact(t, { locale: loc, trim: true }) }); });
        } else {
          const labels = rows.map(r => fmtX(spec, r.x, loc));
          let maxLW = 0; labels.forEach(l => { maxLW = Math.max(maxLW, textW(l, 11)); });
          const slot = n > 1 ? pw / (n - 1) : pw;
          /* 좁은 판(400px 미만)은 눈금을 5개 이하로 솎는다. 마지막(가장 최근) 눈금이 남도록 끝에서부터 센다 */
          const k = Math.max(1, Math.ceil((maxLW + 12) / slot), pw < 400 ? Math.ceil(n / 5) : 1);
          if (pw < 400) for (let i = n - 1; i >= 0; i -= k) xt.unshift({ x: px(i), text: labels[i] });
          else for (let i = 0; i < n; i += k) xt.push({ x: px(i), text: labels[i] });
        }
        xt.forEach((t, j) => {
          const w = textW(t.text, 11);
          let anchor = "middle";
          if (t.x - w / 2 < 0) anchor = "start"; else if (t.x + w / 2 > W) anchor = "end";
          const tx = svg("text", { x: t.x, y: H - bottom + 18, "text-anchor": anchor, class: "cherrie-chart__tick cherrie-chart__tick--x" }, gAxis);
          tx.textContent = t.text;
        });
      }
      /* 선과 면 */
      const gMarks = svg("g", null, s0);
      const showAllDots = !spark && (n <= 12 || texture);
      const ends = [];
      vis.forEach(s => {
        const segs = [];
        let cur = [];
        rows.forEach((r, i) => {
          const v = val(r, s);
          if (v === null) { if (cur.length) { segs.push(cur); cur = []; } }
          else cur.push([px(i), py(v), i]);
        });
        if (cur.length) segs.push(cur);
        const g = svg("g", { "data-c": s.color }, gMarks);
        const baseY = py(Math.max(yscale.min, Math.min(0, yscale.max)));
        segs.forEach(seg => {
          if (spec.area && seg.length > 1) {
            const ad = `M${r1(seg[0][0])} ${r1(baseY)}${seg.map(p => `L${r1(p[0])} ${r1(p[1])}`).join("")}L${r1(seg[seg.length - 1][0])} ${r1(baseY)}Z`;
            svg("path", { d: ad, class: "cherrie-chart__area" }, g);
          }
        });
        /* 끝나지 않은 구간은 바로 앞 확정 점부터 점선으로 잇는다 */
        const pathOf = pts => pts.map((p, j) => `${(j ? "L" : "M") + r1(p[0])} ${r1(p[1])}`).join("");
        segs.forEach(seg => {
          const cut = s.role === "comparison" ? -1 : seg.findIndex(p => rows[p[2]].partial);
          const solid = cut < 0 ? seg : seg.slice(0, cut);
          const dashed = cut < 0 ? [] : seg.slice(Math.max(0, cut - 1));
          if (solid.length > 1) svg("path", { d: pathOf(solid), class: "cherrie-chart__line" }, g);
          if (dashed.length > 1) svg("path", { d: pathOf(dashed), class: "cherrie-chart__line cherrie-chart__mark--partial" }, g);
        });
        const dotCls = p => `cherrie-chart__dot${rows[p[2]].partial && s.role !== "comparison" ? " cherrie-chart__mark--partial" : ""}`;
        if (showAllDots) segs.forEach(seg => { seg.forEach(p => { svg("circle", { cx: r1(p[0]), cy: r1(p[1]), r: 4, class: dotCls(p) }, g); }); });
        const lastSeg = segs[segs.length - 1];
        if (lastSeg) {
          const lp = lastSeg[lastSeg.length - 1];
          svg("circle", { cx: r1(lp[0]), cy: r1(lp[1]), r: 4, class: dotCls(lp) }, g);
          ends.push({ s, x: lp[0], y: lp[1] });
        }
      });
      /* 끝 라벨이 서로 14px 안에 붙으면 위아래로 벌려 놓는다(판 위아래 4px 까지). 벌릴 자리도 없으면 모두 접고 범례·툴팁에 맡긴다 */
      if (endLabels && ends.length) {
        const GAPY = 14, lo2 = top - 4, hi2 = top + ph + 4;
        const order = ends.slice().sort((a, b) => a.y - b.y);
        const ys = order.map(e => e.y);
        for (let q = 1; q < ys.length; q++) ys[q] = Math.max(ys[q], ys[q - 1] + GAPY);
        ys[ys.length - 1] = Math.min(ys[ys.length - 1], hi2);
        for (let q = ys.length - 2; q >= 0; q--) ys[q] = Math.min(ys[q], ys[q + 1] - GAPY);
        if (ys[0] >= lo2) {
          state.endLabels = true;
          order.forEach((e, q) => {
            const tx = svg("text", { x: e.x + 12, y: r1(ys[q]), "dominant-baseline": "central", class: "cherrie-chart__label" }, gMarks);
            tx.textContent = truncate(e.s.label, 112, 12);
          });
        }
      }
      /* 십자선과 점 */
      const cross = svg("line", { y1: top, y2: top + ph, class: "cherrie-chart__cross" }, s0);
      cross.style.display = "none";
      const dots = svg("g", null, s0);
      const hit = svg("rect", { x: left - 6, y: 0, width: pw + 12, height: H, fill: "transparent", class: "cherrie-chart__hit" }, s0);
      function nearest(clientX) {
        const box = els.svg.getBoundingClientRect();
        const mx = clientX - box.left;
        let best = 0;
        let bd = Infinity;
        for (let i = 0; i < n; i++) { const dd = Math.abs(px(i) - mx); if (dd < bd) { bd = dd; best = i; } }
        return best;
      }
      hit.addEventListener("pointermove", e => { ask("point", nearest(e.clientX)); });
      hit.addEventListener("pointerdown", e => { ask("point", nearest(e.clientX)); });
      hit.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") ask("clear"); });
      return {
        count: n,
        apply(i) {
          const xx = Math.round(px(i)) + 0.5;
          cross.setAttribute("x1", xx); cross.setAttribute("x2", xx); cross.style.display = "";
          dots.textContent = "";
          vis.forEach(s => {
            const v = val(rows[i], s);
            if (v === null) return;
            const c = svg("circle", { cx: r1(px(i)), cy: r1(py(v)), r: 4, class: "cherrie-chart__dot", "data-c": s.color }, dots);
          });
        },
        clear() { cross.style.display = "none"; dots.textContent = ""; },
        describe(i) {
          return {
            title: tipTitle(rows[i]),
            rows: vis.map(s => { const v = val(rows[i], s); return { label: s.label, color: s.color, short: fmt.short(v), exact: fmt.exact(v) }; })
          };
        },
        anchor(i) {
          if (spark) return { x: px(i), y: 0, side: "above" };
          let sum = 0, c = 0;
          vis.forEach(s => { const v = val(rows[i], s); if (v !== null) { sum += py(v); c++; } });
          return { x: px(i), y: c ? sum / c : top };
        }
      };
    }

    /* ── 막대 ── */
    function drawBars(ctx) {
      const W = ctx.W, H = ctx.H, vis = ctx.vis, rows = ctx.rows, n = rows.length, s0 = ctx.svg, hor = horizontal;
      const pctMode = stacked === "percent", stackMode = !!stacked;
      const cats = rows.map(r => fmtX(spec, r.x, loc));

      /* 값 범위 */
      let lo = 0;

      let hi = 0;
      const totals = [];
      rows.forEach(r => {
        let pos = 0, neg = 0, tot = 0;
        vis.forEach(s => { const v = val(r, s); if (v === null) return; tot += v; if (v >= 0) pos += v; else neg += v;
          if (!stackMode) { hi = Math.max(hi, v); lo = Math.min(lo, v); } });
        if (stackMode && !pctMode) { hi = Math.max(hi, pos); lo = Math.min(lo, neg); }
        totals.push({ pos, neg, tot });
      });
      if (pctMode) { lo = 0; hi = 1; }
      const yMaxFix = spec.y && spec.y.max !== undefined && spec.y.max !== null ? spec.y.max : null;
      if (yMaxFix !== null) hi = yMaxFix;
      const wantLabels = n <= 12 && (!stackMode ? vis.length === 1 : !pctMode);
      const labelOf = i => fmt.short(stackMode ? totals[i].tot : val(rows[i], vis[0]));
      /* 상태 글자: 행의 note·tone 을 값 라벨 뒤에 「 · note」로 붙인다. 막대 색은 그대로다 */
      const noteOf = i => { const raw = rows[i].raw; return raw && raw.note ? { text: ` · ${raw.note}`, tone: raw.tone } : null; };
      const labelW = i => { const nt = noteOf(i); return textW(labelOf(i), 12) + (nt ? Math.ceil(textW(nt.text, 12) * 1.05) : 0); };
      function putLabel(parent, attrs, i) {
        const t = svg("text", { ...attrs, class: "cherrie-chart__label" }, parent);
        t.textContent = labelOf(i);
        const nt = noteOf(i);
        if (nt) svg("tspan", { class: `cherrie-chart__note${nt.tone ? ` cherrie-chart__note--${nt.tone}` : ""}` }, t).textContent = nt.text;
        return t;
      }
      /* 좁은 가로 막대: 축 없이 행마다 이름·값 한 줄 + 폭 전체 막대 */
      const rowMode = rowLabels(vis);
      let top, bottom, left, right;
      let tn;
      if (hor) {
        let cw = 0; cats.forEach(c => { cw = Math.max(cw, textW(c, 12)); });
        /* 판에 좌우 안쪽 여백이 없다: 범주 이름이 왼쪽 끝(제목 시작선)에서 시작하고, 값 라벨이나 판이 오른쪽 끝에 닿는다 */
        left = Math.min(Math.ceil(cw) + 10, Math.floor(W * 0.38)); top = 8; bottom = 28; right = 4;
        if (wantLabels) { let lw0 = 0; for (let a = 0; a < n; a++) lw0 = Math.max(lw0, labelW(a)); right = Math.ceil(lw0) + 8; }
        tn = Math.max(2, Math.min(6, Math.floor((W - left - right) / 72)));
      } else {
        top = wantLabels ? 20 : 12; bottom = 28; right = 0; left = 28;
        tn = Math.max(3, Math.min(6, Math.floor((H - top - bottom) / 44)));
      }
      let nt = pctMode ? { ticks: [0, 0.25, 0.5, 0.75, 1], min: 0, max: 1 } : niceTicks(lo, hi, tn);
      if (pctMode && ((hor ? W - left - right : H - top - bottom) < 200)) nt = { ticks: [0, 0.5, 1], min: 0, max: 1 };
      if (!hor) {
        /* 세로축 눈금 글자가 왼쪽 끝(제목 시작선)에서 시작한다 */
        let lw = 0; nt.ticks.forEach(t => { lw = Math.max(lw, textW(pctMode ? fmt.share(t) : fmt.tick(t), 11)); });
        left = Math.ceil(lw) + 8;
      }
      const pw = W - left - right, ph = H - top - bottom;
      function vpx(v) { return hor ? left + (v - nt.min) / (nt.max - nt.min) * pw : top + (1 - (v - nt.min) / (nt.max - nt.min)) * ph; }
      const bandLen = (hor ? ph : pw) / n, bandStart = hor ? top : left;

      /* 가로 막대 끝 값 라벨이 차지할 상자. 격자선은 이 상자를 비켜 끊어 그린다 — 「38만원」이 40만 선 위에 걸쳐도 선이 글자 사이로 비치지 않는다.
         바탕을 칠하지 않으므로 판이 어떤 색(bg·surface, 밝음·어두움)이어도 맞는다 */
      const labelBoxes = [];
      if (hor && wantLabels && !stackMode) rows.forEach((r, i) => {
        const v = val(r, vis[0]);
        if (v === null || !(v > 0)) return;
        const w = labelW(i), x0 = vpx(v) + 8;
        if (x0 + w > W - 2) return;
        const cy = bandStart + bandLen * (i + 0.5);
        labelBoxes.push({ x0: x0 - 3, x1: x0 + w + 3, y0: cy - 9, y1: cy + 9 });
      });
      function vline(p, cls) {
        const cuts = labelBoxes.filter(b => p >= b.x0 && p <= b.x1).sort((a, b) => a.y0 - b.y0);
        let y = top;
        cuts.forEach(b => { if (b.y0 > y) svg("line", { x1: p, x2: p, y1: y, y2: b.y0, class: cls }, gGrid); y = Math.max(y, b.y1); });
        if (y < top + ph) svg("line", { x1: p, x2: p, y1: y, y2: top + ph, class: cls }, gGrid);
      }
      const gGrid = svg("g", { class: "cherrie-chart__grid" }, s0);
      const gAxis = svg("g", { class: "cherrie-chart__axis" }, s0);
      if (!rowMode) nt.ticks.forEach(t => {
        const p = Math.round(vpx(t)) + 0.5;
        const base = t === 0;
        if (hor) vline(p, `cherrie-chart__gridline${base ? " cherrie-chart__gridline--base" : ""}`);
        else svg("line", { x1: left, x2: left + pw, y1: p, y2: p, class: `cherrie-chart__gridline${base ? " cherrie-chart__gridline--base" : ""}` }, gGrid);
        const txt = pctMode ? fmt.share(t) : fmt.tick(t);
        if (hor) {
          const w = textW(txt, 11);
          let anchor = "middle";
          if (p - w / 2 < 0) anchor = "start"; else if (p + w / 2 > W) anchor = "end";
          svg("text", { x: p, y: H - bottom + 18, "text-anchor": anchor, class: "cherrie-chart__tick" }, gAxis).textContent = txt;
        } else svg("text", { x: left - 8, y: p, "text-anchor": "end", "dominant-baseline": "central", class: "cherrie-chart__tick" }, gAxis).textContent = txt;
      });
      /* 범주 라벨: 회전 없이 줄임·건너뜀 */
      /* 좁은 판(그림 폭 400px 미만)은 x 축 눈금을 5개 이하로 솎는다. 마지막(오늘) 눈금이 남게 끝에서부터 센다. 막대는 모두 그린다 */
      let maxC = 0;cats.forEach(c => { maxC = Math.max(maxC, textW(c, 12)); });
      const thinX = !hor && pw < 400;
      const every = hor ? 1 : Math.max(1, Math.ceil((maxC + 6) / bandLen), thinX ? Math.ceil(n / 5) : 1);
      if (!rowMode) cats.forEach((c, i) => {
        if ((thinX ? n - 1 - i : i) % every) return;
        const center = bandStart + bandLen * (i + 0.5);
        if (hor) {
          const t = svg("text", { x: left - 10, y: center, "text-anchor": "end", "dominant-baseline": "central", class: "cherrie-chart__tick cherrie-chart__tick--cat" }, gAxis);
          const tt = truncate(c, left - 10, 12); t.textContent = tt;
        } else {
          const avail = bandLen * every - 6;
          const vt = truncate(c, avail, 12);
          /* 양 끝 눈금 글자가 그림 밖(쪽 여백)으로 넘치면 끝에 붙여 정렬한다 */
          const half = textW(vt, 12) / 2;
          const edge = center + half > W ? { x: W, a: "end" } : center - half < 0 ? { x: 0, a: "start" } : { x: center, a: "middle" };
          const node = svg("text", { x: edge.x, y: H - bottom + 18, "text-anchor": edge.a, class: "cherrie-chart__tick cherrie-chart__tick--x" }, gAxis);
          node.textContent = vt;
        }
      });

      const gMarks = svg("g", null, s0);
      const gHit = svg("g", null, s0);
      const ents = []; // 툴팁 단위
      /* 막대 상수: 묶음 막대 사이 2px, 끝 모서리 2px, 폭 최대 20px, 칸의 60%.
         그렇게 잰 막대가 8px 보다 가늘면 칸의 70%·모서리 0 으로 그리고 is-thin 을 단다(옅은 채움 막대가 테두리 없이 그려진다) */
      const GAP = 2, CAP = 20, BAND = 0.6, BAND_THIN = 0.7, THIN = 8;
      let R = 2, thin = false;
      function rectFor(bandPos, thick, v0, v1) {
        const a = vpx(v0), b = vpx(v1);
        return hor ? { x: Math.min(a, b), y: bandPos, w: Math.abs(b - a), h: thick } : { x: bandPos, y: Math.min(a, b), w: thick, h: Math.abs(b - a) };
      }
      function endSide(pos) { return hor ? (pos ? "right" : "left") : (pos ? "top" : "bottom"); }
      function mkBar(parent, rc, s, end, partial, color) {
        const p = svg("path", { d: barPath(r1(rc.x), r1(rc.y), r1(rc.w), r1(rc.h), R, end), class: `cherrie-chart__bar${partial ? " cherrie-chart__mark--partial" : ""}${thin ? " is-thin" : ""}`, "data-c": color || s.color }, parent);
        const f = fillFor(s); if (f) p.style.fill = f;
        return p;
      }
      function inset(rc, side) {
        if (side === "left") { rc.x += 1; rc.w -= 1; }
        else if (side === "right") rc.w -= 1;
        else if (side === "top") { rc.y += 1; rc.h -= 1; }
        else rc.h -= 1;
      }
      function barWidth(m, band) { return Math.min(CAP, (bandLen * band - (m - 1) * GAP) / m); }

      if (rowMode) {
        const s = vis[0];
        let max = 0;
        rows.forEach(r => { const v = val(r, s); if (v !== null) max = Math.max(max, v); });
        rows.forEach((r, bi) => {
          const y = bi * ROW_STEP, cy = y + ROW_NAME / 2, v = val(r, s);
          const color = r.highlight && data.series.length === 1 ? "key" : s.color;
          const entry = { band: bi, si: 0, s, v, color, nodes: [] };
          const vw = v !== null ? labelW(bi) : 0;
          const name = svg("text", { x: 0, y: cy, "dominant-baseline": "central", class: "cherrie-chart__tick cherrie-chart__tick--cat" }, gAxis);
          const nm = truncate(cats[bi], Math.max(24, W - vw - 12), 12);
          name.textContent = nm;
          if (v !== null) putLabel(gMarks, { x: W, y: cy, "text-anchor": "end", "dominant-baseline": "central" }, bi);
          if (v !== null && v > 0 && max > 0) {
            const rc = { x: 0, y: y + ROW_NAME + 4, w: Math.max(2, W * v / max), h: ROW_BAR };
            entry.nodes.push(mkBar(gMarks, rc, s, "right", r.partial && s.role !== "comparison", color));
            entry.rc = rc;
            entry.tip = { x: rc.x + rc.w, y: rc.y + rc.h / 2 };
          } else entry.tip = { x: 0, y: y + ROW_NAME + 4 + ROW_BAR / 2 };
          ents.push(entry);
          svg("rect", { x: 0, y: r1(y), width: W, height: ROW_STEP - ROW_GAP, fill: "transparent", class: "cherrie-chart__hit", "data-i": ents.length - 1 }, gHit);
        });
      } else if (!stackMode) {
        const m = vis.length;
        let bw = barWidth(m, BAND);
        if (bw < THIN) { bw = barWidth(m, BAND_THIN); R = 0; thin = true; }
        bw = Math.max(1, bw);
        const cluster = m * bw + (m - 1) * GAP;
        rows.forEach((r, bi) => {
          const x0 = bandStart + bandLen * bi + (bandLen - cluster) / 2;
          vis.forEach((s, si) => {
            const v = val(r, s);
            /* highlight 는 계열이 하나일 때만 그 막대를 key 로 칠한다. 계열이 여럿이면 한 칸에 key 가 여럿 생겨 무시한다 */
            const color = r.highlight && data.series.length === 1 ? "key" : s.color;
            const entry = { band: bi, si, s, v, color, nodes: [] };
            const pos = bandStart + bandLen * bi + (bandLen - cluster) / 2 + si * (bw + GAP);
            if (v !== null && v !== 0) {
              const rc = rectFor(pos, bw, 0, v);
              entry.nodes.push(mkBar(gMarks, rc, s, endSide(v > 0), r.partial && s.role !== "comparison", color));
              entry.rc = rc;
              entry.tip = { x: hor ? (v > 0 ? rc.x + rc.w : rc.x) : rc.x + rc.w / 2, y: hor ? rc.y + rc.h / 2 : (v > 0 ? rc.y : rc.y + rc.h) };
            } else entry.tip = { x: hor ? vpx(0) : pos + bw / 2, y: hor ? pos + bw / 2 : vpx(0) };
            ents.push(entry);
            /* 눌리는 곳: 막대 한 칸을 표시보다 넓게, 값 방향은 판 전체 */
            const slot = bandLen / m, hp = bandStart + bandLen * bi + si * slot;
            const hr = hor ? { x: left, y: hp, w: pw, h: slot } : { x: hp, y: top, w: slot, h: ph };
            const h = svg("rect", { x: r1(hr.x), y: r1(hr.y), width: r1(hr.w), height: r1(hr.h), fill: "transparent", class: "cherrie-chart__hit", "data-i": ents.length - 1 }, gHit);
          });
        });
        /* 끝 라벨(막대 하나일 때만) */
        if (wantLabels) ents.forEach(en => {
          if (en.v === null || !en.rc) return;
          const txt = labelOf(en.band), w = textW(txt, 12);
          if (hor) {
            const tx = en.rc.x + en.rc.w + 8;
            if (en.v > 0 && tx + labelW(en.band) <= W) putLabel(gMarks, { x: tx, y: en.rc.y + en.rc.h / 2, "dominant-baseline": "central" }, en.band);
          } else if (w <= bandLen - 4 && en.v > 0) putLabel(gMarks, { x: en.rc.x + en.rc.w / 2, y: en.rc.y - 6, "text-anchor": "middle" }, en.band);
        });
      } else {
        let thick = Math.min(CAP, bandLen * BAND);
        if (thick < THIN) { thick = bandLen * BAND_THIN; R = 0; thin = true; }
        rows.forEach((r, bi) => {
          const pos0 = bandStart + bandLen * bi + (bandLen - thick) / 2;
          const tot = totals[bi];
          const scale = pctMode ? (tot.pos + Math.abs(tot.neg) || 1) : 1;
          let up = 0;
          let down = 0;
          const segs = [];
          vis.forEach((s, si) => {
            const v = val(r, s);
            if (v === null || v === 0) return;
            const nv = pctMode ? v / scale : v;
            if (v > 0) { segs.push({ s, a: up, b: up + nv, pos: true }); up += nv; }
            else { segs.push({ s, a: down, b: down + nv, pos: false }); down += nv; }
          });
          let lastPos = -1, lastNeg = -1;
          segs.forEach((sg, k) => { if (sg.pos) lastPos = k; else lastNeg = k; });
          const nodes = [];
          segs.forEach((sg, k) => {
            const rc = rectFor(pos0, thick, sg.a, sg.b);
            const isOuter = k === (sg.pos ? lastPos : lastNeg);
            /* 사이 2px 틈: 맞닿는 가장자리마다 1px 씩 물린다(기준선 쪽 첫 칸과 바깥 끝 칸의 바깥쪽은 그대로) */
            const inner = hor ? (sg.pos ? "left" : "right") : (sg.pos ? "bottom" : "top");
            const outer = hor ? (sg.pos ? "right" : "left") : (sg.pos ? "top" : "bottom");
            if (sg.a !== 0) inset(rc, inner);
            if (!isOuter) inset(rc, outer);
            if (rc.w < 0.5 || rc.h < 0.5) return;
            nodes.push(mkBar(gMarks, rc, sg.s, isOuter ? endSide(sg.pos) : null, r.partial && sg.s.role !== "comparison"));
          });
          const entry = { band: bi, nodes, totals: tot };
          const bx = hor ? left : bandStart + bandLen * bi, by = hor ? bandStart + bandLen * bi : top;
          const hw = hor ? pw : bandLen, hh = hor ? bandLen : ph;
          const endPx = vpx(pctMode ? 1 : tot.pos);
          entry.tip = hor ? { x: Math.min(endPx, left + pw), y: by + hh / 2 } : { x: bx + hw / 2, y: pctMode ? top : vpx(tot.pos) };
          ents.push(entry);
          svg("rect", { x: r1(bx), y: r1(by), width: r1(hw), height: r1(hh), fill: "transparent", class: "cherrie-chart__hit", "data-i": ents.length - 1 }, gHit);
          if (wantLabels && !pctMode && tot.pos > 0) {
            const txt = labelOf(bi), w = textW(txt, 12);
            if (hor) { const tx = vpx(tot.pos) + 8; if (tx + labelW(bi) <= W) putLabel(gMarks, { x: tx, y: by + hh / 2, "dominant-baseline": "central" }, bi); }
            else if (w <= bandLen - 4) putLabel(gMarks, { x: bx + hw / 2, y: vpx(tot.pos) - 6, "text-anchor": "middle" }, bi);
          }
        });
      }

      [].forEach.call(gHit.children, h => {
        const i = +h.getAttribute("data-i");
        h.addEventListener("pointerenter", () => { ask("point", i); });
        h.addEventListener("pointermove", () => { ask("point", i); });
        h.addEventListener("pointerdown", () => { ask("point", i); });
        h.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") ask("clear"); });
      });

      return {
        count: ents.length,
        apply(i) { ents.forEach((en, k) => { en.nodes.forEach(nd => { if (k === i) nd.setAttribute("data-highlighted", ""); else nd.removeAttribute("data-highlighted"); }); }); },
        clear() { ents.forEach(en => { en.nodes.forEach(nd => { nd.removeAttribute("data-highlighted"); }); }); },
        describe(i) {
          const en = ents[i], row = rows[en.band];
          if (!stackMode) {
            return { title: tipTitle(row), rows: [{ label: en.s.label, color: en.color, short: fmt.short(en.v), exact: fmt.exact(en.v) }] };
          }
          const out = [], t = totals[en.band];
          vis.forEach(s => {
            const v = val(row, s);
            if (pctMode) out.push({ label: s.label, color: s.color, short: v === null ? "—" : fmt.share(t.tot ? v / t.tot : 0), exact: numPlain(v) });
            else out.push({ label: s.label, color: s.color, short: fmt.short(v), exact: fmt.exact(v) });
          });
          out.push({ label: T.total, color: "none", short: pctMode ? numPlain(t.tot) : fmt.short(t.tot), exact: pctMode ? "" : fmt.exact(t.tot), strong: true });
          return { title: tipTitle(row), rows: out };
        },
        anchor(i) { return ents[i].tip; }
      };
    }
    function numPlain(v) { return v === null ? "—" : new Intl.NumberFormat(loc, { maximumFractionDigits: 2 }).format(v); }

    /* ── 크기 ── */
    function sizeCheck() {
      if (disposed || paused || els.plot.hidden) return;
      const w = Math.floor(els.plot.clientWidth);
      if (w > 0 && w !== state.width) { state.width = w; draw(); }
    }
    ro = new ResizeObserver(() => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { raf = 0; sizeCheck(); });
    });
    ro.observe(els.plot);
    sizeCheck();

    return {
      update(patch) {
        const next = {};
        for (const k in spec) next[k] = spec[k];
        for (const k2 in patch) next[k2] = patch[k2];
        return render(root, next);
      },
      /* 문서에서 빠지면 크기 감시만 멈춘다. 차트와 spec 은 남아 다시 붙으면 resume 으로 감시를 다시 걸고, 그동안 update 도 그대로 된다 */
      pause() {
        if (disposed || paused) return;
        paused = true;
        if (ro) ro.disconnect();
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
      },
      resume() {
        if (disposed || !paused) return;
        paused = false;
        ro.observe(els.plot);
        sizeCheck();
      },
      destroy() {
        disposed = true;
        if (ro) ro.disconnect();
        if (raf) cancelAnimationFrame(raf);
        inst.delete(root);
      }
    };
  }

  function render(el, spec) {
    el = Cherrie.byId(el);
    if (!el) return null;
    const old = inst.get(el);
    if (old) old.destroy();
    el.classList.remove("cherrie-chart--spark", "cherrie-chart--texture");
    const h = create(el, spec || {});
    inst.set(el, h);
    /* 명령형으로 그린 차트(data-cherrie 없음)도 요소가 문서에서 빠지면 크기 감시를 멈추고, 다시 붙으면 다시 건다.
       data-cherrie 차트는 등록된 정리 함수와 setup 이 맡는다 */
    if (!el.matches('[data-cherrie~="chart"]') && Cherrie.onRemove) {
      let off = null;
      const watch = () => {
        off = Cherrie.onRemove(el, () => {
          if (inst.get(el) !== h) return undefined;
          h.pause();
          return () => { if (inst.get(el) === h) { h.resume(); watch(); } };
        });
      };
      watch();
      const destroy = h.destroy;
      h.destroy = () => { off(); destroy(); };
    }
    return h;
  }
  function update(el, patch) {
    el = Cherrie.byId(el);
    const h = el && inst.get(el);
    return h ? h.update(patch || {}) : null;
  }

  Cherrie.register("chart", el => {
    const node = el.querySelector("script[data-chart-spec]");
    let spec = null;
    if (node) {
      try { spec = JSON.parse(node.textContent); }
      catch (e) { if (window.console) console.error("Cherrie.chart: spec JSON 을 읽지 못했다", e); }
    }
    // 떼었다 다시 붙은 차트는 그려 둔 차트(update 로 바꾼 spec 포함)의 크기 감시만 다시 건다. 원문 spec 으로 되돌리지 않는다
    const drawn = inst.get(el);
    if (drawn) drawn.resume();
    else if (spec) render(el, spec);
    // 원문 없이 data-cherrie 만 단 차트는 스크립트가 Cherrie.chart.render 로 그린다. 그 차트도 요소가 빠지면 여기서 감시를 멈춘다
    return () => { const h = inst.get(el); if (h) h.pause(); };
  });

  Cherrie.chart = { render, update, niceTicks };
})();

/* ── chat-actions.js ── */
/* Chat 동작 — 대화 목록 따라가기·메시지 단추, 쓰고 보내는 칸, 떠 있는 대화창과 여는 단추. 메시지 짓기는 chat.js(그리기)가 맡는다.
   헤드리스에서는 코어 chat·composer·chat-panel 이 같은 일을 한다. 마크업과 이벤트는 chat.js 머리 설명에 있다. */
(() => {
  const NEAR = 48; // 바닥에서 이만큼 안이면 「바닥을 보고 있다」

  /* ── 대화 목록 ── */
  function atBottom(list) { return list.scrollHeight - list.scrollTop - list.clientHeight < NEAR; }

  function jumpButton(list) {
    let b = list.querySelector(".cherrie-chat__jump");
    if (b) return b;
    b = document.createElement("button");
    b.type = "button";
    b.className = "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-chat__jump";
    b.hidden = true;
    b.appendChild(Cherrie.icon("arrow-down"));
    b.appendChild(document.createTextNode("새 메시지"));
    list.appendChild(b);
    return b;
  }

  function scrollToEnd(idOrEl, smooth) {
    const list = Cherrie.byId(idOrEl);
    if (!list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: smooth === false || Cherrie.motion.reduced() ? "auto" : "smooth" });
    const j = list.querySelector(".cherrie-chat__jump");
    if (j) j.hidden = true;
  }

  Cherrie.register("chat", list => {
    let pinned = true;
    const jump = jumpButton(list);
    function onScroll() { pinned = atBottom(list); if (pinned) jump.hidden = true; }
    function onClick(e) {
      const t = e.target.closest && e.target.closest("button, a");
      if (!t || !list.contains(t)) return;
      const msg = t.closest(".cherrie-chat__msg");
      if (t === jump) { scrollToEnd(list); return; }
      if (t.classList.contains("cherrie-chat__retry")) {
        list.dispatchEvent(new CustomEvent("cherrie-chat:retry", { bubbles: true, detail: { message: msg } }));
      } else if (t.classList.contains("cherrie-chat__cite")) {
        list.dispatchEvent(new CustomEvent("cherrie-chat:cite", { bubbles: true, detail: { cite: t.getAttribute("data-cite"), message: msg } }));
      } else if (t.hasAttribute("data-chat-copy") && msg) {
        const text = (msg.querySelector(".cherrie-chat__text") || msg).innerText;
        copy(text).then(() => { flash(t, list); }, () => {});
        list.dispatchEvent(new CustomEvent("cherrie-chat:copy", { bubbles: true, detail: { text: text, message: msg } }));
      }
    }
    // 새 메시지가 들어오면: 바닥을 보고 있었으면 따라 내려가고, 위를 보고 있었으면 「새 메시지」 단추만 띄운다
    const mo = new MutationObserver(records => {
      const added = records.some(r => {
        return Array.prototype.some.call(r.addedNodes, (n) => { return n.nodeType === 1 && n !== jump; }) || r.type === "characterData";
      });
      if (!added) return;
      if (jump.nextSibling) list.appendChild(jump); // 단추는 늘 맨 끝(sticky)
      if (pinned) scrollToEnd(list, false); else jump.hidden = false;
    });
    mo.observe(list, { childList: true, subtree: true, characterData: true });
    list.addEventListener("scroll", onScroll, { passive: true });
    list.addEventListener("click", onClick);
    scrollToEnd(list, false);
    return function cleanup() { mo.disconnect(); list.removeEventListener("scroll", onScroll); list.removeEventListener("click", onClick); };
  });

  function copy(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return navigator.clipboard.writeText(text);
  }
  /* 복사한 1.5초 동안 data-copied 와 check 아이콘, 목록 뒤 알림 칸에 「복사했습니다.」. 단추 이름(aria-label)은 작성자 것이 원천이라 바꾸지 않는다 */
  function flash(btn, list) {
    let live = list.nextElementSibling;
    if (!live || !live.hasAttribute("data-chat-live")) {
      live = document.createElement("span"); live.className = "cherrie-sr-only"; live.setAttribute("role", "status"); live.setAttribute("data-chat-live", "");
      list.insertAdjacentElement("afterend", live);
    }
    btn.setAttribute("data-copied", "");
    btn.replaceChildren(Cherrie.icon("check"));
    live.textContent = "복사했습니다.";
    clearTimeout(btn._cherrieCopied);
    btn._cherrieCopied = setTimeout(() => { btn.removeAttribute("data-copied"); btn.replaceChildren(Cherrie.icon("copy")); live.textContent = ""; }, 1500);
  }

  Cherrie.chat = Object.assign(Cherrie.chat || {}, { scrollToEnd: scrollToEnd });

  /* ── 쓰고 보내는 칸 ── */
  function autosize(ta) {
    ta.style.height = "auto";
    ta.style.height = ta.scrollHeight + "px";
  }

  Cherrie.register("composer", root => {
    const ta = root.querySelector(".cherrie-composer__input");
    const send = root.querySelector(".cherrie-composer__send");
    const stop = root.querySelector(".cherrie-composer__stop");
    if (!ta) return;
    function sync() {
      autosize(ta);
      if (send) send.disabled = !ta.value.trim() || root.getAttribute("aria-disabled") === "true";
    }
    function submit() {
      const text = ta.value.trim();
      if (!text || root.getAttribute("aria-disabled") === "true" || root.getAttribute("data-status") === "streaming") return;
      const ev = new CustomEvent("cherrie-composer:send", { bubbles: true, cancelable: true, detail: { text: text } });
      if (!root.dispatchEvent(ev)) return; // 소비자가 막으면(예: 검증 실패) 쓴 글을 지우지 않는다
      ta.value = "";
      sync();
    }
    function onKey(e) {
      // 한글 조합 중의 Enter 는 글자를 확정하는 Enter 다 — 보내지 않는다
      if (e.key !== "Enter" || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      submit();
    }
    function onSubmit(e) { e.preventDefault(); submit(); }
    function onStop() { root.dispatchEvent(new CustomEvent("cherrie-composer:stop", { bubbles: true })); }
    ta.addEventListener("input", sync);
    ta.addEventListener("keydown", onKey);
    root.addEventListener("submit", onSubmit);
    if (send && root.tagName !== "FORM") send.addEventListener("click", submit);
    if (stop) stop.addEventListener("click", onStop);
    sync();
    return function cleanup() {
      ta.removeEventListener("input", sync); ta.removeEventListener("keydown", onKey); root.removeEventListener("submit", onSubmit);
      if (send) send.removeEventListener("click", submit);
      if (stop) stop.removeEventListener("click", onStop);
    };
  });

  /* 답이 흘러나오는 동안: 보내기 대신 멈추기 단추를 보이고 새 글을 막는다 */
  function setStreaming(idOrEl, on) {
    const root = Cherrie.byId(idOrEl);
    if (!root) return;
    if (on) root.setAttribute("data-status", "streaming"); else root.removeAttribute("data-status");
    const send = root.querySelector(".cherrie-composer__send");
    if (send) send.disabled = on || !root.querySelector(".cherrie-composer__input").value.trim();
  }
  function setValue(idOrEl, text) {
    const root = Cherrie.byId(idOrEl);
    const ta = root && root.querySelector(".cherrie-composer__input");
    if (!ta) return;
    ta.value = text; ta.dispatchEvent(new Event("input")); ta.focus();
  }
  Cherrie.composer = { setStreaming: setStreaming, setValue: setValue };

  /* ── 떠 있는 대화창 ──
     모달이 아니다: 열려 있어도 화면은 그대로 쓸 수 있다. Esc 는 창 안에 포커스가 있을 때만 닫는다. */
  const openers = new WeakMap();

  function open(idOrEl) {
    const panel = Cherrie.byId(idOrEl);
    if (!panel || !panel.hidden) return;
    openers.set(panel, document.activeElement);
    panel.removeAttribute("data-closing");
    panel.hidden = false;
    launchersFor(panel).forEach((b) => { b.setAttribute("aria-expanded", "true"); });
    const first = panel.querySelector(".cherrie-composer__input") || panel.querySelector(Cherrie.focus.selector);
    if (first) first.focus();
    const list = panel.querySelector(".cherrie-chat");
    if (list) scrollToEnd(list, false);
    panel.dispatchEvent(new CustomEvent("cherrie-chat-panel:open", { bubbles: true }));
  }
  function close(idOrEl) {
    const panel = Cherrie.byId(idOrEl);
    if (!panel || panel.hidden) return;
    Cherrie.motion.leave(panel, () => { panel.hidden = true; });
    const ls = launchersFor(panel);
    ls.forEach((b) => { b.setAttribute("aria-expanded", "false"); });
    const back = openers.get(panel);
    const target = ls[0] || back;
    if (target && target.focus) target.focus();
    panel.dispatchEvent(new CustomEvent("cherrie-chat-panel:close", { bubbles: true }));
  }
  function toggle(idOrEl) { const p = Cherrie.byId(idOrEl); if (p) (p.hidden ? open : close)(p); }
  function launchersFor(panel) {
    return panel.id ? Array.prototype.slice.call(document.querySelectorAll('[aria-controls="' + panel.id + '"].cherrie-chat-launcher')) : [];
  }

  Cherrie.register("chat-panel", panel => {
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && panel.contains(c)) close(panel);
      const s = e.target.closest && e.target.closest("[data-chat-suggest]");
      if (s && panel.contains(s)) {
        const comp = panel.querySelector(".cherrie-composer");
        if (comp) { setValue(comp, s.getAttribute("data-chat-suggest") || s.textContent.trim()); const f = comp.tagName === "FORM" ? comp : null; if (f && f.requestSubmit) f.requestSubmit(); }
      }
    }
    function onKey(e) { if (e.key === "Escape" && !e.defaultPrevented) { e.preventDefault(); close(panel); } }
    panel.addEventListener("click", onClick);
    panel.addEventListener("keydown", onKey);
    return function cleanup() { panel.removeEventListener("click", onClick); panel.removeEventListener("keydown", onKey); };
  });

  Cherrie.register("chat-launcher", btn => {
    function onClick() { toggle(btn.getAttribute("aria-controls")); }
    btn.addEventListener("click", onClick);
    return function cleanup() { btn.removeEventListener("click", onClick); };
  });

  Cherrie.chatPanel = { open: open, close: close, toggle: toggle };
})();

/* ── chat.js ── */
/* Chat 그리기 — 메시지를 짓고(Cherrie.chat.message·append·setStatus·typing) 목록에 넣는다.
   지은 메시지·글·다시 보내기 단추에 data-cherrie-part(message·text·retry)를 달아 동작 쪽이 클래스 없이 찾게 한다.
   따라가기·쓰고 보내기·대화창 여닫기 같은 동작은 chat-actions.js 가 맡는다(헤드리스에서는 코어 chat·composer·chat-panel).
   아래는 세 부품의 마크업과 이벤트다.
   마크업:
   <div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="대화"> … .cherrie-chat__msg … </div>
   <form class="cherrie-composer" data-cherrie="composer"><textarea class="cherrie-composer__input" rows="1" aria-label="메시지"></textarea>
     <div class="cherrie-composer__bar"> … <button class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" type="submit" aria-label="보내기">…</button>
     <button data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop" type="button">멈추기</button></div></form>
   <button class="cherrie-chat-launcher" data-cherrie="chat-launcher" aria-controls="ask" aria-expanded="false">…</button>
   <section class="cherrie-chat-panel" id="ask" data-cherrie="chat-panel" role="dialog" aria-modal="false" aria-labelledby="…" hidden> … </section>
   이벤트: cherrie-composer:send {text}(취소하면 칸을 비우지 않는다) · cherrie-composer:stop · cherrie-chat:retry {message} · cherrie-chat:cite {cite} · cherrie-chat:copy {text} */
(() => {
  /* 메시지 한 건을 만든다. 글은 textContent 로 넣는다(서식이 필요하면 소비자가 만든 노드를 append 에 바로 넘긴다).
     m: { mine, author, avatar(img 주소), time, text, status: "sending"|"failed", cites: [{id, label, kind}] } */
  function message(m) {
    const el = document.createElement("div");
    el.className = "cherrie-chat__msg" + (m.mine ? " cherrie-chat__msg--mine" : "");
    el.setAttribute("data-cherrie-part", "message");
    if (!m.mine) {
      const av = document.createElement("div");
      av.className = "cherrie-chat__avatar";
      if (m.avatar) { const img = document.createElement("img"); img.src = m.avatar; img.alt = ""; av.appendChild(img); }
      else { const a = document.createElement("span"); a.className = "cherrie-avatar cherrie-avatar--sm"; a.textContent = (m.author || "?").slice(0, 1); av.appendChild(a); }
      el.appendChild(av);
      const head = document.createElement("div");
      head.className = "cherrie-chat__head";
      head.innerHTML = '<span class="cherrie-chat__author"></span><time class="cherrie-chat__time"></time>';
      head.firstChild.textContent = m.author || "";
      head.lastChild.textContent = m.time || "";
      el.appendChild(head);
    }
    const text = document.createElement("div");
    text.className = "cherrie-chat__text";
    text.setAttribute("data-cherrie-part", "text");
    text.textContent = m.text || "";
    el.appendChild(text);
    if (m.cites && m.cites.length) {
      const cs = document.createElement("div");
      cs.className = "cherrie-chat__cites";
      m.cites.forEach(c => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "cherrie-chat__cite"; b.setAttribute("data-cite", c.id);
        if (c.kind) { const k = document.createElement("b"); k.textContent = c.kind; b.appendChild(k); }
        const s = document.createElement("span"); s.textContent = c.label; b.appendChild(s);
        cs.appendChild(b);
      });
      el.appendChild(cs);
    }
    const foot = document.createElement("div");
    foot.className = "cherrie-chat__foot";
    if (m.mine && m.time) { const t = document.createElement("time"); t.className = "cherrie-chat__time"; t.textContent = m.time; foot.appendChild(t); }
    el.appendChild(foot);
    setStatus(el, m.status || null);
    return el;
  }

  function append(idOrEl, m) {
    const list = Cherrie.byId(idOrEl);
    if (!list) return null;
    const node = m && m.nodeType === 1 ? m : message(m || {});
    const jump = list.querySelector(".cherrie-chat__jump");
    list.insertBefore(node, jump || null);
    return node;
  }

  /* 상태: "sending"(보내는 중…) · "failed"(보내지 못했다 + 다시 보내기) · null(지운다) */
  function setStatus(msg, state) {
    const foot = msg.querySelector(".cherrie-chat__foot");
    if (!foot) return;
    const old = foot.querySelector(".cherrie-chat__status");
    if (old) old.remove();
    msg.removeAttribute("data-status");
    if (!state) return;
    msg.setAttribute("data-status", state);
    const s = document.createElement("span");
    if (state === "sending") { s.className = "cherrie-chat__status"; s.textContent = "보내는 중…"; }
    else {
      s.className = "cherrie-chat__status cherrie-chat__status--failed";
      s.setAttribute("role", "alert");
      s.appendChild(Cherrie.icon("warning-circle"));
      s.appendChild(document.createTextNode("보내지 못했습니다 · "));
      const r = document.createElement("button"); r.type = "button"; r.className = "cherrie-chat__retry"; r.setAttribute("data-cherrie-part", "retry"); r.textContent = "다시 보내기";
      s.appendChild(r);
    }
    foot.insertBefore(s, foot.firstChild);
  }

  /* 상대가 쓰는 중: 목록 끝에 점 셋을 둔다. on=false 면 지운다 */
  function typing(idOrEl, on, m) {
    const list = Cherrie.byId(idOrEl);
    if (!list) return null;
    const cur = list.querySelector(".cherrie-chat__msg[data-typing]");
    if (!on) { if (cur) cur.remove(); return null; }
    if (cur) return cur;
    const el = message(Object.assign({}, m || {}, { text: "" }));
    el.setAttribute("data-typing", "");
    const t = el.querySelector(".cherrie-chat__text");
    t.innerHTML = '<span class="cherrie-chat__typing" role="status" aria-label="답을 쓰는 중"><i></i><i></i><i></i></span>';
    return append(list, el);
  }

  Cherrie.chat = Object.assign(Cherrie.chat || {}, { append: append, message: message, setStatus: setStatus, typing: typing });
})();

/* ── code-block-actions.js ── */
/* CodeBlock 동작 — 복사와 펼치기. 그리기(code-block.js)가 단 data-cherrie-part 로 조작부를 찾는다.
   뿌리에 위임으로 붙으므로 그리기보다 먼저 붙어도 된다. 헤드리스에서는 코어 code-block 이 같은 일을 한다. */
(() => {
  /* 복사: 권한 창이 열린 채 답이 없는 환경에서도 1초 뒤엔 글자 선택으로 넘어간다 */
  function writeClip(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }
  const part = (root, name) => root.querySelector(`[data-cherrie-part="${name}"]`);

  /* 코드 칸의 가로 넘침 표시(data-overflow-start·end). 00-core 의 넘침 감시를 쓴다 */
  Cherrie.register("code-block-overflow", pre => { Cherrie.overflow.watch(pre); }, { selector: ".cherrie-code-block pre" });

  Cherrie.register("code-block-actions", root => {
    let timer = 0;
    function flash(msg, labelText, ok) {
      const copyBtn = part(root, "copy"), status = part(root, "status");
      const tx = part(root, "copy-label");
      if (copyBtn && ok) copyBtn.setAttribute("data-copied", "");
      if (copyBtn && tx) tx.textContent = labelText;
      if (status) status.textContent = msg;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (copyBtn) copyBtn.removeAttribute("data-copied");
        if (copyBtn && tx) tx.textContent = "복사";
        if (status) status.textContent = "";
      }, 1500);
    }
    function selectAll() {
      const code = root.querySelector("pre code") || root.querySelector("pre");
      if (!code) return;
      const r = document.createRange(); r.selectNodeContents(code);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
    }
    function copy() {
      const source = Cherrie.codeBlock.source(root);
      const done = () => { flash("코드를 복사했습니다.", "복사했습니다", true); };
      const fail = () => { selectAll(); flash("복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.", "선택했습니다"); };
      (source === null ? Promise.reject(new Error("not drawn")) : writeClip(source)).then(done, fail);
    }
    function toggle(b) {
      const open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      if (open) root.removeAttribute("data-collapsed"); else root.setAttribute("data-collapsed", "");
      const t = part(b, "expand-label");
      if (t) t.textContent = open ? "접기" : "펼치기";
    }
    function click(e) {
      const hit = e.target.closest("[data-cherrie-part]");
      if (!hit || !root.contains(hit)) return;
      const name = hit.getAttribute("data-cherrie-part");
      const owner = name === "copy" || name === "expand" ? hit : hit.closest('[data-cherrie-part="copy"], [data-cherrie-part="expand"]');
      if (!owner) return;
      if (owner.getAttribute("data-cherrie-part") === "copy") copy(); else toggle(owner);
    }
    root.addEventListener("click", click);
    return () => { root.removeEventListener("click", click); clearTimeout(timer); };
  }, { selector: ".cherrie-code-block" });
})();

/* ── code-block.js ── */
/* CodeBlock 그리기 — 머리줄(파일·언어·복사 단추), 줄 나누기(번호·강조·diff), 펼치기 단추의 자리.
   window.hljs 가 있으면 칠하고, 없으면 칠하지 않은 채로 둔다. 뼈대는 라이브러리에 기대지 않는다.
   누르는 동작(복사·펼치기)은 code-block-actions.js 가 맡는다(헤드리스에서는 코어 code-block). 그려 넣은 조작부에는
   data-cherrie-part(copy·copy-label·status·expand·expand-label)를 달아 동작 쪽이 클래스 없이 찾게 한다. */
(() => {
  const NAMES = {
    js: "JavaScript", javascript: "JavaScript", jsx: "JSX", ts: "TypeScript", typescript: "TypeScript", tsx: "TSX",
    css: "CSS", html: "HTML", xml: "XML", json: "JSON", py: "Python", python: "Python",
    sh: "Bash", bash: "Bash", shell: "Bash", zsh: "Bash", diff: "Diff", sql: "SQL", yaml: "YAML", yml: "YAML",
    md: "Markdown", markdown: "Markdown", plaintext: "텍스트", text: "텍스트", txt: "텍스트",
    nohighlight: "텍스트", "no-highlight": "텍스트", plain: "텍스트", none: "텍스트"
  };
  /* 목록에 없는 언어는 첫 글자만 대문자로 보인다(rust → Rust). 내부 값을 통째로 대문자로 바꿔 「NOHIGHLIGHT」처럼 새어 나오지 않게 한다 */
  function nameOf(lang) {
    if (!lang) return "";
    return NAMES[lang.toLowerCase()] || lang.charAt(0).toUpperCase() + lang.slice(1);
  }
  let uid = 0;
  /* 원문(줄로 나누기 전 글자). 복사는 이것을 쓴다 */
  const sources = new WeakMap();

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  function langOf(el, code) {
    const l = el.getAttribute("data-lang");
    if (l) return l.toLowerCase();
    const m = /(?:^|\s)(?:language|lang)-([\w+#-]+)/.exec((code && code.className) || "");
    return m ? m[1].toLowerCase() : "";
  }

  function parseRanges(spec) {
    const set = {};
    String(spec || "").split(",").forEach(part => {
      const m = /^\s*(\d+)(?:\s*-\s*(\d+))?\s*$/.exec(part);
      if (!m) return;
      const a = +m[1], b = m[2] ? +m[2] : a;
      for (let i = a; i <= b && i - a < 5000; i++) set[i] = true;
    });
    return set;
  }

  /* 칠한 HTML 을 줄로 나눈다. 줄을 넘어 열려 있는 span 은 줄마다 닫고 다시 연다. */
  function splitHtml(html) {
    const lines = [];
    let cur = "";
    const stack = [];
    html.split(/(<span[^>]*>|<\/span>|\n)/).forEach(t => {
      if (t === "\n") { lines.push(cur + stack.map(() => "</span>").join("")); cur = stack.join(""); }
      else if (t === "</span>") { stack.pop(); cur += t; }
      else if (t.slice(0, 5) === "<span") { stack.push(t); cur += t; }
      else cur += t;
    });
    lines.push(cur);
    return lines;
  }

  function trimText(text) {
    text = text.replace(/\r\n?/g, "\n").replace(/^\n/, "");
    return text.replace(/(\n[ \t]*)+$/, "");
  }

  function highlight(text, lang) {
    const h = window.hljs;
    if (h && lang && h.getLanguage && h.getLanguage(lang)) {
      try { return h.highlight(text, { language: lang, ignoreIllegals: true }).value; } catch (e) { /* 칠하지 않고 둔다 */ }
    }
    return esc(text);
  }

  /* 인라인 코드 칩 뒤 글자 묶기: 칩(cherrie-code, 글 속 code)은 줄 안 상자라 브라우저가 그 앞뒤를 줄바꿈 자리로 본다.
     그래서 「surface / ,」, 「TopNav / 의」처럼 칩 바로 뒤에 붙은 쉼표·조사가 다음 줄 첫머리로 떨어질 수 있다.
     칩(칩 하나만 담은 링크면 그 링크)과 바로 뒤에 붙은 글자 조각(다음 빈칸까지)을 .cherrie-code-glue 로 감싼다. 이미 감쌌으면 두지 않는다 */
  function glueCode(code) {
    if (code.closest("pre, .cherrie-code-glue")) return;
    const p = code.parentElement;
    const host = p && p.localName === "a" && p.children.length === 1 && p.textContent.trim() === code.textContent.trim() ? p : code;
    if (host.parentElement && host.parentElement.classList.contains("cherrie-code-glue")) return;
    const next = host.nextSibling;
    if (!next || next.nodeType !== 3) return;
    const m = /^\S+/.exec(next.nodeValue);
    if (!m) return;
    if (m[0].length < next.nodeValue.length) next.splitText(m[0].length);
    const span = document.createElement("span");
    span.className = "cherrie-code-glue";
    host.before(span);
    span.append(host, next);
  }
  Cherrie.register("code-glue", glueCode, { selector: ".cherrie-code, .cherrie-prose :not(pre) > code" });

  Cherrie.register("code-block", root => {
    const pre = root.querySelector("pre");
    if (!pre) return;
    const code = pre.querySelector("code") || pre;
    const source = trimText(code.textContent || "");
    const lang = langOf(root, code);
    const diff = root.hasAttribute("data-diff") || lang === "diff";
    const paintLang = lang === "diff" ? (root.getAttribute("data-diff-lang") || "") : lang;
    const hl = parseRanges(root.getAttribute("data-highlight"));

    /* 줄 나누기 */
    const rows = source.split("\n"), signs = [];
    let text = source;
    if (diff) {
      const stripped = rows.map(r => {
        const c = r.charAt(0);
        let kind = "ctx";
        if (/^(\+\+\+|---) /.test(r) || /^@@/.test(r) || /^diff /.test(r) || /^index /.test(r)) { signs.push({ kind: "hunk", sign: "" }); return r; }
        if (c === "+") kind = "add"; else if (c === "-") kind = "del"; else if (c !== " ") { signs.push({ kind: "ctx", sign: " " }); return r; }
        signs.push({ kind, sign: c === "+" || c === "-" ? c : " " });
        return r.slice(1);
      });
      text = stripped.join("\n");
    }
    const lines = splitHtml(highlight(text, paintLang));

    const frag = document.createDocumentFragment();
    lines.forEach((html, i) => {
      const s = document.createElement("span");
      s.className = "cherrie-code-block__line";
      let prefix = "";
      if (diff) {
        const d = signs[i] || { kind: "ctx", sign: " " };
        s.setAttribute("data-diff", d.kind);
        if (d.kind !== "hunk") prefix = `<span class="cherrie-code-block__sign" aria-hidden="true">${d.sign === " " ? " " : d.sign}</span>`;
      }
      if (hl[i + 1]) s.setAttribute("data-hl", "");
      s.innerHTML = prefix + html;
      frag.appendChild(s);
    });
    /* 줄은 display:block 이라 줄바꿈 글자를 따로 넣지 않는다(넣으면 빈 줄이 생긴다). 복사 단추는 원문을 쓴다 */
    code.textContent = "";
    code.appendChild(frag);
    if (lang && !/\blanguage-/.test(code.className)) code.classList.add(`language-${lang}`);
    root.style.setProperty("--_digits", String(Math.max(2, String(lines.length).length)));
    if (root.hasAttribute("data-numbered")) root.classList.add("cherrie-code-block--numbered");
    if (root.hasAttribute("data-wrap")) root.classList.add("cherrie-code-block--wrap");

    /* 뼈대: 머리줄 + 본문 */
    let body = root.querySelector(".cherrie-code-block__body");
    if (!body) { body = document.createElement("div"); body.className = "cherrie-code-block__body"; pre.parentNode.insertBefore(body, pre); body.appendChild(pre); }
    pre.tabIndex = 0;
    pre.setAttribute("role", "region");
    const file = root.getAttribute("data-file");
    const label = root.getAttribute("data-lang-label") || nameOf(lang);
    pre.setAttribute("aria-label", `${file || label || "코드"} 코드`);

    let copyBtn = null, status = null, head = null;
    if (!root.querySelector(".cherrie-code-block__head") && root.getAttribute("data-head") !== "false") {
      head = document.createElement("figcaption");
      head.className = "cherrie-code-block__head";
      if (file) { const f = document.createElement("span"); f.className = "cherrie-code-block__file"; f.textContent = file; head.appendChild(f); }
      if (label) { const l = document.createElement("span"); l.className = "cherrie-code-block__lang"; l.textContent = label; head.appendChild(l); }
      if (root.getAttribute("data-copy") !== "false") {
        copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-code-block__copy";
        copyBtn.setAttribute("data-cherrie-part", "copy");
        const ic = document.createElement("span"); ic.className = "cherrie-code-block__copy-icon";
        ic.appendChild(Cherrie.icon("copy")); ic.appendChild(Cherrie.icon("check"));
        const tx = document.createElement("span"); tx.className = "cherrie-code-block__copy-label"; tx.setAttribute("data-cherrie-part", "copy-label"); tx.textContent = "복사";
        copyBtn.appendChild(ic); copyBtn.appendChild(tx);
        head.appendChild(copyBtn);
      }
      root.insertBefore(head, body);
    } else {
      /* 작성자가 머리줄을 직접 쓴 경우: 복사 단추와 글자 칸에 부위 이름을 단다 */
      copyBtn = root.querySelector(".cherrie-code-block__copy");
      if (copyBtn && !copyBtn.hasAttribute("data-cherrie-part")) copyBtn.setAttribute("data-cherrie-part", "copy");
      const tx = copyBtn && copyBtn.querySelector(".cherrie-code-block__copy-label");
      if (tx && !tx.hasAttribute("data-cherrie-part")) tx.setAttribute("data-cherrie-part", "copy-label");
    }
    status = document.createElement("span");
    status.className = "cherrie-code-block__status"; status.setAttribute("role", "status"); status.setAttribute("data-cherrie-part", "status");
    root.appendChild(status);
    sources.set(root, source);

    /* 펼치기 */
    const maxAttr = parseInt(root.getAttribute("data-max-height"), 10);
    let more = null;
    function setupCollapse() {
      if (!maxAttr) return;
      root.style.setProperty("--_max", `${maxAttr}px`);
      if (pre.scrollHeight <= maxAttr + 2) return;
      root.setAttribute("data-collapsible", ""); root.setAttribute("data-collapsed", "");
      if (!pre.id) pre.id = `cherrie-code-${++uid}`;
      more = document.createElement("div"); more.className = "cherrie-code-block__more";
      const b = document.createElement("button");
      b.type = "button"; b.className = "cherrie-btn cherrie-btn--text cherrie-btn--sm";
      b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", pre.id); b.setAttribute("data-cherrie-part", "expand");
      const t = document.createElement("span"); t.textContent = "펼치기"; t.setAttribute("data-cherrie-part", "expand-label");
      b.appendChild(t); b.appendChild(Cherrie.icon("caret-down"));
      more.appendChild(b); root.appendChild(more);
    }
    setupCollapse();

    /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 줄로 나눈 코드를 원문 글자로 되돌리고 지은 칸을 걷는다 */
    return function cleanup() {
      sources.delete(root);
      code.textContent = source;
      status.remove();
      if (head) head.remove();
      if (more) { more.remove(); root.removeAttribute("data-collapsible"); root.removeAttribute("data-collapsed"); }
    };
  });

  Cherrie.codeBlock = {
    /** 줄로 나누기 전 원문. 그리기 전이면 null */
    source(root) { return sources.has(root) ? sources.get(root) : null; }
  };
})();

/* ── combobox.js ── */
/* Combobox — 검색되는 선택 상자 (WAI-ARIA combobox + listbox, 목록 자동 완성).
   마크업: <div class="cherrie-combobox" data-cherrie="combobox" data-name="폼이름"> 안에 .cherrie-combobox__control > input.cherrie-combobox__input,
   그리고 옵션 원천 <select class="cherrie-combobox__source" hidden>. 목록 상자는 listbox.js 가 준다. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 옵션(setOptions 로 받은 목록 포함)과 고른 값. 다시 붙으면 이어받는다

  function setup(root) {
    const LB = Cherrie.listbox;
    const control = root.querySelector(".cherrie-combobox__control");
    const input = root.querySelector(".cherrie-combobox__input");
    if (!control || !input) return null;
    const src = root.querySelector(".cherrie-combobox__source");
    const isAsync = root.hasAttribute("data-async");
    const creatable = root.hasAttribute("data-creatable");
    const debounceMs = parseInt(root.getAttribute("data-debounce") || "150", 10);
    const was = kept.get(root);
    kept.delete(root);
    let options = was ? was.options : LB.parseSource(src);
    let sel = null;
    /* 다시 붙은 칸은 떼기 직전에 고른 값(지운 경우 빈 값)을 쓴다. 원문의 <option selected> 로 돌아가지 않는다 */
    if (was) sel = was.sel;
    else options.forEach(o => { if (o.selected && !sel) sel = o; });
    let dirty = false;      // 사용자가 글자를 쳐서 걸러 보는 중
    let loading = false;
    let timer = 0;

    input.setAttribute("role", "combobox");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");

    let hidden = root.querySelector('input[type="hidden"]');
    if (!hidden) {
      hidden = document.createElement("input");
      hidden.type = "hidden";
      root.insertBefore(hidden, control.nextSibling);
    }
    const name = root.getAttribute("data-name") || input.getAttribute("name");
    const ownName = input.getAttribute("name");
    if (name) { hidden.name = name; input.removeAttribute("name"); }
    /* 숨은 칸에 값이 이미 있으면(문서에서 빠졌다가 다시 붙은 칸, 서버가 채운 값) 그 값을 고른 값으로 이어받는다 */
    if (!was && !sel && hidden.value) {
      sel = options.find(o => String(o.value) === hidden.value) || (input.value ? { value: hidden.value, label: input.value } : null);
    }

    const clear = document.createElement("button");
    clear.type = "button"; clear.className = "cherrie-combobox__clear"; clear.tabIndex = -1; clear.hidden = true;
    clear.setAttribute("aria-label", "선택 지우기");
    clear.appendChild(Cherrie.icon("x", { weight: "bold" }));
    const toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "cherrie-combobox__toggle"; toggle.tabIndex = -1;
    toggle.setAttribute("aria-label", "목록 열기");
    toggle.appendChild(Cherrie.icon("caret-down", { weight: "bold" }));
    control.appendChild(clear);
    control.appendChild(toggle);

    const lb = LB.create({
      input, anchor: root, id: `${input.id || `cherrie-cb-${Math.random().toString(36).slice(2, 7)}`}-list`,
      onOpen() { if (isAsync && !options.length && !loading) request(); renderList(); },
      onSelect: choose
    });

    function query() { return dirty ? input.value : ""; }
    function inactive() { return input.disabled || input.readOnly; }

    function createText() {
      const q = query().trim();
      if (!creatable || !q) return "";
      const same = options.some(o => o.label.toLowerCase() === q.toLowerCase());
      return same ? "" : q;
    }

    function renderList() {
      const q = query();
      const items = isAsync ? options : LB.filter(options, q);
      lb.render(items, {
        query: q, loading, create: loading ? "" : createText(),
        emptyText: root.getAttribute("data-empty") || "결과가 없습니다",
        loadingText: root.getAttribute("data-loading-text") || "검색하는 중"
      });
      lb.setSelected(sel ? [sel.value] : []);
      if (lb.isOpen() && dirty && q.trim() && !loading) lb.setActive(0, false);
    }

    function sync() {
      hidden.value = sel ? sel.value : "";
      clear.hidden = !(sel || input.value);
      lb.setSelected(sel ? [sel.value] : []);
    }

    /* 불러오는 중: ARIA(aria-busy)와 값 없는 data-busy 를 늘 한 번에 붙이고 뗀다. 디자인 CSS 는 aria-busy 를 읽는다 */
    function setBusy(on) {
      if (on) root.setAttribute("aria-busy", "true"); else root.removeAttribute("aria-busy");
      root.toggleAttribute("data-busy", !!on);
    }

    function request() {
      timer = 0;
      loading = true;
      setBusy(true);
      if (lb.isOpen()) renderList();
      root.dispatchEvent(new CustomEvent("cherrie-combobox:query", { bubbles: true, detail: { q: query() } }));
    }

    function choose(opt, meta) {
      let o = opt;
      if (meta && meta.create) {
        const ev = new CustomEvent("cherrie-combobox:create", { bubbles: true, cancelable: true, detail: { value: opt.value, label: opt.label } });
        if (!root.dispatchEvent(ev)) { dirty = false; lb.close(); return; }
        o = { value: opt.value, label: opt.label, created: true };
        if (!isAsync) options.push(o);
      }
      sel = o;
      dirty = false;
      input.value = o.label;
      sync();
      lb.close();
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
      root.dispatchEvent(new CustomEvent("cherrie-combobox:select", { bubbles: true, detail: { value: o.value, label: o.label, option: o, created: !!o.created } }));
    }

    function revert() {
      dirty = false;
      input.value = sel ? sel.label : "";
      sync();
    }

    function clearAll() {
      const had = !!sel;
      sel = null; dirty = false; input.value = "";
      sync();
      if (had) {
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        root.dispatchEvent(new CustomEvent("cherrie-combobox:select", { bubbles: true, detail: { value: "", label: "", option: null, created: false } }));
      }
      if (lb.isOpen()) { if (isAsync) request(); else renderList(); }
    }

    function onInput() {
      if (inactive()) return;
      dirty = true;
      if (input.value === "" && sel) {
        sel = null;
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        root.dispatchEvent(new CustomEvent("cherrie-combobox:select", { bubbles: true, detail: { value: "", label: "", option: null, created: false } }));
      }
      clear.hidden = !(sel || input.value);
      if (isAsync) {
        clearTimeout(timer);
        loading = true;
        setBusy(true);
        if (!lb.isOpen()) lb.open(); else renderList();
        timer = setTimeout(request, debounceMs);
      } else if (lb.isOpen()) renderList();
      else lb.open();
    }

    function onKey(e) {
      if (inactive()) return;
      if (lb.keydown(e)) return;
      if (e.key === "Escape" && !lb.isOpen() && dirty) { e.preventDefault(); revert(); }
    }

    function onInputClick() { if (!inactive() && !lb.isOpen()) lb.open(); }

    function onControlDown(e) {
      if (inactive()) return;
      if (e.target === input || (e.target.closest && e.target.closest("button"))) return;
      e.preventDefault();
      input.focus();
    }

    function onFocusOut(e) {
      if (e.relatedTarget && root.contains(e.relatedTarget)) return;
      /* 기다리던 요청을 버리면 불러오는 중 표시도 거둔다(남기면 aria-busy 가 계속 켜져 있고 다시 열어도 요청하지 않는다) */
      if (timer) { clearTimeout(timer); timer = 0; if (loading) { loading = false; setBusy(false); } }
      lb.close();
      if (dirty || (sel && input.value !== sel.label)) revert();
    }

    function btnDown(e) { e.preventDefault(); }
    function onToggle() {
      if (inactive()) return;
      if (lb.isOpen()) lb.close(); else { input.focus(); lb.open(); }
    }
    function onClear() { clearAll(); input.focus(); }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    input.addEventListener("click", onInputClick);
    control.addEventListener("mousedown", onControlDown);
    root.addEventListener("focusout", onFocusOut);
    toggle.addEventListener("mousedown", btnDown);
    clear.addEventListener("mousedown", btnDown);
    toggle.addEventListener("click", onToggle);
    clear.addEventListener("click", onClear);

    if (sel) input.value = sel.label;
    sync();

    const api = {
      setOptions(list) {
        options = (list || []).slice();
        loading = false;
        setBusy(false);
        if (lb.isOpen()) renderList();
      },
      setLoading(on) {
        loading = !!on;
        setBusy(on);
        if (lb.isOpen()) renderList();
      },
      setValue(value, label) {
        let found = null;
        options.forEach(o => { if (String(o.value) === String(value)) found = o; });
        sel = value === "" || value == null ? null : (found || { value, label: label || String(value) });
        dirty = false;
        input.value = sel ? sel.label : "";
        sync();
      },
      getValue() { return hidden.value; },
      open() { if (!inactive()) { input.focus(); lb.open(); } },
      close() { lb.close(); },
      clear: clearAll
    };
    inst.set(root, api);

    return function cleanup() {
      clearTimeout(timer);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("click", onInputClick);
      control.removeEventListener("mousedown", onControlDown);
      root.removeEventListener("focusout", onFocusOut);
      toggle.removeEventListener("mousedown", btnDown);
      clear.removeEventListener("mousedown", btnDown);
      toggle.removeEventListener("click", onToggle);
      clear.removeEventListener("click", onClear);
      lb.destroy();
      clear.remove(); toggle.remove();
      inst.delete(root);
      kept.set(root, { options, sel });
      if (ownName !== null) input.setAttribute("name", ownName);
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-combobox") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Cherrie.register("combobox", root => {
    if (Cherrie.listbox) return setup(root);
    let cleanup = null, dead = false;
    Promise.resolve().then(() => { if (!dead) cleanup = setup(root); });
    return () => { dead = true; if (cleanup) cleanup(); };
  });

  Cherrie.combobox = {
    setOptions(el, list) { const a = get(el); if (a) a.setOptions(list); },
    setLoading(el, on) { const a = get(el); if (a) a.setLoading(on); },
    setValue(el, v, label) { const a = get(el); if (a) a.setValue(v, label); },
    getValue(el) { const a = get(el); return a ? a.getValue() : ""; },
    open(el) { const a = get(el); if (a) a.open(); },
    close(el) { const a = get(el); if (a) a.close(); },
    clear(el) { const a = get(el); if (a) a.clear(); }
  };
})();

/* ── command-palette.js ── */
/* CommandPalette — ⌘K / Ctrl+K 로 여는 검색 대화상자.
   마크업: <dialog class="cherrie-command-palette" id="id" data-cherrie="command-palette" aria-label="명령 팔레트">
             <div class="cherrie-command-palette__panel"> 검색 칸(__search > input.__input) · 목록(div.__list) · 빈 상태(__empty) · 바닥 줄(__foot) </div></dialog>
   <dialog> 의 showModal() 로 열린다. 바깥 비활성·포커스 가두기·연 요소로 복귀는 브라우저가 한다.
   여는 단추 data-cherrie-open="id". 항목은 Cherrie.commandPalette.setItems(el, items) 로 준다. 실행하면 cherrie-command:run 이 오른다. */
(() => {
  const inst = new WeakMap();   // overlay -> api
  const all = [];               // 등록된 팔레트(단축키 대상)
  let counter = 0;
  let openOne = null;         // 지금 열린 팔레트 api

  function lc(s) { return String(s == null ? "" : s).toLowerCase(); }
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(name, cls) {
    return name && Cherrie.icon ? Cherrie.icon(name, { className: cls }) : null;
  }
  function matches(item, q) {
    if (!q) return true;
    const kw = item.keywords;
    const hay = `${lc(item.name)} ${lc(item.hint)} ${lc(Array.isArray(kw) ? kw.join(" ") : kw)}`;
    return hay.includes(q);
  }
  function marked(parent, text, q) {
    const i = q ? lc(text).indexOf(q) : -1;
    if (i < 0) { parent.textContent = text; return; }
    parent.appendChild(document.createTextNode(text.slice(0, i)));
    parent.appendChild(el("mark", "cherrie-command-palette__mark", text.slice(i, i + q.length)));
    parent.appendChild(document.createTextNode(text.slice(i + q.length)));
  }

  /* 마지막 글자가 받침으로 끝나면 first(과), 아니면 second(와). 한글이 아니면 second */
  function josa(word, first, second) {
    const w = String(word).replace(/[\s」』"')\]]+$/, "");
    const c = w.charCodeAt(w.length - 1);
    return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0 ? first : second;
  }

  function setup(root) {
    const panel = root.querySelector(".cherrie-command-palette__panel");
    const input = root.querySelector(".cherrie-command-palette__input");
    const list = root.querySelector(".cherrie-command-palette__list");
    if (root.tagName !== "DIALOG" || !panel || !input || !list) return null;
    const uid = `cherrie-cp${++counter}`;
    const emptyEl = root.querySelector(".cherrie-command-palette__empty");
    const crumb = root.querySelector(".cherrie-command-palette__crumb");
    let status = root.querySelector(".cherrie-command-palette__status");
    if (!status) { status = el("div", "cherrie-command-palette__status"); status.setAttribute("role", "status"); panel.appendChild(status); }
    const baseHolder = input.getAttribute("placeholder") || "";
    let emptySpoken = "", items = [], levels = [], rows = [], active = -1, isOpen = false;

    if (!root.hasAttribute("aria-label") && !root.hasAttribute("aria-labelledby")) root.setAttribute("aria-label", "명령 팔레트");
    list.id = list.id || `${uid}-list`;
    list.setAttribute("role", "listbox");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-controls", list.id);
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");

    function current() { return levels.length ? levels[levels.length - 1].items : items; }

    function render() {
      const q = lc(input.value.trim());
      const shown = current().filter(it => matches(it, q));
      list.textContent = "";
      rows = [];
      const groups = [], byName = {};
      shown.forEach(it => {
        const g = it.group || "";
        if (!byName.hasOwnProperty(g)) { byName[g] = { label: g, list: [] }; groups.push(byName[g]); }
        byName[g].list.push(it);
      });
      groups.forEach((g, gi) => {
        const wrap = el("div", "cherrie-command-palette__group");
        wrap.setAttribute("role", "group");
        if (g.label) {
          const h = el("div", "cherrie-command-palette__group-label", g.label);
          h.id = `${uid}-g${gi}`;
          h.setAttribute("role", "presentation");
          wrap.setAttribute("aria-labelledby", h.id);
          wrap.appendChild(h);
        }
        g.list.forEach(it => {
          const row = el("div", "cherrie-command-palette__item");
          row.id = `${uid}-o${rows.length}`;
          row.setAttribute("role", "option");
          row.setAttribute("aria-selected", "false");
          const ic = icon(it.icon, "cherrie-command-palette__icon");
          if (ic) row.appendChild(ic);
          const text = el("span", "cherrie-command-palette__text");
          const nm = el("span", "cherrie-command-palette__name");
          marked(nm, String(it.name), q);
          text.appendChild(nm);
          if (it.hint) text.appendChild(el("span", "cherrie-command-palette__hint", it.hint));
          row.appendChild(text);
          if (it.kbd) {
            const keys = el("span", "cherrie-command-palette__keys");
            (Array.isArray(it.kbd) ? it.kbd : String(it.kbd).split(" ")).forEach(k => { keys.appendChild(el("kbd", "cherrie-kbd", k)); });
            row.appendChild(keys);
          }
          if (it.children && it.children.length) {
            const nx = icon("caret-right", "cherrie-command-palette__next");
            if (nx) row.appendChild(nx);
          }
          rows.push({ item: it, el: row });
          wrap.appendChild(row);
        });
        list.appendChild(wrap);
      });
      const none = rows.length === 0;
      if (emptyEl) {
        emptyEl.hidden = !none;
        if (none) emptySpoken = fillEmpty(input.value.trim());
      }
      status.textContent = none ? (emptySpoken || "결과가 없습니다.") : `결과 ${rows.length}개`;
      active = -1;
      setActive(none ? -1 : 0, false);
    }

    /* 제목·설명은 루트의 data-empty-title · data-empty-text 로 바꾼다({q} 는 검색어). 없으면 copy.md 의 빈 상태 틀.
       마크업에 .cherrie-command-palette__empty-actions 를 두면 그 안의 단추가 제목·설명 아래에 보인다 */
    function fillEmpty(q) {
      const slot = emptyEl.querySelector(".cherrie-command-palette__empty-actions");
      const tTitle = root.getAttribute("data-empty-title");
      const tText = root.getAttribute("data-empty-text");
      const title = tTitle != null ? tTitle.split("{q}").join(q)
        : q ? `「${q}」${josa(q, "과", "와")} 맞는 결과가 없습니다` : "맞는 결과가 없습니다";
      const text = tText != null ? tText.split("{q}").join(q) : "검색어를 바꿔 보세요.";
      Array.prototype.slice.call(emptyEl.children).forEach(c => { if (c !== slot) emptyEl.removeChild(c); });
      emptyEl.classList.add("cherrie-empty");
      const t = el("p", "cherrie-empty__title", title);
      t.setAttribute("data-cp-empty", "");
      emptyEl.insertBefore(t, slot || null);
      if (text) { const d = el("p", "cherrie-empty__text", text); d.setAttribute("data-cp-empty", ""); emptyEl.insertBefore(d, slot || null); }
      if (slot) slot.classList.add("cherrie-empty__actions");
      return text ? `${title}. ${text}` : title;
    }

    function setActive(i, scroll) {
      if (active >= 0 && rows[active]) rows[active].el.setAttribute("aria-selected", "false");
      active = i;
      if (i >= 0 && rows[i]) {
        rows[i].el.setAttribute("aria-selected", "true");
        input.setAttribute("aria-activedescendant", rows[i].el.id);
        if (scroll !== false) rows[i].el.scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    }

    function syncLevel() {
      if (crumb) {
        crumb.hidden = !levels.length;
        crumb.textContent = levels.map(l => l.item.name).join(" › ");
      }
      const top = levels[levels.length - 1];
      input.placeholder = top ? (top.item.placeholder || `${top.item.name} 안에서 검색`) : baseHolder;
    }
    function enter(item) { levels.push({ item, items: item.children }); input.value = ""; syncLevel(); render(); }
    function back() { levels.pop(); input.value = ""; syncLevel(); render(); }

    function run(item) {
      if (item.children && item.children.length) { enter(item); return; }
      root.dispatchEvent(new CustomEvent("cherrie-command:run", { bubbles: true, detail: { id: item.id, item } }));
      close();
    }

    function onKey(e) {
      if (e.isComposing) return;
      const n = rows.length;
      if (e.key === "ArrowDown") { e.preventDefault(); if (n) setActive((active + 1) % n); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (n) setActive((active - 1 + n) % n); }
      else if (e.key === "Enter") { e.preventDefault(); if (rows[active]) run(rows[active].item); }
      else if (e.key === "Backspace" && input.value === "" && levels.length) { e.preventDefault(); back(); }
    }
    function onListClick(e) {
      const t = e.target.closest && e.target.closest(".cherrie-command-palette__item");
      for (let i = 0; t && i < rows.length; i++) if (rows[i].el === t) { run(rows[i].item); return; }
    }
    function onListMove(e) {
      const t = e.target.closest && e.target.closest(".cherrie-command-palette__item");
      for (let i = 0; t && i < rows.length; i++) if (rows[i].el === t) { if (i !== active) setActive(i, false); return; }
    }
    function onInput() { render(); }

    function open() {
      if (isOpen) return;
      if (openOne && openOne !== api) openOne.close();
      isOpen = true; openOne = api;
      levels = []; input.value = ""; syncLevel(); render();
      Cherrie.modal.open(root);
      input.setAttribute("aria-expanded", "true");
      input.focus();
      root.dispatchEvent(new CustomEvent("cherrie-command:open", { bubbles: true }));
    }
    function close() {
      if (!isOpen) return;
      Cherrie.modal.close(root);
    }
    /* 닫힘의 끝. Esc 를 거푸 눌러 움직임 없이 바로 닫혀도 여기로 온다 */
    function onClose() {
      isOpen = false;
      if (openOne === api) openOne = null;
      input.setAttribute("aria-expanded", "false");
      root.dispatchEvent(new CustomEvent("cherrie-command:close", { bubbles: true }));
    }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    list.addEventListener("mousedown", e => { e.preventDefault(); });
    list.addEventListener("click", onListClick);
    list.addEventListener("pointermove", onListMove);
    root.addEventListener("close", onClose);
    const unbind = Cherrie.modal.bind(root, close);

    const api = {
      open, close, toggle() { isOpen ? close() : open(); },
      isOpen() { return isOpen; },
      setItems(next) { items = Array.isArray(next) ? next : []; if (isOpen) render(); }
    };
    inst.set(root, api);
    all.push(root);
    return function cleanup() {
      unbind();
      root.removeEventListener("close", onClose);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      all.splice(all.indexOf(root), 1);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!btn) return;
    const t = Cherrie.byId(btn.getAttribute("data-cherrie-open"));
    if (t && /(^|\s)command-palette(\s|$)/.test(t.getAttribute("data-cherrie") || "")) { e.preventDefault(); const a = get(t); if (a) a.open(); }
  });
  function shortcutTarget() {
    for (let i = 0; i < all.length; i++) {
      if (all[i].getAttribute("data-shortcut") !== "off") return inst.get(all[i]);
    }
    return null;
  }
  document.addEventListener("keydown", e => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.isComposing || String(e.key).toLowerCase() !== "k") return;
    const target = shortcutTarget();
    if (!target) return;
    e.preventDefault();
    target.toggle();
  });
  /* 초점이 쪽 안 iframe(미리보기 문서) 안에 있으면 키가 이 문서까지 오지 않는다.
     그 문서의 components/standalone.js 가 ⌘K 를 armatura:shortcut 메시지로 넘겨 주면 같은 일을 한다. 이 문서 안 iframe 이 보낸 것만 받는다. */
  window.addEventListener("message", e => {
    if (!e.data || e.data.type !== "armatura:shortcut" || e.data.key !== "k") return;
    if (!Array.prototype.some.call(document.querySelectorAll("iframe"), f => f.contentWindow === e.source)) return;
    const target = shortcutTarget();
    if (target) target.toggle();
  });

  Cherrie.register("command-palette", setup);
  Cherrie.commandPalette = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); },
    toggle(idOrEl) { const a = get(idOrEl); if (a) a.toggle(); },
    setItems(idOrEl, items) { const a = get(idOrEl); if (a) a.setItems(items); }
  };
})();

/* ── context-menu.js ── */
/* ContextMenu — 우클릭·메뉴 키·Shift+F10·터치 길게 누르기(500ms)로 포인터 자리에 여는 메뉴.
   영역: <div data-cherrie="context-menu" data-context-menu="메뉴id">. 영역 안 어디서든 열리고, 어느 요소에서 열었는지는
   가장 가까운 [data-context-target] (없으면 눌린 요소)가 cherrie-context-menu:select 의 detail.target 으로 간다.
   메뉴: <div class="cherrie-menu cherrie-context-menu" id="…" role="menu" popover="manual"> 안에 Menu 의 항목을 쓴다. 최상위 층에 떠 잘리지 않는다.
   하위 메뉴: <div class="cherrie-context-menu__sub"><button class="cherrie-menu__item" role="menuitem" aria-haspopup="menu" aria-controls="sub">…</button><div class="cherrie-menu cherrie-context-menu__submenu" id="sub" role="menu" hidden>…</div></div> */
(() => {
  const ITEM = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
  const LONG_PRESS = 500, MOVE_SLOP = 10, EDGE = 8;
  let current = null; // 지금 열린 영역의 api

  function itemsOf(menu) {
    return Array.prototype.filter.call(menu.querySelectorAll(ITEM), it => it.closest('[role="menu"]') === menu && !it.disabled && it.getAttribute("aria-disabled") !== "true");
  }
  function isSub(item) { return item.getAttribute("aria-haspopup") === "menu"; }

  function setup(region) {
    const menu = Cherrie.byId(region.getAttribute("data-context-menu"));
    if (!menu) return null;
    let isOpen = false, target = null, returnTo = null, timer = 0, press = null, openedAt = 0, suppressClick = false;
    let openSub = null; // { item, sub }

    menu.setAttribute("role", "menu");
    menu.setAttribute("popover", "manual"); // 자리는 포인터 좌표라 anchor 없이 쓴다. 닫기는 아래에서 직접 한다
    menu.removeAttribute("hidden");
    if (!menu.hasAttribute("tabindex")) menu.tabIndex = -1;
    Array.prototype.forEach.call(menu.querySelectorAll(ITEM), it => { it.tabIndex = -1; });
    Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitem"][aria-haspopup="menu"]'), it => {
      it.setAttribute("aria-expanded", "false");
      if (!it.querySelector(".cherrie-context-menu__next") && Cherrie.icon) {
        const c = Cherrie.icon("caret-right", { className: "cherrie-context-menu__next" });
        if (c) it.appendChild(c);
      }
    });

    function place(x, y) {
      menu.removeAttribute("data-x"); menu.removeAttribute("data-y");
      menu.style.left = "0px"; menu.style.top = "0px";
      const w = menu.offsetWidth, h = menu.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
      let left = x, top = y;
      if (left + w > vw - EDGE) { left = x - w; menu.setAttribute("data-x", "end"); }
      if (top + h > vh - EDGE) { top = y - h; menu.setAttribute("data-y", "end"); }
      menu.style.left = `${Math.max(EDGE, left)}px`;
      menu.style.top = `${Math.max(EDGE, top)}px`;
    }

    function placeSub(item, sub) {
      sub.removeAttribute("data-side");
      sub.style.translate = "";
      let r = sub.getBoundingClientRect();
      if (r.right > window.innerWidth - EDGE) sub.setAttribute("data-side", "left");
      r = sub.getBoundingClientRect();
      let dy = 0;
      if (r.bottom > window.innerHeight - EDGE) dy = window.innerHeight - EDGE - r.bottom;
      if (r.top + dy < EDGE) dy = EDGE - r.top;
      if (dy) sub.style.translate = `0 ${dy}px`;
    }

    function showSub(item, focusFirst) {
      const sub = Cherrie.byId(item.getAttribute("aria-controls"));
      if (!sub) return;
      if (openSub && openSub.item === item) { if (focusFirst) focusAt(sub, 0); return; }
      hideSub(false);
      sub.removeAttribute("data-closing");
      sub.hidden = false;
      item.setAttribute("aria-expanded", "true");
      placeSub(item, sub);
      openSub = { item, sub };
      if (focusFirst) focusAt(sub, 0);
    }
    function hideSub(returnFocus) {
      if (!openSub) return;
      const s = openSub;
      openSub = null;
      s.item.setAttribute("aria-expanded", "false");
      Cherrie.motion.leave(s.sub, () => { if (!openSub || openSub.sub !== s.sub) s.sub.hidden = true; });
      if (returnFocus) s.item.focus();
    }

    function focusAt(m, i) {
      const list = itemsOf(m);
      if (list.length) list[(i + list.length) % list.length].focus();
    }

    function onDocPointer(e) {
      if (menu.contains(e.target)) return;
      close(false);
    }
    function onWinChange() { close(false); }

    function onMenuKey(e) {
      let m = e.target.closest ? e.target.closest('[role="menu"]') : menu;
      if (!m) m = menu;
      const list = itemsOf(m), i = list.indexOf(document.activeElement);
      const k = e.key;
      if (k === "ArrowDown") { e.preventDefault(); focusAt(m, i + 1); }
      else if (k === "ArrowUp") { e.preventDefault(); focusAt(m, i < 0 ? -1 : i - 1); }
      else if (k === "Home") { e.preventDefault(); focusAt(m, 0); }
      else if (k === "End") { e.preventDefault(); focusAt(m, -1); }
      else if (k === "ArrowRight") {
        if (i >= 0 && isSub(list[i])) { e.preventDefault(); showSub(list[i], true); }
      } else if (k === "ArrowLeft") {
        if (m !== menu) { e.preventDefault(); e.stopPropagation(); hideSub(true); }
      } else if (k === "Escape") {
        e.preventDefault(); e.stopPropagation();
        if (m !== menu) hideSub(true); else close(true);
      } else if (k === "Tab") { e.preventDefault(); close(true); }
    }

    function onMenuClick(e) {
      const item = e.target.closest ? e.target.closest(ITEM) : null;
      if (!item || !menu.contains(item) || item.disabled || item.getAttribute("aria-disabled") === "true") return;
      if (isSub(item)) { showSub(item, e.detail === 0); return; }
      const role = item.getAttribute("role");
      if (role === "menuitemcheckbox") item.setAttribute("aria-checked", item.getAttribute("aria-checked") === "true" ? "false" : "true");
      else if (role === "menuitemradio") {
        Array.prototype.forEach.call(item.parentNode.querySelectorAll('[role="menuitemradio"]'), r => {
          if (r.getAttribute("name") === item.getAttribute("name")) r.setAttribute("aria-checked", r === item ? "true" : "false");
        });
      }
      const tgt = target;
      region.dispatchEvent(new CustomEvent("cherrie-context-menu:select", {
        bubbles: true,
        detail: { item, value: item.getAttribute("data-value") || item.textContent.trim(), checked: item.getAttribute("aria-checked") === "true", target: tgt }
      }));
      close(true);
    }
    function onMenuOver(e) {
      const item = e.target.closest ? e.target.closest(ITEM) : null;
      if (!item || !menu.contains(item)) return;
      const m = item.closest('[role="menu"]');
      if (isSub(item)) { if (m === menu || (openSub && m === openSub.sub)) showSub(item, false); }
      else if (m === menu && openSub) hideSub(false);
    }

    function open(x, y, from, viaKeyboard) {
      if (current && current !== api) current.close(false);
      target = from || region;
      const wasOpen = isOpen;
      if (!wasOpen) returnTo = document.activeElement;
      isOpen = true; current = api;
      Cherrie.float.show(menu);
      if (wasOpen) hideSub(false);
      place(x, y);
      openedAt = Date.now();
      if (!wasOpen) {
        document.addEventListener("pointerdown", onDocPointer, true);
        window.addEventListener("resize", onWinChange);
        window.addEventListener("scroll", onWinChange, true);
        window.addEventListener("blur", onWinChange);
      }
      if (viaKeyboard) focusAt(menu, 0); else menu.focus({ preventScroll: true });
      region.dispatchEvent(new CustomEvent("cherrie-context-menu:open", { bubbles: true, detail: { target, x, y } }));
    }
    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      if (current === api) current = null;
      hideSub(false);
      document.removeEventListener("pointerdown", onDocPointer, true);
      window.removeEventListener("resize", onWinChange);
      window.removeEventListener("scroll", onWinChange, true);
      window.removeEventListener("blur", onWinChange);
      Cherrie.float.hide(menu);
      if (returnFocus && returnTo && returnTo.focus && document.contains(returnTo)) returnTo.focus({ preventScroll: true });
    }

    function targetOf(el) { return (el.closest && el.closest("[data-context-target]")) || el; }
    function anchorOf(el) {
      const r = el.getBoundingClientRect();
      return { x: r.left + Math.min(r.width / 2, 48), y: r.bottom };
    }

    function onContext(e) {
      if (menu.contains(e.target)) { e.preventDefault(); return; }
      e.preventDefault();
      if (Date.now() - openedAt < 400 && isOpen) return; // 길게 누르기·키보드가 방금 연 뒤 따라온 이벤트
      const t = targetOf(e.target);
      if (e.clientX === 0 && e.clientY === 0 && e.detail === 0) { const a = anchorOf(document.activeElement && region.contains(document.activeElement) ? document.activeElement : t); open(a.x, a.y, t, true); }
      else open(e.clientX, e.clientY, t, false);
    }
    function onRegionKey(e) {
      if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
        e.preventDefault();
        const el = e.target.nodeType === 1 ? e.target : region;
        const a = anchorOf(el);
        open(a.x, a.y, targetOf(el), true);
      }
    }
    function cancelPress() { clearTimeout(timer); timer = 0; press = null; }
    function onPointerDown(e) {
      if (e.pointerType === "mouse" || menu.contains(e.target)) return;
      cancelPress();
      press = { x: e.clientX, y: e.clientY, el: e.target };
      timer = setTimeout(() => {
        if (!press) return;
        const p = press; press = null; timer = 0;
        suppressClick = true;
        open(p.x, p.y, targetOf(p.el), false);
      }, LONG_PRESS);
    }
    function onPointerMove(e) {
      if (!press) return;
      if (Math.abs(e.clientX - press.x) > MOVE_SLOP || Math.abs(e.clientY - press.y) > MOVE_SLOP) cancelPress();
    }
    function onRegionClick(e) {
      if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopPropagation(); }
    }

    region.addEventListener("contextmenu", onContext);
    region.addEventListener("keydown", onRegionKey);
    region.addEventListener("pointerdown", onPointerDown);
    region.addEventListener("pointermove", onPointerMove);
    region.addEventListener("pointerup", cancelPress);
    region.addEventListener("pointercancel", cancelPress);
    region.addEventListener("click", onRegionClick, true);
    menu.addEventListener("keydown", onMenuKey);
    menu.addEventListener("click", onMenuClick);
    menu.addEventListener("pointerover", onMenuOver);
    menu.addEventListener("contextmenu", e => { e.preventDefault(); });

    const api = { open, close };
    inst.set(region, api);
    return function cleanup() {
      cancelPress();
      close(false);
      region.removeEventListener("contextmenu", onContext);
      region.removeEventListener("keydown", onRegionKey);
      region.removeEventListener("pointerdown", onPointerDown);
      region.removeEventListener("pointermove", onPointerMove);
      region.removeEventListener("pointerup", cancelPress);
      region.removeEventListener("pointercancel", cancelPress);
      region.removeEventListener("click", onRegionClick, true);
      menu.removeEventListener("keydown", onMenuKey);
      menu.removeEventListener("click", onMenuClick);
      menu.removeEventListener("pointerover", onMenuOver);
      inst.delete(region);
    };
  }

  const inst = new WeakMap();
  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("context-menu", setup);
  Cherrie.contextMenu = {
    open(idOrEl, x, y, from) { const a = get(idOrEl); if (a) a.open(x, y, from, false); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(true); }
  };
})();

/* ── copy-button.js ── */
/* CopyButton — 단추를 누르면 글자를 클립보드에 넣는다.
   마크업: <span class="cherrie-copy-text"><code class="cherrie-code">--cherrie-border-subtle</code>
             <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--xs cherrie-copy" data-cherrie="copy" data-copy="--cherrie-border-subtle" aria-label="--cherrie-border-subtle 복사"></button></span>
   복사할 글자: data-copy, 없으면 data-copy-target(id) 요소의 글자, 없으면 단추 바로 앞 형제의 글자.
   성공하면 1.5초 동안 체크 아이콘과 「복사했습니다」 말풍선, 실패하면(권한 거절·1초 안에 답 없음) 대상 글자를 선택해 두고 「선택했습니다」 말풍선과
   「복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.」 낭독으로 알린다(문구는 copy.md 「성공 토스트」·「오류 문장」의 복사 줄).
   어느 쪽이든 cherrie-copy:done(detail.text, detail.ok)이 오른다. */
(() => {
  const SHOW_MS = 1500;
  let live = null;

  function write(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }

  /* 화면 낭독기에 읽히는 알림 한 곳(문서에 하나) */
  function announce(msg) {
    if (!live) {
      live = document.createElement("div");
      live.className = "cherrie-sr-only";
      live.setAttribute("role", "status");
      document.body.appendChild(live);
    }
    live.textContent = "";
    setTimeout(() => { live.textContent = msg; }, 30);
  }

  function targetOf(btn) {
    const id = btn.getAttribute("data-copy-target");
    if (id) return document.getElementById(id);
    const prev = btn.previousElementSibling;
    return prev && !prev.classList.contains("cherrie-copy__bubble") ? prev : null;
  }
  function textOf(btn) {
    const v = btn.getAttribute("data-copy");
    if (v != null) return v;
    const t = targetOf(btn);
    return t ? (t.value != null && t.tagName !== "BUTTON" ? t.value : t.textContent).trim() : "";
  }
  function selectTarget(btn) {
    const t = targetOf(btn);
    if (!t) return;
    if (typeof t.select === "function") { t.select(); return; }
    const r = document.createRange(); r.selectNodeContents(t);
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
  }

  Cherrie.register("copy", btn => {
    if (!btn.querySelector(".cherrie-copy__icon")) {
      const ic = document.createElement("span");
      ic.className = "cherrie-copy__icon";
      const a = Cherrie.icon("copy"), b = Cherrie.icon("check");
      if (a) ic.appendChild(a);
      if (b) ic.appendChild(b);
      btn.insertBefore(ic, btn.firstChild);
    }
    if (btn.tagName === "BUTTON" && !btn.hasAttribute("type")) btn.type = "button";
    if (!btn.hasAttribute("aria-label") && !btn.textContent.trim()) {
      const t = textOf(btn);
      btn.setAttribute("aria-label", t && t.length <= 40 ? `${t} 복사` : "복사");
    }
    const bubble = document.createElement("span");
    bubble.className = "cherrie-copy__bubble";
    bubble.setAttribute("aria-hidden", "true");
    btn.insertAdjacentElement("afterend", bubble);

    let timer = 0;
    function flash(msg, ok) {
      clearTimeout(timer);
      btn.toggleAttribute("data-copied", ok);
      bubble.textContent = ok ? "복사했습니다" : "선택했습니다";
      Cherrie.float.to(bubble, btn, "manual");
      try { Cherrie.float.hide(bubble); Cherrie.float.show(bubble); } catch (e) { /* popover 가 없는 브라우저: 말풍선 없이 낭독 알림만 */ }
      announce(msg);
      timer = setTimeout(() => {
        btn.removeAttribute("data-copied");
        try { Cherrie.float.hide(bubble); } catch (e) { /* 이미 닫힘 */ }
      }, ok ? SHOW_MS : SHOW_MS * 2);
    }
    function onClick() {
      const text = textOf(btn);
      if (!text) return;
      write(text).then(() => {
        flash("복사했습니다.", true);
        btn.dispatchEvent(new CustomEvent("cherrie-copy:done", { bubbles: true, detail: { text, ok: true } }));
      }, () => {
        selectTarget(btn);
        flash("복사하지 못했습니다. 선택된 글자를 직접 복사해 주세요.", false);
        btn.dispatchEvent(new CustomEvent("cherrie-copy:done", { bubbles: true, detail: { text, ok: false } }));
      });
    }
    btn.addEventListener("click", onClick);
    return function cleanup() { clearTimeout(timer); btn.removeEventListener("click", onClick); bubble.remove(); };
  });

  Cherrie.copy = { write, text: textOf };
})();

/* ── datatable-draw.js ── */
/* DataTable 그리기 — 헤드리스 코어(datatable)가 낸 상태대로 표의 행·발·빈 행·불러오는 중 행을 그린다.
   정렬·검색·거르기·선택·펼침·쪽 상태와 행 사이 키보드 이동은 코어가 맡는다. 코어가 상태를 바꿀 때마다 cherrie-datatable:view 를 내면
   이 파일이 그 차례(keys)대로 tbody 의 행을 다시 놓는다. 행 자료(열마다 글자·정렬값)는 처음 붙을 때와 setRows 마다 코어에 넘긴다.
   옛 스크립트(datatable.js)가 있는 묶음에서는 아무것도 하지 않는다: 코어가 없으면 view 사건이 오지 않고, Cherrie.datatable 은 옛 스크립트가 덮는다.
   좁은 폭 자리(data-narrow·data-label·data-empty), 짧은 열 폭 잠금, 펼친 하위 표의 열 맞추기, 정렬 단추 만들기, 행 높이 탭, 「한 줄」의 보조 줄 title,
   열 보이기 메뉴는 옛 스크립트와 같은 규칙이다. */
(() => {
  const CHEV_L = '<i class="cherrie-icon" data-icon="caret-left"></i>';
  const CHEV_R = '<i class="cherrie-icon" data-icon="caret-right"></i>';
  const SEARCH = '<i class="cherrie-icon" data-icon="magnifying-glass"></i>';
  const INBOX = '<i class="cherrie-icon" data-icon="tray"></i>';
  const ROW_HEIGHT = { single: ["cherrie-table--compact", "cherrie-table--single"], comfortable: ["cherrie-table--comfortable"] };
  const LEGACY_ROW_HEIGHT = { compact: "single" };
  const ROW_VALUES = ["single", "default", "comfortable"];
  const NARROW = ["title", "end", "meta", "hide"];
  const EMPTY = /^[\s—–\-]*$/;
  const draws = new WeakMap();

  const fmt = n => n.toLocaleString("en-US");
  const num = (v, d) => { const n = parseInt(v, 10); return isNaN(n) ? d : n; };
  const clean = s => String(s).replace(/\s+/g, " ").trim();
  const q1 = (el, sel) => el.querySelector(sel);

  function migrateRowTab(tab) {
    if (tab.hasAttribute("data-density")) {
      if (!tab.hasAttribute("data-rows")) tab.setAttribute("data-rows", tab.getAttribute("data-density"));
      tab.removeAttribute("data-density");
    }
    const v = tab.getAttribute("data-rows");
    if (LEGACY_ROW_HEIGHT[v]) tab.setAttribute("data-rows", LEGACY_ROW_HEIGHT[v]);
    else if (ROW_VALUES.indexOf(v) < 0 && window.console) console.warn(`Cherrie.DataTable: 행 높이 탭의 data-rows="${v}" 는 모르는 값이다. single·default·comfortable 중 하나를 쓴다`);
    return tab.getAttribute("data-rows");
  }

  function pageItems(total, page) {
    if (total <= 7) {
      const all = [];
      for (let i = 1; i <= total; i++) all.push(i);
      return all;
    }
    const keep = {};
    [1, total, page - 1, page, page + 1].forEach(p => { if (p >= 1 && p <= total) keep[p] = true; });
    if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
    if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
    const out = [];
    let last = 0;
    Object.keys(keep).map(Number).sort((a, b) => a - b).forEach(p => {
      if (p - last > 1) out.push(null);
      out.push(p);
      last = p;
    });
    return out;
  }

  /** 헤드리스 코어의 API. 아직 붙지 않았으면 null */
  function coreOf(root) {
    const H = window.CherrieHeadless;
    const api = H && H.get ? H.get(root) : null;
    return api && api.sync ? api : null;
  }

  function create(root) {
    const table = q1(root, "table.cherrie-table");
    if (!table) return null;
    const thead = table.tHead || q1(table, "thead");
    const tbody = table.tBodies[0] || q1(table, "tbody");
    const wrap = table.closest(".cherrie-table-wrap");
    const pagerEl = q1(root, "[data-dt=pagination]");
    const rangeEl = q1(root, "[data-dt=range]");
    const server = root.getAttribute("data-mode") === "server";
    const d = {
      rows: [], map: {}, hiddenCols: new Set(),
      view: null, pending: { loading: undefined, current: undefined, total: undefined, page: undefined, say: "" },
      locked: {}, lockedAt: 0, fontWait: false
    };

    const ths = () => Array.prototype.slice.call(thead.querySelectorAll("th"));
    const visibleCols = () => ths().filter(th => !th.hidden).length;

    /* ── 좁은 폭 배치 ── */
    const stackLayout = root.getAttribute("data-narrow-layout") !== "scroll" && !root.classList.contains("cherrie-datatable--scroll");
    if (stackLayout) {
      table.classList.add("cherrie-table--stack");
      if (wrap) wrap.classList.add("cherrie-table-wrap--stack");
    } else {
      root.classList.add("cherrie-datatable--scroll");
    }
    const narrowRoles = (() => {
      const list = ths();
      const hasTitle = list.some(th => th.getAttribute("data-narrow") === "title");
      const titleAt = hasTitle ? -1 : list.findIndex(th => th.hasAttribute("data-col") && !th.classList.contains("cherrie-table__num") && !th.hasAttribute("data-narrow"));
      return list.map((th, i) => {
        const given = th.getAttribute("data-narrow");
        if (NARROW.includes(given)) return given;
        if (th.classList.contains("cherrie-table__select")) return null;
        if (i === titleAt) return "title";
        if (th.classList.contains("cherrie-table__actions") || !th.hasAttribute("data-col")) return "end";
        return "meta";
      });
    })();
    const narrowLabels = ths().map(th => {
      if (!th.classList.contains("cherrie-table__num") || !th.hasAttribute("data-col")) return "";
      if (th.hasAttribute("data-label")) return th.getAttribute("data-label");
      return (th.textContent || "").replace(/\s+/g, " ").trim();
    });
    function applyNarrow(tr) {
      Array.prototype.forEach.call(tr.cells, (cell, i) => {
        if (narrowRoles[i] && !cell.hasAttribute("data-narrow")) cell.setAttribute("data-narrow", narrowRoles[i]);
        if (narrowLabels[i] && cell.getAttribute("data-narrow") === "meta" && !cell.hasAttribute("data-label")) cell.setAttribute("data-label", narrowLabels[i]);
        if (cell.getAttribute("data-narrow") === "meta" && !cell.querySelector("img, svg, .cherrie-icon, input, button")) {
          if (EMPTY.test(cell.textContent || "")) cell.setAttribute("data-empty", ""); else cell.removeAttribute("data-empty");
        }
      });
    }

    /* ── 읽어 들이기 ── */
    function ingest(trs) {
      const rows = [], map = {}, details = [];
      const shortCols = new Set(Array.prototype.map.call(thead ? thead.querySelectorAll('th[data-col][data-type="number"], th[data-col][data-type="date"]') : [], th => th.getAttribute("data-col")));
      Array.prototype.forEach.call(trs, tr => {
        if (tr.classList.contains("cherrie-table__detail")) { details.push(tr); return; }
        const key = tr.getAttribute("data-key");
        if (key == null) return;
        const cells = {};
        Array.prototype.forEach.call(tr.querySelectorAll("td[data-col]"), td => {
          const text = clean(td.textContent);
          if (shortCols.has(td.getAttribute("data-col"))) td.classList.add("cherrie-table__nowrap");
          cells[td.getAttribute("data-col")] = { text, value: td.hasAttribute("data-value") ? td.getAttribute("data-value") : text };
        });
        const row = { key, el: tr, cells, detail: null, index: rows.length };
        rows.push(row);
        map[key] = row;
      });
      details.forEach(dt => {
        const r = map[dt.getAttribute("data-detail-for")];
        if (r) r.detail = dt;
      });
      d.rows = rows;
      d.map = map;
    }
    const rowData = () => d.rows.map(r => ({ key: r.key, cells: r.cells }));

    /* ── 포커스 보존 ── */
    function captureFocus() {
      const a = document.activeElement;
      if (!a || a === document.body || !root.contains(a)) return () => {};
      const pg = a.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg)) {
        const k = pg.getAttribute("data-pg");
        return () => {
          const t = q1(pagerEl, `[data-pg="${k}"]:not(:disabled)`) || q1(pagerEl, '[aria-current="page"]') || q1(pagerEl, "button:not(:disabled)");
          if (t) t.focus();
        };
      }
      const tr = a.closest("tbody tr");
      if (tr && tbody.contains(tr)) {
        const key = tr.getAttribute("data-key") || tr.getAttribute("data-detail-for");
        const idx = a === tr ? -1 : Array.prototype.indexOf.call(tr.querySelectorAll(Cherrie.focus.selector), a);
        return () => {
          const row = d.map[key];
          if (!row || !tbody.contains(row.el)) return;
          const t = idx < 0 ? row.el : row.el.querySelectorAll(Cherrie.focus.selector)[idx];
          if (t) t.focus();
        };
      }
      return () => {};
    }

    /* ── 그리기 ── */
    function skeletonRow() {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__loading";
      tr.setAttribute("aria-hidden", "true");
      ths().forEach((th, i) => {
        const td = document.createElement("td");
        td.setAttribute("data-narrow", narrowRoles[i] || "hide");
        if (th.hidden) td.hidden = true;
        if (th.classList.contains("cherrie-table__num")) td.className = "cherrie-table__num";
        if (th.hasAttribute("data-col")) td.innerHTML = '<span class="cherrie-skeleton cherrie-skeleton--text"></span>';
        tr.appendChild(td);
      });
      return tr;
    }

    function emptyRow(q) {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__empty";
      const td = document.createElement("td");
      td.colSpan = Math.max(1, visibleCols());
      const searching = !!q;
      td.innerHTML = `<div class="cherrie-empty cherrie-empty--compact"><span class="cherrie-empty__mark">${searching ? SEARCH : INBOX}</span><p class="cherrie-empty__title"></p><p class="cherrie-empty__text"></p></div>`;
      const title = q1(td, ".cherrie-empty__title"), text = q1(td, ".cherrie-empty__text");
      if (searching) {
        title.textContent = `‘${q}’와 맞는 항목이 없습니다`;
        text.textContent = "철자를 확인하거나 다른 낱말로 찾아 보세요.";
        const actions = document.createElement("div");
        actions.className = "cherrie-empty__actions";
        actions.innerHTML = '<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-dt="clear-search">검색 지우기</button>';
        q1(td, ".cherrie-empty").appendChild(actions);
      } else {
        title.textContent = "표시할 항목이 없습니다";
        text.textContent = "조건을 바꾸거나 새 항목을 추가해 보세요.";
      }
      tr.appendChild(td);
      return tr;
    }

    function applyHidden(scope) {
      d.hiddenCols.forEach(k => {
        Array.prototype.forEach.call(scope.querySelectorAll(`[data-col="${k}"]`), c => { c.hidden = true; });
      });
    }
    function openable(tr) { return tr.hasAttribute("data-href") || tr.hasAttribute("data-open") || root.hasAttribute("data-row-open"); }
    /* 행 모양만 맞춘다. aria-selected·aria-current·tabindex·체크 상자·aria-expanded 는 코어가 단다 */
    function syncRow(row) {
      const tr = row.el;
      if (openable(tr)) {
        tr.classList.add("cherrie-table__row--interactive");
        if (!tr.hasAttribute("tabindex")) tr.tabIndex = -1;
      }
      applyNarrow(tr);
    }
    function applyDetailSpan(dt) {
      const td = q1(dt, "td");
      if (td) td.colSpan = Math.max(1, visibleCols());
    }

    function pageCount(v) { return Math.max(1, Math.ceil(v.total / v.size)); }

    function updateFoot(v) {
      const total = v.total, pages = pageCount(v);
      if (rangeEl) {
        if (!total) rangeEl.textContent = "0건";
        else {
          const from = (v.page - 1) * v.size + 1, to = Math.min(v.page * v.size, total);
          rangeEl.textContent = `${fmt(from)}–${fmt(to)} / ${fmt(total)}건`;
        }
      }
      if (pagerEl) {
        const prev = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="prev"${v.page <= 1 ? " disabled" : ""}>${CHEV_L}이전</button>`;
        const next = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="next"${v.page >= pages ? " disabled" : ""}>다음${CHEV_R}</button>`;
        const items = pageItems(pages, v.page).map(p => {
          if (p === null) return '<li><span class="cherrie-pagination__gap" aria-hidden="true">…</span></li>';
          return `<li><button type="button" class="cherrie-pagination__page" data-pg="${p}" aria-label="${p}쪽"${p === v.page ? ' aria-current="page"' : ""}>${p}</button></li>`;
        }).join("");
        const position = `<span class="cherrie-pagination__summary cherrie-pagination__position"><span class="cherrie-sr-only">${pages}쪽 중 </span>${v.page}<span aria-hidden="true"> / ${fmt(pages)}</span><span class="cherrie-sr-only">쪽</span></span>`;
        pagerEl.innerHTML = `${prev}<ul class="cherrie-pagination__list">${items}</ul>${position}${next}`;
        pagerEl.hidden = pages <= 1;
      }
    }

    function render(v) {
      const restore = captureFocus();
      // 서버 모드의 쪽 넘김만 다시 그릴 때: 쪽을 옮긴 때만 초점을 되살린다(정렬·쪽당 개수는 옛 스크립트도 되살리지 않았다)
      if (v.part === "foot") { updateFoot(v); if (v.reason === "page") restore(); scrollBack(v); return; }
      const nodes = [];
      const expanded = new Set(v.expanded);
      const pageRows = v.keys.map(k => d.map[k]).filter(Boolean);
      if (v.loading) {
        const n = Math.min(v.size, 10);
        for (let i = 0; i < n; i++) nodes.push(skeletonRow());
      } else if (!pageRows.length) {
        nodes.push(emptyRow(v.q));
      } else {
        pageRows.forEach(row => {
          syncRow(row);
          applyHidden(row.el);
          nodes.push(row.el);
          if (row.detail && expanded.has(row.key)) { applyDetailSpan(row.detail); nodes.push(row.detail); }
        });
      }
      while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
      const frag = document.createDocumentFragment();
      nodes.forEach(n2 => { frag.appendChild(n2); });
      tbody.appendChild(frag);
      if (v.loading) tbody.setAttribute("aria-busy", "true"); else tbody.removeAttribute("aria-busy");
      ths().forEach(th => { th.hidden = d.hiddenCols.has(th.getAttribute("data-col")); });
      updateFoot(v);
      syncAllDetails();
      if (!v.loading && pageRows.length) lockShortCols();
      syncSubTitles();
      restore();
      scrollBack(v);
    }
    /* 쪽을 넘기면 표 감싸개를 맨 위로 */
    function scrollBack(v) { if (v.reason === "page" && wrap) wrap.scrollTop = 0; }

    /* 펼치기만 바뀌었으면 상세 행만 넣고 뺀다(옛 스크립트도 표를 다시 그리지 않았다) */
    function renderExpand(v) {
      const expanded = new Set(v.expanded);
      v.keys.forEach(k => {
        const row = d.map[k];
        if (!row || !row.detail || !tbody.contains(row.el)) return;
        const open = expanded.has(k);
        if (open && row.detail.parentNode !== tbody) {
          applyDetailSpan(row.detail); applyHidden(row.detail);
          tbody.insertBefore(row.detail, row.el.nextSibling);
          syncDetailCols(row.detail);
        } else if (!open && row.detail.parentNode) row.detail.parentNode.removeChild(row.detail);
      });
    }

    function lockShortCols() {
      if (!q1(thead, "th.cherrie-table__primary") || getComputedStyle(table).display !== "table") return;
      if (document.fonts && document.fonts.status === "loading" && !d.fontWait) {
        d.fontWait = true;
        document.fonts.ready.then(() => { d.lockedAt = -1; if (d.view && !d.view.loading && !q1(tbody, ".cherrie-table__empty")) lockShortCols(); });
      }
      const at = table.parentElement ? table.parentElement.clientWidth : 0;
      if (at !== d.lockedAt) {
        Object.keys(d.locked).forEach(k => { delete d.locked[k]; });
        ths().forEach(th => { th.style.minWidth = ""; });
        d.lockedAt = at;
      }
      ths().forEach(th => {
        const k = th.getAttribute("data-col");
        if (!k || th.hidden || th.classList.contains("cherrie-table__primary")) return;
        const w = th.getBoundingClientRect().width;
        if (w > (d.locked[k] || 0) + 0.5) { d.locked[k] = w; th.style.minWidth = `${w.toFixed(2)}px`; }
      });
    }

    function syncDetailCols(dt) {
      const inner = q1(dt, ":scope > td > .cherrie-table");
      if (!inner || !dt.isConnected) return;
      if (getComputedStyle(table).display !== "table") return;
      const headRow = (inner.tHead && inner.tHead.rows[0]) || inner.rows[0];
      if (!headRow) return;
      const outer = ths().filter(th => !th.hidden).map(th => th.getBoundingClientRect().width);
      const m = headRow.cells.length, n = outer.length;
      if (!m || m > n || outer.some(w => !w)) return;
      const widths = [];
      for (let i = 1; i < m; i++) widths.unshift(outer[n - i]);
      widths.unshift(outer.slice(0, n - m + 1).reduce((a, b) => a + b, 0));
      let cg = q1(inner, ":scope > colgroup[data-dt-sync]");
      if (!cg) {
        cg = document.createElement("colgroup");
        cg.setAttribute("data-dt-sync", "");
        inner.insertBefore(cg, inner.firstChild && inner.firstChild.tagName === "CAPTION" ? inner.firstChild.nextSibling : inner.firstChild);
      }
      cg.innerHTML = widths.map(w => `<col style="width:${w.toFixed(2)}px">`).join("");
      let lead = 0;
      const row = dt.previousElementSibling;
      const cell = row && Array.prototype.filter.call(row.cells, c => !c.hidden)[n - m];
      if (cell) {
        const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, { acceptNode: t => t.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        const t = walker.nextNode();
        if (t) {
          const range = document.createRange(); range.selectNodeContents(t);
          const r = range.getClientRects()[0];
          const first = headRow.cells[0];
          const box = first ? parseFloat(getComputedStyle(first).paddingLeft) - (parseFloat(inner.style.getPropertyValue("--_indent")) || 0) : 0;
          if (r) lead = Math.max(0, r.left - cell.getBoundingClientRect().left - box);
        }
      }
      inner.style.setProperty("--_indent", `${(outer.slice(0, n - m).reduce((a, b) => a + b, 0) + lead).toFixed(2)}px`);
      inner.classList.add("cherrie-table--fixed");
      dt.setAttribute("data-dt-synced", "");
    }
    function syncAllDetails() {
      Array.prototype.forEach.call(tbody.querySelectorAll(":scope > tr.cherrie-table__detail"), syncDetailCols);
    }

    function upgradeSortHeads() {
      Array.prototype.forEach.call(thead.querySelectorAll("th[aria-sort]"), th => {
        if (q1(th, ".cherrie-table__sort")) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cherrie-table__sort";
        while (th.firstChild) btn.appendChild(th.firstChild);
        btn.insertAdjacentHTML("beforeend", ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>');
        th.appendChild(btn);
      });
    }

    /* ── 열 보이기 메뉴 ── */
    function onMenuSelect(e) {
      const trg = e.target;
      if (!trg.hasAttribute || !trg.hasAttribute("data-dt-columns")) return;
      const item = e.detail.item, col = item.getAttribute("data-value");
      const show = item.getAttribute("aria-checked") === "true";
      const api = coreOf(root);
      if (!show) {
        const left = ths().filter(th => th.hasAttribute("data-col") && !th.hidden && th.getAttribute("data-col") !== col);
        if (!left.length) { item.setAttribute("aria-checked", "true"); if (api) api.announce("열을 모두 숨길 수는 없습니다"); return; }
        d.hiddenCols.add(col);
      } else {
        d.hiddenCols.delete(col);
        d.rows.forEach(r => {
          Array.prototype.forEach.call(r.el.querySelectorAll(`[data-col="${col}"]`), c => { c.hidden = false; });
        });
      }
      if (api) {
        api.setHidden(Array.from(d.hiddenCols));
        api.announce(`${clean(item.textContent)} 열 ${show ? "보임" : "숨김"}`);
      }
    }

    /* ── 행 높이 탭 ── */
    function onRowHeight(e) {
      const tab = e.detail && e.detail.tab;
      if (!tab || !(tab.hasAttribute("data-rows") || tab.hasAttribute("data-density"))) return;
      setRowHeight(migrateRowTab(tab));
    }
    function setRowHeight(r) {
      table.classList.remove("cherrie-table--compact", "cherrie-table--comfortable", "cherrie-table--single");
      if (ROW_HEIGHT[r]) ROW_HEIGHT[r].forEach(c => table.classList.add(c));
      syncSubTitles();
    }
    function syncSubTitles() {
      const single = table.classList.contains("cherrie-table--single");
      Array.prototype.forEach.call(tbody.querySelectorAll("td, th"), cell => {
        const subs = cell.querySelectorAll(".cherrie-table__sub");
        if (single && subs.length) {
          if (!cell.hasAttribute("data-dt-title")) cell.setAttribute("data-dt-title", cell.getAttribute("title") || "");
          cell.title = Array.prototype.map.call(subs, s => clean(s.textContent)).filter(Boolean).join(" · ");
        } else if (cell.hasAttribute("data-dt-title")) {
          const was = cell.getAttribute("data-dt-title");
          if (was) cell.title = was; else cell.removeAttribute("title");
          cell.removeAttribute("data-dt-title");
        }
      });
    }

    /* ── 코어와 잇기 ── */
    /* 코어에 자료와 이어받을 상태를 넘긴다. 문서에서 빠졌다 다시 붙은 표는 마지막 뷰의 쪽·불러오는 중·고른 행·펼친 행을 이어받는다 */
    function push() {
      const api = coreOf(root);
      if (!api) return;
      const was = d.view, p = d.pending;
      const data = { rows: rowData(), hidden: Array.from(d.hiddenCols) };
      if (was) Object.assign(data, { page: was.page, loading: was.loading, selected: was.selected, expanded: was.expanded, current: was.current });
      if (p.loading !== undefined) data.loading = p.loading;
      if (p.page !== undefined) data.page = p.page;
      if (p.current !== undefined) data.current = p.current;
      if (server) data.total = p.total !== undefined ? p.total : was ? was.total : num(root.getAttribute("data-total"), d.rows.length);
      const say = p.say;
      d.pending = { loading: undefined, current: undefined, total: undefined, page: undefined, say: "" };
      api.sync(data);
      if (say) api.announce(say);
    }
    function onView(v) {
      if (!v.ready) {
        // 코어가 막 붙었다. 연결 층이 API 를 내놓은 뒤(같은 작업 안)에 자료를 넘긴다
        if (coreOf(root)) push(); else queueMicrotask(push);
        return;
      }
      d.view = v;
      if (v.reason === "expand") renderExpand(v); else render(v);
    }

    /* ── 시작 ── */
    upgradeSortHeads();
    ingest(tbody.querySelectorAll("tr"));
    Array.prototype.forEach.call(root.querySelectorAll("[data-dt-columns]"), trg => {
      const menu = Cherrie.byId(trg.getAttribute("aria-controls"));
      if (!menu) return;
      Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemcheckbox"][aria-checked="false"]'), it => {
        if (it.getAttribute("data-value")) d.hiddenCols.add(it.getAttribute("data-value"));
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll("[role=tab][data-rows],[role=tab][data-density]"), migrateRowTab);
    const selTab = q1(root, "[role=tab][aria-selected=true][data-rows]");
    if (selTab) setRowHeight(selTab.getAttribute("data-rows"));
    root.addEventListener("cherrie-menu:select", onMenuSelect);
    root.addEventListener("cherrie-tabs:change", onRowHeight);
    const colRO = typeof ResizeObserver === "function" ? new ResizeObserver(() => {
      if (d.lockedAt && table.parentElement && table.parentElement.clientWidth !== d.lockedAt && !(d.view && d.view.loading)) lockShortCols();
      syncAllDetails();
    }) : null;
    if (colRO) colRO.observe(table);

    return {
      onView,
      setRows(html, opts) {
        opts ??= {};
        const t = document.createElement("template");
        t.innerHTML = html;
        ingest(t.content.querySelectorAll("tr"));
        const api = coreOf(root);
        if (api) { api.setRows(rowData(), opts); return; }
        // 코어가 붙기 전(쪽을 읽는 중에 부른 예시 스크립트): 붙을 때 넘긴다
        d.pending.loading = false;
        if (server) {
          d.pending.total = opts.total != null ? opts.total : d.rows.length;
          if (opts.page != null) d.pending.page = opts.page;
          if (opts.announce !== false) d.pending.say = `${fmt(d.pending.total)}건`;
        }
      },
      setLoading(on) {
        const api = coreOf(root);
        if (api) { api.setLoading(on); return; }
        d.pending.loading = !!on;
        if (on) d.pending.say = "불러오는 중입니다";
      },
      getSelection() { const api = coreOf(root); return api ? api.getSelection() : []; },
      clearSelection() { const api = coreOf(root); if (api) api.clearSelection(); },
      setCurrent(key) { const api = coreOf(root); if (api) api.setCurrent(key); else d.pending.current = key == null ? null : String(key); },
      refresh() { const api = coreOf(root); if (api) api.refresh(); }
    };
  }

  /** 그 표의 그리기. 처음 부르면 만든다(코어의 첫 뷰나 API 가 먼저 오는 쪽) */
  function drawOf(idOrEl) {
    const root = Cherrie.byId(idOrEl);
    if (!root) return null;
    if (!draws.has(root)) draws.set(root, create(root));
    return draws.get(root);
  }

  document.addEventListener("cherrie-datatable:view", e => {
    const dr = drawOf(e.target);
    if (dr) dr.onView(e.detail || {});
  });

  /* 옛 스크립트(datatable.js)가 같은 묶음에 있으면 그 API 가 이것을 덮는다 */
  Cherrie.datatable = {
    setRows(el, html, opts) { const dr = drawOf(el); if (dr) dr.setRows(html, opts); },
    setLoading(el, on) { const dr = drawOf(el); if (dr) dr.setLoading(on); },
    getSelection(el) { const dr = drawOf(el); return dr ? dr.getSelection() : []; },
    clearSelection(el) { const dr = drawOf(el); if (dr) dr.clearSelection(); },
    setCurrent(el, key) { const dr = drawOf(el); if (dr) dr.setCurrent(key); },
    refresh(el) { const dr = drawOf(el); if (dr) dr.refresh(); }
  };
})();

/* ── datatable.js ── */
/* DataTable — 정렬·검색·선택·쪽 나눔·열 보이기를 얹은 데이터 표.
   <div class="cherrie-datatable" data-cherrie="datatable" [data-mode="server"] [data-size="20"] [data-total="1284"]
        [data-narrow-layout="stack|scroll"] [data-narrow-select]>
   좁은 폭(640px 미만): 기본(stack)은 행을 2~3줄 목록 모양으로 쌓는다. 열 머리 th[data-narrow] 로 칸 자리를 고른다
   (title · end · meta · hide). scroll 은 이전처럼 표를 가로로 민다. */
(() => {
  const CHEV_L = '<i class="cherrie-icon" data-icon="caret-left"></i>';
  const CHEV_R = '<i class="cherrie-icon" data-icon="caret-right"></i>';
  const SEARCH = '<i class="cherrie-icon" data-icon="magnifying-glass"></i>';
  const INBOX = '<i class="cherrie-icon" data-icon="tray"></i>';
  const INTERACTIVE = "a,button,input,select,textarea,label,summary,[role=menuitem],[role=menuitemcheckbox],[role=menuitemradio],.cherrie-menu-anchor";
  /* 행 높이 탭(data-rows): single(한 줄) · default(기본) · comfortable(넉넉). 기본은 변형 없이 사이트 밀도를 따른다.
     single 은 compact 세로 값(cherrie-table--compact)에 보조 줄 숨김(cherrie-table--single, 화면에서만 숨기고 640px 미만 쌓기에서는 보인다)을 더한다.
     숨긴 보조 줄 글은 그 칸의 title 로도 옮긴다 */
  const ROW_HEIGHT = { single: ["cherrie-table--compact", "cherrie-table--single"], comfortable: ["cherrie-table--comfortable"] };
  /* 2026-12-07 전의 탭 속성 data-density 와 값 compact 도 읽는다. 지우는 날은 CHANGELOG.md 「복사해 간 제품이 고칠 것」에 적는다.
     옛 속성은 시작할 때 data-rows 로 바꿔 쓰고 지운다. 탭 단추에 data-density 가 남으면 밀도 선택자([data-density])가
     그 단추 하나에 밀도 역할 토큰을 다시 선언한다. 새 속성에 옛 값(data-rows="compact")을 적은 경우도 같은 값으로 읽는다 */
  const LEGACY_ROW_HEIGHT = { compact: "single" };
  const ROW_VALUES = ["single", "default", "comfortable"];
  function migrateRowTab(tab) {
    if (tab.hasAttribute("data-density")) {
      if (!tab.hasAttribute("data-rows")) tab.setAttribute("data-rows", tab.getAttribute("data-density"));
      tab.removeAttribute("data-density");
    }
    const v = tab.getAttribute("data-rows");
    if (LEGACY_ROW_HEIGHT[v]) tab.setAttribute("data-rows", LEGACY_ROW_HEIGHT[v]);
    else if (ROW_VALUES.indexOf(v) < 0 && window.console) console.warn(`Cherrie.DataTable: 행 높이 탭의 data-rows="${v}" 는 모르는 값이다. single·default·comfortable 중 하나를 쓴다`);
    return tab.getAttribute("data-rows");
  }
  const NARROW = ["title", "end", "meta", "hide"];
  const ROW_KEYS = ["ArrowDown", "ArrowUp", "Home", "End"];
  const kept = new WeakMap(); // 문서에서 빠질 때의 쪽·고른 행 등. 다시 붙으면 이어받는다

  function fmt(n) { return n.toLocaleString("en-US"); }
  function num(v, d) { const n = parseInt(v, 10); return isNaN(n) ? d : n; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }
  function toNumber(v) { return v === "" || v == null ? NaN : Number(String(v).replace(/,/g, "")); }
  function clean(s) { return String(s).replace(/\s+/g, " ").trim(); }
  function q1(el, sel) { return el.querySelector(sel); }

  function pageItems(total, page) {
    if (total <= 7) {
      const all = [];
      for (let i = 1; i <= total; i++) all.push(i);
      return all;
    }
    const keep = {};
    [1, total, page - 1, page, page + 1].forEach(p => { if (p >= 1 && p <= total) keep[p] = true; });
    if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
    if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
    const out = [];
    let last = 0;
    Object.keys(keep).map(Number).sort((a, b) => a - b).forEach(p => {
      if (p - last > 1) out.push(null);
      out.push(p);
      last = p;
    });
    return out;
  }

  function setup(root) {
    const table = q1(root, "table.cherrie-table");
    if (!table) return null;
    const thead = table.tHead || q1(table, "thead");
    const tbody = table.tBodies[0] || q1(table, "tbody");
    const wrap = table.closest(".cherrie-table-wrap");
    const live = q1(root, "[data-dt=live]");
    const searchInput = q1(root, "[data-dt=search]");
    const pagerEl = q1(root, "[data-dt=pagination]");
    const rangeEl = q1(root, "[data-dt=range]");
    const sizeSel = q1(root, "[data-dt=size]");
    const countEl = q1(root, "[data-dt=count]");
    const headBar = q1(root, ".cherrie-datatable__toolbar");
    const bulkBar = q1(root, ".cherrie-datatable__bulk");

    const st = {
      server: root.getAttribute("data-mode") === "server",
      rows: [], map: {},
      sort: { key: null, dir: "none" },
      q: "", filters: {},
      page: 1, size: num(root.getAttribute("data-size"), sizeSel ? num(sizeSel.value, 20) : 20),
      total: 0,
      selected: new Set(), expanded: new Set(), hiddenCols: new Set(),
      loading: false, timer: 0, liveTimer: 0,
      focusKey: null, current: null
    };
    if (sizeSel) sizeSel.value = String(st.size);

    /* ── 좁은 폭 배치 ── */
    const stackLayout = root.getAttribute("data-narrow-layout") !== "scroll" && !root.classList.contains("cherrie-datatable--scroll");
    if (stackLayout) {
      table.classList.add("cherrie-table--stack");
      if (wrap) wrap.classList.add("cherrie-table-wrap--stack");
    } else {
      root.classList.add("cherrie-datatable--scroll");
    }
    /* 열마다 좁은 폭에서의 자리. 머리의 data-narrow 가 먼저이고, 없으면 첫 글자 열이 title,
       동작 열·이름 없는 열(펼침)이 end, 나머지(숫자 열 포함)가 meta 다. 선택 열은 CSS 가 따로 다룬다(null).
       숫자 열은 머리 없이 1행 끝에 「3」만 남으면 무엇인지 알 수 없어, meta 로 보내고 머리 글자를 이름표(data-label)로 붙인다(「프로젝트 3」) */
    const narrowRoles = (() => {
      const list = ths();
      const hasTitle = list.some(th => th.getAttribute("data-narrow") === "title");
      const titleAt = hasTitle ? -1 : list.findIndex(th => th.hasAttribute("data-col") && !th.classList.contains("cherrie-table__num") && !th.hasAttribute("data-narrow"));
      return list.map((th, i) => {
        const given = th.getAttribute("data-narrow");
        if (NARROW.includes(given)) return given;
        if (th.classList.contains("cherrie-table__select")) return null;
        if (i === titleAt) return "title";
        if (th.classList.contains("cherrie-table__actions") || !th.hasAttribute("data-col")) return "end";
        return "meta";
      });
    })();
    /* 숫자 열의 이름표: 머리 글자(정렬 단추·숨은 글자 빼고). 머리에 data-label 을 달면 그 값이 먼저다 */
    const narrowLabels = ths().map(th => {
      if (!th.classList.contains("cherrie-table__num") || !th.hasAttribute("data-col")) return "";
      if (th.hasAttribute("data-label")) return th.getAttribute("data-label");
      return (th.textContent || "").replace(/\s+/g, " ").trim();
    });
    /* 빈 값(비었거나 줄표 하나)인 meta 칸은 쌓인 행에서 숨긴다(data-empty). 「초대 대기 · —」처럼 줄표만 남지 않는다 */
    const EMPTY = /^[\s\u2014\u2013\-]*$/;
    function applyNarrow(tr) {
      Array.prototype.forEach.call(tr.cells, (cell, i) => {
        if (narrowRoles[i] && !cell.hasAttribute("data-narrow")) cell.setAttribute("data-narrow", narrowRoles[i]);
        if (narrowLabels[i] && cell.getAttribute("data-narrow") === "meta" && !cell.hasAttribute("data-label")) cell.setAttribute("data-label", narrowLabels[i]);
        if (cell.getAttribute("data-narrow") === "meta" && !cell.querySelector("img, svg, .cherrie-icon, input, button")) {
          if (EMPTY.test(cell.textContent || "")) cell.setAttribute("data-empty", ""); else cell.removeAttribute("data-empty");
        }
      });
    }

    /* ── 읽어 들이기 ── */
    function ingest(trs) {
      const rows = [], map = {}, details = [];
      /* 숫자·날짜 열(data-type)은 짧은 열이다. 칸이 낱말 폭까지 줄어 「12-07 / 20:56」처럼 감기지 않게 칸에 cherrie-table__nowrap 을 단다(table.css 짧은 열 규칙) */
      const shortCols = new Set(Array.prototype.map.call(thead ? thead.querySelectorAll('th[data-col][data-type="number"], th[data-col][data-type="date"]') : [], th => th.getAttribute("data-col")));
      Array.prototype.forEach.call(trs, tr => {
        if (tr.classList.contains("cherrie-table__detail")) { details.push(tr); return; }
        const key = tr.getAttribute("data-key");
        if (key == null) return;
        const cells = {};
        Array.prototype.forEach.call(tr.querySelectorAll("td[data-col]"), td => {
          const text = clean(td.textContent);
          if (shortCols.has(td.getAttribute("data-col"))) td.classList.add("cherrie-table__nowrap");
          cells[td.getAttribute("data-col")] = { text, value: td.hasAttribute("data-value") ? td.getAttribute("data-value") : text };
        });
        const row = { key, el: tr, cells, detail: null, index: rows.length };
        rows.push(row);
        map[key] = row;
      });
      details.forEach(d => {
        const r = map[d.getAttribute("data-detail-for")];
        if (r) r.detail = d;
      });
      st.rows = rows;
      st.map = map;
    }

    function ths() { return Array.prototype.slice.call(thead.querySelectorAll("th")); }
    function visibleCols() { return ths().filter(th => !th.hidden).length; }
    function colHead(key) { return q1(thead, `th[data-col="${key}"]`); }

    /* ── 보이는 목록 ── */
    function matches(row) {
      const cols = Object.keys(st.filters);
      for (let i = 0; i < cols.length; i++) {
        const vals = st.filters[cols[i]];
        if (!vals.length) continue;
        const c = row.cells[cols[i]];
        if (!c || !vals.includes(c.value)) return false;
      }
      if (st.q) {
        const hay = Object.keys(row.cells).filter(k => !st.hiddenCols.has(k))
          .map(k => row.cells[k].text).join(" ").toLowerCase();
        if (!hay.includes(st.q.toLowerCase())) return false;
      }
      return true;
    }

    function sortRows(list) {
      const key = st.sort.key;
      if (!key || st.sort.dir === "none") return list;
      const th = colHead(key);
      const type = th && th.getAttribute("data-type");
      let numeric = type === "number" || type === "date";
      if (!type) {
        numeric = list.length > 0 && list.every(r => {
          const c = r.cells[key];
          return c && !isNaN(toNumber(c.value));
        });
      }
      const sign = st.sort.dir === "descending" ? -1 : 1;
      return list.slice().sort((a, b) => {
        const av = a.cells[key] ? a.cells[key].value : "", bv = b.cells[key] ? b.cells[key].value : "";
        let r;
        if (numeric) {
          const an = toNumber(av), bn = toNumber(bv);
          if (isNaN(an) && isNaN(bn)) r = 0;
          else if (isNaN(an)) return 1;
          else if (isNaN(bn)) return -1;
          else r = an - bn;
        } else {
          r = String(av).localeCompare(String(bv), "ko");
        }
        return r * sign || a.index - b.index;
      });
    }

    /* ── 포커스 보존 ── */
    function captureFocus() {
      const a = document.activeElement;
      if (!a || a === document.body || !root.contains(a)) return () => {};
      const pg = a.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg)) {
        const k = pg.getAttribute("data-pg");
        return () => {
          if (!pagerEl) return;
          const t = q1(pagerEl, `[data-pg="${k}"]:not(:disabled)`) || q1(pagerEl, '[aria-current="page"]') || q1(pagerEl, "button:not(:disabled)");
          if (t) t.focus();
        };
      }
      const tr = a.closest("tbody tr");
      if (tr && tbody.contains(tr)) {
        const key = tr.getAttribute("data-key") || tr.getAttribute("data-detail-for");
        const idx = a === tr ? -1 : Array.prototype.indexOf.call(tr.querySelectorAll(Cherrie.focus.selector), a);
        return () => {
          const row = st.map[key];
          if (!row || !tbody.contains(row.el)) return;
          const t = idx < 0 ? row.el : row.el.querySelectorAll(Cherrie.focus.selector)[idx];
          if (t) t.focus();
        };
      }
      return () => {};
    }

    /* ── 그리기 ── */
    function skeletonRow() {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__loading";
      tr.setAttribute("aria-hidden", "true");
      ths().forEach((th, i) => {
        const td = document.createElement("td");
        td.setAttribute("data-narrow", narrowRoles[i] || "hide");
        if (th.hidden) td.hidden = true;
        if (th.classList.contains("cherrie-table__num")) td.className = "cherrie-table__num";
        if (th.hasAttribute("data-col")) {
          td.innerHTML = '<span class="cherrie-skeleton cherrie-skeleton--text"></span>';
        }
        tr.appendChild(td);
      });
      return tr;
    }

    function emptyRow() {
      const tr = document.createElement("tr");
      tr.className = "cherrie-table__empty";
      const td = document.createElement("td");
      td.colSpan = Math.max(1, visibleCols());
      const searching = !!st.q;
      td.innerHTML = `<div class="cherrie-empty cherrie-empty--compact"><span class="cherrie-empty__mark">${searching ? SEARCH : INBOX}</span><p class="cherrie-empty__title"></p><p class="cherrie-empty__text"></p></div>`;
      const title = q1(td, ".cherrie-empty__title"), text = q1(td, ".cherrie-empty__text");
      if (searching) {
        title.textContent = `‘${st.q}’와 맞는 항목이 없습니다`;
        text.textContent = "철자를 확인하거나 다른 낱말로 찾아 보세요.";
        const actions = document.createElement("div");
        actions.className = "cherrie-empty__actions";
        actions.innerHTML = '<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-dt="clear-search">검색 지우기</button>';
        q1(td, ".cherrie-empty").appendChild(actions);
      } else {
        title.textContent = "표시할 항목이 없습니다";
        text.textContent = "조건을 바꾸거나 새 항목을 추가해 보세요.";
      }
      tr.appendChild(td);
      return tr;
    }

    function applyHidden(scope) {
      st.hiddenCols.forEach(k => {
        Array.prototype.forEach.call(scope.querySelectorAll(`[data-col="${k}"]`), c => { c.hidden = true; });
      });
    }

    function syncRow(row) {
      const tr = row.el, sel = st.selected.has(row.key);
      const cb = q1(tr, "td.cherrie-table__select input[type=checkbox]");
      if (cb) cb.checked = sel;
      if (sel) tr.setAttribute("aria-selected", "true"); else tr.removeAttribute("aria-selected");
      if (st.current != null) {
        if (row.key === st.current) tr.setAttribute("aria-current", "true"); else tr.removeAttribute("aria-current");
      }
      const ex = q1(tr, ".cherrie-table__expand");
      if (ex) ex.setAttribute("aria-expanded", st.expanded.has(row.key) ? "true" : "false");
      if (openable(tr)) {
        tr.classList.add("cherrie-table__row--interactive");
        // 행 초점은 하나만 탭 순서에 든다(roving). 어느 행이 0 인지는 그린 뒤 syncRoving 이 정한다
        if (!tr.hasAttribute("tabindex")) tr.tabIndex = -1;
      }
      applyNarrow(tr);
    }

    /* ── 행 사이 키보드 이동(roving tabindex) ── */
    function focusableRows() {
      return Array.prototype.filter.call(tbody.querySelectorAll(":scope > tr[data-key]"), tr => openable(tr));
    }
    function currentRow() { return q1(tbody, ':scope > tr[data-key][aria-current="true"]'); }
    function syncRoving() {
      const rows = focusableRows();
      if (!rows.length) return;
      const active = rows.find(r => r.getAttribute("data-key") === st.focusKey) || currentRow() || rows[0];
      rows.forEach(r => { r.tabIndex = r === active ? 0 : -1; });
    }
    function setCurrent(key) {
      Array.prototype.forEach.call(tbody.querySelectorAll(':scope > tr[aria-current="true"]'), tr => { tr.removeAttribute("aria-current"); });
      st.current = key == null ? null : String(key);
      const row = st.current != null ? st.map[st.current] : null;
      if (row) row.el.setAttribute("aria-current", "true");
    }
    /* 상세가 열려 있으면(aria-current="true" 행이 있으면) 초점이 옮겨 간 행으로 상세를 바꾼다 */
    function moveRowFocus(tr) {
      const follow = !!currentRow();
      st.focusKey = tr.getAttribute("data-key");
      syncRoving();
      tr.focus();
      if (follow) { setCurrent(st.focusKey); openRow(tr); }
    }

    function openable(tr) { return tr.hasAttribute("data-href") || tr.hasAttribute("data-open") || root.hasAttribute("data-row-open"); }

    function pageCount() { return Math.max(1, Math.ceil(st.total / st.size)); }

    function render() {
      const restore = captureFocus();
      let pageRows;
      if (st.server) {
        st.total = st.total || 0;
        pageRows = st.rows;
      } else {
        const list = sortRows(st.rows.filter(matches));
        st.total = list.length;
        st.page = clamp(st.page, 1, pageCount());
        pageRows = list.slice((st.page - 1) * st.size, st.page * st.size);
      }
      st.page = clamp(st.page, 1, pageCount());
      const nodes = [];
      if (st.loading) {
        const n = Math.min(st.size, 10);
        for (let i = 0; i < n; i++) nodes.push(skeletonRow());
      } else if (!pageRows.length) {
        nodes.push(emptyRow());
      } else {
        pageRows.forEach(row => {
          syncRow(row);
          applyHidden(row.el);
          nodes.push(row.el);
          if (row.detail && st.expanded.has(row.key)) { applyDetailSpan(row.detail); nodes.push(row.detail); }
        });
      }
      while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
      const frag = document.createDocumentFragment();
      nodes.forEach(n2 => { frag.appendChild(n2); });
      tbody.appendChild(frag);
      if (st.loading) tbody.setAttribute("aria-busy", "true"); else tbody.removeAttribute("aria-busy");
      ths().forEach(th => { th.hidden = st.hiddenCols.has(th.getAttribute("data-col")); });
      updateFoot();
      updateSelectState();
      syncAllDetails();
      if (!st.loading && pageRows.length) lockShortCols();
      syncRoving();
      syncSubTitles();
      restore();
    }

    /* 짧은 열 폭 잠그기: 남는 폭을 가질 열(th.cherrie-table__primary)이 있는 표에서, 다른 열은 거르기·쪽·탭을 바꿔도 한 번 넓어진 폭 아래로 줄지 않는다.
       행이 바뀔 때마다 내용 폭이 달라 상태·결제 수단 열이 몇 px씩 출렁이던 것을 막는다. 남는 폭은 이름 열이 받는다.
       표 감싸개 폭이 바뀌면(창 크기) 잠근 폭을 풀고 다시 잰다. 쌓기 모양에서는 열이 없어 재지 않는다 */
    const locked = {};
    let lockedAt = 0, fontWait = false;
    function lockShortCols() {
      if (!q1(thead, "th.cherrie-table__primary") || getComputedStyle(table).display !== "table") return;
      // 글꼴을 받는 중이면 대체 글꼴 폭(마감일 열이 8px 넓다)을 잠그지 않게, 글꼴이 다 오면 잠금을 풀고 다시 잰다
      if (document.fonts && document.fonts.status === "loading" && !fontWait) {
        fontWait = true;
        document.fonts.ready.then(() => { lockedAt = -1; if (!st.loading && !q1(tbody, ".cherrie-table__empty")) lockShortCols(); });
      }
      const at = table.parentElement ? table.parentElement.clientWidth : 0;
      if (at !== lockedAt) {
        Object.keys(locked).forEach(k => { delete locked[k]; });
        ths().forEach(th => { th.style.minWidth = ""; });
        lockedAt = at;
      }
      ths().forEach(th => {
        const k = th.getAttribute("data-col");
        if (!k || th.hidden || th.classList.contains("cherrie-table__primary")) return;
        const w = th.getBoundingClientRect().width;
        if (w > (locked[k] || 0) + 0.5) { locked[k] = w; th.style.minWidth = `${w.toFixed(2)}px`; }
      });
    }

    function applyDetailSpan(d) {
      const td = q1(d, "td");
      if (td) td.colSpan = Math.max(1, visibleCols());
    }

    /* 펼친 상세 행 안의 하위 표(td > .cherrie-table)는 부모 표의 열 폭을 쓴다.
       하위 표의 열을 부모의 보이는 열에 끝에서부터 하나씩 맞추고(숫자 열이 끝에 있다), 남은 앞쪽 부모 열은 하위 표 첫 열로 합친다.
       그래서 가격·재고·판매 같은 숫자 열의 오른쪽 끝이 위아래로 맞는다 */
    function syncDetailCols(d) {
      const inner = q1(d, ":scope > td > .cherrie-table");
      if (!inner || !d.isConnected) return;
      // 쌓기 모양(좁은 폭)에서는 부모 열이 없으므로 맞추지 않는다
      if (getComputedStyle(table).display !== "table") return;
      const headRow = (inner.tHead && inner.tHead.rows[0]) || inner.rows[0];
      if (!headRow) return;
      const outer = ths().filter(th => !th.hidden).map(th => th.getBoundingClientRect().width);
      const m = headRow.cells.length, n = outer.length;
      if (!m || m > n || outer.some(w => !w)) return;
      const widths = [];
      for (let i = 1; i < m; i++) widths.unshift(outer[n - i]);
      widths.unshift(outer.slice(0, n - m + 1).reduce((a, b) => a + b, 0));
      let cg = q1(inner, ":scope > colgroup[data-dt-sync]");
      if (!cg) {
        cg = document.createElement("colgroup");
        cg.setAttribute("data-dt-sync", "");
        inner.insertBefore(cg, inner.firstChild && inner.firstChild.tagName === "CAPTION" ? inner.firstChild.nextSibling : inner.firstChild);
      }
      cg.innerHTML = widths.map(w => `<col style="width:${w.toFixed(2)}px">`).join("");
      // 하위 표 첫 칸 글자는 부모의 이름 열 글자 시작선에 맞춘다(앞의 펼침·선택 열만큼 들여 쓰고,
      // 이름 칸이 글자 앞에 썸네일·아바타를 두면 그 폭만큼 더 들인다. 옵션 행 「18cm」가 상품 이름과 같은 x 에서 시작한다)
      let lead = 0;
      const row = d.previousElementSibling;
      const cell = row && Array.prototype.filter.call(row.cells, c => !c.hidden)[n - m];
      if (cell) {
        const walker = document.createTreeWalker(cell, NodeFilter.SHOW_TEXT, { acceptNode: t => t.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
        const t = walker.nextNode();
        if (t) {
          const range = document.createRange(); range.selectNodeContents(t);
          const r = range.getClientRects()[0];
          // 하위 표 첫 칸의 안쪽 여백은 pad-box-inline(부모 첫 칸과 같다)이고, 이름 칸의 안쪽 여백은 칸 사이 16 이다. 그 차이도 뺀다
          const first = headRow.cells[0];
          const box = first ? parseFloat(getComputedStyle(first).paddingLeft) - (parseFloat(inner.style.getPropertyValue("--_indent")) || 0) : 0;
          if (r) lead = Math.max(0, r.left - cell.getBoundingClientRect().left - box);
        }
      }
      inner.style.setProperty("--_indent", `${(outer.slice(0, n - m).reduce((a, b) => a + b, 0) + lead).toFixed(2)}px`);
      inner.classList.add("cherrie-table--fixed");
      d.setAttribute("data-dt-synced", "");
    }
    function syncAllDetails() {
      Array.prototype.forEach.call(tbody.querySelectorAll(":scope > tr.cherrie-table__detail"), syncDetailCols);
    }

    /* 정렬할 수 있는 머리(aria-sort)에 정렬 단추가 없으면 만든다. 위·아래 화살표는 aria-sort 를 따라 보인다 */
    function upgradeSortHeads() {
      Array.prototype.forEach.call(thead.querySelectorAll("th[aria-sort]"), th => {
        if (q1(th, ".cherrie-table__sort")) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cherrie-table__sort";
        while (th.firstChild) btn.appendChild(th.firstChild);
        btn.insertAdjacentHTML("beforeend", ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="cherrie-table__sort-up" points="7 9 12 4 17 9"/><polyline class="cherrie-table__sort-down" points="7 15 12 20 17 15"/></svg>');
        th.appendChild(btn);
      });
    }

    function updateFoot() {
      const total = st.total, pages = pageCount();
      if (rangeEl) {
        if (!total) rangeEl.textContent = "0건";
        else {
          const from = (st.page - 1) * st.size + 1, to = Math.min(st.page * st.size, total);
          rangeEl.textContent = `${fmt(from)}–${fmt(to)} / ${fmt(total)}건`;
        }
      }
      if (pagerEl) {
        const prev = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="prev"${st.page <= 1 ? " disabled" : ""}>${CHEV_L}이전</button>`;
        const next = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="next"${st.page >= pages ? " disabled" : ""}>다음${CHEV_R}</button>`;
        const items = pageItems(pages, st.page).map(p => {
          if (p === null) return '<li><span class="cherrie-pagination__gap" aria-hidden="true">…</span></li>';
          return `<li><button type="button" class="cherrie-pagination__page" data-pg="${p}" aria-label="${p}쪽"${p === st.page ? ' aria-current="page"' : ""}>${p}</button></li>`;
        }).join("");
        const position = `<span class="cherrie-pagination__summary cherrie-pagination__position"><span class="cherrie-sr-only">${pages}쪽 중 </span>${st.page}<span aria-hidden="true"> / ${fmt(pages)}</span><span class="cherrie-sr-only">쪽</span></span>`;
        pagerEl.innerHTML = `${prev}<ul class="cherrie-pagination__list">${items}</ul>${position}${next}`;
        // 쪽이 하나뿐이면 넘길 곳이 없으니 쪽 넘김을 숨긴다(건수 요약은 남는다)
        pagerEl.hidden = pages <= 1;
      }
    }

    /* ── 선택 ── */
    function pageRowObjs() {
      return Array.prototype.map.call(tbody.querySelectorAll("tr[data-key]"), tr => st.map[tr.getAttribute("data-key")]).filter(Boolean);
    }

    function updateSelectState() {
      const all = q1(thead, "th.cherrie-table__select input[type=checkbox]");
      if (all) {
        const rows = pageRowObjs(), n = rows.filter(r => st.selected.has(r.key)).length;
        all.checked = rows.length > 0 && n === rows.length;
        all.indeterminate = n > 0 && n < rows.length;
        all.disabled = rows.length === 0;
      }
      const size = st.selected.size;
      if (countEl) countEl.textContent = fmt(size);
      const on = size > 0;
      if ((root.getAttribute("data-bulk") === "true") !== on) root.setAttribute("data-bulk", on ? "true" : "false");
      if (headBar) headBar.inert = on;
      if (bulkBar) bulkBar.inert = !on;
    }

    function emitSelect() {
      const keys = Array.from(st.selected);
      emit("select", { keys });
      announce(`${fmt(st.total)}건 중 ${fmt(keys.length)}개 선택됨`);
    }

    function setSelected(keys, on) {
      let changed = false;
      keys.forEach(k => {
        if (on && !st.selected.has(k)) { st.selected.add(k); changed = true; }
        if (!on && st.selected.has(k)) { st.selected.delete(k); changed = true; }
      });
      pageRowObjs().forEach(syncRow);
      updateSelectState();
      return changed;
    }

    /* ── 알림 · 이벤트 ── */
    function emit(name, detail) {
      return root.dispatchEvent(new CustomEvent(`cherrie-datatable:${name}`, { bubbles: true, cancelable: name === "open", detail }));
    }
    function announce(msg) {
      if (!live) return;
      clearTimeout(st.liveTimer);
      live.textContent = "";
      st.liveTimer = setTimeout(() => { live.textContent = msg; }, 30);
    }

    /* ── 동작 ── */
    function goPage(p, silent) {
      const next = clamp(p, 1, pageCount());
      if (next === st.page) return;
      st.page = next;
      if (st.server) { const restore = captureFocus(); updateFoot(); restore(); emit("page", { page: st.page, size: st.size }); }
      else render();
      if (wrap) wrap.scrollTop = 0;
      if (!silent) announce(`${st.page}쪽`);
    }

    function setSort(key, dir) {
      st.sort = { key: dir === "none" ? null : key, dir };
      ths().forEach(th => {
        if (!th.hasAttribute("aria-sort")) return;
        th.setAttribute("aria-sort", th.getAttribute("data-col") === key ? dir : "none");
      });
      st.page = 1;
      const th2 = colHead(key), label = th2 ? clean(th2.textContent) : key;
      announce(dir === "none" ? `${label} 정렬 해제` : `${label + (dir === "ascending" ? " 오름차순" : " 내림차순")} 정렬`);
      if (st.server) { updateFoot(); emit("sort", { key, dir: dir === "ascending" ? "asc" : dir === "descending" ? "desc" : "none" }); }
      else render();
    }

    function applySearch(q) {
      q = q.trim();
      if (q === st.q) return;
      st.q = q;
      st.page = 1;
      if (st.server) { emit("search", { q }); return; }
      render();
      announce(q ? `검색 결과 ${fmt(st.total)}건` : "검색을 지웠습니다");
    }

    function onSearchInput() {
      clearTimeout(st.timer);
      st.timer = setTimeout(() => { applySearch(searchInput.value); }, 150);
    }
    function onSearchKey(e) {
      if (e.key === "Enter") { clearTimeout(st.timer); applySearch(searchInput.value); }
    }

    function clearSearch() {
      if (searchInput) { searchInput.value = ""; searchInput.focus(); }
      clearTimeout(st.timer);
      applySearch("");
    }

    function onThClick(e) {
      const btn = e.target.closest(".cherrie-table__sort");
      if (!btn) return;
      const th = btn.closest("th");
      const key = th.getAttribute("data-col");
      if (!key) return;
      const cur = th.getAttribute("aria-sort") || "none";
      setSort(key, cur === "none" ? "ascending" : cur === "ascending" ? "descending" : "none");
    }

    function toggleExpand(btn) {
      const tr = btn.closest("tr"), row = st.map[tr.getAttribute("data-key")];
      if (!row) return;
      const open = !st.expanded.has(row.key);
      if (open) st.expanded.add(row.key); else st.expanded.delete(row.key);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (row.detail) {
        if (open) { applyDetailSpan(row.detail); applyHidden(row.detail); tr.parentNode.insertBefore(row.detail, tr.nextSibling); syncDetailCols(row.detail); }
        else if (row.detail.parentNode) row.detail.parentNode.removeChild(row.detail);
      }
    }

    function openRow(tr) {
      const href = tr.getAttribute("data-href");
      const ok = emit("open", { key: tr.getAttribute("data-key"), row: tr, href });
      if (ok && href) window.location.assign(href);
    }

    function onTbodyClick(e) {
      const t = e.target;
      const clear = t.closest && t.closest("[data-dt=clear-search]");
      if (clear) { clearSearch(); return; }
      const ex = t.closest(".cherrie-table__expand");
      if (ex) { toggleExpand(ex); return; }
      const trg = t.closest("[data-cherrie~=menu]");
      if (trg) return;
      const tr = t.closest("tr[data-key]");
      if (!tr || !openable(tr)) return;
      if (t.closest(INTERACTIVE)) return;
      openRow(tr);
    }

    /* 행 자체에 초점이 있을 때만 받는다. 행 안의 입력 칸·단추에서 누른 화살표는 그 요소의 것이다 */
    function onTbodyKey(e) {
      const tr = e.target;
      if (!tr.matches || !tr.matches("tr[data-key]") || !openable(tr)) return;
      if (e.key === "Enter") {
        e.preventDefault();
        openRow(tr);
        return;
      }
      if (!ROW_KEYS.includes(e.key) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const rows = focusableRows();
      const i = rows.indexOf(tr);
      if (i < 0) return;
      e.preventDefault();
      const j = e.key === "Home" ? 0 : e.key === "End" ? rows.length - 1 : clamp(i + (e.key === "ArrowDown" ? 1 : -1), 0, rows.length - 1);
      if (j !== i) moveRowFocus(rows[j]);
    }
    /* 누르거나 탭으로 들어온 행이 다음 탭 순서의 행이 된다 */
    function onTbodyFocus(e) {
      const tr = e.target.closest && e.target.closest("tr[data-key]");
      if (!tr || !openable(tr) || tr.getAttribute("data-key") === st.focusKey) return;
      st.focusKey = tr.getAttribute("data-key");
      syncRoving();
    }

    function onTbodyChange(e) {
      const cb = e.target;
      if (!cb.matches || !cb.matches("td.cherrie-table__select input[type=checkbox]")) return;
      const key = cb.closest("tr").getAttribute("data-key");
      setSelected([key], cb.checked);
      emitSelect();
    }
    function onTheadChange(e) {
      const cb = e.target;
      if (!cb.matches || !cb.matches("th.cherrie-table__select input[type=checkbox]")) return;
      const keys = pageRowObjs().map(r => r.key);
      setSelected(keys, cb.checked);
      emitSelect();
    }

    function onRootClick(e) {
      const t = e.target;
      const pg = t.closest && t.closest("[data-pg]");
      if (pg && pagerEl && pagerEl.contains(pg) && !pg.disabled) {
        const k = pg.getAttribute("data-pg");
        const p = k === "prev" ? st.page - 1 : k === "next" ? st.page + 1 : num(k, st.page);
        goPage(p);
        return;
      }
      const act = t.closest && t.closest("[data-action]");
      if (act && bulkBar && bulkBar.contains(act)) {
        emit("bulk", { action: act.getAttribute("data-action"), keys: Array.from(st.selected) });
        return;
      }
      if (t.closest && t.closest("[data-dt=clear]")) { clearSelection(true); return; }
      const f = t.closest && t.closest("[data-dt-filter]");
      if (f) toggleFilter(f);
    }

    function toggleFilter(btn) {
      const col = btn.getAttribute("data-col"), val = btn.getAttribute("data-value");
      const on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      const list = st.filters[col] || (st.filters[col] = []);
      const i = list.indexOf(val);
      if (on && i < 0) list.push(val);
      if (!on && i >= 0) list.splice(i, 1);
      st.page = 1;
      if (st.server) { emit("filter", { filters: JSON.parse(JSON.stringify(st.filters)) }); return; }
      render();
      announce(`필터 적용, ${fmt(st.total)}건`);
    }

    function clearSelection(user) {
      if (!st.selected.size) return;
      st.selected.clear();
      pageRowObjs().forEach(syncRow);
      updateSelectState();
      emit("select", { keys: [] });
      announce("선택을 해제했습니다");
      if (user && searchInput) searchInput.focus();
    }

    function onSizeChange() {
      st.size = num(sizeSel.value, st.size);
      st.page = 1;
      if (st.server) { updateFoot(); emit("page", { page: 1, size: st.size }); }
      else render();
      announce(`쪽당 ${st.size}개`);
    }

    function onMenuSelect(e) {
      const trg = e.target;
      if (!trg.hasAttribute || !trg.hasAttribute("data-dt-columns")) return;
      const item = e.detail.item, col = item.getAttribute("data-value");
      const show = item.getAttribute("aria-checked") === "true";
      if (!show) {
        const left = ths().filter(th => th.hasAttribute("data-col") && !th.hidden && th.getAttribute("data-col") !== col);
        if (!left.length) { item.setAttribute("aria-checked", "true"); announce("열을 모두 숨길 수는 없습니다"); return; }
        st.hiddenCols.add(col);
      } else {
        st.hiddenCols.delete(col);
        // 다시 보이는 열의 칸을 모든 행에서 되살린다
        st.rows.forEach(r => {
          Array.prototype.forEach.call(r.el.querySelectorAll(`[data-col="${col}"]`), c => { c.hidden = false; });
        });
      }
      render();
      announce(`${clean(item.textContent)} 열 ${show ? "보임" : "숨김"}`);
    }

    function onRowHeight(e) {
      const tab = e.detail && e.detail.tab;
      if (!tab || !(tab.hasAttribute("data-rows") || tab.hasAttribute("data-density"))) return;
      setRowHeight(migrateRowTab(tab));
    }
    function setRowHeight(r) {
      table.classList.remove("cherrie-table--compact", "cherrie-table--comfortable", "cherrie-table--single");
      if (ROW_HEIGHT[r]) ROW_HEIGHT[r].forEach(c => table.classList.add(c));
      syncSubTitles();
    }
    /* 「한 줄」에서 숨긴 보조 줄 글을 그 칸의 title 로 옮기고, 다른 탭으로 돌아오면 원래 title 을 되돌린다.
       전체 내용은 행을 열면 나오는 상세에도 있어야 한다(README). 새로 그린 행도 render 끝에서 다시 맞춘다 */
    function syncSubTitles() {
      const single = table.classList.contains("cherrie-table--single");
      Array.prototype.forEach.call(tbody.querySelectorAll("td, th"), cell => {
        const subs = cell.querySelectorAll(".cherrie-table__sub");
        if (single && subs.length) {
          if (!cell.hasAttribute("data-dt-title")) cell.setAttribute("data-dt-title", cell.getAttribute("title") || "");
          cell.title = Array.prototype.map.call(subs, s => clean(s.textContent)).filter(Boolean).join(" · ");
        } else if (cell.hasAttribute("data-dt-title")) {
          const was = cell.getAttribute("data-dt-title");
          if (was) cell.title = was; else cell.removeAttribute("title");
          cell.removeAttribute("data-dt-title");
        }
      });
    }

    /* ── 시작 ── */
    upgradeSortHeads();
    ingest(tbody.querySelectorAll("tr"));
    if (st.server) st.total = num(root.getAttribute("data-total"), st.rows.length);
    const initSort = q1(thead, 'th[aria-sort="ascending"],th[aria-sort="descending"]');
    if (initSort && initSort.getAttribute("data-col")) st.sort = { key: initSort.getAttribute("data-col"), dir: initSort.getAttribute("aria-sort") };
    Array.prototype.forEach.call(root.querySelectorAll("[data-dt-columns]"), trg => {
      const menu = Cherrie.byId(trg.getAttribute("aria-controls"));
      if (!menu) return;
      Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemcheckbox"][aria-checked="false"]'), it => {
        if (it.getAttribute("data-value")) st.hiddenCols.add(it.getAttribute("data-value"));
      });
    });
    Array.prototype.forEach.call(root.querySelectorAll("[role=tab][data-rows],[role=tab][data-density]"), migrateRowTab);
    const selTab = q1(root, "[role=tab][aria-selected=true][data-rows]");
    if (selTab) setRowHeight(selTab.getAttribute("data-rows"));
    if (searchInput && searchInput.value) st.q = searchInput.value.trim();
    Array.prototype.forEach.call(root.querySelectorAll('[data-dt-filter][aria-pressed="true"]'), b => {
      const c = b.getAttribute("data-col");
      (st.filters[c] || (st.filters[c] = [])).push(b.getAttribute("data-value"));
    });
    /* 문서에서 빠졌다가 다시 붙은 표: 정렬·검색·거르기는 마크업에 남아 있고, 쪽·불러오는 중·고른 행·펼친 행은 kept 에서 이어받는다 */
    const was = kept.get(root);
    kept.delete(root);
    if (was) {
      st.page = was.page; st.loading = was.loading;
      if (st.server) st.total = was.total;
      was.selected.forEach(k => { if (st.map[k]) st.selected.add(k); });
      was.expanded.forEach(k => { if (st.map[k]) st.expanded.add(k); });
    }
    render();

    thead.addEventListener("click", onThClick);
    thead.addEventListener("change", onTheadChange);
    tbody.addEventListener("click", onTbodyClick);
    tbody.addEventListener("keydown", onTbodyKey);
    tbody.addEventListener("focusin", onTbodyFocus);
    tbody.addEventListener("change", onTbodyChange);
    root.addEventListener("click", onRootClick);
    root.addEventListener("cherrie-menu:select", onMenuSelect);
    root.addEventListener("cherrie-tabs:change", onRowHeight);
    if (searchInput) { searchInput.addEventListener("input", onSearchInput); searchInput.addEventListener("keydown", onSearchKey); }
    if (sizeSel) sizeSel.addEventListener("change", onSizeChange);
    // 부모 열 폭이 바뀌면(창 크기, 열 숨김, 행 바뀜) 짧은 열 잠금을 다시 재고, 펼친 하위 표의 열 폭을 다시 맞춘다
    const colRO = typeof ResizeObserver === "function" ? new ResizeObserver(() => { if (lockedAt && table.parentElement && table.parentElement.clientWidth !== lockedAt && !st.loading) lockShortCols(); syncAllDetails(); }) : null;
    if (colRO) colRO.observe(table);

    const api = {
      setRows(html, opts) {
        opts ??= {};
        const t = document.createElement("template");
        t.innerHTML = html;
        ingest(t.content.querySelectorAll("tr"));
        st.loading = false;
        const keys = {};
        st.rows.forEach(r => { keys[r.key] = 1; });
        if (st.server) {
          st.total = opts.total != null ? opts.total : st.rows.length;
          if (opts.page != null) st.page = opts.page;
        }
        render();
        if (st.server && opts.announce !== false) announce(st.q ? `검색 결과 ${fmt(st.total)}건` : `${fmt(st.total)}건`);
      },
      setLoading(on) {
        st.loading = !!on;
        render();
        if (on) announce("불러오는 중입니다");
      },
      getSelection() { return Array.from(st.selected); },
      clearSelection() { clearSelection(false); },
      setCurrent(key) { setCurrent(key); syncRoving(); },
      refresh() { render(); }
    };
    root._dt = api;

    return function cleanup() {
      clearTimeout(st.timer);
      clearTimeout(st.liveTimer);
      thead.removeEventListener("click", onThClick);
      thead.removeEventListener("change", onTheadChange);
      tbody.removeEventListener("click", onTbodyClick);
      tbody.removeEventListener("keydown", onTbodyKey);
      tbody.removeEventListener("focusin", onTbodyFocus);
      tbody.removeEventListener("change", onTbodyChange);
      root.removeEventListener("click", onRootClick);
      root.removeEventListener("cherrie-menu:select", onMenuSelect);
      root.removeEventListener("cherrie-tabs:change", onRowHeight);
      if (searchInput) { searchInput.removeEventListener("input", onSearchInput); searchInput.removeEventListener("keydown", onSearchKey); }
      if (sizeSel) sizeSel.removeEventListener("change", onSizeChange);
      if (colRO) colRO.disconnect();
      root._dt = null;
      kept.set(root, { page: st.page, loading: st.loading, total: st.total, selected: Array.from(st.selected), expanded: Array.from(st.expanded) });
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돌며 tbody 의 행을 읽는다. 지금 쪽에 없는 행까지 모든 행과 펼침 행을 처음 순서로 되돌려 둔다 */
      const all = document.createDocumentFragment();
      st.rows.slice().sort((a, b) => a.index - b.index).forEach(r => { all.appendChild(r.el); if (r.detail) all.appendChild(r.detail); });
      while (tbody.firstChild) tbody.removeChild(tbody.firstChild);
      tbody.appendChild(all);
      tbody.removeAttribute("aria-busy");
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (!el) return null;
    if (!el._dt) Cherrie.init(el);
    return el._dt || null;
  }

  Cherrie.register("datatable", setup);
  Cherrie.datatable = {
    setRows(el, html, opts) { const a = get(el); if (a) a.setRows(html, opts); },
    setLoading(el, on) { const a = get(el); if (a) a.setLoading(on); },
    getSelection(el) { const a = get(el); return a ? a.getSelection() : []; },
    clearSelection(el) { const a = get(el); if (a) a.clearSelection(); },
    /* 상세가 열린 행을 표시한다(aria-current). 상세를 닫으면 null 로 지운다. 표시가 있는 동안 ↑↓ 이 상세를 따라 바꾼다 */
    setCurrent(el, key) { const a = get(el); if (a) a.setCurrent(key); },
    refresh(el) { const a = get(el); if (a) a.refresh(); }
  };
})();

/* ── date-input.js ── */
/* DateInput — 날짜 칸. 직접 입력하거나 달력 팝오버에서 고른다. 폼에는 ISO(YYYY-MM-DD)가 숨은 입력으로 간다.
   <div class="cherrie-field cherrie-date-input" data-cherrie="date-input" data-name="visit" data-value="2026-10-17"
        data-min="2026-10-01" data-max="2026-12-31" data-format="iso|long" data-quick="today,tomorrow" data-week-start="1">
     <label class="cherrie-field__label" for="visit">예약일</label>
     <input class="cherrie-input" id="visit">
   </div>
   명령형: Cherrie.dateInput.get(el) → {getValue, setValue, setOptions, open, close, setDisabled, setReadOnly}. */
(() => {
  const inst = new WeakMap();
  let U;

  const QUICK = {
    today: { label: "오늘", at(el) { return U.today(el); } },
    tomorrow: { label: "내일", at(el) { return U.addDays(U.today(el), 1); } },
    yesterday: { label: "어제", at(el) { return U.addDays(U.today(el), -1); } }
  };

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;
    const o = { isDisabled: null };
    if (d.disableWeekends !== undefined) o.isDisabled = dt => { const w = dt.getDay(); return w === 0 || w === 6; };

    /* ── 뼈대 만들기 ── */
    let input = host.querySelector("input:not([type=hidden])");
    if (!input) { input = document.createElement("input"); host.appendChild(input); }
    input.classList.add("cherrie-input");
    input.type = "text";
    input.autocomplete = "off";
    input.spellcheck = false;
    if (!input.id) input.id = U.uid("cherrie-date");
    const label = host.querySelector(".cherrie-field__label");
    if (label && !label.getAttribute("for")) label.setAttribute("for", input.id);

    const ownName = input.getAttribute("name");
    const name = d.name || ownName || "";
    input.removeAttribute("name");
    const hidden = document.createElement("input");
    hidden.type = "hidden"; if (name) hidden.name = name;
    host.appendChild(hidden);

    const box = document.createElement("div");
    box.className = "cherrie-input-wrap cherrie-date-input__box";
    input.parentNode.insertBefore(box, input);
    box.appendChild(input);

    const clearBtn = U.button("cherrie-date-input__clear", "x", "날짜 지우기");
    const openBtn = U.button("cherrie-date-input__open", "calendar-blank", "달력 열기");
    openBtn.setAttribute("aria-haspopup", "dialog");
    openBtn.setAttribute("aria-expanded", "false");
    clearBtn.hidden = true;
    box.appendChild(clearBtn);
    box.appendChild(openBtn);

    const pop = document.createElement("div");
    pop.className = "cherrie-popover cherrie-date-input__pop";
    pop.id = U.uid("cherrie-date-pop");
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", `${label ? `${label.textContent.replace(/\(선택\)/, "").trim()} ` : ""}날짜 고르기`);
    pop.hidden = true;
    openBtn.setAttribute("aria-controls", pop.id);
    const calEl = document.createElement("div");
    pop.appendChild(calEl);
    const quickKeys = (d.quick || "").split(/[\s,]+/).filter(k => QUICK[k]);
    let quickBox = null;
    if (quickKeys.length) {
      quickBox = document.createElement("div");
      quickBox.className = "cherrie-date-input__quick";
      quickKeys.forEach(k => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "cherrie-btn cherrie-btn--text cherrie-btn--sm"; b.setAttribute("data-pick", k);
        b.textContent = QUICK[k].label;
        quickBox.appendChild(b);
      });
      pop.appendChild(quickBox);
    }
    box.appendChild(pop);
    Cherrie.init(box);

    /* ── 값과 옵션 ── */
    let value = "";
    let touched = false;
    function min() { return d.min || ""; }
    function max() { return d.max || ""; }
    function kind() { return d.format === "long" ? "long" : "iso"; }
    function example() { return kind() === "long" ? "2026년 10월 17일" : "2026-10-17"; }
    function show(iso) { return iso ? U.format(U.parseISO(iso), kind()) : ""; }
    function blocked(iso) {
      return !!(o.isDisabled && o.isDisabled(U.parseISO(iso), iso));
    }
    function rangeMessage() {
      if (min() && max()) return `${show(min())}부터 ${show(max())}까지 고를 수 있습니다.`;
      return min() ? `${show(min())}부터 고를 수 있습니다.` : `${show(max())}까지 고를 수 있습니다.`;
    }
    function problem(iso) {
      if ((min() && iso < min()) || (max() && iso > max())) return rangeMessage();
      if (blocked(iso)) return "이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.";
      return "";
    }

    function setError(msg) { U.showError(host, input, msg, box); }

    /* 지우기(×)는 칸에 글자가 있으면 보인다. 잘못 친 날짜로 오류가 난 동안에도 한 번에 비울 수 있게 한다 */
    function syncClear() {
      clearBtn.hidden = !(value || input.value.trim()) || input.disabled || input.readOnly;
    }
    function render() {
      input.value = show(value);
      hidden.value = value;
      syncClear();
    }
    function emit() {
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
      host.dispatchEvent(new CustomEvent("cherrie-date-input:change", { bubbles: true, detail: { value, date: value ? U.parseISO(value) : null } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("date-input:change", { bubbles: true, detail: { value, date: value ? U.parseISO(value) : null } }));
    }
    function set(iso, notify) {
      const changed = iso !== value;
      value = iso;
      render();
      setError("");
      if (changed && notify) emit();
    }

    /* 입력한 글자를 읽어 값으로 확정한다. 잘못이면 값을 비우고 오류 문장을 보인다. */
    function commit() {
      const r = U.parseDateText(input.value);
      if (r.empty) {
        set("", true);
        if (touched && (input.required || d.required !== undefined)) setError("날짜를 입력해 주세요.");
        return;
      }
      if (r.error) {
        const changed = value !== "";
        value = ""; hidden.value = ""; syncClear();
        setError(r.error === "invalid" ? "없는 날짜입니다. 월과 일을 확인해 주세요." : `날짜 형식이 맞지 않습니다. ${example()} 꼴로 입력해 주세요.`);
        if (changed) emit();
        return;
      }
      const iso = U.toISO(r.date);
      const msg = problem(iso);
      if (msg) {
        const ch = value !== "";
        value = ""; hidden.value = ""; syncClear();
        setError(msg);
        if (ch) emit();
        return;
      }
      set(iso, true);
    }

    /* ── 달력 ── */
    const cal = Cherrie.calendar.mount(calEl, {
      weekStart: d.weekStart === "1" ? 1 : 0,
      min: min(), max: max(), isDisabled: o.isDisabled,
      onChange(detail) {
        set(detail.value, true);
        pv.close(true);
      }
    });
    const pv = U.floating(box, pop, {
      field: host,
      focusEl: input,
      onOpen() {
        openBtn.setAttribute("aria-expanded", "true");
        cal.setOptions({ min: min(), max: max(), isDisabled: o.isDisabled, weekStart: d.weekStart === "1" ? 1 : 0 });
        cal.setValue(value);
        cal.reset();
        refreshQuick();
        setTimeout(() => { cal.focus(); }, 0);
      },
      onClose() { openBtn.setAttribute("aria-expanded", "false"); }
    });
    function refreshQuick() {
      if (!quickBox) return;
      [].forEach.call(quickBox.querySelectorAll("[data-pick]"), b => {
        const iso = U.toISO(QUICK[b.getAttribute("data-pick")].at(host));
        b.disabled = !!problem(iso);
      });
    }

    /* ── 이벤트 ── */
    function canEdit() { return !input.disabled && !input.readOnly; }
    function onOpenClick() { if (canEdit()) (pv.isOpen() ? pv.close(true) : pv.open()); }
    function onClear() { set("", true); input.focus(); }
    function onKey(e) {
      if (e.key === "Enter") {
        /* 글자를 확정한 Enter 는 폼을 보내지 않는다. 한 번 더 누르면 보낸다. */
        const before = input.value;
        commit();
        if (canEdit() && (input.value !== before || input.getAttribute("aria-invalid") === "true")) e.preventDefault();
      } else if (e.key === "ArrowDown" && canEdit()) {
        e.preventDefault(); pv.open();
      }
    }
    function onQuick(e) {
      const b = e.target.closest && e.target.closest("[data-pick]");
      if (!b || b.disabled) return;
      set(U.toISO(QUICK[b.getAttribute("data-pick")].at(host)), true);
      pv.close(true);
    }
    function onInput() {
      syncClear();
      if (input.getAttribute("aria-invalid") === "true") {
        const r = U.parseDateText(input.value);
        if (r.date && !problem(U.toISO(r.date))) setError("");
      }
    }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      if (!pv.isOpen() && touched && value === "" && input.value.trim() === "" && (input.required || d.required !== undefined)) setError("날짜를 입력해 주세요.");
    }
    function onFocusIn() { touched = true; }

    input.addEventListener("change", commit);
    input.addEventListener("keydown", onKey);
    input.addEventListener("input", onInput);
    clearBtn.addEventListener("click", onClear);
    openBtn.addEventListener("click", onOpenClick);
    pop.addEventListener("click", onQuick);
    host.addEventListener("focusout", onFocusOut);
    host.addEventListener("focusin", onFocusIn);

    function applyState() {
      const off = input.disabled || input.readOnly;
      openBtn.disabled = off;
      clearBtn.disabled = off;
      syncClear();
      if (off && pv.isOpen()) pv.close(false);
    }
    const mo = new MutationObserver(applyState);
    mo.observe(input, { attributes: true, attributeFilter: ["disabled", "readonly"] });

    /* 처음 값 */
    const first = d.value || input.value;
    if (first) {
      const r0 = U.parseDateText(first);
      const iso0 = r0.date ? U.toISO(r0.date) : "";
      if (iso0 && !problem(iso0)) { value = iso0; }
    }
    if (value || !input.value) render(); else hidden.value = "";
    applyState();

    const api = {
      el: host,
      getValue() { return value; },
      setValue(iso) { set(U.parseISO(iso) ? iso : "", false); },
      setOptions(patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; }
        if ("isDisabled" in patch) o.isDisabled = patch.isDisabled;
        if ("format" in patch) d.format = patch.format;
        render();
      },
      open() { if (canEdit()) pv.open(); },
      close() { pv.close(false); },
      setDisabled(on) { input.disabled = !!on; },
      setReadOnly(on) { input.readOnly = !!on; },
      validate() { commit(); return !input.hasAttribute("aria-invalid"); }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect(); pv.destroy(); cal.destroy();
      input.removeEventListener("change", commit);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      host.removeEventListener("focusout", onFocusOut);
      host.removeEventListener("focusin", onFocusIn);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 처음 마크업으로 되돌리고 지금 값은 data-value 로 넘긴다 */
      box.before(input); box.remove(); hidden.remove();
      if (ownName !== null) input.setAttribute("name", ownName);
      if (value) d.value = value; else delete d.value;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  function boot() { Cherrie.register("date-input", setup); }
  Promise.resolve().then(boot);
  Cherrie.dateInput = {
    get,
    open(id) { const a = get(id); a && a.open(); },
    close(id) { const a = get(id); a && a.close(); }
  };
})();

/* ── date-range-input.js ── */
/* DateRangeInput — 시작일~종료일 칸. 직접 입력하거나 두 달 달력·빠른 범위에서 고른다.
   폼에는 숨은 입력 둘(ISO)이 간다. 끝이 시작보다 앞이면 자리를 바꾼다.
   <div class="cherrie-field cherrie-date-range-input" data-cherrie="date-range-input" data-name-start="from" data-name-end="to"
        data-start="2026-10-01" data-end="2026-10-17" data-min data-max data-format="iso|long"
        data-presets="today,last7,last30,thisMonth,lastMonth" data-week-start="1">
   data-presets 이름: 과거 today·last7·last30·thisMonth·lastMonth, 미래 tomorrow·next7·next30·thisWeek·nextWeek·weekend·nextMonth.
   기본 묶음은 과거 다섯 개다. data-today="YYYY-MM-DD" 로 기준일을 고정할 수 있다.
     <span class="cherrie-field__label">조회 기간</span>
   </div>
   명령형: Cherrie.dateRangeInput.get(el) → {getValue, setValue(start,end), setOptions, open, close}. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때 두 칸에 친 글자와 오류 문장. 다시 붙으면 이어받는다(값은 data-start·data-end 로 넘긴다)
  let U;

  const PRESETS = {
    today: { label: "오늘", at(t) { return [t, t]; } },
    last7: { label: "지난 7일", at(t) { return [U.addDays(t, -6), t]; } },
    last30: { label: "지난 30일", at(t) { return [U.addDays(t, -29), t]; } },
    thisMonth: { label: "이번 달", at(t) { return [U.startOfMonth(t), U.endOfMonth(t)]; } },
    lastMonth: { label: "지난달", at(t) { const p = U.addMonths(U.startOfMonth(t), -1); return [p, U.endOfMonth(p)]; } },
    /* 미래 쪽 — 기본 묶음에는 없고 data-presets 로 고른다. ws 는 한 주의 시작 요일(0 일, 1 월) */
    tomorrow: { label: "내일", at(t) { const n = U.addDays(t, 1); return [n, n]; } },
    next7: { label: "다음 7일", at(t) { return [t, U.addDays(t, 6)]; } },
    next30: { label: "다음 30일", at(t) { return [t, U.addDays(t, 29)]; } },
    thisWeek: { label: "이번 주", at(t, ws) { return [U.startOfWeek(t, ws), U.endOfWeek(t, ws)]; } },
    nextWeek: { label: "다음 주", at(t, ws) { const n = U.addDays(U.startOfWeek(t, ws), 7); return [n, U.endOfWeek(n, ws)]; } },
    weekend: { label: "이번 주말", at(t) {
      const w = t.getDay();
      if (w === 0) return [t, t];                       /* 일요일: 남은 주말은 오늘뿐 */
      const sat = U.addDays(t, w === 6 ? 0 : 6 - w);
      return [sat, U.addDays(sat, 1)];
    } },
    nextMonth: { label: "다음 달", at(t) { const n = U.addMonths(U.startOfMonth(t), 1); return [n, U.endOfMonth(n)]; } }
  };
  const DEFAULT_PRESETS = "today,last7,last30,thisMonth,lastMonth";

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;

    /* ── 뼈대 ── */
    const label = host.querySelector(".cherrie-field__label");
    const idBase = U.uid("cherrie-range");
    if (label) { if (!label.id) label.id = `${idBase}-l`; }

    const box = document.createElement("div");
    box.className = "cherrie-date-range-input__box";
    box.setAttribute("role", "group");
    if (label) box.setAttribute("aria-labelledby", label.id);
    function field(which, text) {
      const i = document.createElement("input");
      i.type = "text"; i.className = "cherrie-date-range-input__field"; i.autocomplete = "off"; i.spellcheck = false;
      i.id = `${idBase}-${which}`; i.setAttribute("aria-label", text); i.placeholder = text;
      i.setAttribute("data-which", which);
      return i;
    }
    const startIn = field("start", "시작일");
    const endIn = field("end", "종료일");
    const sep = document.createElement("span");
    sep.className = "cherrie-date-range-input__sep"; sep.setAttribute("aria-hidden", "true"); sep.textContent = "~";
    const clearBtn = U.button("cherrie-date-range-input__clear", "x", "기간 지우기");
    const openBtn = U.button("cherrie-date-range-input__open", "calendar-blank", "달력 열기");
    openBtn.setAttribute("aria-haspopup", "dialog"); openBtn.setAttribute("aria-expanded", "false");
    clearBtn.hidden = true;
    box.appendChild(startIn); box.appendChild(sep); box.appendChild(endIn); box.appendChild(clearBtn); box.appendChild(openBtn);
    if (label && label.tagName === "LABEL") label.setAttribute("for", startIn.id);

    const hiddenS = document.createElement("input"); hiddenS.type = "hidden";
    const hiddenE = document.createElement("input"); hiddenE.type = "hidden";
    if (d.nameStart) hiddenS.name = d.nameStart;
    if (d.nameEnd) hiddenE.name = d.nameEnd;

    const pop = document.createElement("div");
    pop.className = "cherrie-popover cherrie-date-range-input__pop";
    pop.id = `${idBase}-pop`;
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", `${label ? `${label.textContent.replace(/\(선택\)/, "").trim()} ` : ""}기간 고르기`);
    pop.hidden = true;
    openBtn.setAttribute("aria-controls", pop.id);
    const presetKeys = (d.presets === undefined ? DEFAULT_PRESETS : d.presets).split(/[\s,]+/).filter(k => PRESETS[k]);
    let presetBox = null;
    if (presetKeys.length) {
      presetBox = document.createElement("div");
      presetBox.className = "cherrie-date-range-input__presets";
      presetBox.setAttribute("role", "group"); presetBox.setAttribute("aria-label", "빠른 범위");
      presetKeys.forEach(k => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "cherrie-toggle-button cherrie-toggle-button--sm"; b.setAttribute("data-preset", k);
        b.setAttribute("aria-pressed", "false");
        b.textContent = PRESETS[k].label;
        presetBox.appendChild(b);
      });
      pop.appendChild(presetBox);
    }
    const main = document.createElement("div");
    main.className = "cherrie-date-range-input__main";
    const calEl = document.createElement("div");
    const status = document.createElement("p");
    status.className = "cherrie-date-range-input__status";
    status.innerHTML = '<span data-msg role="status"></span><span data-hover aria-hidden="true"></span>';
    main.appendChild(calEl); main.appendChild(status);
    pop.appendChild(main);
    box.appendChild(pop);

    const live = document.createElement("span");
    live.className = "cherrie-sr-only"; live.setAttribute("role", "status");
    const anchor = host.querySelector(".cherrie-field__help");
    // 떼었다 다시 붙은 칸에는 오류 문장이 남아 있다. 칸은 도움말·오류 문장보다 앞에 둔다
    host.insertBefore(box, host.querySelector(":scope > .cherrie-field__help, :scope > .cherrie-field__error") || anchor || null);
    host.appendChild(hiddenS); host.appendChild(hiddenE); host.appendChild(live);
    if (anchor && anchor.id) { startIn.setAttribute("aria-describedby", anchor.id); endIn.setAttribute("aria-describedby", anchor.id); }
    Cherrie.init(box);

    /* ── 값과 옵션 ── */
    let value = { start: "", end: "" };   /* 확정된 값 */
    const o = { isDisabled: null };
    if (d.disableWeekends !== undefined) o.isDisabled = dt => { const w = dt.getDay(); return w === 0 || w === 6; };
    let touched = false, lastIn = startIn;
    function min() { return d.min || ""; }
    function max() { return d.max || ""; }
    function kind() { return d.format === "long" ? "long" : "iso"; }
    function example() { return kind() === "long" ? "2026년 10월 17일" : "2026-10-17"; }
    function show(iso) { return iso ? U.format(U.parseISO(iso), kind()) : ""; }
    function rangeMessage() {
      if (min() && max()) return `${show(min())}부터 ${show(max())}까지 고를 수 있습니다.`;
      return min() ? `${show(min())}부터 고를 수 있습니다.` : `${show(max())}까지 고를 수 있습니다.`;
    }
    function problem(iso) {
      if ((min() && iso < min()) || (max() && iso > max())) return rangeMessage();
      if (o.isDisabled && o.isDisabled(U.parseISO(iso), iso)) return "이 날짜는 고를 수 없습니다. 다른 날짜를 입력해 주세요.";
      return "";
    }
    let errText = "";
    function setError(msg) { errText = msg || ""; U.showError(host, [startIn, endIn], msg, box); }
    function isOff() { return startIn.disabled || startIn.readOnly; }

    function days(s, e) { return Math.round((U.parseISO(e) - U.parseISO(s)) / 86400000) + 1; }
    function render() {
      startIn.value = show(value.start);
      endIn.value = show(value.end);
      hiddenS.value = value.start; hiddenE.value = value.end;
      clearBtn.hidden = !(value.start || value.end) || isOff();
    }
    function emit() {
      hiddenS.dispatchEvent(new Event("change", { bubbles: true }));
      host.dispatchEvent(new CustomEvent("cherrie-date-range-input:change", { bubbles: true, detail: { start: value.start, end: value.end } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("date-range-input:change", { bubbles: true, detail: { start: value.start, end: value.end } }));
    }
    function setValue(s, e, notify) {
      let swapped = false;
      if (s && e && e < s) { const t = s; s = e; e = t; swapped = true; }
      const changed = s !== value.start || e !== value.end;
      value = { start: s || "", end: e || "" };
      render();
      setError("");
      if (swapped) live.textContent = `끝이 시작보다 앞서 순서를 바꿨습니다. ${show(s)}부터 ${show(e)}까지.`;
      if (changed && notify) emit();
    }

    /* 두 칸의 글자를 읽어 확정한다 */
    function commit() {
      const rs = U.parseDateText(startIn.value), re = U.parseDateText(endIn.value);
      function bad(r, who) {
        if (r.error) return who + (r.error === "invalid" ? "이 없는 날짜입니다. 월과 일을 확인해 주세요." : ` 형식이 맞지 않습니다. ${example()} 꼴로 입력해 주세요.`);
        if (r.date) { const m = problem(U.toISO(r.date)); if (m) return m; }
        return "";
      }
      const msg = bad(rs, "시작일") || bad(re, "종료일");
      if (msg) {
        const had = value.start || value.end;
        value = { start: "", end: "" };
        hiddenS.value = ""; hiddenE.value = ""; clearBtn.hidden = true;
        setError(msg);
        if (had) emit();
        return;
      }
      const s = rs.date ? U.toISO(rs.date) : "", e = re.date ? U.toISO(re.date) : "";
      setValue(s, e, true);
      if (!s && !e && touched && (startIn.required || d.required !== undefined)) setError("기간을 입력해 주세요.");
      else if ((s && !e) || (!s && e)) setError("");
    }

    /* ── 달력 ── */
    let wide = false;
    function wantWide() { return window.innerWidth >= U.breakpoint("lg"); }
    function layout() {
      wide = wantWide();
      pop.setAttribute("data-layout", wide ? "wide" : "narrow");
      cal.setOptions({ months: wide ? 2 : 1 });
      U.microtask(() => { pv.place(); });
    }
    function describePick(st) {
      const msg = status.querySelector("[data-msg]");
      if (!st.start) msg.textContent = "시작일을 고르세요.";
      else if (!st.end) msg.textContent = `${show(st.start)}부터. 종료일을 고르세요.`;
      else msg.textContent = `${show(st.start)} ~ ${show(st.end)} · ${days(st.start, st.end)}일`;
      status.querySelector("[data-hover]").textContent = "";
    }
    function markPresets() {
      if (!presetBox) return;
      [].forEach.call(presetBox.querySelectorAll("[data-preset]"), b => {
        const r = presetRange(b.getAttribute("data-preset"));
        b.disabled = !r;
        b.setAttribute("aria-pressed", r && r[0] === value.start && r[1] === value.end ? "true" : "false");
      });
    }
    function presetRange(key) {
      const r = PRESETS[key].at(U.today(host), d.weekStart === "1" ? 1 : 0);
      let s = U.toISO(r[0]), e = U.toISO(r[1]);
      s = U.clampISO(s, min(), max()); e = U.clampISO(e, min(), max());
      if (s > e) return null;
      /* 범위 밖으로 잘렸는데 그 끝이 통째로 범위 밖이면 쓸 수 없다 */
      if ((min() && U.toISO(r[1]) < min()) || (max() && U.toISO(r[0]) > max())) return null;
      return [s, e];
    }

    const cal = Cherrie.calendar.mount(calEl, {
      mode: "range", months: 1, weekStart: d.weekStart === "1" ? 1 : 0,
      min: min(), max: max(), isDisabled: o.isDisabled,
      onChange(st) {
        describePick(st);
        if (st.complete) {
          setValue(st.start, st.end, true);
          markPresets();
          pv.close(true);
        } else {
          startIn.value = show(st.start); endIn.value = "";
        }
      },
      onHover(iso) {
        const hv = status.querySelector("[data-hover]");
        const r = cal.getRange();
        if (!iso || !r.start || r.end) { hv.textContent = ""; return; }
        const lo = iso < r.start ? iso : r.start, hi = iso < r.start ? r.start : iso;
        hv.textContent = ` → ${show(lo)} ~ ${show(hi)} · ${days(lo, hi)}일`;
      }
    });
    const pv = U.floating(box, pop, {
      field: host,
      get focusEl() { return lastIn; },
      onOpen() {
        openBtn.setAttribute("aria-expanded", "true");
        cal.setOptions({ min: min(), max: max(), isDisabled: o.isDisabled, weekStart: d.weekStart === "1" ? 1 : 0 });
        layout();
        cal.setRange(value.start, value.end);
        cal.reset();
        describePick({ start: "", end: "" });
        markPresets();
        setTimeout(() => { cal.focus(); }, 0);
      },
      onClose() { openBtn.setAttribute("aria-expanded", "false"); render(); }
    });
    function onResize() { if (pv.isOpen() && wantWide() !== wide) layout(); }
    window.addEventListener("resize", onResize);

    /* ── 이벤트 ── */
    function canEdit() { return !isOff(); }
    function onKey(e) {
      if (e.key === "Enter") {
        const before = `${startIn.value}|${endIn.value}`;
        commit();
        if (canEdit() && (`${startIn.value}|${endIn.value}` !== before || startIn.getAttribute("aria-invalid") === "true")) e.preventDefault();
      } else if (e.key === "ArrowDown" && canEdit()) {
        e.preventDefault(); lastIn = e.target; pv.open();
      }
    }
    function onPreset(e) {
      const b = e.target.closest && e.target.closest("[data-preset]");
      if (!b || b.disabled) return;
      const r = presetRange(b.getAttribute("data-preset"));
      if (!r) return;
      setValue(r[0], r[1], true);
      pv.close(true);
    }
    function onFocusIn(e) { touched = true; if (e.target === startIn || e.target === endIn) lastIn = e.target; }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      if (!pv.isOpen() && touched && !value.start && !value.end && !startIn.value.trim() && !endIn.value.trim() && (startIn.required || d.required !== undefined)) setError("기간을 입력해 주세요.");
    }
    function onInput() {
      if (startIn.getAttribute("aria-invalid") !== "true") return;
      const a = U.parseDateText(startIn.value), b = U.parseDateText(endIn.value);
      if (!a.error && !b.error && (!a.date || !problem(U.toISO(a.date))) && (!b.date || !problem(U.toISO(b.date)))) setError("");
    }
    startIn.addEventListener("change", commit); endIn.addEventListener("change", commit);
    startIn.addEventListener("keydown", onKey); endIn.addEventListener("keydown", onKey);
    startIn.addEventListener("input", onInput); endIn.addEventListener("input", onInput);
    clearBtn.addEventListener("click", () => { setValue("", "", true); startIn.focus(); });
    openBtn.addEventListener("click", () => { if (canEdit()) (pv.isOpen() ? pv.close(true) : (lastIn = startIn, pv.open())); });
    pop.addEventListener("click", onPreset);
    host.addEventListener("focusin", onFocusIn);
    host.addEventListener("focusout", onFocusOut);

    function applyState() {
      const off = host.hasAttribute("data-disabled"), ro = host.hasAttribute("data-readonly");
      startIn.disabled = endIn.disabled = off;
      startIn.readOnly = endIn.readOnly = ro;
      openBtn.disabled = off || ro; clearBtn.disabled = off || ro;
      box.toggleAttribute("data-disabled", off); box.toggleAttribute("data-readonly", ro);
      clearBtn.hidden = !(value.start || value.end) || off || ro;
      if ((off || ro) && pv.isOpen()) pv.close(false);
    }
    const mo = new MutationObserver(applyState);
    mo.observe(host, { attributes: true, attributeFilter: ["data-disabled", "data-readonly"] });

    const s0 = U.parseDateText(d.start || ""), e0 = U.parseDateText(d.end || "");
    let si = s0.date ? U.toISO(s0.date) : "", ei = e0.date ? U.toISO(e0.date) : "";
    if (si && ei && ei < si) { const tt = si; si = ei; ei = tt; }
    value = { start: si, end: ei };
    render();
    const was = kept.get(host);
    kept.delete(host);
    if (was) {
      // 잘못 친 글자는 값이 되지 못해 data-* 로 넘어오지 않는다. 친 글자와 오류 문장을 그대로 되살린다
      startIn.value = was.startText; endIn.value = was.endText;
      if (was.error) setError(was.error);
    }
    applyState();

    const api = {
      el: host,
      getValue() { return { start: value.start, end: value.end }; },
      setValue(s, e) { setValue(U.parseISO(s) ? s : "", U.parseISO(e) ? e : "", false); },
      setOptions(patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; }
        if ("isDisabled" in patch) o.isDisabled = patch.isDisabled;
        if ("format" in patch) d.format = patch.format;
        render();
      },
      open() { if (canEdit()) { lastIn = startIn; pv.open(); } },
      close() { pv.close(false); },
      setDisabled(on) { on ? host.setAttribute("data-disabled", "") : host.removeAttribute("data-disabled"); },
      setReadOnly(on) { on ? host.setAttribute("data-readonly", "") : host.removeAttribute("data-readonly"); },
      validate() { commit(); return !startIn.hasAttribute("aria-invalid"); }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect(); pv.destroy(); cal.destroy();
      window.removeEventListener("resize", onResize);
      host.removeEventListener("focusin", onFocusIn);
      host.removeEventListener("focusout", onFocusOut);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 지은 칸을 걷고 지금 값은 data-start·data-end 로 넘긴다 */
      kept.set(host, { startText: startIn.value, endText: endIn.value, error: errText });
      box.remove(); hiddenS.remove(); hiddenE.remove(); live.remove();
      if (value.start) d.start = value.start; else delete d.start;
      if (value.end) d.end = value.end; else delete d.end;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  Promise.resolve().then(() => { Cherrie.register("date-range-input", setup); });
  Cherrie.dateRangeInput = {
    get,
    open(id) { const a = get(id); a && a.open(); },
    close(id) { const a = get(id); a && a.close(); }
  };
})();

/* ── datetime-input.js ── */
/* DateTimeInput — 날짜 칸과 시각 칸을 한 칸으로 묶는다. 폼 값은 ISO YYYY-MM-DDTHH:MM (시간대 표시 없음).
   아래에 이 기기의 시간대를 Intl 로 읽어 한 줄로 보인다.
   <div class="cherrie-field cherrie-datetime-input" data-cherrie="datetime-input" data-name="starts-at" data-value="2026-10-17T14:30"
        data-min="2026-10-01" data-max="2026-12-31" data-time-step="30" data-hour12 data-quick="today,tomorrow">
     <span class="cherrie-field__label">회의 시작</span>
   </div>
   명령형: Cherrie.datetimeInput.get(el) → {getValue, setValue, setOptions, setDisabled, setReadOnly}. */
(() => {
  const inst = new WeakMap();
  let U;

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;
    const idBase = U.uid("cherrie-dt");

    const label = host.querySelector(".cherrie-field__label");
    if (label && !label.id) label.id = `${idBase}-l`;

    const row = document.createElement("div");
    row.className = "cherrie-datetime-input__row";
    row.setAttribute("role", "group");
    if (label) row.setAttribute("aria-labelledby", label.id);

    const minDate = (d.min || "").slice(0, 10), maxDate = (d.max || "").slice(0, 10);
    const dv = U.splitDateTime(d.value || "");
    const dateHost = document.createElement("div");
    dateHost.className = "cherrie-field cherrie-date-input";
    dateHost.setAttribute("data-cherrie", "date-input");
    if (dv) dateHost.setAttribute("data-value", dv.date);
    if (minDate) dateHost.setAttribute("data-min", minDate);
    if (maxDate) dateHost.setAttribute("data-max", maxDate);
    if (d.format) dateHost.setAttribute("data-format", d.format);
    if (d.quick) dateHost.setAttribute("data-quick", d.quick);
    if (d.weekStart) dateHost.setAttribute("data-week-start", d.weekStart);
    const dateIn = document.createElement("input");
    dateIn.className = "cherrie-input"; dateIn.setAttribute("aria-label", "날짜"); dateIn.placeholder = d.format === "long" ? "2026년 10월 17일" : "YYYY-MM-DD";
    dateHost.appendChild(dateIn);

    const timeHost = document.createElement("div");
    timeHost.className = "cherrie-field cherrie-time-input";
    timeHost.setAttribute("data-cherrie", "time-input");
    if (dv) timeHost.setAttribute("data-value", dv.time);
    if (d.timeStep) timeHost.setAttribute("data-step", d.timeStep);
    if (d.timeMin) timeHost.setAttribute("data-min", d.timeMin);
    if (d.timeMax) timeHost.setAttribute("data-max", d.timeMax);
    if (d.hour12 !== undefined) timeHost.setAttribute("data-hour12", d.hour12 || "true");
    const timeIn = document.createElement("input");
    timeIn.className = "cherrie-input"; timeIn.setAttribute("aria-label", "시각"); timeIn.placeholder = d.hour12 !== undefined ? "오후 2:30" : "14:30";
    timeHost.appendChild(timeIn);

    row.appendChild(dateHost); row.appendChild(timeHost);

    /* 시간대: 기본은 칸 아래 도움말 줄. 라벨 안 등에 [data-tz-slot] 이 있으면 그 자리에 보조 글자로 넣는다 */
    const slot = host.querySelector("[data-tz-slot]");
    const slotWas = slot && { className: slot.className, id: slot.id, html: slot.innerHTML };
    const tz = slot || document.createElement("p");
    tz.className = slot ? `${slot.className} cherrie-datetime-input__tz-inline`.trim() : "cherrie-field__help cherrie-datetime-input__tz";
    tz.id = tz.id || `${idBase}-tz`;
    tz.innerHTML = slot ? "<span></span>" : '<i class="cherrie-icon cherrie-icon--sm" data-icon="globe-hemisphere-east"></i><span></span>';
    tz.querySelector("span").textContent = `시간대: ${U.timeZoneLabel(d.timezone)}`;
    dateIn.setAttribute("aria-describedby", tz.id); timeIn.setAttribute("aria-describedby", tz.id);

    const hidden = document.createElement("input");
    hidden.type = "hidden"; if (d.name) hidden.name = d.name;

    const anchor = host.querySelector(".cherrie-field__help");
    host.insertBefore(row, anchor || null);
    if (!slot) host.insertBefore(tz, anchor || null);
    host.appendChild(hidden);
    Cherrie.init(row);
    Cherrie.init(tz);

    const dateApi = Cherrie.dateInput.get(dateHost);
    const timeApi = Cherrie.timeInput.get(timeHost);
    let value = "";

    /* 시각 칸에도 날짜 칸과 같은 지우기(×)를 둔다. 글자가 있고 바꿀 수 있을 때만 보인다 */
    const timeBox = timeHost.querySelector(".cherrie-time-input__box");
    const timeClear = U.button("cherrie-datetime-input__clear", "x", "시각 지우기");
    timeClear.hidden = true;
    if (timeBox) { timeBox.insertBefore(timeClear, timeBox.querySelector(".cherrie-time-input__open")); Cherrie.init(timeClear); }
    function syncTimeClear() { timeClear.hidden = !timeIn.value.trim() || timeIn.disabled || timeIn.readOnly; }
    function onTimeClear() { timeApi.setValue(""); timeIn.value = ""; syncTimeClear(); combine(); timeIn.focus(); }
    timeClear.addEventListener("click", onTimeClear);
    timeIn.addEventListener("input", syncTimeClear);

    /* 오류 테두리는 문제가 있는 칸에만 건다: which 가 "date"·"time" 이면 그 칸, 없으면 두 칸 */
    function setError(msg, which) {
      const all = [dateIn, timeIn];
      const bad = !msg || !which ? all : which === "date" ? [dateIn] : [timeIn];
      U.showError(host, bad, msg, row);
      if (msg) all.filter(i => !bad.includes(i)).forEach(i => { i.removeAttribute("aria-invalid"); i.setCustomValidity(""); });
    }
    function show(iso) {
      const p = U.splitDateTime(iso);
      if (!p) return U.format(U.parseISO(iso.slice(0, 10)), d.format === "long" ? "long" : "iso");
      return `${U.format(U.parseISO(p.date), d.format === "long" ? "long" : "iso")} ${U.formatTime(U.parseHHMM(p.time), d.hour12 !== undefined)}`;
    }
    /* 범위 밖이면 { msg, which }. 날짜가 경계일과 같으면 시각이, 아니면 날짜가 문제다 */
    function problem(v) {
      const lo = d.min && d.min.length > 10 ? d.min : "", hi = d.max && d.max.length > 10 ? d.max : "";
      const day = v.slice(0, 10);
      if (lo && v < lo) return { msg: `${show(lo)} 이후로 고를 수 있습니다.`, which: day === lo.slice(0, 10) ? "time" : "date" };
      if (hi && v > hi) return { msg: `${show(hi)} 이전으로 고를 수 있습니다.`, which: day === hi.slice(0, 10) ? "time" : "date" };
      return null;
    }
    function combine() {
      const dvv = dateApi.getValue(), tvv = timeApi.getValue();
      let v = dvv && tvv ? `${dvv}T${tvv}` : "";
      syncTimeClear();
      const bad = v ? problem(v) : null;
      if (bad) { v = ""; setError(bad.msg, bad.which); } else if (host.querySelector(":scope > .cherrie-field__error:not([hidden])")) setError("");
      hidden.value = v;
      if (v !== value) {
        value = v;
        hidden.dispatchEvent(new Event("change", { bubbles: true }));
        host.dispatchEvent(new CustomEvent("cherrie-datetime-input:change", { bubbles: true, detail: { value: v } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("datetime-input:change", { bubbles: true, detail: { value: v } }));
      }
    }
    function onChild(e) { if (e.target !== host) combine(); }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      const a = !!dateApi.getValue(), b = !!timeApi.getValue();
      if (d.required !== undefined && (a !== b) ) setError(a ? "시각을 입력해 주세요." : "날짜를 입력해 주세요.", a ? "time" : "date");
    }
    host.addEventListener("cherrie-date-input:change", onChild);
    host.addEventListener("cherrie-time-input:change", onChild);
    host.addEventListener("focusout", onFocusOut);

    function applyState() {
      const off = host.hasAttribute("data-disabled"), ro = host.hasAttribute("data-readonly");
      dateApi.setDisabled(off); timeApi.setDisabled(off);
      dateApi.setReadOnly(ro); timeApi.setReadOnly(ro);
      syncTimeClear();
    }
    const mo = new MutationObserver(applyState);
    mo.observe(host, { attributes: true, attributeFilter: ["data-disabled", "data-readonly"] });
    applyState();
    combine();

    const api = {
      el: host,
      getValue() { return value; },
      setValue(iso) {
        const p = U.splitDateTime(iso);
        dateApi.setValue(p ? p.date : ""); timeApi.setValue(p ? p.time : "");
        combine();
      },
      setOptions(patch) {
        if ("min" in patch) { patch.min ? d.min = patch.min : delete d.min; dateApi.setOptions({ min: (patch.min || "").slice(0, 10) }); }
        if ("max" in patch) { patch.max ? d.max = patch.max : delete d.max; dateApi.setOptions({ max: (patch.max || "").slice(0, 10) }); }
        if ("isDisabled" in patch) dateApi.setOptions({ isDisabled: patch.isDisabled });
        const t = {};
        if ("timeMin" in patch) t.min = patch.timeMin;
        if ("timeMax" in patch) t.max = patch.timeMax;
        if ("timeStep" in patch) t.step = patch.timeStep;
        if (Object.keys(t).length) timeApi.setOptions(t);
      },
      setDisabled(on) { on ? host.setAttribute("data-disabled", "") : host.removeAttribute("data-disabled"); },
      setReadOnly(on) { on ? host.setAttribute("data-readonly", "") : host.removeAttribute("data-readonly"); },
      validate() { const a = dateApi.validate(), b = timeApi.validate(); return a && b; }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect();
      host.removeEventListener("cherrie-date-input:change", onChild);
      host.removeEventListener("cherrie-time-input:change", onChild);
      host.removeEventListener("focusout", onFocusOut);
      timeClear.removeEventListener("click", onTimeClear);
      timeIn.removeEventListener("input", syncTimeClear);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 지은 칸을 걷고 지금 값은 data-value 로 넘긴다 */
      row.remove(); hidden.remove();
      if (slotWas) { slot.className = slotWas.className; slot.innerHTML = slotWas.html; if (slotWas.id) slot.id = slotWas.id; else slot.removeAttribute("id"); }
      else tz.remove();
      if (value) d.value = value; else delete d.value;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  Promise.resolve().then(() => { Cherrie.register("datetime-input", setup); });
  Cherrie.datetimeInput = { get };
})();

/* ── diagram-render.js ── */
/* Diagram render — Mermaid 문법(흐름도·상태도·시퀀스의 일부)을 읽어 Diagram 규칙대로 그린다.
   머메이드 라이브러리를 쓰지 않는다. 글을 읽어(파서) → 자리를 잡고(흐름도·상태도는 ELK, 시퀀스는 직접 계산) →
   Diagram 컴포넌트와 같은 클래스의 인라인 SVG 를 만든다. 색은 클래스가 칠하므로 밝음·어두움을 그대로 따라간다.
   지원 밖이거나 읽지 못하면 null 을 돌려 호출자가 Mermaid 렌더로 넘기게 한다.
   ELK(elkjs)는 무거워서 흐름도·상태도를 처음 그릴 때만 불러온다. */
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const ELK_URL = "https://cdn.jsdelivr.net/npm/elkjs@0.9.3/lib/elk.bundled.js";
  const MAX_NODES = 9, MAX_EDGES = 12;
  const MARGIN = 24;      // 그림 바깥 여백(4의 배수)
  const LABEL_GAP = 8;    // 선과 라벨 마스크 사이(6~10)
  const NAME_SIZE = 13;   // 노드 이름 글자 크기
  const LINE_H = 20;      // 노드 이름 줄 높이
  let uid = 0;
  let lastReason = "";

  /* ───────────── 작은 도구 ───────────── */
  function up4(n) { return Math.ceil(n / 4 - 1e-9) * 4; }
  function rd4(n) { return Math.round(n / 4) * 4; }
  function fail(why) { const e = new Error(why); e.unsupported = true; throw e; }

  /* 넓은 글자(한글·한자·전각)는 1em, 그 밖은 0.6em */
  function isWide(cp) {
    return (cp >= 0x1100 && cp <= 0x11ff) || (cp >= 0x2e80 && cp <= 0xa4cf) || (cp >= 0xac00 && cp <= 0xd7a3) ||
      (cp >= 0xf900 && cp <= 0xfaff) || (cp >= 0xfe30 && cp <= 0xfe6f) || (cp >= 0xff00 && cp <= 0xff60) ||
      (cp >= 0xffe0 && cp <= 0xffe6) || cp >= 0x1f300;
  }
  function textW(s, size) {
    let w = 0;
    Array.from(String(s)).forEach(ch => { w += (isWide(ch.codePointAt(0)) ? 1 : 0.6) * size; });
    return w;
  }
  /* 시퀀스 틀 꼬리표의 너비: 원문 그대로 mono 11px 글자 폭에 좌우 6씩 */
  function tagW(op) { return Math.max(36, up4(textW(op, 11) + 12)); }
  function hasWide(s) { return Array.from(String(s)).some(ch => ch.codePointAt(0) > 0x7f); }

  const ENT = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'", "&nbsp;": " " };
  /* 라벨 글: 따옴표·<br>·태그·엔티티를 걷어 줄 배열로 */
  function cleanLines(raw) {
    let s = String(raw == null ? "" : raw).trim();
    if (/^"[\s\S]*"$/.test(s)) s = s.slice(1, -1);
    s = s.replace(/^`([\s\S]*)`$/, "$1");
    s = s.replace(/<br\s*\/?>/gi, "\n").replace(/<\/?[a-z][^>]*>/gi, "");
    s = s.replace(/&(amp|lt|gt|quot|nbsp);|&#39;/g, m => ENT[m] || m);
    s = s.replace(/#(\d+);/g, (m, n) => String.fromCodePoint(+n));
    const lines = s.split("\n").map(l => l.trim()).filter(l => l);
    return lines.length ? lines : [""];
  }
  function oneLine(lines) { return lines.join(" "); }

  /* 긴 이름은 두 줄 이상으로 접는다(공백에서 먼저, 없으면 글자 단위) */
  function wrapLines(lines, maxW, size) {
    const out = [];
    lines.forEach(line => {
      if (textW(line, size) <= maxW) { out.push(line); return; }
      let cur = "";
      const tokens = line.split(/(\s+)/);
      tokens.forEach(tok => {
        Array.from(tok).forEach((ch, i, arr) => {
          const wide = isWide(ch.codePointAt(0));
          const test = cur + ch;
          if (textW(test, size) > maxW && cur.trim()) {
            if (!wide && /\s/.test(ch)) { out.push(cur.trim()); cur = ""; return; }
            out.push(cur.trim()); cur = /\s/.test(ch) ? "" : ch;
          } else cur = test;
        });
      });
      if (cur.trim()) out.push(cur.trim());
    });
    return out.length ? out : [""];
  }

  /* ───────────── 전처리 ───────────── */
  function preprocess(source) {
    let text = String(source == null ? "" : source).replace(/\r\n?/g, "\n").replace(/^﻿/, "");
    const fm = /^\s*---\n([\s\S]*?)\n---\s*(\n|$)/.exec(text);
    let title = "";
    if (fm) {
      const t = /^\s*title\s*:\s*(.+)$/m.exec(fm[1]);
      if (t) title = t[1].trim().replace(/^["']|["']$/g, "");
      text = text.slice(fm[0].length);
    }
    return { text, title };
  }

  function stripComment(line) {
    if (/^\s*%%\{/.test(line)) return line; // init 지시문은 따로 센다
    return line.replace(/^\s*%%.*$/, "");
  }

  /* 한 줄의 ; 구분(괄호·따옴표 밖) */
  function splitStatements(line) {
    const out = [];
    let cur = "";
    let depth = 0;
    let q = false;
    let i;
    let ch;
    for (i = 0; i < line.length; i++) {
      ch = line.charAt(i);
      if (ch === '"') q = !q;
      if (!q) {
        if (ch === "[" || ch === "(" || ch === "{") depth++;
        else if (ch === "]" || ch === ")" || ch === "}") depth = Math.max(0, depth - 1);
      }
      if (ch === ";" && !q && depth === 0) { out.push(cur); cur = ""; } else cur += ch;
    }
    out.push(cur);
    return out.map(s => s.trim()).filter(s => s);
  }

  const ID = "[A-Za-z0-9_\\u00C0-\\uFFFF]+";

  /* accTitle / accDescr 를 모은다. 한 줄 형태와 { } 여러 줄 형태 */
  function takeAcc(lines) {
    const acc = { title: "", descr: "" };
    const out = [];
    let i = 0;
    let m;
    while (i < lines.length) {
      const l = lines[i];
      if ((m = /^\s*accTitle\s*:\s*(.*)$/.exec(l))) { acc.title = m[1].trim(); i++; continue; }
      if ((m = /^\s*accDescr\s*:\s*(.*)$/.exec(l))) { acc.descr = m[1].trim(); i++; continue; }
      if ((m = /^\s*accDescr\s*\{\s*(.*)$/.exec(l))) {
        const buf = [], first = m[1];
        if (/\}\s*$/.test(first)) { buf.push(first.replace(/\}\s*$/, "")); i++; }
        else {
          if (first) buf.push(first);
          i++;
          while (i < lines.length && !/\}/.test(lines[i])) { buf.push(lines[i].trim()); i++; }
          if (i < lines.length) { buf.push(lines[i].replace(/\}.*$/, "").trim()); i++; }
        }
        acc.descr = buf.join(" ").replace(/\s+/g, " ").trim();
        continue;
      }
      out.push(l); i++;
    }
    return { acc, lines: out };
  }

  /* ───────────── 흐름도 파서 ───────────── */
  function newModel(kind, dir) {
    return { kind, dir: dir || "TB", nodes: [], byId: {}, edges: [], groups: [], ignored: [], accTitle: "", accDescr: "" };
  }
  function noteIgnored(m, what) { if (!m.ignored.includes(what)) m.ignored.push(what); }

  function ensureNode(m, id, group) {
    let n = m.byId[id];
    if (!n) {
      n = { id, shape: "rect", lines: [id], focal: false, group: null };
      m.byId[id] = n; m.nodes.push(n);
    }
    if (!n.group && group) n.group = group;
    return n;
  }

  const SHAPES = [
    ["(((", null], ["[(", "store", ")]"], ["([", "terminal", "])"], ["((", "circle", "))"],
    ["[[", null], ["{{", null], ["[/", null], ["[\\", null],
    ["[", "rect", "]"], ["(", "round", ")"], ["{", "diamond", "}"]
  ];

  function parseChain(m, str, group) {
    let pos = 0;
    function rest() { return str.slice(pos); }
    function skip() { while (pos < str.length && /\s/.test(str.charAt(pos))) pos++; }

    function readNode() {
      skip();
      let r = rest();
      const mm = new RegExp(`^(${ID})`).exec(r);
      if (!mm) fail(`노드 이름을 읽지 못함: ${r.slice(0, 20)}`);
      const ref = { id: mm[1], shape: null, lines: null, cls: "" };
      pos += mm[1].length;
      r = rest();
      if (r.charAt(0) === ">" || r.indexOf("@{") === 0) fail("지원하지 않는 노드 모양");
      let i, t = null;
      for (i = 0; i < SHAPES.length; i++) if (r.indexOf(SHAPES[i][0]) === 0) { t = SHAPES[i]; break; }
      if (t) {
        if (!t[1]) fail(`지원하지 않는 노드 모양 ${t[0]}`);
        pos += t[0].length;
        r = rest();
        let content;
        if (r.charAt(0) === '"') {
          const q = r.indexOf('"', 1);
          if (q < 0) fail("따옴표가 닫히지 않음");
          content = r.slice(0, q + 1);
          pos += q + 1; skip();
          if (rest().indexOf(t[2]) !== 0) fail("노드 닫는 기호 없음");
          pos += t[2].length;
        } else {
          const e = r.indexOf(t[2]);
          if (e < 0) fail("노드 닫는 기호 없음");
          content = r.slice(0, e);
          pos += e + t[2].length;
        }
        ref.shape = t[1];
        ref.lines = cleanLines(content);
      }
      const c = /^:::([\w-]+)/.exec(rest());
      if (c) { ref.cls = c[1]; pos += c[0].length; }
      return ref;
    }
    function readGroup() {
      const g = [readNode()];
      for (;;) {
        skip();
        if (str.charAt(pos) === "&") { pos++; g.push(readNode()); } else break;
      }
      return g;
    }
    function readEdge() {
      skip();
      const r = rest();
      let mm;
      if (!r) return null;
      if (/^<(-|=)/.test(r) || /^(--|==)[ox](\s|$)/.test(r) || /^[-=]{1,}[ox]\s/.test(r)) fail("지원하지 않는 연결 끝 모양");
      if (/^~~~/.test(r)) { pos += r.match(/^~+/)[0].length; return { hidden: true }; }
      let label = "", style = "solid", arrow = true;
      if ((mm = /^--\s+(.+?)\s+(-->|---)/.exec(r))) { label = mm[1]; arrow = mm[2] === "-->"; }
      else if ((mm = /^-\.\s+(.+?)\s+(\.->|\.-)/.exec(r))) { label = mm[1]; style = "dotted"; arrow = mm[2] === ".->"; }
      else if ((mm = /^==\s+(.+?)\s+(==>|===)/.exec(r))) { label = mm[1]; style = "thick"; arrow = mm[2] === "==>"; }
      else if ((mm = /^(-{2,}>|-{3,}|={2,}>|={3,}|-\.+->|-\.+-)/.exec(r))) {
        const op = mm[1];
        style = op.charAt(0) === "=" ? "thick" : (op.indexOf(".") > 0 ? "dotted" : "solid");
        arrow = /> *$/.test(op);
        pos += op.length;
        const lm = /^\s*\|([^|]*)\|/.exec(rest());
        if (lm) { label = lm[1]; pos += lm[0].length; }
        return { style, arrow, lines: label ? cleanLines(label) : null };
      } else return null;
      pos += mm[0].length;
      return { style, arrow, lines: label ? cleanLines(label) : null };
    }
    function reg(ref) {
      const n = ensureNode(m, ref.id, group);
      if (ref.shape) n.shape = ref.shape;
      if (ref.lines) n.lines = ref.lines;
      if (ref.cls) { if (/^focal$/i.test(ref.cls)) n.focal = true; else noteIgnored(m, `:::${ref.cls}`); }
    }

    let g = readGroup();
    g.forEach(reg);
    for (;;) {
      skip();
      if (pos >= str.length) break;
      const e = readEdge();
      if (!e) fail(`읽지 못한 문법: ${rest().slice(0, 24)}`);
      const g2 = readGroup();
      g2.forEach(reg);
      if (e.hidden) noteIgnored(m, "~~~");
      else g.forEach(a => {
        g2.forEach(b => {
          m.edges.push({ from: a.id, to: b.id, lines: e.lines, style: e.style, arrow: e.arrow });
        });
      });
      g = g2;
    }
  }

  function groupOf(m, id) { return m.groups.filter(g => g.id === id)[0]; }

  function parseFlow(lines, head) {
    const m = newModel("flow", head.dir);
    const stack = [];
    let gseq = 0;
    lines.forEach(line => {
      const cur = stack.length ? stack[stack.length - 1] : null;
      let mm;
      if (/^%%\{/.test(line)) { noteIgnored(m, "init"); return; }
      if (/^end$/i.test(line)) { if (!stack.length) fail("end 짝 없음"); stack.pop(); return; }
      if ((mm = /^subgraph\s+(.+)$/i.exec(line))) {
        const rest = mm[1].trim();
        let id;
        let title;
        let b;
        if ((b = new RegExp(`^(${ID})\\s*\\[(.*)\\]$`).exec(rest))) { id = b[1]; title = cleanLines(b[2]); }
        else { title = cleanLines(rest); id = /^[\wÀ-￿]+$/.test(rest) ? rest : `sg${++gseq}`; }
        const g = { id, lines: title, parent: cur ? cur.id : null };
        m.groups.push(g);stack.push(g);
        return;
      }
      if (/^direction\s+/i.test(line)) { noteIgnored(m, "direction"); return; }
      if (/^style\s/i.test(line)) { noteIgnored(m, "style"); return; }
      if (/^linkStyle\s/i.test(line)) { noteIgnored(m, "linkStyle"); return; }
      if (/^click\s/i.test(line)) { noteIgnored(m, "click"); return; }
      if ((mm = /^classDef\s+(\S+)/i.exec(line))) { if (!/^focal$/i.test(mm[1])) noteIgnored(m, `classDef ${mm[1]}`); return; }
      if ((mm = /^class\s+(\S+)\s+(\S+)\s*$/i.exec(line))) {
        mm[1].split(",").forEach(id => {
          const n = ensureNode(m, id.trim(), cur ? cur.id : null);
          if (/^focal$/i.test(mm[2])) n.focal = true; else noteIgnored(m, `class ${mm[2]}`);
        });
        return;
      }
      parseChain(m, line, cur ? cur.id : null);
    });
    if (stack.length) fail("subgraph 가 end 로 닫히지 않음");
    m.groups.forEach(g => { if (m.byId[g.id]) fail("영역에 직접 이어지는 연결"); });
    m.edges.forEach(e => {
      if (groupOf(m, e.from) || groupOf(m, e.to)) fail("영역에 직접 이어지는 연결");
    });
    if (!m.nodes.length) fail("노드 없음");
    return m;
  }

  /* ───────────── 상태도 파서 ───────────── */
  function parseState(lines, head) {
    const m = newModel("state", head.dir);
    const stack = [];
    let i = 0;
    const starts = {};
    const ends = {};
    const SID = `(\\[\\*\\]|${ID})(?::::([\\w-]+))?`;
    function scope() { return stack.length ? stack[stack.length - 1].id : ""; }
    function stateRef(tok, role) {
      if (tok === "[*]") {
        const key = scope();
        const pool = role === "from" ? starts : ends;
        const id = (role === "from" ? "[*]start:" : "[*]end:") + key;
        if (!pool[key]) {
          const n = ensureNode(m, id, stack.length ? scope() : null);
          n.shape = role === "from" ? "start" : "end"; n.lines = [""];
          pool[key] = id;
        }
        return pool[key];
      }
      ensureNode(m, tok, stack.length ? scope() : null);
      return tok;
    }
    function focalMark(id, cls) {
      if (!cls) return;
      if (/^focal$/i.test(cls)) m.byId[id].focal = true; else noteIgnored(m, `:::${cls}`);
    }
    while (i < lines.length) {
      const line = lines[i++];
      let mm;
      if (/^%%\{/.test(line)) { noteIgnored(m, "init"); continue; }
      if (line === "}") { if (!stack.length) fail("} 짝 없음"); stack.pop(); continue; }
      if (/^direction\s+/i.test(line)) { noteIgnored(m, "direction"); continue; }
      if (/^--$/.test(line)) fail("동시 영역(--) 지원 안 함");
      if (/^note\b/i.test(line)) {
        noteIgnored(m, "note");
        if (!/:/.test(line)) { while (i < lines.length && !/^end\s+note\b/i.test(lines[i])) i++; i++; }
        continue;
      }
      if (/^classDef\s/i.test(line)) { mm = /^classDef\s+(\S+)/i.exec(line); if (!/^focal$/i.test(mm[1])) noteIgnored(m, `classDef ${mm[1]}`); continue; }
      if ((mm = /^class\s+(\S+)\s+(\S+)\s*$/i.exec(line))) {
        mm[1].split(",").forEach(id => {
          ensureNode(m, id.trim(), stack.length ? scope() : null);
          focalMark(id.trim(), mm[2]);
        });
        continue;
      }
      if (/^(style|click|linkStyle)\s/i.test(line)) { noteIgnored(m, line.split(/\s/)[0]); continue; }
      if ((mm = new RegExp(`^state\\s+"([^"]*)"\\s+as\\s+(${ID})\\s*$`).exec(line))) {
        const sn = ensureNode(m, mm[2], stack.length ? scope() : null);
        sn.lines = cleanLines(mm[1]);
        continue;
      }
      if (/^state\s.*<<\w+>>/i.test(line)) fail("choice·fork·join 지원 안 함");
      if ((mm = new RegExp(`^state\\s+(?:"([^"]*)"\\s+as\\s+)?(${ID})\\s*\\{\\s*$`).exec(line))) {
        const gg = { id: mm[2], lines: cleanLines(mm[1] || mm[2]), parent: stack.length ? scope() : null };
        m.groups.push(gg); stack.push(gg);
        continue;
      }
      if ((mm = new RegExp(`^${SID}\\s*-->\\s*${SID}\\s*(?::\\s*(.*))?$`).exec(line))) {
        const a = stateRef(mm[1], "from"), b = stateRef(mm[3], "to");
        focalMark(a, mm[2]); focalMark(b, mm[4]);
        m.edges.push({ from: a, to: b, lines: mm[5] ? cleanLines(mm[5]) : null, style: "solid", arrow: true });
        continue;
      }
      if ((mm = new RegExp(`^(${ID})\\s*:\\s*(.+)$`).exec(line))) {
        ensureNode(m, mm[1], stack.length ? scope() : null);
        noteIgnored(m, "state 설명");
        continue;
      }
      if ((mm = new RegExp(`^${SID}\\s*$`).exec(line)) && mm[1] !== "[*]") {
        ensureNode(m, mm[1], stack.length ? scope() : null);
        focalMark(mm[1], mm[2]);
        continue;
      }
      fail(`읽지 못한 상태도 문법: ${line.slice(0, 24)}`);
    }
    if (stack.length) fail("state { } 가 닫히지 않음");
    m.groups.forEach(g => { if (m.byId[g.id]) fail("합성 상태에 직접 이어지는 전이"); });
    if (!m.nodes.length) fail("상태 없음");
    return m;
  }

  /* ───────────── 시퀀스 파서 ───────────── */
  function parseSeq(lines) {
    const m = { kind: "seq", parts: [], byId: {}, items: [], ignored: [], accTitle: "", accDescr: "" };
    const stack = [];
    function part(id, label, actor) {
      let p = m.byId[id];
      if (!p) { p = { id, lines: [id], actor: false }; m.byId[id] = p; m.parts.push(p); }
      if (label) p.lines = label;
      if (actor) p.actor = true;
      return p;
    }
    const MSG = new RegExp(`^(${ID})\\s*(-->>|->>|-->|->|--x|-x|--\\)|-\\))\\s*([+-])?\\s*(${ID})\\s*(?::\\s*(.*))?$`);
    const BLOCK = /^(loop|alt|opt|par|critical|break)\b\s*(.*)$/i;
    const ELSE = /^(else|and|option)\b\s*(.*)$/i;
    lines.forEach(line => {
      let mm;
      if (/^%%\{/.test(line)) { m.ignored.push("init"); return; }
      if (/^autonumber\b/i.test(line)) { noteIgnored(m, "autonumber"); return; }
      if (/^title\b/i.test(line)) { noteIgnored(m, "title"); return; }
      if (/^(link|links|box|create|destroy)\b/i.test(line)) fail(`지원하지 않는 시퀀스 문법: ${line.split(/\s/)[0]}`);
      if ((mm = new RegExp(`^(participant|actor)\\s+(?:"([^"]*)"\\s+as\\s+)?(${ID})(?:\\s+as\\s+(.+))?\\s*$`, "i").exec(line))) {
        const lab = mm[4] ? cleanLines(mm[4]) : (mm[2] ? cleanLines(mm[2]) : null);
        part(mm[3], lab, /^actor$/i.test(mm[1]));
        return;
      }
      if ((mm = new RegExp(`^(activate|deactivate)\\s+(${ID})\\s*$`, "i").exec(line))) {
        part(mm[2]); m.items.push({ t: "act", id: mm[2], on: /^activate$/i.test(mm[1]) });
        return;
      }
      if ((mm = new RegExp(`^note\\s+(right of|left of|over)\\s+(${ID})(?:\\s*,\\s*(${ID}))?\\s*:\\s*(.*)$`, "i").exec(line))) {
        part(mm[2]); if (mm[3]) part(mm[3]);
        m.items.push({ t: "note", pos: mm[1].toLowerCase().replace(/\s+of$/, ""), ids: mm[3] ? [mm[2], mm[3]] : [mm[2]], lines: cleanLines(mm[4]) });
        return;
      }
      if ((mm = /^rect\b/i.exec(line))) { stack.push("rect"); noteIgnored(m, "rect"); return; }
      if ((mm = BLOCK.exec(line))) {
        stack.push("frame");
        m.items.push({ t: "fs", op: mm[1].toLowerCase(), text: mm[2] ? oneLine(cleanLines(mm[2])) : "" });
        return;
      }
      if ((mm = ELSE.exec(line))) {
        if (stack[stack.length - 1] !== "frame") fail("else 의 짝 없음");
        m.items.push({ t: "fe", text: mm[2] ? oneLine(cleanLines(mm[2])) : "" });
        return;
      }
      if (/^end$/i.test(line)) {
        const top = stack.pop();
        if (!top) fail("end 짝 없음");
        if (top === "frame") m.items.push({ t: "ff" });
        return;
      }
      if ((mm = MSG.exec(line))) {
        part(mm[1]); part(mm[4]);
        const op = mm[2];
        m.items.push({
          t: "msg", from: mm[1], to: mm[4], text: mm[5] ? oneLine(cleanLines(mm[5])) : "",
          dotted: op.charAt(1) === "-", head: /x$/.test(op) ? "cross" : (/\)$/.test(op) ? "open" : (/>>$/.test(op) ? "filled" : "none")),
          plus: mm[3] === "+", minus: mm[3] === "-"
        });
        return;
      }
      fail(`읽지 못한 시퀀스 문법: ${line.slice(0, 24)}`);
    });
    if (stack.length) fail("블록이 end 로 닫히지 않음");
    if (!m.parts.length) fail("참여자 없음");
    if (!m.items.some(it => it.t === "msg")) fail("메시지 없음");
    return m;
  }

  /* ───────────── 진입: 종류를 가려 파싱 ───────────── */
  function parse(source) {
    lastReason = "";
    try {
      const pre = preprocess(source);
      const raw = pre.text.split("\n");
      const lines = [];
      const flow = false;
      let k;
      for (k = 0; k < raw.length; k++) {
        const parts = stripComment(raw[k]).trim();
        if (parts) lines.push(parts);
      }
      if (!lines.length) fail("빈 원문");
      const headLine = lines[0];
      const rest = lines.slice(1);
      let head;
      let m;
      let mm;
      let acc;
      if ((mm = /^(flowchart|graph)(?:\s+(TB|TD|BT|RL|LR))?\s*;?$/i.exec(headLine))) {
        head = { dir: (mm[2] || "TB").toUpperCase().replace("TD", "TB") };
        acc = takeAcc(rest);
        // 한 줄에 ; 로 이어진 문장을 나눈다
        const stm = [];
        acc.lines.forEach(l => { splitStatements(l).forEach(s => { stm.push(s); }); });
        m = parseFlow(stm, head);
      } else if ((mm = /^stateDiagram(?:-v2)?\s*$/i.exec(headLine))) {
        head = { dir: "TB" };
        acc = takeAcc(rest);
        const dm = acc.lines.filter(l => /^direction\s+(TB|BT|LR|RL)\s*$/i.test(l))[0];
        if (dm) head.dir = /direction\s+(\w+)/i.exec(dm)[1].toUpperCase();
        m = parseState(acc.lines, head);
      } else if (/^sequenceDiagram\s*$/i.test(headLine)) {
        acc = takeAcc(rest);
        m = parseSeq(acc.lines);
      } else fail(`지원하지 않는 종류: ${headLine.split(/\s/)[0]}`);
      m.accTitle = acc.acc.title || pre.title || "";
      m.accDescr = acc.acc.descr || "";
      return m;
    } catch (e) {
      lastReason = e && e.message ? e.message : String(e);
      return null;
    }
  }

  /* ───────────── 라벨 크기 ───────────── */
  function labelBox(lines) {
    const text = oneLine(lines);
    if (hasWide(text)) return { ko: true, text, w: up4(textW(text, 12) + 8), h: 16, dy: 12 };
    /* 라틴 라벨은 원문 그대로(대문자로 바꾸면 cancelReminder 같은 식별자의 뜻이 달라진다). mono 12px, 자간 없음 */
    return { ko: false, text, w: up4(textW(text, 12) + 8), h: 16, dy: 12 };
  }

  /* ───────────── 노드 크기·모양 ───────────── */
  function measureNode(n, ports) {
    const wrapped = n.shape === "start" || n.shape === "end" ? [""] : wrapLines(n.lines, 200, NAME_SIZE);
    let tw = 0;
    wrapped.forEach(l => { tw = Math.max(tw, textW(l, NAME_SIZE)); });
    const lh = wrapped.length * LINE_H;
    let w;
    let h;
    switch (n.shape) {
      case "start": w = 12; h = 12; break;
      case "end": w = 16; h = 16; break;
      case "terminal": h = Math.max(40, up4(lh + 20)); w = Math.max(96, up4(tw + 48)); break;
      case "diamond":
        h = Math.max(72, up4(lh + 52));
        w = Math.max(112, up4((tw + 12) / (1 - (lh / 2) / (h / 2))));
        break;
      case "circle": w = h = Math.max(64, up4(Math.sqrt(tw * tw + lh * lh) + 16)); break;
      default: w = Math.max(96, up4(tw + 32)); h = Math.max(48, up4(lh + 28));
    }
    /* 한 변에 연결이 k 개 닿으면 L ≥ 12(k+1) 이어야 따로 붙는 점이 12px 이상 떨어진다 */
    if (n.shape !== "start" && n.shape !== "end") {
      w = Math.max(w, up4(12 * (Math.max(ports.N, ports.S) + 1)));
      h = Math.max(h, up4(12 * (Math.max(ports.E, ports.W) + 1)));
      if (n.shape === "circle") { w = h = Math.max(w, h); }
    }
    return { w, h, lines: wrapped };
  }

  /* ───────────── 연결의 변 정하기 ───────────── */
  const DIRMAP = {
    TB: { elk: "DOWN", out: "S", inn: "N", perp: ["E", "W"] },
    BT: { elk: "UP", out: "N", inn: "S", perp: ["E", "W"] },
    LR: { elk: "RIGHT", out: "E", inn: "W", perp: ["S", "N"] },
    RL: { elk: "LEFT", out: "W", inn: "E", perp: ["S", "N"] }
  };
  const SIDE_NAME = { N: "NORTH", S: "SOUTH", E: "EAST", W: "WEST" };

  function findBackEdges(m) {
    const adj = {}, color = {}, back = {};
    m.nodes.forEach(n => { adj[n.id] = []; });
    m.edges.forEach((e, i) => { adj[e.from].push([e.to, i]); });
    function dfs(id) {
      color[id] = 1;
      adj[id].forEach(p => {
        if (color[p[0]] === 1) back[p[1]] = true;
        else if (!color[p[0]]) dfs(p[0]);
      });
      color[id] = 2;
    }
    m.nodes.forEach(n => { if (!color[n.id]) dfs(n.id); });
    return back;
  }

  /* 연결마다 ELK 에 줄 방향을 정한다. 되돌아가는 연결(순환)은 거꾸로 줘서 ELK 가 순환을 풀지 않아도 되게 하고,
     결과 경로를 다시 뒤집어 그린다. 자기 자신으로 가는 연결만 흐름과 직각인 변을 쓴다 */
  function assignSides(m, dm) {
    const back = findBackEdges(m);
    const eff = m.edges.map((e, i) => back[i] && e.from !== e.to ? { from: e.to, to: e.from, rev: true } : { from: e.from, to: e.to, rev: false });
    const tiny = {};
    m.nodes.forEach(n => { tiny[n.id] = n.shape === "start" || n.shape === "end" || n.shape === "circle"; });
    const sides = m.edges.map(e => e.from === e.to ? { s: dm.perp[0], t: dm.perp[0] } : { s: dm.out, t: dm.inn });
    /* 작은 노드(시작·끝·원)는 한 변이 좁아 따로 붙는 점을 못 두니 변을 나눠 쓴다 */
    ["s", "t"].forEach(end => {
      const count = {};
      m.edges.forEach((e, i) => {
        if (e.from === e.to) return;
        const id = end === "s" ? eff[i].from : eff[i].to;
        if (!tiny[id]) return;
        const key = `${id}:${end}`, k = count[key] || 0;
        count[key] = k + 1;
        const alt = [end === "s" ? dm.out : dm.inn, dm.perp[0], dm.perp[1]];
        sides[i][end] = alt[Math.min(k, alt.length - 1)];
      });
    });
    return { sides, eff };
  }

  /* ───────────── ELK 불러오기 ───────────── */
  let elkPromise = null, elkInstance = null;
  function loadElk() {
    if (elkInstance) return Promise.resolve(elkInstance);
    if (elkPromise) return elkPromise;
    elkPromise = new Promise((resolve, reject) => {
      function done() {
        try { elkInstance = new window.ELK(); resolve(elkInstance); } catch (e) { reject(e); }
      }
      if (window.ELK) { done(); return; }
      const s = document.createElement("script");
      s.src = ELK_URL; s.async = true;
      const timer = setTimeout(() => { reject(new Error("ELK timeout")); }, 15000);
      s.onload = () => { clearTimeout(timer); if (window.ELK) done(); else reject(new Error("ELK missing")); };
      s.onerror = () => { clearTimeout(timer); reject(new Error("ELK load failed")); };
      document.head.appendChild(s);
    }).catch(e => { elkPromise = null; throw e; });
    return elkPromise;
  }

  /* ───────────── 흐름도·상태도 배치 ───────────── */
  function layoutGraph(m, elk) {
    const dm = DIRMAP[m.dir] || DIRMAP.TB;
    const as = assignSides(m, dm), sides = as.sides, eff = as.eff;
    const idx = {};
    m.nodes.forEach((n, i) => { idx[n.id] = i; });

    /* 노드마다 변별 연결 수를 세어 크기를 정한다 */
    const portCount = m.nodes.map(() => ({
      N: 0,
      S: 0,
      E: 0,
      W: 0
    }));
    m.edges.forEach((e, i) => {
      portCount[idx[eff[i].from]][sides[i].s]++;
      portCount[idx[eff[i].to]][sides[i].t]++;
    });
    const geom = m.nodes.map((n, i) => measureNode(n, portCount[i]));

    const elkNode = m.nodes.map((n, i) => ({
      id: `n${i}`,
      width: geom[i].w,
      height: geom[i].h,
      ports: [],
      layoutOptions: { "elk.portConstraints": "FIXED_SIDE", "elk.portAlignment.default": "DISTRIBUTED" }
    }));
    const labels = m.edges.map(e => e.lines ? labelBox(e.lines) : null);
    const elkEdges = m.edges.map((e, i) => {
      const a = idx[eff[i].from], b = idx[eff[i].to];
      elkNode[a].ports.push({ id: `e${i}s`, width: 0, height: 0, layoutOptions: { "elk.port.side": SIDE_NAME[sides[i].s] } });
      elkNode[b].ports.push({ id: `e${i}t`, width: 0, height: 0, layoutOptions: { "elk.port.side": SIDE_NAME[sides[i].t] } });
      const ed = { id: `e${i}`, sources: [`e${i}s`], targets: [`e${i}t`] };
      if (labels[i]) ed.labels = [{ text: labels[i].text, width: labels[i].w, height: labels[i].h }];
      return ed;
    });

    /* 영역(subgraph)은 안을 감싼 노드로 */
    const groupNode = {};
    m.groups.forEach((g, i) => {
      const tw = Math.max.apply(null, g.lines.map(l => textW(l, 12)));
      groupNode[g.id] = {
        id: `g${i}`, children: [],
        layoutOptions: {
          "elk.padding": "[top=40,left=16,bottom=16,right=16]",
          "elk.nodeSize.constraints": "MINIMUM_SIZE",
          "elk.nodeSize.minimum": `(${up4(tw + 32)},48)`
        }
      };
    });
    const rootKids = [];
    function put(child, gid) {
      const g = gid ? groupOf(m, gid) : null;
      if (g) groupNode[g.id].children.push(child); else rootKids.push(child);
    }
    m.groups.forEach(g => { put(groupNode[g.id], g.parent); });
    m.nodes.forEach((n, i) => { put(elkNode[i], n.group); });
    /* 비어 있는 영역은 뺀다 */
    function prune(list) {
      return list.filter(c => {
        if (c.children) { c.children = prune(c.children); return c.children.length > 0; }
        return true;
      });
    }
    const kids = prune(rootKids);

    const graph = {
      id: "root",
      layoutOptions: {
        "elk.algorithm": "layered",
        "elk.direction": dm.elk,
        "elk.edgeRouting": "ORTHOGONAL",
        "elk.hierarchyHandling": "INCLUDE_CHILDREN",
        "elk.spacing.nodeNode": "48",
        "elk.layered.spacing.nodeNodeBetweenLayers": "64",
        "elk.spacing.edgeNode": "24",
        "elk.layered.spacing.edgeNodeBetweenLayers": "24",
        "elk.spacing.edgeEdge": "16",
        "elk.layered.spacing.edgeEdgeBetweenLayers": "16",
        "elk.spacing.portPort": "12",
        "elk.spacing.edgeLabel": String(LABEL_GAP),
        "elk.layered.considerModelOrder.strategy": "NODES_AND_EDGES",
        "elk.padding": "[top=0,left=0,bottom=0,right=0]"
      },
      children: kids,
      edges: elkEdges
    };

    return elk.layout(graph).then(res => {
      const rects = {};
      let zones = [];
      function walk(node, ox, oy) {
        (node.children || []).forEach(c => {
          const ax = ox + (c.x || 0), ay = oy + (c.y || 0);
          rects[c.id] = { x: ax, y: ay, w: c.width, h: c.height };
          walk(c, ax, ay);
        });
      }
      walk(res, 0, 0);
      const nodes = m.nodes.map((n, i) => {
        const r = rects[`n${i}`];
        return { id: n.id, shape: n.shape, focal: n.focal, lines: geom[i].lines, x: rd4(r.x), y: rd4(r.y), w: geom[i].w, h: geom[i].h };
      });
      zones = m.groups.map((g, i) => {
        const r = rects[`g${i}`];
        return r ? { id: g.id, lines: g.lines, x: Math.floor(r.x / 4) * 4, y: Math.floor(r.y / 4) * 4, w: 0, h: 0, r } : null;
      }).filter(Boolean).map(z => {
        const right = Math.ceil((z.r.x + z.r.w) / 4) * 4, bottom = Math.ceil((z.r.y + z.r.h) / 4) * 4;
        return { id: z.id, lines: z.lines, x: z.x, y: z.y, w: right - z.x, h: bottom - z.y };
      });
      /* 영역 안 노드끼리의 연결은 container 가 그 영역이고, 좌표도 그 영역 기준이다 */
      const edges = (res.edges || []).map(ee => {
        const i = +ee.id.slice(1), box = rects[ee.container] || { x: 0, y: 0 }, fe = { ox: box.x, oy: box.y };
        const sec = ee.sections && ee.sections[0];
        if (!sec) fail("ELK 가 연결 경로를 주지 않음");
        let pts = [sec.startPoint].concat(sec.bendPoints || [], [sec.endPoint]).map(p => ({
          x: rd4(p.x + fe.ox),
          y: rd4(p.y + fe.oy)
        }));
        if (eff[i].rev) pts = pts.reverse();
        return {
          i, pts: tidyPts(pts),
          src: idx[m.edges[i].from], dst: idx[m.edges[i].to],
          elkLabel: null
        };
      }).sort((a, b) => a.i - b.i);
      return { nodes, zones, edges, labels, sides };
    });
  }

  /* 같은 점·일직선 중간점을 지우고, 비스듬한 구간은 직각으로 편다 */
  function tidyPts(pts) {
    const out = [];
    pts.forEach(p => {
      const last = out[out.length - 1];
      if (last && last.x === p.x && last.y === p.y) return;
      if (last && last.x !== p.x && last.y !== p.y) out.push({ x: p.x, y: last.y });
      out.push(p);
    });
    const res = [];
    out.forEach((p, k) => {
      const a = res[res.length - 1], b = out[k + 1];
      if (a && b && ((a.x === p.x && p.x === b.x) || (a.y === p.y && p.y === b.y))) return;
      res.push(p);
    });
    return res;
  }

  /* 노드 모양의 실제 윤곽에 끝점을 맞춘다(마름모·원·알약은 상자 변에 점이 떠 있기 쉽다) */
  function boundaryPoint(node, pt, vertical, outwardSign) {
    const cx = node.x + node.w / 2;
    const cy = node.y + node.h / 2;
    const hw = node.w / 2;
    const hh = node.h / 2;
    let off;
    let d;
    if (node.shape === "diamond") {
      if (vertical) { off = Math.abs(pt.x - cx); d = hh * (1 - Math.min(1, off / hw)); return { x: pt.x, y: cy + outwardSign * d }; }
      off = Math.abs(pt.y - cy); d = hw * (1 - Math.min(1, off / hh)); return { x: cx + outwardSign * d, y: pt.y };
    }
    if (node.shape === "circle" || node.shape === "start" || node.shape === "end") {
      const rr = hw;
      if (vertical) { off = Math.min(Math.abs(pt.x - cx), rr); return { x: pt.x, y: cy + outwardSign * Math.sqrt(rr * rr - off * off) }; }
      off = Math.min(Math.abs(pt.y - cy), rr); return { x: cx + outwardSign * Math.sqrt(rr * rr - off * off), y: pt.y };
    }
    if (node.shape === "terminal") {
      const R = hh;
      if (vertical) {
        off = Math.abs(pt.x - cx) - (hw - R);
        if (off <= 0) return pt;
        return { x: pt.x, y: cy + outwardSign * Math.sqrt(Math.max(0, R * R - off * off)) };
      }
      off = Math.min(Math.abs(pt.y - cy), R);
      return { x: cx + outwardSign * ((hw - R) + Math.sqrt(R * R - off * off)), y: pt.y };
    }
    return pt;
  }

  function clipEdgeEnds(edge, nodes) {
    const pts = edge.pts.slice();
    if (pts.length < 2) return edge;
    const a = pts[0], b = pts[1], s = nodes[edge.src], t = nodes[edge.dst];
    let vert = a.x === b.x;
    let sign = vert ? (b.y > a.y ? 1 : -1) : (b.x > a.x ? 1 : -1);
    pts[0] = boundaryPoint(s, a, vert, sign);
    const n = pts.length, c = pts[n - 1], d = pts[n - 2];
    vert = c.x === d.x;
    sign = vert ? (d.y > c.y ? 1 : -1) : (d.x > c.x ? 1 : -1);
    pts[n - 1] = boundaryPoint(t, c, vert, sign);
    return { i: edge.i, pts, src: edge.src, dst: edge.dst, elkLabel: edge.elkLabel };
  }

  /* ───────────── 라벨 자리 잡기 ───────────── */
  function rectHit(a, b, m) {
    return a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
  }
  function segRect(p, q) {
    return { x: Math.min(p.x, q.x), y: Math.min(p.y, q.y), w: Math.abs(p.x - q.x), h: Math.abs(p.y - q.y) };
  }
  function segsOf(pts) {
    const out = [];
    for (let i = 0; i + 1 < pts.length; i++) {
      const p = pts[i], q = pts[i + 1];
      out.push({ p, q, horiz: p.y === q.y, len: Math.abs(p.x - q.x) + Math.abs(p.y - q.y) });
    }
    return out;
  }

  /* 가장 긴 직선 구간부터, 가로면 위·아래, 세로면 오른쪽·왼쪽에 선과 8px 띄워 놓는다.
     노드·다른 선·다른 라벨과 겹치면 구간을 따라 밀어 보고, 그래도 안 되면 다음 구간으로 간다 */
  function placeLabels(G, extraObstacles) {
    const warnings = [];
    const obstacles = G.nodes.map(n => ({
      x: n.x,
      y: n.y,
      w: n.w,
      h: n.h
    }))
      .concat(extraObstacles || []);
    const allSegs = [];
    G.edges.forEach(e => { segsOf(e.pts).forEach(s => { allSegs.push(segRect(s.p, s.q)); }); });
    const placed = [];
    const out = G.edges.map(e => {
      const lb = G.labels[e.i];
      if (!lb) return null;
      const segs = segsOf(e.pts).sort((a, b) => b.len - a.len);
      const margins = [4, 2, 0];
      let mi;
      let si;
      let k;
      let sd;
      let cand;
      function free(r, margin) {
        let j;
        for (j = 0; j < obstacles.length; j++) if (rectHit(r, obstacles[j], margin)) return false;
        for (j = 0; j < placed.length; j++) if (rectHit(r, placed[j], margin)) return false;
        for (j = 0; j < allSegs.length; j++) if (rectHit(r, allSegs[j], margin)) return false;
        return true;
      }
      /* 1차: 라벨이 구간 안에 들어가게. 2차(짧은 구간·자기 연결): 구간 가운데 기준으로 양끝을 넘어도 겹침만 없으면 */
      for (let relax = 0; relax < 2; relax++) {
        for (mi = 0; mi < margins.length; mi++) {
          for (si = 0; si < segs.length; si++) {
            const s = segs[si];
            const lenNeeded = (s.horiz ? lb.w : lb.h);
            if (!relax && s.len < lenNeeded + 8) continue;
            const lo = s.horiz ? Math.min(s.p.x, s.q.x) : Math.min(s.p.y, s.q.y);
            const hi = lo + s.len;
            const mid = lo + s.len / 2;
            const shifts = [0];
            for (k = 4; k <= s.len / 2; k += 4) { shifts.push(k); shifts.push(-k); }
            for (k = 0; k < shifts.length; k++) {
              const c = mid + shifts[k];
              const start = rd4(c - lenNeeded / 2);
              if (!relax && (start < lo + 4 || start + lenNeeded > hi - 4)) continue;
              const sidesTry = s.horiz ? [-1, 1] : [1, -1];
              for (sd = 0; sd < 2; sd++) {
                const side = sidesTry[sd];
                if (s.horiz) {
                  cand = { x: start, y: side < 0 ? s.p.y - LABEL_GAP - lb.h : s.p.y + LABEL_GAP, w: lb.w, h: lb.h };
                } else {
                  cand = { x: side > 0 ? s.p.x + LABEL_GAP : s.p.x - LABEL_GAP - lb.w, y: start, w: lb.w, h: lb.h };
                }
                if (free(cand, margins[mi])) {
                  placed.push(cand);
                  return { box: cand, lb };
                }
              }
            }
          }
        }
      }
      /* 자리가 없다 — 가장 긴 구간 가운데에 놓고 경고한다(라벨이 선에 닿을 수 있다) */
      const s0 = segs[0];
      const mx = (s0.p.x + s0.q.x) / 2, my = (s0.p.y + s0.q.y) / 2;
      cand = { x: rd4(mx - lb.w / 2), y: rd4(my - lb.h / 2), w: lb.w, h: lb.h };
      placed.push(cand);
      warnings.push(`라벨 자리 없음: ${lb.text}`);
      return { box: cand, lb, forced: true };
    });
    return { placed: out, warnings };
  }

  /* ───────────── SVG 만들기 ───────────── */
  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    if (attrs) Object.keys(attrs).forEach(k => { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }
  function f(n) { return String(Math.round(n * 10) / 10); }

  /* 꺾인 점들을 반지름 8 둥근 직각 경로로 */
  function roundedPath(pts, r) {
    let d = `M${f(pts[0].x)},${f(pts[0].y)}`;
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i], a = pts[i - 1];
      if (i === pts.length - 1) {
        d += (p.x === a.x ? ` V${f(p.y)}` : ` H${f(p.x)}`);
        break;
      }
      const b = pts[i + 1];
      const d1 = { x: Math.sign(p.x - a.x), y: Math.sign(p.y - a.y) };
      const d2 = { x: Math.sign(b.x - p.x), y: Math.sign(b.y - p.y) };
      const l1 = Math.abs(p.x - a.x) + Math.abs(p.y - a.y), l2 = Math.abs(b.x - p.x) + Math.abs(b.y - p.y);
      const rr = Math.min(r, l1 / 2, l2 / 2);
      const sx = p.x - d1.x * rr, sy = p.y - d1.y * rr, ex = p.x + d2.x * rr, ey = p.y + d2.y * rr;
      d += `${p.x === a.x ? ` V${f(sy)}` : ` H${f(sx)}`} Q${f(p.x)},${f(p.y)} ${f(ex)},${f(ey)}`;
    }
    return d;
  }

  function markers(pfx) {
    const defs = el("defs");
    function head(id, cls) {
      const mk = el("marker", { id: pfx + id, markerUnits: "userSpaceOnUse", markerWidth: "10", markerHeight: "8", refX: "9", refY: "4", orient: "auto" });
      mk.appendChild(el("polygon", { "class": cls, points: "0 0, 10 4, 0 8" }));
      defs.appendChild(mk);
    }
    head("arrow", "cherrie-diagram__head");
    head("arrow-focal", "cherrie-diagram__head cherrie-diagram__head--focal");
    const open = el("marker", { id: `${pfx}open`, markerUnits: "userSpaceOnUse", markerWidth: "10", markerHeight: "8", refX: "9", refY: "4", orient: "auto" });
    open.appendChild(el("polyline", { "class": "cherrie-diagram__edge", points: "0 0, 9 4, 0 8" }));
    defs.appendChild(open);
    const cross = el("marker", { id: `${pfx}cross`, markerUnits: "userSpaceOnUse", markerWidth: "10", markerHeight: "10", refX: "5", refY: "5", orient: "auto" });
    cross.appendChild(el("path", { "class": "cherrie-diagram__edge", d: "M1,1 L9,9 M9,1 L1,9" }));
    defs.appendChild(cross);
    return defs;
  }

  function nameText(lines, cx, cy) {
    const t = el("text", { "class": "cherrie-diagram__name", "text-anchor": "middle", x: f(cx), y: f(cy - (lines.length - 1) * LINE_H / 2 + 4.5) });
    if (lines.length === 1) { t.textContent = lines[0]; return t; }
    lines.forEach((l, i) => {
      const ts = el("tspan", { x: f(cx) }, l);
      if (i) ts.setAttribute("dy", String(LINE_H));
      t.appendChild(ts);
    });
    return t;
  }

  function drawNode(g, n) {
    const cx = n.x + n.w / 2;
    const cy = n.y + n.h / 2;
    let mod = "";
    if (n.shape === "store") mod += " cherrie-diagram__node--store";
    if (n.focal) mod += " cherrie-diagram__node--focal";
    const cls = `cherrie-diagram__node${mod}`;
    if (n.shape === "start") {
      g.appendChild(el("circle", { "class": "cherrie-diagram__dot", cx: f(cx), cy: f(cy), r: "6" }));
      return;
    }
    if (n.shape === "end") {
      g.appendChild(el("circle", { "class": "cherrie-diagram__node-mask", cx: f(cx), cy: f(cy), r: "8" }));
      g.appendChild(el("circle", { "class": `cherrie-diagram__dot-ring${n.focal ? " cherrie-diagram__dot-ring--focal" : ""}`, cx: f(cx), cy: f(cy), r: "8" }));
      g.appendChild(el("circle", { "class": `cherrie-diagram__dot${n.focal ? " cherrie-diagram__dot--focal" : ""}`, cx: f(cx), cy: f(cy), r: "5" }));
      return;
    }
    if (n.shape === "diamond") {
      const pts = [[cx, n.y], [n.x + n.w, cy], [cx, n.y + n.h], [n.x, cy]].map(p => `${f(p[0])},${f(p[1])}`).join(" ");
      g.appendChild(el("polygon", { "class": "cherrie-diagram__node-mask", points: pts }));
      g.appendChild(el("polygon", { "class": cls, points: pts }));
    } else if (n.shape === "circle") {
      g.appendChild(el("circle", { "class": "cherrie-diagram__node-mask", cx: f(cx), cy: f(cy), r: f(n.w / 2) }));
      g.appendChild(el("circle", { "class": cls, cx: f(cx), cy: f(cy), r: f(n.w / 2) }));
    } else {
      const rx = n.shape === "terminal" ? n.h / 2 : 6;
      const a = { x: f(n.x), y: f(n.y), width: f(n.w), height: f(n.h), rx: f(rx) };
      g.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node-mask" }, a)));
      g.appendChild(el("rect", Object.assign({ "class": cls }, a)));
    }
    g.appendChild(nameText(n.lines, cx, cy));
  }

  function drawLabel(g, box, lb, focal) {
    g.appendChild(el("rect", { "class": "cherrie-diagram__label-mask", x: f(box.x), y: f(box.y), width: f(box.w), height: f(box.h), rx: "2" }));
    const cls = `cherrie-diagram__label${lb.ko ? " cherrie-diagram__label--ko" : ""}${focal ? " cherrie-diagram__label--focal" : ""}`;
    g.appendChild(el("text", { "class": cls, x: f(box.x + box.w / 2), y: f(box.y + lb.dy), "text-anchor": "middle" }, lb.text));
  }

  function edgeClass(e) {
    return `cherrie-diagram__edge${e.style === "thick" ? " cherrie-diagram__edge--focal" : ""}${e.style === "dotted" ? " cherrie-diagram__edge--async" : ""}`;
  }

  /* 모든 좌표를 4px 격자 여백 안으로 옮기고 viewBox 를 정한다 */
  function bounds(parts) {
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    parts.forEach(r => {
      minX = Math.min(minX, r.x); minY = Math.min(minY, r.y);
      maxX = Math.max(maxX, r.x + r.w); maxY = Math.max(maxY, r.y + r.h);
    });
    return { minX, minY, maxX, maxY };
  }

  function buildGraphSvg(m, G, pfx) {
    const clipped = G.edges.map(e => clipEdgeEnds(e, G.nodes));
    G = { nodes: G.nodes, zones: G.zones, edges: clipped, labels: G.labels, sides: G.sides };
    const zoneLabelRects = G.zones.map(z => {
      const w = up4(textW(oneLine(z.lines), 12));
      return { x: z.x + 16, y: z.y + 8, w, h: 20 };
    });
    /* 영역의 점선 테두리도 라벨이 걸치면 안 되는 선이다 */
    const zoneBorders = [];
    G.zones.forEach(z => {
      zoneBorders.push({ x: z.x, y: z.y, w: z.w, h: 0 }, { x: z.x, y: z.y + z.h, w: z.w, h: 0 },
        { x: z.x, y: z.y, w: 0, h: z.h }, { x: z.x + z.w, y: z.y, w: 0, h: z.h });
    });
    const lp = placeLabels(G, zoneLabelRects.concat(zoneBorders));

    const parts = [];
    G.nodes.forEach(n => { parts.push({ x: n.x, y: n.y, w: n.w, h: n.h }); });
    G.zones.forEach(z => { parts.push({ x: z.x, y: z.y, w: z.w, h: z.h }); });
    G.edges.forEach(e => { e.pts.forEach(p => { parts.push({ x: p.x, y: p.y, w: 0, h: 0 }); }); });
    lp.placed.forEach(p => { if (p) parts.push(p.box); });
    const b = bounds(parts);
    const dx = MARGIN - Math.floor(b.minX / 4) * 4, dy = MARGIN - Math.floor(b.minY / 4) * 4;
    const W = up4(b.maxX + dx + MARGIN), H = up4(b.maxY + dy + MARGIN);

    function mv(r) { return Object.assign({}, r, { x: r.x + dx, y: r.y + dy }); }
    const nodes = G.nodes.map(mv), zones = G.zones.map(mv);
    const edges = G.edges.map(e => Object.assign({}, e, { pts: e.pts.map(p => ({
      x: p.x + dx,
      y: p.y + dy
    })) }));
    const labels = lp.placed.map(p => p ? { box: mv(p.box), lb: p.lb, forced: p.forced } : null);

    const svg = el("svg", { "class": "cherrie-diagram__svg", style: `--_w:${W}px`, viewBox: `0 0 ${W} ${H}` });
    svg.appendChild(markers(pfx));
    zones.forEach(z => {
      svg.appendChild(el("rect", { "class": "cherrie-diagram__zone", x: f(z.x), y: f(z.y), width: f(z.w), height: f(z.h), rx: "8" }));
      svg.appendChild(el("text", { "class": "cherrie-diagram__zone-label", x: f(z.x + 16), y: f(z.y + 24) }, oneLine(z.lines)));
    });
    edges.forEach(e => {
      const me = m.edges[e.i], focal = me.style === "thick";
      const attrs = { "class": edgeClass(me), d: roundedPath(e.pts, 8) };
      if (me.arrow) attrs["marker-end"] = `url(#${pfx}${focal ? "arrow-focal" : "arrow"})`;
      svg.appendChild(el("path", attrs));
      const L = labels[e.i];
      if (L) drawLabel(svg, L.box, L.lb, focal);
    });
    nodes.forEach(n => { drawNode(svg, n); });

    return {
      svg, W, H, warnings: lp.warnings,
      geom: { nodes, zones, edges, labels }
    };
  }

  /* ───────────── 시퀀스 배치·그리기 ───────────── */
  function buildSeqSvg(m, pfx) {
    const P = m.parts.map(p => {
      const lines = wrapLines(p.lines, 200, NAME_SIZE);
      let tw = 0;
      lines.forEach(l => { tw = Math.max(tw, textW(l, NAME_SIZE)); });
      return { id: p.id, actor: p.actor, lines, w: Math.max(96, up4(tw + 32)), h: Math.max(40, up4(lines.length * LINE_H + 20)) };
    });
    const pi = {};
    P.forEach((p, i) => { pi[p.id] = i; });
    const boxH = Math.max.apply(null, P.map(p => p.h));

    /* 생명선 간격: 이웃 상자 폭 + 여백, 메시지·메모 라벨이 들어갈 만큼 */
    const gap = [];
    for (let k = 0; k + 1 < P.length; k++) gap.push(up4((P[k].w + P[k + 1].w) / 2 + 24));
    function need(i, j, w) {
      if (i > j) { const t = i; i = j; j = t; }
      let cur = 0;
      const n = j - i;
      let q;
      for (q = i; q < j; q++) cur += gap[q];
      if (cur >= w || n === 0) return;
      const add = up4((w - cur) / n);
      for (q = i; q < j; q++) gap[q] += add;
    }
    const lbl = {};
    m.items.forEach((it, idx) => {
      if (it.t === "msg") {
        const lb = it.text ? labelBox([it.text]) : null;
        lbl[idx] = lb;
        const a = pi[it.from], b = pi[it.to];
        if (a === b) { if (lb && a + 1 < P.length) need(a, a + 1, 36 + lb.w + 16); }
        else if (lb) need(a, b, lb.w + 32);
      } else if (it.t === "note") {
        const lines = it.lines.map(l => l);
        let tw = 0; lines.forEach(l => { tw = Math.max(tw, textW(l, 12)); });
        it.w = Math.max(96, up4(tw + 24)); it.h = up4(lines.length * 16 + 16);
        if (it.pos === "over" && it.ids.length === 2) need(pi[it.ids[0]], pi[it.ids[1]], it.w - 32);
      }
    });

    const cx = [24 + P[0].w / 2];
    for (let k = 1; k < P.length; k++) cx.push(cx[k - 1] + gap[k - 1]);

    /* 가로 범위(왼쪽 메모·오른쪽 자기 호출·틀이 상자 밖으로 나가는 만큼) */
    let left = cx[0] - P[0].w / 2, right = cx[P.length - 1] + P[P.length - 1].w / 2;

    /* 세로 배치 */
    let y = MARGIN + boxH + 28;
    const rows = [], frames = [], fstack = [], acts = [], openAct = {};
    let lastMsgY = null;
    function pushAct(id, y0, y1, depth) { acts.push({ i: pi[id], y0, y1, depth }); }
    m.items.forEach((it, idx) => {
      if (it.t === "msg") {
        const a = pi[it.from], b = pi[it.to], lb = lbl[idx];
        fstack.forEach(fr => { fr.ids.push(a, b); });
        if (a === b) {
          const ly = y + 16;
          rows.push({ it, idx, y: ly, self: true, lb });
          lastMsgY = ly; y = ly + 24 + 28;
          if (lb) right = Math.max(right, cx[a] + 36 + lb.w);
          else right = Math.max(right, cx[a] + 28);
        } else {
          const ly2 = y + 28;
          rows.push({ it, idx, y: ly2, lb });
          lastMsgY = ly2; y = ly2 + 20;
        }
        const r = rows[rows.length - 1];
        if (it.plus) { openAct[it.to] = (openAct[it.to] || []).concat([r.y]); }
        if (it.minus) {
          const st = openAct[it.from];
          if (st && st.length) { const y0 = st[st.length - 1]; openAct[it.from] = st.slice(0, -1); pushAct(it.from, y0, r.y, st.length - 1); }
        }
      } else if (it.t === "act") {
        const ref = lastMsgY == null ? y : lastMsgY;
        if (it.on) openAct[it.id] = (openAct[it.id] || []).concat([ref]);
        else {
          const st2 = openAct[it.id];
          if (st2 && st2.length) { const yy = st2[st2.length - 1]; openAct[it.id] = st2.slice(0, -1); pushAct(it.id, yy, ref, st2.length - 1); }
        }
      } else if (it.t === "note") {
        const ids = it.ids.map(id => pi[id]);
        fstack.forEach(fr => { ids.forEach(q => { fr.ids.push(q); }); });
        let nx, nw = it.w;
        if (it.pos === "over") {
          if (ids.length === 2) { const x1 = cx[Math.min(ids[0], ids[1])] - 16, x2 = cx[Math.max(ids[0], ids[1])] + 16; nx = x1; nw = Math.max(nw, x2 - x1); }
          else nx = cx[ids[0]] - nw / 2;
        } else if (it.pos === "right") nx = cx[ids[0]] + 12;
        else nx = cx[ids[0]] - 12 - nw;
        nx = rd4(nx);
        rows.push({ it, idx, y, nx, nw });
        left = Math.min(left, nx); right = Math.max(right, nx + nw);
        y += it.h + 16;
      } else if (it.t === "fs") {
        const fr = { op: it.op, text: it.text, y0: y, divs: [], depth: fstack.length, ids: [], below: 0 };
        fstack.push(fr); frames.push(fr);
        rows.push({ it, idx, y, frame: fr });
        y += 28;
      } else if (it.t === "fe") {
        const fr2 = fstack[fstack.length - 1];
        y += 4;
        const dv = { y, text: it.text };
        fr2.divs.push(dv);
        rows.push({ it, idx, y, frame: fr2, div: dv });
        y += 24;
      } else if (it.t === "ff") {
        const fr3 = fstack.pop();
        fr3.y1 = y;
        if (fstack.length) fstack[fstack.length - 1].below = Math.max(fstack[fstack.length - 1].below, fr3.below + 1);
        y += 16;
      }
    });
    /* 닫히지 않은 활성 막대는 마지막 메시지까지 */
    Object.keys(openAct).forEach(id => {
      openAct[id].forEach((y0, depth) => { pushAct(id, y0, lastMsgY, depth); });
    });
    const endY = y;

    frames.forEach(fr => {
      const lo = fr.ids.length ? Math.min.apply(null, fr.ids) : 0, hi = fr.ids.length ? Math.max.apply(null, fr.ids) : P.length - 1;
      const pad = 28 + 8 * fr.below;
      fr.x0 = rd4(cx[lo] - pad); fr.x1 = rd4(cx[hi] + pad);
      m.items.forEach((it, idx) => {
        if (it.t === "msg" && pi[it.from] === pi[it.to] && pi[it.from] === hi && lbl[idx]) fr.x1 = Math.max(fr.x1, rd4(cx[hi] + 36 + lbl[idx].w + 12 + 8 * fr.below));
      });
      const headW = tagW(fr.op) + 8 + (fr.text ? textW(`[${fr.text}]`, 12) : 0) + 16;
      fr.x1 = Math.max(fr.x1, fr.x0 + up4(headW));
      left = Math.min(left, fr.x0); right = Math.max(right, fr.x1);
    });
    /* 메모가 틀 가장자리를 넘으면 틀을 맞춘다 */
    rows.forEach(r => {
      if (r.it.t !== "note") return;
      frames.forEach(fr => {
        if (r.y >= fr.y0 && r.y <= fr.y1) {
          fr.x0 = Math.min(fr.x0, r.nx - 12 - 8 * fr.below); fr.x1 = Math.max(fr.x1, r.nx + r.nw + 12 + 8 * fr.below);
        }
      });
    });
    frames.forEach(fr => { fr.x0 = rd4(fr.x0); fr.x1 = rd4(fr.x1); left = Math.min(left, fr.x0); right = Math.max(right, fr.x1); });

    const dx = MARGIN - Math.floor(left / 4) * 4;
    const W = up4(right + dx + MARGIN), H = up4(endY + 8 + MARGIN);
    function X(v) { return v + dx; }

    const svg = el("svg", { "class": "cherrie-diagram__svg", style: `--_w:${W}px`, viewBox: `0 0 ${W} ${H}` });
    svg.appendChild(markers(pfx));

    /* 생명선 → 틀 → 활성 막대 → 메시지 → 상자 → 메모 → 틀 머리 */
    const lifeTop = MARGIN + boxH, lifeBot = endY - 12;
    P.forEach((p, i) => {
      svg.appendChild(el("line", { "class": "cherrie-diagram__lifeline", x1: f(X(cx[i])), y1: f(lifeTop), x2: f(X(cx[i])), y2: f(lifeBot) }));
    });
    frames.forEach(fr => {
      svg.appendChild(el("rect", { "class": "cherrie-diagram__frame", x: f(X(fr.x0)), y: f(fr.y0), width: f(fr.x1 - fr.x0), height: f(fr.y1 - fr.y0), rx: "4" }));
      fr.divs.forEach(dv => {
        svg.appendChild(el("line", { "class": "cherrie-diagram__frame", x1: f(X(fr.x0)), y1: f(dv.y), x2: f(X(fr.x1)), y2: f(dv.y) }));
      });
    });
    acts.forEach(a => {
      const ax = X(cx[a.i]) - 4 + 4 * a.depth;
      svg.appendChild(el("rect", { "class": "cherrie-diagram__node cherrie-diagram__node--store", x: f(ax), y: f(a.y0 - 8), width: "8", height: f(Math.max(16, a.y1 - a.y0 + 16)), rx: "0" }));
    });
    function barEdge(i, yv, towardRight) {
      let n = 0;
      acts.forEach(a => { if (a.i === i && yv >= a.y0 - 8 && yv <= a.y1 + 8) n = Math.max(n, a.depth + 1); });
      if (!n) return X(cx[i]);
      return towardRight ? X(cx[i]) + 4 + 4 * (n - 1) : X(cx[i]) - 4;
    }
    rows.forEach(r => {
      if (r.it.t !== "msg") return;
      const it = r.it, a = pi[it.from], b = pi[it.to];
      const cls = `cherrie-diagram__edge${it.dotted ? " cherrie-diagram__edge--async" : ""}`;
      const mk = it.head === "filled" ? "arrow" : (it.head === "open" ? "open" : (it.head === "cross" ? "cross" : ""));
      let attrs;
      if (a === b) {
        const x0 = barEdge(a, r.y, true), yy = r.y;
        attrs = { "class": cls, d: `M${f(x0)},${f(yy)} H${f(x0 + 20)} Q${f(x0 + 28)},${f(yy)} ${f(x0 + 28)},${f(yy + 8)} V${f(yy + 16)} Q${f(x0 + 28)},${f(yy + 24)} ${f(x0 + 20)},${f(yy + 24)} H${f(x0 + 4)}` };
        if (mk) attrs["marker-end"] = `url(#${pfx}${mk})`;
        svg.appendChild(el("path", attrs));
        if (r.lb) drawLabel(svg, { x: x0 + 36, y: yy + 12 - r.lb.h / 2, w: r.lb.w, h: r.lb.h }, r.lb, false);
        return;
      }
      const rightward = b > a;
      const xs = barEdge(a, r.y, rightward), xe = barEdge(b, r.y, !rightward);
      attrs = { "class": cls, d: `M${f(xs)},${f(r.y)} H${f(xe)}` };
      if (mk) attrs["marker-end"] = `url(#${pfx}${mk})`;
      svg.appendChild(el("path", attrs));
      if (r.lb) {
        const mx = rd4((xs + xe) / 2 - r.lb.w / 2);
        drawLabel(svg, { x: mx, y: r.y - LABEL_GAP - r.lb.h, w: r.lb.w, h: r.lb.h }, r.lb, false);
      }
    });
    P.forEach((p, i) => {
      const n = { shape: "rect", x: X(cx[i]) - p.w / 2, y: MARGIN, w: p.w, h: boxH, lines: p.lines, focal: false };
      const cls = `cherrie-diagram__node${p.actor ? " cherrie-diagram__node--external" : ""}`;
      const a = { x: f(n.x), y: f(n.y), width: f(n.w), height: f(n.h), rx: "6" };
      svg.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node-mask" }, a)));
      svg.appendChild(el("rect", Object.assign({ "class": cls }, a)));
      svg.appendChild(nameText(p.lines, X(cx[i]), n.y + n.h / 2));
    });
    rows.forEach(r => {
      const it = r.it;
      if (it.t === "note") {
        const a = { x: f(X(r.nx)), y: f(r.y), width: f(r.nw), height: f(it.h), rx: "4" };
        svg.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node-mask" }, a)));
        svg.appendChild(el("rect", Object.assign({ "class": "cherrie-diagram__node cherrie-diagram__node--store cherrie-diagram__node--external" }, a)));
        const t = el("text", { "class": "cherrie-diagram__note-text", "text-anchor": "middle", x: f(X(r.nx) + r.nw / 2), y: f(r.y + 8 + 12) });
        if (it.lines.length === 1) t.textContent = it.lines[0];
        else it.lines.forEach((l, i2) => { const ts = el("tspan", { x: f(X(r.nx) + r.nw / 2) }, l); if (i2) ts.setAttribute("dy", "16"); t.appendChild(ts); });
        svg.appendChild(t);
      } else if (it.t === "fs") {
        const fr = r.frame, tw = tagW(fr.op);
        svg.appendChild(el("rect", { "class": "cherrie-diagram__node-mask", x: f(X(fr.x0) + 8), y: f(fr.y0 + 4), width: String(tw), height: "16", rx: "2" }));
        svg.appendChild(el("rect", { "class": "cherrie-diagram__tag", x: f(X(fr.x0) + 8), y: f(fr.y0 + 4), width: String(tw), height: "16", rx: "2" }));
        svg.appendChild(el("text", { "class": "cherrie-diagram__tag-text", x: f(X(fr.x0) + 8 + tw / 2), y: f(fr.y0 + 16), "text-anchor": "middle" }, fr.op));
        if (fr.text) svg.appendChild(el("text", { "class": "cherrie-diagram__zone-label", x: f(X(fr.x0) + 8 + tw + 8), y: f(fr.y0 + 16) }, `[${fr.text}]`));
      } else if (it.t === "fe" && r.div) {
        if (r.div.text) svg.appendChild(el("text", { "class": "cherrie-diagram__zone-label", x: f(X(r.frame.x0) + 16), y: f(r.div.y + 16) }, `[${r.div.text}]`));
      }
    });

    return { svg, W, H, warnings: [], geom: null };
  }

  /* ───────────── 이름·설명·그림 조립 ───────────── */
  const KIND_NAME = { flow: "흐름도", state: "상태도", seq: "시퀀스 다이어그램" };

  function labelList(m) {
    const items = m.kind === "seq" ? m.parts.map(p => oneLine(p.lines))
      : m.nodes.filter(n => n.shape !== "start" && n.shape !== "end").map(n => oneLine(n.lines));
    return items;
  }
  function autoTitle(m) {
    const names = labelList(m);
    let s = names.slice(0, 3).join(", ");
    if (names.length > 3) s += ` 외 ${names.length - 3}개`;
    return `${KIND_NAME[m.kind]}: ${s}`;
  }
  function autoDesc(m) {
    if (m.kind === "seq") {
      const msgs = m.items.filter(it => it.t === "msg");
      return `참여자 ${m.parts.length}명이 주고받는 메시지 ${msgs.length}개를 위에서 아래로 시간 순서대로 그린 그림.`;
    }
    const name = id => { const n = m.byId[id]; return n.shape === "start" ? "시작" : (n.shape === "end" ? "끝" : oneLine(n.lines)); };
    const pairs = m.edges.slice(0, 6).map(e => `${name(e.from)}에서 ${Cherrie.format.particle(name(e.to), "으로/로")}`);
    return `노드 ${m.nodes.length}개와 연결 ${m.edges.length}개. ${pairs.join(", ")}${m.edges.length > 6 ? " 등으로 이어진다." : " 이어진다."}`;
  }

  function sizeOf(m) {
    return m.kind === "seq"
      ? { nodes: m.parts.length, edges: m.items.filter(it => it.t === "msg").length }
      : { nodes: m.nodes.length, edges: m.edges.length };
  }

  function assemble(m, built, opts, pfx) {
    const title = m.accTitle || opts.title || autoTitle(m);
    const desc = m.accDescr || autoDesc(m);
    const caption = opts.caption != null && opts.caption !== "" ? opts.caption : m.accDescr;
    const svg = built.svg;
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-labelledby", `${pfx}title ${pfx}desc`);
    svg.insertBefore(el("desc", { id: `${pfx}desc` }, desc), svg.firstChild);
    svg.insertBefore(el("title", { id: `${pfx}title` }, title), svg.firstChild);

    const fig = document.createElement("figure");
    fig.className = "cherrie-diagram cherrie-diagram--rendered";
    fig.setAttribute("data-renderer", "armatura");
    fig.setAttribute("data-kind", m.kind);
    const scroll = document.createElement("div");
    scroll.className = "cherrie-diagram__scroll";
    scroll.setAttribute("role", "region");
    scroll.tabIndex = 0;
    scroll.appendChild(svg);
    fig.appendChild(scroll);
    if (caption) {
      const cap = document.createElement("figcaption");
      cap.className = "cherrie-diagram__caption"; cap.id = `${pfx}cap`; cap.textContent = caption;
      scroll.setAttribute("aria-labelledby", `${pfx}cap`);
      fig.appendChild(cap);
    } else scroll.setAttribute("aria-label", title);
    const sz = sizeOf(m);
    const over = sz.nodes > MAX_NODES || sz.edges > MAX_EDGES;
    if (over) {
      const note = document.createElement("p");
      note.className = "cherrie-text cherrie-text--caption cherrie-text--subtle cherrie-diagram__budget";
      note.textContent = "노드가 많습니다 — 개요와 세부로 나눠 그리기를 권합니다";
      fig.appendChild(note);
    }
    fig.__armaturaDiagram = {
      kind: m.kind, nodes: sz.nodes, edges: sz.edges, overBudget: over, ignored: m.ignored.slice(),
      warnings: built.warnings, width: built.W, height: built.H, geom: built.geom, title
    };
    return fig;
  }

  function slugOf(opts) {
    const s = opts && opts.slug ? String(opts.slug).replace(/[^A-Za-z0-9_-]/g, "-") : "";
    return `dgr-${s || ++uid}-`;
  }

  /* 원문 → <figure class="cherrie-diagram">. 지원 밖이거나 그리지 못하면 null */
  function fromMermaid(source, opts) {
    opts ??= {};
    const m = parse(source);
    if (!m) return Promise.resolve(null);
    const pfx = slugOf(opts);
    try {
      if (m.kind === "seq") return Promise.resolve(assemble(m, buildSeqSvg(m, pfx), opts, pfx));
    } catch (e) { lastReason = String(e && e.message || e); return Promise.resolve(null); }
    return loadElk().then(elk => layoutGraph(m, elk)).then(G => assemble(m, buildGraphSvg(m, G, pfx), opts, pfx)).catch(e => {
      lastReason = String(e && e.message || e);
      return null;
    });
  }

  function supports(source) { return !!parse(source); }

  Cherrie.diagram = {
    fromMermaid,
    supports,
    /* 시험용: 파서와 마지막 실패 이유 */
    _parse: parse,
    _reason() { return lastReason; },
    _layoutGraph: layoutGraph,
    _buildGraphSvg: buildGraphSvg,
    _setElk(e) { elkInstance = e; }
  };
})();

/* ── dialog.js ── */
/* Dialog — <dialog class="cherrie-overlay"> 를 모달로 연다. 바깥 비활성·포커스 가두기·연 요소로 복귀·Esc 는 브라우저가 한다.
   여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close, 막을 누르면 닫힌다. */
(() => {
  /* 서랍 여부는 클래스가 아니라 data-cherrie="drawer" 로 가른다(drawer.js 와 같은 기준) */
  function isDrawerEl(el) { return /(^|\s)drawer(\s|$)/.test(el.getAttribute("data-cherrie") || ""); }

  function isDialog(el) {
    return !!el && el.tagName === "DIALOG" && el.classList.contains("cherrie-overlay") && !isDrawerEl(el);
  }

  function panelOf(dlg) { return dlg.querySelector(".cherrie-dialog") || dlg; }

  /* 첫 초점: data-autofocus·autofocus → (위험 확인이면) 바닥의 안전한 단추 → 본문 첫 조작부 → 바닥 첫 조작부 → 대화상자 자체.
     머리의 닫기(X)는 건너뛴다. 브라우저는 첫 조작부(대개 닫기 X)로 보내므로 열고 나서 다시 옮긴다.
     위험 확인 = role="alertdialog" 인 대화상자. 첫 초점 = data-autofocus → 취소 단추(data-cherrie-part="cancel") → 대화상자 자체.
     취소 단추가 없으면 어떤 단추에도 초점을 주지 않는다. 클래스는 읽지 않는다 */
  function firstFocus(dlg) {
    const panel = panelOf(dlg);
    const marked = panel.querySelector("[data-autofocus],[autofocus]");
    if (marked) return marked;
    const usable = el => !el.disabled && el.type !== "hidden" && !el.closest("[hidden]") && !el.matches(".cherrie-dialog__close");
    const pick = (root, sel) => root ? [...root.querySelectorAll(sel)].find(usable) : null;
    const foot = panel.querySelector(".cherrie-dialog__foot");
    const risky = dlg.getAttribute("role") === "alertdialog" || panel.getAttribute("role") === "alertdialog";
    if (risky) {
      const cancel = pick(panel, '[data-cherrie-part="cancel"]');
      if (cancel) return cancel;
      const box = dlg.getAttribute("role") === "alertdialog" ? dlg : panel;
      if (box !== dlg && !box.hasAttribute("tabindex")) box.setAttribute("tabindex", "-1");
      return box;
    }
    const found = pick(panel.querySelector(".cherrie-dialog__body"), Cherrie.focus.selector) ||
      pick(foot, Cherrie.focus.selector) || pick(panel, Cherrie.focus.selector);
    if (found) return found;
    if (panel !== dlg && !panel.hasAttribute("tabindex")) panel.setAttribute("tabindex", "-1");
    return panel;
  }

  function open(idOrEl) {
    const dlg = Cherrie.byId(idOrEl);
    if (!isDialog(dlg) || !Cherrie.modal.open(dlg)) return;
    firstFocus(dlg).focus();
    dlg.dispatchEvent(new CustomEvent("cherrie-dialog:open", { bubbles: true })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ dlg.dispatchEvent(new CustomEvent("cherrie-dialog-open", { bubbles: true }));
  }

  function close(idOrEl) {
    Cherrie.modal.close(Cherrie.byId(idOrEl));
  }

  document.addEventListener("click", e => {
    const t = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!t) return;
    const dlg = document.getElementById(t.getAttribute("data-cherrie-open"));
    if (isDialog(dlg)) { e.preventDefault(); open(dlg); }
  });

  /* 대화상자·서랍을 여는 단추는 눌렀을 때 대화상자가 열린다는 것을 화면 낭독기에 알린다 */
  Cherrie.register("overlay-opener", btn => {
    if (!btn.hasAttribute("aria-haspopup")) btn.setAttribute("aria-haspopup", "dialog");
  }, { selector: "[data-cherrie-open]" });

  Cherrie.register("dialog", dlg => {
    if (!isDialog(dlg)) return null;
    const unbind = Cherrie.modal.bind(dlg, () => close(dlg));
    const onClick = e => {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && c.closest("dialog") === dlg) close(dlg);
    };
    const onClose = () => {
      dlg.dispatchEvent(new CustomEvent("cherrie-dialog:close", { bubbles: true })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ dlg.dispatchEvent(new CustomEvent("cherrie-dialog-close", { bubbles: true }));
    };
    dlg.addEventListener("click", onClick);
    dlg.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      dlg.removeEventListener("click", onClick);
      dlg.removeEventListener("close", onClose);
    };
  });
  Cherrie.dialog = { open, close };
})();

/* ── drawer.js ── */
/* Drawer — 옆·아래에서 들어오는 패널. Dialog 와 같은 규약:
   여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close, 막·Esc. 바깥 비활성·포커스 가두기와 복귀는 <dialog> 가 한다.
   마크업: <dialog class="cherrie-overlay cherrie-overlay--drawer" id="id" data-cherrie="drawer" aria-labelledby="…"><section class="cherrie-drawer">…</section></dialog>
   세 단까지 쌓인다. 위에 쌓인 단이 열린 동안 아래 단은 브라우저가 비활성으로 둔다. */
(() => {
  const MAX = 3;
  const stack = []; // 열린 서랍, 아래 단부터

  function isDrawer(el) {
    return !!el && el.tagName === "DIALOG" && /(^|\s)drawer(\s|$)/.test(el.getAttribute("data-cherrie") || "");
  }

  function open(idOrEl) {
    const dlg = Cherrie.byId(idOrEl);
    if (!isDrawer(dlg) || stack.includes(dlg) || stack.length >= MAX) return;
    const panel = dlg.querySelector(".cherrie-drawer");
    if (!panel) return;
    const below = stack[stack.length - 1];
    if (below) below.setAttribute("data-under", "true");
    stack.push(dlg);
    depths();
    backLink(dlg, below);
    dlg.setAttribute("data-level", String(stack.length));
    Cherrie.modal.open(dlg);
    /* 첫 초점: data-autofocus·autofocus 가 있으면 그것. 없으면 패널 자체(tabindex=-1)에 두어,
       본문 아래쪽 조작부로 초점이 가며 본문이 스크롤된 채 열리지 않게 한다. 본문은 늘 맨 위에서 시작한다.
       브라우저는 첫 조작부로 초점을 보내므로 열고 나서 다시 옮긴다 */
    const body = panel.querySelector(".cherrie-drawer__body");
    if (body) body.scrollTop = 0;
    const first = panel.querySelector("[data-autofocus],[autofocus]");
    if (!first && !panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    (first || panel).focus({ preventScroll: !first });
    if (body && !first) body.scrollTop = 0;
  }

  /* 쌓인 깊이: 아래 단일수록 왼쪽으로 밀려 가장자리가 보인다(--_depth = 위에 쌓인 단 수) */
  function depths() {
    stack.forEach((o, i) => { o.style.setProperty("--_depth", String(stack.length - 1 - i)); });
  }

  /* 둘째 단부터 머리에 「← 아래 단 제목」을 둔다. 누르면 맨 위 단만 닫힌다 */
  function backLink(dlg, below) {
    const old = dlg.querySelector(".cherrie-drawer__back[data-auto]");
    if (old) old.remove();
    if (!below) return;
    const head = dlg.querySelector(".cherrie-drawer__head");
    const t = below.querySelector(".cherrie-drawer__title");
    if (!head) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "cherrie-drawer__back"; b.setAttribute("data-auto", "");
    b.appendChild(Cherrie.icon("arrow-left"));
    const s = document.createElement("span"); s.textContent = t ? t.textContent.trim() : "이전";
    b.appendChild(s);
    b.setAttribute("aria-label", Cherrie.format.particle(s.textContent, "으로/로") + " 돌아가기");
    b.addEventListener("click", () => close(dlg));
    head.insertBefore(b, head.firstChild);
  }

  /* 쌓임에서 빼고 아래 단을 되살린다. 움직임이 끝나기 전(Esc 두 번 등으로 바로 닫혀도) 한 번만 돈다 */
  function forget(dlg) {
    const i = stack.indexOf(dlg);
    if (i < 0) return;
    stack.splice(i, 1);
    const below = stack[stack.length - 1];
    if (below) below.removeAttribute("data-under");
    depths();
    const bl = dlg.querySelector(".cherrie-drawer__back[data-auto]");
    if (bl) bl.remove();
  }

  function close(idOrEl) {
    const dlg = Cherrie.byId(idOrEl);
    const i = stack.indexOf(dlg);
    if (i < 0) return;
    // 위에 쌓인 서랍이 있으면 먼저 닫는다
    while (stack.length > i + 1) close(stack[stack.length - 1]);
    forget(dlg);
    Cherrie.modal.close(dlg, () => { if (!stack.includes(dlg)) dlg.removeAttribute("data-level"); });
  }

  Cherrie.register("drawer", dlg => {
    if (!isDrawer(dlg)) return null;
    const unbind = Cherrie.modal.bind(dlg, () => close(dlg));
    const onClick = e => {
      const c = e.target.closest && e.target.closest("[data-cherrie-close]");
      if (c && c.closest("dialog") === dlg) close(dlg);
    };
    const onClose = () => forget(dlg);
    dlg.addEventListener("click", onClick);
    dlg.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      dlg.removeEventListener("click", onClick);
      dlg.removeEventListener("close", onClose);
    };
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!btn) return;
    const target = Cherrie.byId(btn.getAttribute("data-cherrie-open"));
    if (isDrawer(target)) { e.preventDefault(); open(target); }
  });

  Cherrie.drawer = { open, close };
})();

/* ── example.js ── */
/* Example — 예시 틀.
   마크업: <figure class="cherrie-example" data-cherrie="example">
             <figcaption class="cherrie-example__bar"><p class="cherrie-example__title">주 단추</p></figcaption>
             <div class="cherrie-example__stage"><div class="cherrie-example__canvas">…예시 마크업…</div></div>
             <template class="cherrie-example__source">…코드로 보일 글자(없으면 캔버스 마크업)…</template></figure>
   막대 오른쪽에 테마(밝음·어두움)와 폭(기본·넓게·390) 분할 선택, 코드 펼치기 단추, 코드 복사 단추를 만든다.
   테마는 캔버스의 data-theme, 폭은 루트의 data-width="full|390"(기본은 속성 없음).
   넓게(full)는 옆 칸이 있는 읽는 쪽 틀(cherrie-page[data-frame="read"]) 안에서 옆 칸(목차)을 쪽 머리 아래 한 줄로 접고, 이 예시 틀만 비워진 옆 칸 자리까지 펴는 보기다(page.css · example.css).
   본문 칸 폭은 그대로라 다른 예시는 움직이지 않고, 누른 예시 틀은 화면에서 같은 높이에 머문다(스크롤을 옮긴 만큼 되돌린다).
   옆 칸이 없는 쪽에서는 이 칸을 두지 않는다. 옆 칸이 이미 접힌 폭(CSS 의 --_full-ok 가 1 이 아님)에서는 칸을 숨겼다가 넓어지면 다시 보인다. data-src 를 주면 캔버스에 그 주소의 iframe 을 넣고
   테마를 주소의 ?theme= 로 넘긴다(components/standalone.js 가 받는다). iframe 은 폭이 실제로 390px 이 되어 @media 규칙도 바뀐다.
   끄기: data-themes="off" · data-widths="off" · data-code="off". 처음 값: data-theme-value="light|dark", data-width-value="wide|full|390"(wide 가 기본),
   data-code="open"(코드를 펼친 채로 시작). 무대 아래 한 줄 설명은 <p class="cherrie-example__note"> 이고, 코드 칸은 그 아래에 놓인다.
   data-theme-value 가 없으면 쪽 테마(html data-theme, 없으면 운영체제 설정)를 따라가다가, 사용자가 막대에서 테마를 고르면 그 값에 머문다.
   바뀌면 cherrie-example:change(detail.theme, detail.width)가 오른다. */
(() => {
  let uid = 0;
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 원문·테마·폭·코드 펼침. 다시 붙으면 이어받는다(캔버스 마크업은 그새 부품이 바꿔 놓았을 수 있다)
  const THEMES = [{ v: "light", label: "밝음" }, { v: "dark", label: "어두움" }];
  /* wide 는 놓인 상자 폭(기본), full 은 놓인 칸 + 비워진 옆 칸 자리(넓게), 390 은 휴대폰 폭이다. 값 wide 는 2026-12-07 전의 「넓게」와 같은 뜻이라 이름을 그대로 둔다 */
  const WIDTHS = [{ v: "wide", label: "기본" }, { v: "full", label: "넓게" }, { v: "390", label: "390" }];

  function attr(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
  /* 공통 들여쓰기를 걷고 앞뒤 빈 줄을 지운다 */
  function dedent(text) {
    const lines = String(text).replace(/\r\n?/g, "\n").replace(/^\s*\n/, "").replace(/\s+$/, "").split("\n");
    const pad = lines.filter(l => l.trim()).reduce((m, l) => Math.min(m, /^[ \t]*/.exec(l)[0].length), Infinity);
    return lines.map(l => l.slice(pad === Infinity ? 0 : pad)).join("\n");
  }
  /* 아이콘 행동은 다른 행동보다 먼저 <i data-icon> 을 svg 로 바꾼다. 캔버스 마크업을 코드로 보일 때는 원래 꼴로 되돌린다 */
  function unicon(html) {
    return html.replace(/<svg\b[^>]*\bdata-icon="([a-z0-9-]+)"[^>]*>[\s\S]*?<\/svg>/g, (m, n) => {
      const w = /\bdata-weight="(bold|fill)"/.exec(m);
      return `<i class="cherrie-icon" data-icon="${n}"${w ? ` data-weight="${w[1]}"` : ""}></i>`;
    });
  }
  function pageTheme() {
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function segmented(name, label, options, value) {
    return `<div class="cherrie-segmented cherrie-segmented--sm" data-cherrie="segmented" role="radiogroup" aria-label="${attr(label)}"><span class="cherrie-segmented__thumb" aria-hidden="true"></span>${options.map(o => `<label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="${name}" value="${o.v}"${o.v === value ? " checked" : ""}><span>${o.label}</span></label>`).join("")}</div>`;
  }

  /* 예시 틀이 놓인 스크롤 상자. 앱 틀 본문처럼 안에서 스크롤하는 상자가 없으면 창이다 */
  function scroller(el) {
    for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if ((o === "auto" || o === "scroll") && p.scrollHeight > p.clientHeight) return p;
    }
    return window;
  }

  function setup(root) {
    const id = `cherrie-example-${++uid}`;
    const title = root.querySelector(".cherrie-example__title");
    const name = (title && title.textContent.trim()) || root.getAttribute("aria-label") || "예시";
    let bar = root.querySelector(":scope > .cherrie-example__bar");
    if (!bar) { bar = document.createElement("figcaption"); bar.className = "cherrie-example__bar"; root.insertBefore(bar, root.firstChild); }
    let stage = root.querySelector(":scope > .cherrie-example__stage");
    if (!stage) { stage = document.createElement("div"); stage.className = "cherrie-example__stage"; bar.insertAdjacentElement("afterend", stage); }
    let canvas = stage.querySelector(":scope > .cherrie-example__canvas");
    if (!canvas) { canvas = document.createElement("div"); canvas.className = "cherrie-example__canvas"; stage.appendChild(canvas); }

    const tpl = root.querySelector(":scope > template.cherrie-example__source");
    const src = root.getAttribute("data-src");
    const was = kept.get(root);
    kept.delete(root);
    /* innerHTML 은 값 없는 속성(data-cherrie-close·disabled)을 ="" 로 적는다. 손으로 쓴 꼴로 되돌린다(태그 안만) */
    const bare = html => html.replace(/<[a-zA-Z][^<>]*>/g, tag => tag.replace(/(\s[a-zA-Z_:][-a-zA-Z0-9_:.]*)=""/g, "$1"));
    const source = was ? was.source : dedent(bare(tpl ? tpl.innerHTML : (src ? "" : unicon(canvas.innerHTML))));
    let frame = null;
    if (src) {
      canvas.textContent = "";
      frame = document.createElement("iframe");
      frame.className = "cherrie-example__frame";
      frame.title = `${name} 예시`;
      frame.loading = "lazy";
      canvas.appendChild(frame);
    }

    const fixed = root.getAttribute("data-theme-value");
    let theme = fixed === "light" || fixed === "dark" ? fixed : pageTheme();
    /* 고정: data-theme-value 를 줬거나 사용자가 막대에서 테마를 골랐다. 그 전까지는 쪽 테마를 따라간다 */
    let pinned = theme === fixed;
    let syncing = false;
    /* 「넓게」는 옆 칸(목차)이 있는 읽는 쪽 틀 안에서만 기본과 다르다(옆 칸을 접고 예시 틀을 그 자리까지 편다). 그 밖에서는 눌러도 바뀌는 것이 없어 칸을 두지 않는다.
       옆 칸이 이미 접힌 폭에서는 아래 syncFull 이 칸을 숨긴다 */
    const readPage = root.closest('.cherrie-page[data-frame="read"]');
    const widths = readPage && readPage.querySelector(":scope > .cherrie-page__aside:not([hidden])") ? WIDTHS : WIDTHS.filter(w => w.v !== "full");
    const allowed = v => widths.some(w => w.v === v);
    let width = allowed(root.getAttribute("data-width-value")) ? root.getAttribute("data-width-value") : "wide";
    if (was) { pinned = was.pinned; if (pinned) theme = was.theme; width = allowed(was.width) ? was.width : "wide"; }
    const withThemes = root.getAttribute("data-themes") !== "off";
    const withWidths = root.getAttribute("data-widths") !== "off";
    const withCode = root.getAttribute("data-code") !== "off" && !!source;

    let controls = bar.querySelector(":scope > .cherrie-example__controls");
    const madeControls = !controls;
    if (!controls) { controls = document.createElement("div"); controls.className = "cherrie-example__controls"; bar.appendChild(controls); }
    const parts = [];
    if (withThemes) parts.push(segmented(`${id}-theme`, `${name} 테마`, THEMES, theme));
    if (withWidths) parts.push(segmented(`${id}-width`, `${name} 폭`, widths, width));
    if (withCode) {
      parts.push(`<button type="button" class="cherrie-btn cherrie-btn--text cherrie-btn--sm cherrie-example__toggle" aria-expanded="false" aria-controls="${id}-code"><span>코드</span><i class="cherrie-icon" data-icon="caret-down"></i></button>`);
      parts.push(`<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm cherrie-copy cherrie-example__copy" data-cherrie="copy" data-copy-target="${id}-source" aria-label="${attr(name)} 코드 복사"></button>`);
    }
    controls.innerHTML = parts.join("");
    const copyBtn = controls.querySelector(".cherrie-copy");
    if (copyBtn) copyBtn.setAttribute("data-copy", source);

    let codeBox = null, toggle = null;
    if (withCode) {
      codeBox = document.createElement("div");
      codeBox.className = "cherrie-example__code";
      codeBox.id = `${id}-code`;
      codeBox.hidden = true;
      const fig = document.createElement("figure");
      fig.className = "cherrie-code-block";
      fig.setAttribute("data-cherrie", "code-block");
      fig.setAttribute("data-lang", root.getAttribute("data-lang") || "html");
      fig.setAttribute("data-wrap", "");
      if (root.getAttribute("data-file")) fig.setAttribute("data-file", root.getAttribute("data-file"));
      const pre = document.createElement("pre"), code = document.createElement("code");
      code.textContent = source;
      /* 막대 복사가 실패하면 CopyButton 이 이 글자를 선택해 둔다(아래 onCopied 가 코드를 펼친다) */
      code.id = `${id}-source`;
      pre.appendChild(code); fig.appendChild(pre); codeBox.appendChild(fig);
      /* 한 줄 설명(__note)이 있으면 코드 칸은 그 아래다: 예시 → 설명 → 코드 */
      const note = root.querySelector(":scope > .cherrie-example__note");
      (note || stage).insertAdjacentElement("afterend", codeBox);
      toggle = controls.querySelector(".cherrie-example__toggle");
    }

    function frameSrc() { return `${src}${src.indexOf("?") >= 0 ? "&" : "?"}theme=${theme}`; }
    function apply(silent) {
      canvas.setAttribute("data-theme", theme);
      if (width === "wide") root.removeAttribute("data-width"); else root.setAttribute("data-width", width);
      if (frame && frame.getAttribute("src") !== frameSrc()) frame.setAttribute("src", frameSrc());
      if (!silent) root.dispatchEvent(new CustomEvent("cherrie-example:change", { bubbles: true, detail: { theme, width } }));
    }
    /* 코드를 펼치면 CodeBlock 머리줄에 복사 단추가 있으므로 막대의 복사 단추는 숨긴다(같은 코드를 복사하는 단추를 둘 두지 않는다) */
    function setCode(open) {
      if (!toggle) return;
      codeBox.hidden = !open;
      if (copyBtn) copyBtn.hidden = open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.querySelector("span").textContent = open ? "코드 접기" : "코드";
    }

    /* 폭을 바꾸면 위쪽 목차가 접히거나 펴지고 예시 틀이 줄을 옮겨, 쪽 높이가 바뀐다. 누른 예시 틀의 위 끝을 화면의 같은 높이에 둔다.
       목차 스크립트가 ResizeObserver 로 접힌 모양을 그린 뒤에도 한 번 더 맞춘다(다음 두 프레임) */
    function keepPlace(change) {
      const top0 = root.getBoundingClientRect().top;
      change();
      const box = scroller(root);
      const fix = () => {
        const d = root.getBoundingClientRect().top - top0;
        if (Math.abs(d) >= 1) box.scrollBy({ top: d, behavior: "instant" });
      };
      fix();
      requestAnimationFrame(() => { fix(); requestAnimationFrame(fix); });
    }
    /* 「넓게」가 지금 바꾸는 것이 있는지(CSS --_full-ok). 없으면 칸을 숨기고, 넓게를 고른 채였으면 기본으로 돌렸다가 다시 넓어지면 되돌린다 */
    let dropped = false;
    const fullOk = () => getComputedStyle(root).getPropertyValue("--_full-ok").trim() === "1";
    function syncFull() {
      const inp = controls.querySelector(`.cherrie-segmented__input[name="${id}-width"][value="full"]`);
      if (!inp) return;
      const ok = fullOk();
      const item = inp.closest(".cherrie-segmented__item");
      if (item.hidden !== !ok) item.hidden = !ok;
      if (!ok && width === "full") { dropped = true; width = "wide"; check(width, `${id}-width`); apply(); }
      else if (ok && dropped) { dropped = false; if (width === "wide") { width = "full"; check(width, `${id}-width`); apply(); } }
    }

    function onChange(e) {
      const t = e.target;
      if (syncing || !t.matches || !t.matches(".cherrie-segmented__input")) return;
      if (t.name === `${id}-theme`) { theme = t.value; pinned = true; apply(); }
      else if (t.name === `${id}-width`) { dropped = false; width = t.value; keepPlace(apply); }
    }
    function onClick(e) {
      if (toggle && e.target.closest(".cherrie-example__toggle") === toggle) setCode(codeBox.hidden);
    }
    /* iframe 안 문서(standalone.js)가 내용 높이를 알려 온다 */
    function onMessage(e) {
      if (!frame || e.source !== frame.contentWindow || !e.data || e.data.type !== "armatura:preview-height") return;
      const h = Math.ceil(Number(e.data.height));
      if (h > 0) frame.style.setProperty("--_h", `${h}px`);
    }
    /* 막대 복사가 실패하면 선택된 코드를 보이게 펼친다 */
    function onCopied(e) {
      if (e.target === copyBtn && e.detail && e.detail.ok === false) setCode(true);
    }
    /* 테마 분할 선택의 고른 칸을 바꾼다. 알약 이동은 change 로 SegmentedControl 이 맡고, 이 change 는 고정으로 치지 않는다 */
    function check(want, group) {
      controls.querySelectorAll(".cherrie-segmented__input").forEach(inp => {
        if (inp.name === group && inp.value === want && !inp.checked) {
          inp.checked = true;
          syncing = true;
          try { inp.dispatchEvent(new Event("change", { bubbles: true })); } finally { syncing = false; }
        }
      });
    }
    /* 쪽 테마가 바뀌면(위 막대의 테마 전환, 운영체제 설정) 고정되지 않은 예시는 따라간다 */
    function follow() {
      if (pinned) return;
      const next = pageTheme();
      if (next === theme) return;
      theme = next;
      check(theme, `${id}-theme`);
      apply();
    }
    const mo = window.MutationObserver ? new MutationObserver(follow) : null;
    if (mo) mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
    if (mq && mq.addEventListener) mq.addEventListener("change", follow);
    controls.addEventListener("change", onChange);
    controls.addEventListener("click", onClick);
    controls.addEventListener("cherrie-copy:done", onCopied);
    if (frame) window.addEventListener("message", onMessage);
    apply(true);
    /* 쪽 폭이 옆 칸 접힘 경계를 넘으면 「넓게」 칸을 숨기거나 다시 보인다 */
    const ro = readPage && widths.length === WIDTHS.length && withWidths && window.ResizeObserver ? new ResizeObserver(syncFull) : null;
    if (ro) ro.observe(readPage);
    if (withWidths) syncFull();

    if (was ? was.codeOpen : root.getAttribute("data-code") === "open") setCode(true); // data-code="open" 은 처음부터 펼친다. 다시 붙은 예시는 펼친 상태를 잇는다
    const api = {
      set(o) {
        if (o && (o.theme === "light" || o.theme === "dark")) { theme = o.theme; pinned = true; }
        if (o && allowed(o.width)) { width = o.width; dropped = false; }
        check(theme, `${id}-theme`);
        check(width, `${id}-width`);
        apply();
      },
      state() { return { theme, width }; },
      source() { return source; },
      code(open) { setCode(open !== false); }
    };
    inst.set(root, api);
    return function cleanup() {
      controls.removeEventListener("change", onChange);
      controls.removeEventListener("click", onClick);
      controls.removeEventListener("cherrie-copy:done", onCopied);
      if (mo) mo.disconnect();
      if (ro) ro.disconnect();
      if (mq && mq.removeEventListener) mq.removeEventListener("change", follow);
      window.removeEventListener("message", onMessage);
      inst.delete(root);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 지은 막대 단추·코드 칸·iframe 을 걷고 원문과 고른 값은 kept 로 넘긴다 */
      kept.set(root, { source, theme, width, pinned, codeOpen: !!codeBox && !codeBox.hidden });
      if (madeControls) controls.remove(); else controls.textContent = "";
      if (codeBox) codeBox.remove();
      if (frame) frame.remove();
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("example", setup);
  Cherrie.example = {
    set(idOrEl, o) { const a = get(idOrEl); if (a) a.set(o); },
    state(idOrEl) { const a = get(idOrEl); return a ? a.state() : null; },
    source(idOrEl) { const a = get(idOrEl); return a ? a.source() : ""; },
    code(idOrEl, open) { const a = get(idOrEl); if (a) a.code(open); }
  };
})();

/* ── field.js ── */
/* Field — 제출 시 틀린 칸에 오류 문장과 흔들림.
   <form data-cherrie="field-validate">. 검사는 document 의 capture 단계에서 submit 을 먼저 듣는다.
   틀린 칸이 있으면 submit 을 멈추고(preventDefault + stopImmediatePropagation) 폼에 cherrie-field-validate:invalid 를 올린다.
   모두 맞으면 cherrie-field-validate:valid 를 올리고 submit 은 그대로 이어진다 — 제품의 submit 처리기는 검사를 통과한 경우에만 불린다.
   다른 부품(DateInput·NumberInput 등)이 입력 칸에 setCustomValidity 로 건 오류도 틀림으로 본다. */
(() => {
  const ALERT = '<i class="cherrie-icon" data-icon="warning-circle"></i>';

  function errorBox(input) {
    const field = input.closest(".cherrie-field");
    let box = field && field.querySelector(".cherrie-field__error");
    if (!box) {
      box = document.createElement("div");
      box.className = "cherrie-field__error";
      box.id = `${input.id || `cherrie-field-${Math.random().toString(36).slice(2, 7)}`}-err`;
      box.innerHTML = `${ALERT}<span></span>`;
    }
    /* 오류 문장은 필드 묶음의 맨 끝(도움말 아래)이다. 묶음이 없으면 칸(체크박스는 label.cherrie-check) 바로 뒤 */
    const anchor = input.closest(".cherrie-check, .cherrie-radio, .cherrie-input-wrap, .cherrie-select-wrap") || input;
    Cherrie.fieldError.place(box, field, anchor);
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (box.id && !ids.includes(box.id)) { ids.push(box.id); input.setAttribute("aria-describedby", ids.join(" ")); }
    return box;
  }

  /* 오류 문장: 다른 부품이 setCustomValidity 로 건 문장이 먼저. 비었으면 data-error-missing, 꼴이 틀리면 data-error-invalid, 둘 다 없으면 data-error, 그것도 없으면 기본 문장 */
  function message(input) {
    if (input.validity && input.validity.customError && input.validationMessage) return input.validationMessage;
    /* 체크박스·라디오는 값이 늘 있으므로(on) 체크 여부와 valueMissing 으로 「비었음」을 가린다 */
    const empty = input.type === "checkbox" || input.type === "radio" ? !input.checked : (input.value.trim() === "" || !!(input.validity && input.validity.valueMissing));
    const own = input.getAttribute(empty ? "data-error-missing" : "data-error-invalid");
    if (own) return own;
    const custom = input.getAttribute("data-error");
    if (custom) return custom;
    return empty ? "필수 항목입니다. 값을 입력해 주세요." : "형식이 올바르지 않습니다. 다시 확인해 주세요.";
  }

  function mark(input) {
    const box = errorBox(input);
    box.querySelector("span").textContent = message(input);
    box.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }
  function clear(input) {
    input.removeAttribute("aria-invalid");
    const field = input.closest(".cherrie-field");
    const box = field && field.querySelector(".cherrie-field__error");
    /* 같은 묶음의 다른 칸이 아직 틀렸으면 문장을 남긴다.
       Select 트리거는 원본 select 의 aria-invalid 를 한 박자 늦게(MutationObserver) 따라 하므로 세지 않는다 */
    if (box && !(field.querySelector('[aria-invalid="true"]:not(.cherrie-select__trigger)'))) box.hidden = true;
  }
  /* 필수 칸은 비면 틀림. 모든 칸은 값이 있을 때 꼴(type·pattern·min·max·길이)이 틀리면 틀림 */
  function bad(input) {
    if (input.validity && input.validity.customError) return true;
    if (input.value.trim() === "") return input.required;
    return !!(input.validity && !input.validity.valid);
  }

  Cherrie.register("field-validate", form => {
    form.noValidate = true;
    function fields() {
      return Array.prototype.slice.call(form.querySelectorAll("input, select, textarea")).filter(f => {
        if (f.disabled || f.type === "hidden" || f.type === "submit" || f.type === "button") return false;
        if (f.type === "checkbox" || f.type === "radio") return f.required;
        return f.required || f.willValidate;
      });
    }

    function onSubmit(e) {
      if (e.target !== form) return;
      if (e.submitter && e.submitter.formNoValidate) return;
      const invalid = fields().filter(f => {
        const isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
        if (isBad) mark(f); else clear(f);
        return isBad;
      });
      if (!invalid.length) {
        form.dispatchEvent(new CustomEvent("cherrie-field-validate:valid", { bubbles: true }));
        return;
      }
      /* 폼 자신과 그 뒤 듣개(제품의 submit 처리기)에 닿기 전에 멈춘다 */
      e.preventDefault();
      e.stopImmediatePropagation();
      invalid[0].focus();
      form.dispatchEvent(new CustomEvent("cherrie-field-validate:invalid", { bubbles: true, detail: { fields: invalid } }));
      invalid.forEach(f => {
        const target = f.closest(".cherrie-input-wrap, .cherrie-select-wrap") || f;
        Cherrie.motion.replay(target, "cherrie-shake");
      });
    }
    function onInput(e) {
      const f = e.target;
      if (!f.getAttribute || f.getAttribute("aria-invalid") !== "true") return;
      const isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
      if (!isBad) clear(f);
    }
    document.addEventListener("submit", onSubmit, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onInput);
    return () => {
      document.removeEventListener("submit", onSubmit, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onInput);
    };
  });
})();

/* ── filter-bar.js ── */
/* FilterBar — 좁은 폭에서 거르기 묶음을 「필터 N」 단추 뒤 BottomSheet 로 접는다.
   마크업: <div class="cherrie-filter-bar" data-cherrie="filter-bar" [data-sheet="시트 id"]> … <div class="cherrie-filter-bar__group" data-narrow="sheet"> … </div> … </div>
   단추(.cherrie-filter-bar__sheet-toggle)가 없으면 스크립트가 검색 칸 뒤에 만든다. 단추는 CSS 가 바 640px 미만에서만 보인다.
   단추를 누르면 data-narrow="sheet" 묶음 노드를 시트 본문으로 옮기고, 시트가 닫히면 원래 자리로 되돌린다.
   노드를 옮기므로 묶음 안의 요소에 붙은 이벤트와 상태가 그대로 남는다. 바깥 조상에 위임한 이벤트는 시트 안에서 받지 못한다. */
(() => {
  const FILTER_ICON = '<i class="cherrie-icon" data-icon="funnel"></i>';
  const CLOSE_ICON = '<i class="cherrie-icon" data-icon="x"></i>';
  let seq = 0;

  /* 기본값과 다른 거르기 수. 칩은 aria-pressed="true" 이면서 기본 칩(data-default)이 아닌 것,
     선택 상자는 처음 고른 값(defaultSelected)과 다른 것, 체크 칸·라디오는 처음 상태와 달라 체크된 것,
     슬라이더(range)는 value 속성(defaultValue)과 지금 값이 다른 것, MultiSelect 는 하나라도 고른 것을 센다.
     MultiSelect 의 원천 select(__source)는 고른 값을 따라 바뀌지 않으므로 선택 상자로 세지 않는다 */
  function countActive(groups) {
    return groups.reduce((sum, g) => {
      const chips = Array.from(g.querySelectorAll('[aria-pressed="true"]')).filter(b => !b.hasAttribute("data-default")).length;
      const selects = Array.from(g.querySelectorAll("select:not(.cherrie-multi-select__source)")).filter(s => !s.disabled && Array.from(s.options).some(o => o.selected !== o.defaultSelected)).length;
      const inputs = Array.from(g.querySelectorAll('input[type="checkbox"], input[type="radio"]')).filter(i => i.checked && !i.defaultChecked).length;
      const ranges = Array.from(g.querySelectorAll('input[type="range"]')).filter(i => !i.disabled && i.value !== i.defaultValue).length;
      const multis = Array.from(g.querySelectorAll(".cherrie-multi-select")).filter(m => Cherrie.multiSelect.getValue(m).length).length;
      return sum + chips + selects + inputs + ranges + multis;
    }, 0);
  }

  /* 기본값으로 되돌린다. 칩은 눌러서(click) 바꾼다 — 화면 코드의 칩 처리(하나만 고르기 등)가 그대로 돈다.
     기본 칩을 먼저 누르고, 그래도 눌린 채 남은 기본 아닌 칩을 다시 누른다 */
  function resetGroups(groups) {
    groups.forEach(g => {
      const chips = Array.from(g.querySelectorAll("[aria-pressed]"));
      chips.filter(b => b.hasAttribute("data-default") && b.getAttribute("aria-pressed") !== "true").forEach(b => { b.click(); });
      chips.filter(b => !b.hasAttribute("data-default") && b.getAttribute("aria-pressed") === "true").forEach(b => { b.click(); });
      Array.from(g.querySelectorAll("select:not(.cherrie-multi-select__source)")).forEach(s => {
        const changed = Array.from(s.options).some(o => o.selected !== o.defaultSelected);
        if (!changed) return;
        Array.from(s.options).forEach(o => { o.selected = o.defaultSelected; });
        s.dispatchEvent(new Event("change", { bubbles: true }));
      });
      Array.from(g.querySelectorAll('input[type="checkbox"], input[type="radio"]')).forEach(i => {
        if (i.checked === i.defaultChecked) return;
        i.checked = i.defaultChecked;
        i.dispatchEvent(new Event("change", { bubbles: true }));
      });
      Array.from(g.querySelectorAll('input[type="range"]')).forEach(i => {
        if (i.value === i.defaultValue) return;
        i.value = i.defaultValue;
        i.dispatchEvent(new Event("input", { bubbles: true }));
        i.dispatchEvent(new Event("change", { bubbles: true }));
      });
      /* MultiSelect 는 모두 지운다. 지우면 cherrie-multi-select:change 가 난다 */
      Array.from(g.querySelectorAll(".cherrie-multi-select")).forEach(m => { Cherrie.multiSelect.clear(m); });
    });
  }

  function buildSheet(id) {
    const sheet = document.createElement("dialog");
    sheet.className = "cherrie-bottom-sheet cherrie-bottom-sheet--adaptive";
    sheet.id = id;
    sheet.setAttribute("data-cherrie", "bottom-sheet");
    sheet.setAttribute("data-snap", "half");
    sheet.setAttribute("aria-labelledby", `${id}-title`);
    sheet.setAttribute("data-filter-bar-sheet", "");
    sheet.innerHTML = `<section class="cherrie-bottom-sheet__panel"><button type="button" class="cherrie-bottom-sheet__grabber"></button>`
      + `<div class="cherrie-bottom-sheet__head"><h2 class="cherrie-bottom-sheet__title" id="${id}-title">필터</h2>`
      + `<button type="button" class="cherrie-bottom-sheet__close" aria-label="닫기" data-cherrie-close>${CLOSE_ICON}</button></div>`
      + `<div class="cherrie-bottom-sheet__body"></div>`
      + `<div class="cherrie-bottom-sheet__foot"><div class="cherrie-filter-bar__sheet-actions">`
      + `<button type="button" class="cherrie-btn cherrie-btn--secondary" data-filter-reset>초기화</button>`
      + `<button type="button" class="cherrie-btn cherrie-btn--primary" data-cherrie-close>결과 보기</button>`
      + `</div></div></section>`;
    return sheet;
  }

  function setup(root) {
    const groups = Array.from(root.querySelectorAll(':scope > .cherrie-filter-bar__group[data-narrow="sheet"]'));
    if (!groups.length) return null;

    const givenId = root.getAttribute("data-sheet");
    const found = givenId ? document.getElementById(givenId) : null;
    const sheetId = found ? givenId : (givenId || `cherrie-filter-bar-sheet-${++seq}`);
    const sheet = found || buildSheet(sheetId);
    const madeSheet = !found;
    // 소비자가 준 시트에도 같은 본문 배치(묶음 세로 쌓기)를 입힌다
    sheet.classList.add("cherrie-filter-bar__sheet");
    if (madeSheet) {
      document.body.appendChild(sheet);
      Cherrie.init(sheet);
    }
    if (!givenId) root.setAttribute("data-sheet", sheetId);
    const body = sheet.querySelector(".cherrie-bottom-sheet__body");

    const givenToggle = root.querySelector(":scope > .cherrie-filter-bar__sheet-toggle");
    const toggle = givenToggle || (() => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-filter-bar__sheet-toggle";
      b.innerHTML = `${FILTER_ICON}<span class="cherrie-filter-bar__sheet-label">필터</span>`;
      const search = root.querySelector(":scope > .cherrie-filter-bar__search");
      root.insertBefore(b, search ? search.nextSibling : root.firstChild);
      return b;
    })();
    toggle.setAttribute("aria-haspopup", "dialog");
    toggle.setAttribute("aria-controls", sheetId);
    const label = toggle.querySelector(".cherrie-filter-bar__sheet-label") || toggle;

    /* 시트가 열려 있는 동안만 값이 있다: 묶음마다 원래 자리를 가리키는 표식(주석 노드) */
    let parked = [];

    function updateCount() {
      const n = countActive(groups);
      label.textContent = n ? `필터 ${n}` : "필터";
      toggle.setAttribute("aria-pressed", n ? "true" : "false");
      toggle.toggleAttribute("data-pressed", n > 0);
    }
    function settle() { queueMicrotask(updateCount); }

    function openSheet() {
      if (parked.length || !body) return;
      parked = groups.map(g => {
        const mark = document.createComment("cherrie-filter-bar group");
        g.parentNode.insertBefore(mark, g);
        return { group: g, mark };
      });
      parked.forEach(p => { body.appendChild(p.group); });
      Cherrie.bottomSheet.open(sheet);
    }
    function restore() {
      parked.forEach(p => {
        if (p.mark.parentNode) { p.mark.parentNode.insertBefore(p.group, p.mark); p.mark.remove(); }
      });
      parked = [];
      updateCount();
    }

    function onToggle() { openSheet(); }
    function onSheetClick(e) {
      const reset = e.target.closest && e.target.closest("[data-filter-reset]");
      if (reset && sheet.contains(reset)) { resetGroups(groups); settle(); }
    }
    function onSheetClose() { restore(); }

    const watch = typeof MutationObserver === "function" ? new MutationObserver(settle) : null;
    groups.forEach(g => {
      g.addEventListener("click", settle);
      g.addEventListener("change", settle);
      g.addEventListener("input", settle);
      g.addEventListener("cherrie-multi-select:change", settle);
      if (watch) watch.observe(g, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
    });
    toggle.addEventListener("click", onToggle);
    sheet.addEventListener("click", onSheetClick);
    sheet.addEventListener("cherrie-bottom-sheet:close", onSheetClose);
    updateCount();

    return function cleanup() {
      restore();
      // 시트가 열린 채 바가 빠지면 시트를 바로 닫는다. 닫지 않고 지우면 close 이벤트가 나지 않아 모달 층 기록에 남는다
      if (sheet.open) sheet.close();
      if (watch) watch.disconnect();
      groups.forEach(g => {
        g.removeEventListener("click", settle);
        g.removeEventListener("change", settle);
        g.removeEventListener("input", settle);
        g.removeEventListener("cherrie-multi-select:change", settle);
      });
      toggle.removeEventListener("click", onToggle);
      sheet.removeEventListener("click", onSheetClick);
      sheet.removeEventListener("cherrie-bottom-sheet:close", onSheetClose);
      if (!givenToggle) toggle.remove();
      if (madeSheet) sheet.remove();
    };
  }

  Cherrie.register("filter-bar", setup);
})();

/* ── form-layout.js ── */
/* FormLayout — 오류 요약의 링크가 해당 칸으로 포커스를 옮긴다.
   마크업: <form class="cherrie-form-layout" data-cherrie="form-layout"> 안에 <div class="cherrie-alert cherrie-alert--danger cherrie-form-layout__summary" role="alert" tabindex="-1" hidden>.
   요약 목록의 <a href="#칸id"> 를 누르면 그 칸으로 스크롤하고 포커스를 둔다.
   Cherrie.formLayout.showSummary(form, [{ id, message }]) 가 요약을 채우고 보이고 포커스를 요약으로 옮긴다. hideSummary(form) 로 숨긴다. */
(() => {
  function summaryOf(form) {
    return form.querySelector(".cherrie-form-layout__summary");
  }

  function focusField(id) {
    const f = document.getElementById(id);
    if (!f) return false;
    f.scrollIntoView({ block: "center", behavior: Cherrie.motion.reduced() ? "auto" : "smooth" });
    f.focus({ preventScroll: true });
    return true;
  }

  function showSummary(form, errors) {
    const box = summaryOf(form);
    const list = box && box.querySelector(".cherrie-form-layout__errors");
    if (!box || !list) return;
    list.textContent = "";
    /* 요약은 칸이 화면에 놓인 순서(문서 순서)로 적는다. 검사 함수가 칸을 어떤 순서로 돌았든 위에서 아래로 읽고 고친다.
       문서에 없는 칸은 맨 뒤에 둔다. 쪽 검사 「오류 요약 순서」가 잰다 */
    const at = er => document.getElementById(er.id);
    errors = errors.slice().sort((a, b) => {
      const x = at(a), y = at(b);
      if (!x || !y) return (x ? 0 : 1) - (y ? 0 : 1);
      return x === y ? 0 : x.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    errors.forEach(er => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${er.id}`;
      a.textContent = er.message;
      li.appendChild(a);
      list.appendChild(li);
    });
    const title = box.querySelector(".cherrie-alert__title");
    if (title) title.textContent = `입력을 확인해 주세요. 오류가 ${errors.length}개 있습니다`;
    box.hidden = false;
    box.focus();
  }

  function hideSummary(form) {
    const box = summaryOf(form);
    if (box) box.hidden = true;
  }

  Cherrie.register("form-layout", form => {
    function onClick(e) {
      const a = e.target.closest && e.target.closest(".cherrie-form-layout__errors a[href^='#']");
      if (!a || !form.contains(a)) return;
      if (focusField(a.getAttribute("href").slice(1))) e.preventDefault();
    }
    form.addEventListener("click", onClick);
    return function cleanup() { form.removeEventListener("click", onClick); };
  });

  Cherrie.formLayout = { focusField, showSummary, hideSummary };
})();

/* ── frame.js ── */
/* Frame — 영역 틀의 행동. 배치·접기는 CSS(frame.css)가 하고, 이 스크립트는 CSS 에 없는 셋만 맡는다.
   1) 탐색 서랍(popover 영역)이 열린 동안 틀의 다른 영역을 inert 로 둔다. popover 는 뒤를 비활성으로 만들지 않는다.
      열 때: 연 단추가 든 머리 영역도 inert 가 되어 포커스가 body 로 빠지므로, 서랍 안 현재 항목(aria-current)이나 첫 항목으로 옮긴다.
      닫을 때: beforetoggle(closed)에서 inert 를 먼저 푼다. 그래야 브라우저 popover 가 연 단추로 포커스를 돌려준다.
      바깥 누르기로 닫혀 포커스가 갈 곳이 없으면(body) 연 단추로 돌려준다. 열린 동안 Tab 은 서랍 안에서 돈다(popover 는 가두지 않는다).
   2) 서랍이 열린 채 틀이 넓어지면(접는 폭 이상) 닫는다. 넓은 폭에서 열린 popover 는 최상위 층에 남아 칸 위에 뜬다.
   3) data-frame-view="main|sub" 단추가 틀의 data-view 를 바꾼다(목록과 본문을 한 칸씩 보는 swap). 바꾼 칸의 첫 제목·칸으로 포커스를 옮긴다.
   4) 건너뛰기 링크(cherrie-skip)의 대상이 swap 으로 숨은 칸이면 지금 보이는 swap 칸(목록)으로 건너뛴다.
   여닫기 · Esc · 바깥 누르기는 popover 와 popovertarget 이 한다. */
(() => {
  const FOLD = { md: 768, lg: 1024 };
  Cherrie.register("frame", frame => {
    const regions = () => [].filter.call(frame.children, c => c.hasAttribute("data-region"));
    const drawers = regions().filter(r => r.hasAttribute("popover"));
    const offs = [];
    const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusIn = (region, selector) => {
      const target = region.querySelector(selector) || region;
      if (!target.matches(FOCUSABLE) && !target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: false });
    };
    drawers.forEach(drawer => {
      let opener = null;
      const setInert = on => regions().forEach(r => { if (r !== drawer) r.inert = on; });
      const onBefore = e => {
        if (e.newState === "open") {
          const active = document.activeElement;
          opener = active && active !== document.body && !drawer.contains(active) ? active : null;
        } else setInert(false);
      };
      const onToggle = e => {
        if (e.newState === "open") {
          const current = [...drawer.querySelectorAll("[aria-current]")].find(el => el.matches(FOCUSABLE));
          if (current) current.focus(); else focusIn(drawer, FOCUSABLE);
          setInert(true);
          return;
        }
        setInert(false);
        const active = document.activeElement;
        if (opener && opener.isConnected && (!active || active === document.body || drawer.contains(active))) opener.focus();
        opener = null;
      };
      /* popover 는 Tab 을 가두지 않는다. 열린 동안 Tab 이 서랍 끝에서 처음으로, Shift+Tab 이 처음에서 끝으로 돈다 */
      const onKey = e => {
        if (e.key !== "Tab" || !drawer.matches(":popover-open")) return;
        const items = [...drawer.querySelectorAll(FOCUSABLE)].filter(el => el.checkVisibility());
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === drawer)) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      };
      drawer.addEventListener("beforetoggle", onBefore);
      drawer.addEventListener("toggle", onToggle);
      drawer.addEventListener("keydown", onKey);
      offs.push(() => {
        drawer.removeEventListener("beforetoggle", onBefore);
        drawer.removeEventListener("toggle", onToggle);
        drawer.removeEventListener("keydown", onKey);
      });
    });
    const resize = new ResizeObserver(() => {
      const width = frame.clientWidth;
      drawers.forEach(drawer => {
        if (!drawer.matches(":popover-open")) return;
        if (width >= FOLD[drawer.getAttribute("data-fold-at") === "lg" ? "lg" : "md"]) drawer.hidePopover();
      });
    });
    if (drawers.length) resize.observe(frame);
    const onClick = e => {
      const btn = e.target.closest("[data-frame-view]");
      if (!btn || btn.closest(".cherrie-frame") !== frame) return;
      const view = btn.getAttribute("data-frame-view");
      if (view === "main") frame.setAttribute("data-view", "main"); else frame.removeAttribute("data-view");
      const region = regions().find(r => r.getAttribute("data-region") === (view === "main" ? "main" : "sub"));
      if (region) focusIn(region, "h1, h2, [aria-current]");
    };
    frame.addEventListener("click", onClick);
    const onSkip = e => {
      const link = e.target.closest && e.target.closest("a.cherrie-skip");
      if (!link || !link.hash) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target || !frame.contains(target) || target.checkVisibility()) return;
      const shown = regions().find(r => r.getAttribute("data-fold") === "swap" && r.checkVisibility());
      if (!shown) return;
      e.preventDefault();
      focusIn(shown, "h1, h2");
    };
    document.addEventListener("click", onSkip);
    return () => {
      offs.forEach(f => f());
      resize.disconnect();
      frame.removeEventListener("click", onClick);
      document.removeEventListener("click", onSkip);
      regions().forEach(r => { r.inert = false; });
    };
  }, { selector: ".cherrie-frame" });
})();

/* ── hover-card.js ── */
/* HoverCard — 링크·아바타에 포인터를 올리거나 키보드로 포커스하면 뜨는 미리보기 카드.
   마크업: <span class="cherrie-hover-card-anchor" data-cherrie="hover-card"> 트리거(첫 요소) + <div class="cherrie-hover-card" role="dialog" aria-label="…" popover="manual">…</div></span>
   카드는 트리거 바로 뒤에 둔다. 그래야 Tab 이 트리거에서 카드 안 링크·단추로 이어진다.
   터치 기기((hover: none))에서는 포인터로 뜨지 않는다. */
(() => {
  const OPEN_DELAY = 500, CLOSE_DELAY = 200;

  function setup(anchor) {
    const card = anchor.querySelector(".cherrie-hover-card");
    if (!card) return null;
    let trigger = null;
    for (let c = anchor.firstElementChild; c; c = c.nextElementSibling) { if (c !== card) { trigger = c; break; } }
    if (!trigger) return null;
    let openDelay = parseInt(anchor.getAttribute("data-open-delay"), 10);
    let closeDelay = parseInt(anchor.getAttribute("data-close-delay"), 10);
    if (isNaN(openDelay)) openDelay = OPEN_DELAY;
    if (isNaN(closeDelay)) closeDelay = CLOSE_DELAY;
    let isOpen = false, openTimer = 0, closeTimer = 0, dismissed = false;

    if (!card.hasAttribute("role")) card.setAttribute("role", "dialog");
    // 최상위 층에 띄워 잘리지 않게 한다. 열고 닫기는 포인터·포커스를 따라 직접 하므로 manual
    Cherrie.float.to(card, trigger, "manual");

    function noHover() { return window.matchMedia && window.matchMedia("(hover: none)").matches; }

    function open() {
      clearTimeout(closeTimer);
      if (isOpen || dismissed) return;
      isOpen = true;
      Cherrie.float.show(card);
      trigger.setAttribute("aria-expanded", "true");
      document.addEventListener("keydown", onDocKey, true);
      anchor.dispatchEvent(new CustomEvent("cherrie-hover-card:open", { bubbles: true }));
    }
    function close() {
      clearTimeout(openTimer);
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onDocKey, true);
      Cherrie.float.hide(card);
    }
    function scheduleOpen(delay) { clearTimeout(closeTimer); clearTimeout(openTimer); openTimer = setTimeout(open, delay); }
    function scheduleClose() { clearTimeout(openTimer); clearTimeout(closeTimer); closeTimer = setTimeout(close, closeDelay); }

    function onDocKey(e) {
      if (e.key !== "Escape") return;
      e.preventDefault(); e.stopPropagation();
      dismissed = true; // 포인터가 나갔다 들어오거나 포커스가 나갔다 들어올 때까지 다시 뜨지 않는다
      close();
      if (card.contains(document.activeElement)) trigger.focus();
    }
    function onEnter(e) {
      if (e.pointerType === "touch" || noHover()) return;
      scheduleOpen(openDelay);
    }
    function onLeave(e) {
      if (e.pointerType === "touch") return;
      dismissed = anchor.contains(document.activeElement) ? dismissed : false;
      scheduleClose();
    }
    function onFocusIn(e) {
      clearTimeout(closeTimer);
      let visible = false;
      try { visible = e.target.matches(":focus-visible"); } catch (err) { visible = false; }
      if (e.target === trigger || trigger.contains(e.target)) { if (visible) open(); }
    }
    function onFocusOut(e) {
      if (e.relatedTarget && anchor.contains(e.relatedTarget)) return;
      dismissed = false;
      scheduleClose();
    }

    anchor.addEventListener("pointerenter", onEnter);
    anchor.addEventListener("pointerleave", onLeave);
    anchor.addEventListener("focusin", onFocusIn);
    anchor.addEventListener("focusout", onFocusOut);
    inst.set(anchor, { open, close });
    return function cleanup() {
      clearTimeout(openTimer); clearTimeout(closeTimer);
      document.removeEventListener("keydown", onDocKey, true);
      anchor.removeEventListener("pointerenter", onEnter);
      anchor.removeEventListener("pointerleave", onLeave);
      anchor.removeEventListener("focusin", onFocusIn);
      anchor.removeEventListener("focusout", onFocusOut);
      inst.delete(anchor);
    };
  }

  const inst = new WeakMap();
  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("hover-card", setup);
  Cherrie.hoverCard = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();

/* ── inline-confirm.js ── */
/* InlineConfirm — 그 자리 확인. 단추를 누르면 같은 자리가 확인 상자로 바뀐다.
   마크업: <div class="cherrie-inline-confirm" data-cherrie="inline-confirm">
     <button class="cherrie-btn …" data-confirm-start>연결 해제</button>
     <div class="cherrie-inline-confirm__box" role="group" aria-label="연결 해제 확인" hidden>
       <p class="cherrie-inline-confirm__text">…결과 한 문장…</p>
       <div class="cherrie-inline-confirm__actions"><button class="cherrie-btn cherrie-btn--danger cherrie-btn--sm" data-confirm-ok data-busy-label="해제하는 중…">연결 해제</button>
         <button class="cherrie-btn cherrie-btn--text cherrie-btn--sm" data-confirm-cancel>취소</button></div></div></div>
   상태: idle → confirm → busy → (성공) idle · (실패) confirm + 오류 문장.
   확인을 누르면 cherrie-inline-confirm:confirm 이 난다. detail.done() 으로 끝내고, detail.fail("문장") 으로 실패를 알린다. */
(() => {
  function parts(root) {
    return {
      start: root.querySelector("[data-confirm-start]"),
      box: root.querySelector(".cherrie-inline-confirm__box"),
      ok: root.querySelector("[data-confirm-ok]"),
      cancel: root.querySelector("[data-confirm-cancel]")
    };
  }

  function errorBox(box) {
    let e = box.querySelector(".cherrie-inline-confirm__error");
    if (e) return e;
    e = document.createElement("p");
    e.className = "cherrie-inline-confirm__error"; e.setAttribute("role", "alert"); e.hidden = true;
    e.appendChild(Cherrie.icon("warning-circle"));
    e.appendChild(document.createElement("span"));
    const acts = box.querySelector(".cherrie-inline-confirm__actions");
    box.insertBefore(e, acts);
    return e;
  }

  function setState(root, state, message) {
    const p = parts(root);
    if (!p.box) return;
    root.setAttribute("data-status", state);
    const err = errorBox(p.box);
    if (state === "idle") {
      p.box.hidden = true; err.hidden = true;
      if (p.start) { p.start.hidden = false; p.start.focus(); }
    } else {
      if (p.start) p.start.hidden = true;
      p.box.hidden = false;
    }
    const busy = state === "busy";
    [p.ok, p.cancel].forEach((b) => { if (b) b.disabled = busy; });
    if (p.ok) {
      if (!p.ok.hasAttribute("data-idle-label")) p.ok.setAttribute("data-idle-label", p.ok.textContent.trim());
      p.ok.textContent = busy ? (p.ok.getAttribute("data-busy-label") || p.ok.getAttribute("data-idle-label")) : p.ok.getAttribute("data-idle-label");
      p.ok.setAttribute("aria-busy", busy ? "true" : "false");
    }
    if (state === "confirm") {
      if (message) { err.lastChild.textContent = message; err.hidden = false; } else err.hidden = true;
      // 처음 포커스는 취소 — 되돌릴 수 없는 쪽을 실수로 바로 누르지 않게
      if (!message && p.cancel) p.cancel.focus(); else if (p.ok) p.ok.focus();
    }
  }

  Cherrie.register("inline-confirm", root => {
    function onClick(e) {
      const t = e.target.closest && e.target.closest("[data-confirm-start],[data-confirm-ok],[data-confirm-cancel]");
      if (!t || !root.contains(t) || t.disabled) return;
      if (t.hasAttribute("data-confirm-start")) setState(root, "confirm");
      else if (t.hasAttribute("data-confirm-cancel")) setState(root, "idle");
      else {
        setState(root, "busy");
        let settled = false;
        const ev = new CustomEvent("cherrie-inline-confirm:confirm", { bubbles: true, cancelable: true, detail: {
          done: () => { if (!settled) { settled = true; setState(root, "idle"); } },
          fail(msg) { if (!settled) { settled = true; setState(root, "confirm", msg || "하지 못했습니다. 잠시 뒤 다시 시도해 주세요."); } }
        } });
        // 아무도 받지 않으면(소비자가 없음) 바로 끝낸다
        if (root.dispatchEvent(ev) && !root.hasAttribute("data-async")) ev.detail.done();
      }
    }
    function onKey(e) {
      if (e.key === "Escape" && root.getAttribute("data-status") === "confirm") { e.preventDefault(); setState(root, "idle"); }
    }
    root.setAttribute("data-status", "idle");
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return function cleanup() { root.removeEventListener("click", onClick); root.removeEventListener("keydown", onKey); };
  });

  Cherrie.inlineConfirm = {
    open(el) { el = Cherrie.byId(el); if (el) setState(el, "confirm"); },
    close(el) { el = Cherrie.byId(el); if (el) setState(el, "idle"); }
  };
})();

/* ── list.js ── */
/* List — 단일 선택 목록. 포커스 이동과 선택을 구분한다. */
(() => {
  Cherrie.register("list", root => {
    if (root.getAttribute("role") !== "listbox") return;
    function options() { return [].slice.call(root.querySelectorAll('[role="option"]')).filter(o => !o.hidden && o.getAttribute("aria-disabled") !== "true" && o.closest('[role="listbox"]') === root); }
    function focus(o) { options().forEach(a => { a.tabIndex = a === o ? 0 : -1; }); o.focus(); }
    function select(o) {
      options().forEach(a => { a.setAttribute("aria-selected", a === o ? "true" : "false"); });
      root.dispatchEvent(new CustomEvent("cherrie-list:select", { bubbles: true, detail: { value: o.getAttribute("data-value"), option: o } }));
    }
    const all = options();
    const first = all.filter(o => o.getAttribute("aria-selected") === "true")[0] || all[0];
    all.forEach(o => { o.tabIndex = o === first ? 0 : -1; if (!o.hasAttribute("aria-selected")) o.setAttribute("aria-selected", "false"); });
    function click(e) { const o = e.target.closest('[role="option"]'); if (!options().includes(o)) return; focus(o); select(o); }
    function key(e) {
      const items = options();
      const i = items.indexOf(document.activeElement);
      let next;
      if (i < 0) return;
      if (e.key === "ArrowDown") next = items[Math.min(i + 1, items.length - 1)];
      if (e.key === "ArrowUp") next = items[Math.max(0, i - 1)];
      if (e.key === "Home") next = items[0];
      if (e.key === "End") next = items[items.length - 1];
      if (next) { e.preventDefault(); focus(next); }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(items[i]); }
    }
    root.addEventListener("click", click); root.addEventListener("keydown", key);
    return () => { root.removeEventListener("click", click); root.removeEventListener("keydown", key); };
  });
  Cherrie.list = { select(root, value) { root = Cherrie.byId(root); if (!root) return; const option = [].slice.call(root.querySelectorAll('[role="option"]')).filter(o => o.getAttribute("data-value") === String(value))[0]; if (option) option.click(); } };
})();

/* ── markdown.js ── */
/* Markdown — marked 로 HTML 로 바꾸고 DOMPurify 로 정화한 뒤에만 넣는다.
   DOMPurify 가 없으면 렌더를 거부하고 원문을 글자로 보인다. 정화 없이 innerHTML 에 넣는 길은 없다. */
(() => {
  const warned = {};
  function warn(key, msg) { if (!warned[key]) { warned[key] = 1; if (window.console) console.warn(`Cherrie.markdown: ${msg}`); } }

  function slug(text, used) {
    const base = text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").replace(/\s+/g, "-") || "section";
    let s = base, n = 1;
    while (used[s]) s = `${base}-${++n}`;
    used[s] = 1;
    return s;
  }

  function mk(tag, cls) { const e = document.createElement(tag); if (cls) e.className = cls; return e; }

  function refuse(el, source, why) {
    el.classList.add("cherrie-prose", "cherrie-prose--raw");
    el.textContent = source;
    el.setAttribute("data-rendered", "refused");
    warn(why, why === "dompurify"
      ? "window.DOMPurify 가 없어 렌더를 거부했습니다. 정화 없이 HTML 을 넣지 않습니다. 원문을 글자로 보입니다."
      : "window.marked 가 없어 렌더하지 못했습니다. 원문을 글자로 보입니다.");
  }

  function decorate(el, mermaidRenderer) {
    /* 제목: id 와 앵커 */
    const used = {};
    [].forEach.call(el.querySelectorAll("h1, h2, h3, h4"), h => {
      const id = slug(h.textContent, used);
      h.id = id;
      const a = mk("a", "cherrie-prose__anchor");
      a.href = `#${id}`; a.textContent = "#";
      a.setAttribute("aria-label", `이 제목 링크: ${h.textContent.trim()}`);
      h.appendChild(a);
    });
    /* 표: 가로 스크롤 상자 */
    [].forEach.call(el.querySelectorAll("table"), t => {
      if (t.parentNode.classList.contains("cherrie-prose__scroll")) return;
      const w = mk("div", "cherrie-prose__scroll");
      t.parentNode.insertBefore(w, t); w.appendChild(t);
    });
    /* 그림: 제목(title)이 있으면 figure + figcaption */
    [].forEach.call(el.querySelectorAll("p > img[title]"), img => {
      const p = img.parentNode;
      if (p.childNodes.length !== 1) return;
      const fig = mk("figure"), cap = mk("figcaption");
      cap.textContent = img.getAttribute("title");
      img.removeAttribute("title");
      fig.appendChild(img); fig.appendChild(cap);
      p.parentNode.replaceChild(fig, p);
    });
    /* 글 사이 그림과 링크의 제목(title)은 말풍선에만 보여 휴대폰에서 읽을 수 없다.
       제목을 지우고 요소 바로 뒤에 「(설명)」 글자로 붙인다. 링크 글자와 같은 제목은 그냥 지운다 */
    [].forEach.call(el.querySelectorAll("img[title], a[title]"), node => {
      const t = node.getAttribute("title").trim();
      node.removeAttribute("title");
      if (!t || t === node.textContent.trim()) return;
      const note = mk("span", "cherrie-prose__title-note");
      note.textContent = ` (${t})`;
      node.parentNode.insertBefore(note, node.nextSibling);
    });
    /* 코드 블록: mermaid 는 뷰어로, 나머지는 CodeBlock 으로 */
    [].forEach.call(el.querySelectorAll("pre > code"), code => {
      const pre = code.parentNode;
      if (pre.closest(".cherrie-code-block, .cherrie-mermaid")) return;
      const m = /(?:^|\s)language-([\w+#-]+)/.exec(code.className || "");
      const lang = m ? m[1] : "";
      const text = code.textContent;
      let fig;
      if (lang === "mermaid") {
        /* Mermaid 틀(탭·확대·복사)이 있으면 그 안에서 Armatura 렌더를 먼저 시도한다. 틀이 없으면 Diagram 그림만 직접 넣는다.
           data-mermaid-renderer="mermaid" (글 요소) 또는 render 의 mermaid: "mermaid" 옵션이면 Mermaid 로 강제 */
        const rend = (mermaidRenderer || el.getAttribute("data-mermaid-renderer") || "").toLowerCase();
        if (Cherrie.mermaid) fig = Cherrie.mermaid.create(text, rend === "mermaid" ? { renderer: "mermaid" } : {});
        else if (rend !== "mermaid" && Cherrie.diagram && Cherrie.diagram.fromMermaid) {
          Cherrie.diagram.fromMermaid(text, {}).then(d => { if (d && pre.parentNode) pre.parentNode.replaceChild(d, pre); });
          return;
        } else return;
      } else {
        fig = mk("figure", "cherrie-code-block");
        fig.setAttribute("data-cherrie", "code-block");
        if (lang) fig.setAttribute("data-lang", lang);
        const p2 = mk("pre"), c2 = mk("code");
        c2.textContent = text; p2.appendChild(c2); fig.appendChild(p2);
      }
      pre.parentNode.replaceChild(fig, pre);
    });
  }

  /* 변환 → 정화 → 넣기. opts.sanitize 는 DOMPurify 설정 객체(허용을 더할 때). 정화를 끌 수는 없다. */
  function render(el, source, opts) {
    el = Cherrie.byId(el);
    if (!el) return;
    source = String(source == null ? "" : source);
    opts = opts || {};
    if (!window.DOMPurify || typeof window.DOMPurify.sanitize !== "function") { refuse(el, source, "dompurify"); return; }
    if (!window.marked) { refuse(el, source, "marked"); return; }
    if (opts.sanitize === false) warn("nosan", "sanitize: false 는 지원하지 않습니다. 항상 정화합니다.");
    const html = typeof window.marked.parse === "function" ? window.marked.parse(source, { gfm: true }) : window.marked(source);
    const cfg = (opts.sanitize && typeof opts.sanitize === "object") ? opts.sanitize : {};
    const clean = window.DOMPurify.sanitize(html, cfg);
    el.classList.remove("cherrie-prose--raw");
    el.classList.add("cherrie-prose");
    el.innerHTML = clean;
    el.setAttribute("data-rendered", "true");
    decorate(el, opts.mermaid);
    Cherrie.init(el);
  }

  /* data-cherrie="markdown": 요소 속 <script type="text/markdown"> 또는 data-source 를 그린다 */
  Cherrie.register("markdown", el => {
    const s = el.querySelector("script[type='text/markdown']");
    const src = s ? s.textContent : el.getAttribute("data-source");
    if (src == null) return;
    if (s) s.remove();
    render(el, src.replace(/^\n+|\s+$/g, ""), {});
  });

  Cherrie.markdown = { render };
})();

/* ── menu.js ── */
/* Menu — 단추를 누르면 열리는 동작 목록.
   트리거: <button data-cherrie="menu" aria-controls="메뉴id">. 메뉴: <div class="cherrie-menu" id="메뉴id" popover>.
   메뉴 항목은 role=menuitem|menuitemcheckbox|menuitemradio.
   열고 닫기·바깥 누르기·Esc 는 popover 속성(popovertarget)이, 자리는 CSS anchor positioning 이 맡는다. 여기서는 키보드와 고르기만 한다. */
(() => {
  const inst = new WeakMap();
  const ITEM = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';

  function items(menu) {
    return Array.prototype.filter.call(menu.querySelectorAll(ITEM), it => !it.disabled && it.getAttribute("aria-disabled") !== "true");
  }

  function setup(trigger) {
    const menu = Cherrie.byId(trigger.getAttribute("aria-controls"));
    if (!menu) return null;
    let focusFirst = true;
    Cherrie.float.to(menu, trigger);
    trigger.setAttribute("popovertarget", menu.id);
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    menu.setAttribute("role", "menu");
    Array.prototype.forEach.call(menu.querySelectorAll(ITEM), it => { it.tabIndex = -1; });

    function focusItem(i) {
      const list = items(menu);
      if (!list.length) return;
      list[(i + list.length) % list.length].focus();
    }

    function onMenuKey(e) {
      const list = items(menu), i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); focusItem(i + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); focusItem(i < 0 ? -1 : i - 1); }
      else if (e.key === "Home") { e.preventDefault(); focusItem(0); }
      else if (e.key === "End") { e.preventDefault(); focusItem(-1); }
      else if (e.key === "Tab") { close(false); }
    }

    function onMenuClick(e) {
      const item = e.target.closest ? e.target.closest(ITEM) : null;
      if (!item || !menu.contains(item) || item.disabled || item.getAttribute("aria-disabled") === "true") return;
      const role = item.getAttribute("role");
      if (role === "menuitemcheckbox") {
        item.setAttribute("aria-checked", item.getAttribute("aria-checked") === "true" ? "false" : "true");
      } else if (role === "menuitemradio") {
        Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemradio"]'), r => {
          if (r.getAttribute("name") === item.getAttribute("name")) r.setAttribute("aria-checked", r === item ? "true" : "false");
        });
      }
      trigger.dispatchEvent(new CustomEvent("cherrie-menu:select", {
        bubbles: true,
        detail: { item, value: item.getAttribute("data-value") || item.textContent.trim(), checked: item.getAttribute("aria-checked") === "true" }
      }));
      /* 선택 처리(제품의 듣개)가 대화상자 등으로 포커스를 옮겼으면 단추로 되돌리지 않는다 */
      const now = document.activeElement;
      const moved = now && now !== document.body && now !== item && now !== trigger && !menu.contains(now);
      close(!moved);
    }

    function open(first) {
      focusFirst = first !== false;
      Cherrie.float.show(menu);
    }

    function close(returnFocus) {
      if (!Cherrie.float.isOpen(menu)) return;
      Cherrie.float.hide(menu);
      if (returnFocus) trigger.focus();
    }

    /* 열림·닫힘은 바깥 누르기·Esc 로도 오므로 toggle 하나에서 맞춘다 */
    function onToggle(e) {
      const isOpen = e.newState === "open";
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen && focusFirst) {
        const list = items(menu), checked = menu.querySelector('[aria-checked="true"]');
        const first = checked && list.includes(checked) ? checked : list[0];
        if (first) first.focus();
      } else if (!isOpen && (document.activeElement === document.body || menu.contains(document.activeElement))) {
        trigger.focus();
      }
      focusFirst = true;
    }
    // 마우스로 연 메뉴는 포커스를 옮기지 않는다(키보드·Enter 로 열면 detail 이 0 이다)
    function onTriggerClick(e) { focusFirst = e.detail === 0; }
    function onTriggerKey(e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!Cherrie.float.isOpen(menu)) open(true);
        else focusItem(e.key === "ArrowDown" ? 0 : -1);
      }
    }
    trigger.addEventListener("click", onTriggerClick);
    trigger.addEventListener("keydown", onTriggerKey);
    menu.addEventListener("keydown", onMenuKey);
    menu.addEventListener("click", onMenuClick);
    menu.addEventListener("toggle", onToggle);

    const api = { open() { open(true); }, close() { close(true); } };
    inst.set(trigger, api);
    return function cleanup() {
      trigger.removeEventListener("click", onTriggerClick);
      trigger.removeEventListener("keydown", onTriggerKey);
      menu.removeEventListener("keydown", onMenuKey);
      menu.removeEventListener("click", onMenuClick);
      menu.removeEventListener("toggle", onToggle);
      inst.delete(trigger);
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("menu", setup);
  Cherrie.menu = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();

/* ── mermaid-actions.js ── */
/* Mermaid 동작 — 보기 탭, 확대·축소·맞추기, 원문 복사. 그리기(mermaid.js)가 단 data-cherrie-part 로 조작부를 찾는다.
   문서에 위임으로 붙으므로 그리기보다 먼저 붙어도 된다. 헤드리스에서는 코어 mermaid 가 같은 일을 한다.
   알림: cherrie-mermaid:view { view }·zoom { zoom }·fit. 그리기가 받아 칸을 바꾸고 배율을 적용한다. 배율은 뿌리 data-zoom 에 있다. */
(() => {
  const MIN = 0.25, MAX = 3, STEP = 0.25;
  const part = (root, name) => root.querySelector(`[data-cherrie-part="${name}"]`);
  const rootOf = el => el.closest('[data-cherrie~="mermaid"]');
  function emit(root, name, detail) { root.dispatchEvent(new CustomEvent(`cherrie-mermaid:${name}`, { detail, bubbles: true })); }

  /* 복사: 권한 창이 열린 채 답이 없는 환경에서도 1초 뒤엔 글자 선택으로 넘어간다 */
  function writeClip(text) {
    if (!(navigator.clipboard && navigator.clipboard.writeText)) return Promise.reject(new Error("no clipboard"));
    return Promise.race([
      navigator.clipboard.writeText(text),
      new Promise((_, no) => { setTimeout(() => { no(new Error("timeout")); }, 1000); })
    ]);
  }

  function setView(root, v, focusTab) {
    const tabs = Array.prototype.slice.call(root.querySelectorAll('[data-cherrie-part="tab"]'));
    tabs.forEach(t => {
      const on = t.getAttribute("data-mermaid-view") === v;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    if (root.getAttribute("data-view") === v) return;
    root.setAttribute("data-view", v);
    emit(root, "view", { view: v });
  }
  /** 배율 글자와 끝에 닿은 단추. 그리기가 맞춘 배율(data-zoom)이 바뀔 때도 부른다 */
  function syncZoom(root) {
    const z = Number(root.getAttribute("data-zoom")) || 1;
    const label = part(root, "zoom-label"), out = part(root, "zoom-out"), inn = part(root, "zoom-in");
    if (label) label.textContent = `${Math.round(z * 100)}%`;
    if (out) out.disabled = z <= MIN;
    if (inn) inn.disabled = z >= MAX;
  }
  function zoomBy(root, d) {
    const z = Number(root.getAttribute("data-zoom")) || 1;
    emit(root, "zoom", { zoom: Math.min(MAX, Math.max(MIN, Math.round((z + d) * 100) / 100)) });
  }

  const timers = new WeakMap();
  function flash(root, msg) {
    const status = part(root, "status"), btn = part(root, "copy");
    status.textContent = msg;
    // 옛 버릇: 복사하지 못했어도 check 를 띄웠다(헤드리스는 성공할 때만)
    btn.replaceChildren(Cherrie.icon("check"));
    clearTimeout(timers.get(root));
    timers.set(root, setTimeout(() => { status.textContent = ""; btn.replaceChildren(Cherrie.icon("copy")); }, 1500));
  }
  function copy(root) {
    const src = part(root, "source");
    writeClip(src.textContent).then(() => { flash(root, "원문을 복사했습니다."); }, () => {
      setView(root, "source");
      const r = document.createRange(); r.selectNodeContents(src);
      const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
      flash(root, "복사하지 못했습니다. 선택된 원문을 직접 복사해 주세요.");
    });
  }

  document.addEventListener("click", e => {
    const el = e.target.closest && e.target.closest("[data-cherrie-part]");
    const root = el && rootOf(el);
    if (!root) return;
    const name = el.getAttribute("data-cherrie-part");
    if (name === "tab") setView(root, el.getAttribute("data-mermaid-view"));
    else if (name === "zoom-in") zoomBy(root, STEP);
    else if (name === "zoom-out") zoomBy(root, -STEP);
    else if (name === "fit") emit(root, "fit");
    else if (name === "copy") copy(root);
  });
  document.addEventListener("keydown", e => {
    const el = e.target.closest && e.target.closest('[data-cherrie-part="tablist"], [data-cherrie-part="viewport"]');
    const root = el && rootOf(el);
    if (!root) return;
    if (el.getAttribute("data-cherrie-part") === "tablist") {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(e.key) < 0) return;
      e.preventDefault();
      setView(root, e.key === "ArrowLeft" || e.key === "Home" ? "diagram" : "source", true);
      return;
    }
    if (e.key === "+" || e.key === "=") zoomBy(root, STEP);
    else if (e.key === "-") zoomBy(root, -STEP);
    else if (e.key === "0") emit(root, "fit");
  });
  new MutationObserver(records => {
    records.forEach(r => { if (r.target.matches && r.target.matches('[data-cherrie~="mermaid"]')) syncZoom(r.target); });
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-zoom"], subtree: true });
})();

/* ── mermaid.js ── */
/* Mermaid — window.mermaid 가 있으면 그린다. 엄격 모드(securityLevel strict)·테마 변수는 현재 CSS 변수에서 읽는다.
   화면에 들어올 때 그리고, data-theme 이 바뀌면 다시 그린다.
   보기 탭·확대 단추·원문 복사의 동작은 mermaid-actions.js(헤드리스에서는 코어 mermaid)가 맡는다. 그리기는 조작부에 data-cherrie-part 를 달고,
   동작이 내는 cherrie-mermaid:view { view }·zoom { zoom }·fit 을 받아 칸을 바꾸고 배율을 적용한다.
   맞춘 배율과 지금 보기는 뿌리 data-zoom·data-view 에 적어 동작과 나눈다. */
(() => {
  let uid = 0;
  let instances = [];
  const kept = new WeakMap(); // 문서에서 빠질 때의 보기(다이어그램·원문)와 확대 배율. 다시 붙으면 이어받는다
  let queue = Promise.resolve();
  const cache = {}; // 테마+원문 → 그린 svg. 같은 원문을 다시 그릴 때(글 미리보기) 아낀다
  const cvs = document.createElement("canvas");
  cvs.width = cvs.height = 1;
  const cx = cvs.getContext("2d", { willReadFrequently: true });

  function enqueue(fn) {
    const run = queue.then(fn, fn);
    queue = run.then(() => {}, () => {});
    return run;
  }

  /* 토큰 값(oklch 일 수 있다)을 라이브러리가 읽는 #rrggbb 로 바꾼다 */
  function hex(probe, prop, token) {
    probe.style[prop] = `var(--cherrie-${token})`;
    const c = getComputedStyle(probe)[prop];
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = "#000000";
    cx.fillStyle = c;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return `#${[d[0], d[1], d[2]].map(n => (n < 16 ? "0" : "") + n.toString(16)).join("")}`;
  }

  /* 그림에 먹는 테마: 가장 가까운 data-theme, 없으면 운영체제 설정 */
  function themeOf(el) {
    const box = el.closest("[data-theme]");
    const t = box && box.getAttribute("data-theme");
    if (t === "light" || t === "dark") return t;
    return window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function themeVariables(host) {
    const probe = document.createElement("span");
    probe.style.cssText = "position:absolute;width:0;height:0;visibility:hidden";
    host.appendChild(probe);
    function c(t) { return hex(probe, "color", t); }
    const font = getComputedStyle(host).getPropertyValue("--cherrie-font-sans").trim() || "sans-serif";
    /* Diagram 컴포넌트와 같은 규칙: 바탕 surface · 테두리 border-strong · 글자 text · 선 text-2.
       강조색은 쓰지 않는다. 초점은 사용자가 classDef focal 을 달 때만(아래 THEME_CSS) */
    const v = {
      darkMode: false,
      background: c("surface"), fontFamily: font, fontSize: "13px",
      primaryColor: c("surface"), primaryTextColor: c("text"), primaryBorderColor: c("border-strong"),
      secondaryColor: c("surface-sunken"), secondaryTextColor: c("text"), secondaryBorderColor: c("border-strong"),
      tertiaryColor: c("surface"), tertiaryTextColor: c("text"), tertiaryBorderColor: c("border-strong"),
      mainBkg: c("surface"), nodeBorder: c("border-strong"), nodeTextColor: c("text"), textColor: c("text"),
      lineColor: c("text-2"), clusterBkg: c("surface-sunken"), clusterBorder: c("border-strong"),
      titleColor: c("text"), edgeLabelBackground: c("surface"),
      noteBkgColor: c("surface-sunken"), noteTextColor: c("text"), noteBorderColor: c("border-strong"),
      actorBkg: c("surface"), actorBorder: c("border-strong"), actorTextColor: c("text"), actorLineColor: c("border-strong"),
      signalColor: c("text-2"), signalTextColor: c("text-2"),
      labelBoxBkgColor: c("surface-sunken"), labelBoxBorderColor: c("border-strong"), labelTextColor: c("text"), loopTextColor: c("text"),
      activationBkgColor: c("surface-sunken"), activationBorderColor: c("text-2"),
      sequenceNumberColor: c("surface"),
      stateBkg: c("surface"), altBackground: c("surface-sunken"), compositeBackground: c("surface-sunken"),
      compositeTitleBackground: c("surface-sunken"), transitionColor: c("text-2"), specialStateColor: c("text-2"),
      labelColor: c("text"), stateLabelColor: c("text"), transitionLabelColor: c("text-2"), compositeBorder: c("border-strong"), innerEndBackground: c("text"), nodeBkg: c("surface"), errorBkgColor: c("danger-soft"), errorTextColor: c("danger-text")
    };
    host.removeChild(probe);
    return v;
  }

  /* 라이브러리가 만든 SVG 의 겉모양을 토큰으로 덮는다. 값이 var() 라 밝음·어두움을 그대로 따라간다.
     그림자·그라데이션 없음, 모서리 6, 선 text-2, 라벨 바탕 surface(마스크 역할), 초점(.focal)만 accent */
  const THEME_CSS = [
    ".node rect, .node polygon, .node circle, .node ellipse, .node path { stroke-width: 1px; filter: none; }",
    ".node rect { rx: 6px; ry: 6px; }",
    ".node.focal rect, .node.focal polygon, .node.focal circle, .node.focal ellipse, .node.focal path { fill: var(--cherrie-accent-soft); stroke: var(--cherrie-accent); stroke-width: 1.2px; }",
    ".nodeLabel, .nodeLabel p, .label, .label text { color: var(--cherrie-text); fill: var(--cherrie-text); font-weight: 500; }",
    ".cluster rect { rx: 8px; ry: 8px; fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); stroke-width: 1px; stroke-dasharray: 4 4; }",
    ".cluster-label, .cluster-label span, .cluster-label p, .cluster text { color: var(--cherrie-text-3); fill: var(--cherrie-text-3); font-weight: 600; }",
    ".flowchart-link, .edgePath .path, path.transition, .relationshipLine { stroke: var(--cherrie-text-2); stroke-width: 1.2px; }",
    ".arrowheadPath, .marker, .marker.cross { fill: var(--cherrie-text-2); stroke: var(--cherrie-text-2); }",
    ".edgeLabel, .edgeLabel p, .edgeLabel span, .labelBkg { background-color: var(--cherrie-surface); color: var(--cherrie-text-2); font: 500 12px var(--cherrie-font-sans); }",
    "foreignObject { overflow: visible; }", /* 라벨 폭은 라이브러리가 글꼴 적용 전에 재서 한글·대문자가 잘릴 수 있다 */
    ".edgeLabel rect { fill: var(--cherrie-surface); opacity: 1; }",
    ".edgeLabel text, .edgeLabel tspan { fill: var(--cherrie-text-2); }",
    /* 시퀀스 */
    "rect.actor, .actor { fill: var(--cherrie-surface); stroke: var(--cherrie-border-strong); stroke-width: 1px; rx: 6px; ry: 6px; }",
    "text.actor, text.actor > tspan { fill: var(--cherrie-text); stroke: none; font: 600 13px var(--cherrie-font-sans); }",
    ".actor-line { stroke: var(--cherrie-border-strong); stroke-width: 1px; stroke-dasharray: 3 3; }",
    ".messageLine0, .messageLine1 { stroke: var(--cherrie-text-2); stroke-width: 1.2px; }",
    ".messageLine1 { stroke-dasharray: 5 4; }",
    "#arrowhead path, #crosshead path, #filled-head path { fill: var(--cherrie-text-2); stroke: var(--cherrie-text-2); }",
    ".messageText, .messageText > tspan { fill: var(--cherrie-text-2) !important; stroke: none !important; font: 500 12px var(--cherrie-font-sans) !important; }",
    ".sequenceNumber { fill: var(--cherrie-surface); }",
    ".activation0, .activation1, .activation2 { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-text-2); stroke-width: 1px; }",
    ".note { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); stroke-width: 1px; }",
    ".noteText, .noteText > tspan { fill: var(--cherrie-text); stroke: none; font: 400 12px var(--cherrie-font-sans); }",
    ".labelBox { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); }",
    ".labelText, .labelText > tspan, .loopText, .loopText > tspan { fill: var(--cherrie-text); stroke: none; }",
    ".loopLine { stroke: var(--cherrie-border-strong); stroke-dasharray: 4 3; }",
    /* 상태도 */
    ".statediagram-state rect, .stateGroup rect { rx: 6px; ry: 6px; }",
    ".node circle.state-start, .node circle.state-end { fill: var(--cherrie-text); stroke: var(--cherrie-text); }",
    "#statediagram-barbEnd, .transition + marker path { fill: var(--cherrie-text-2); stroke: var(--cherrie-text-2); }",
    ".statediagram-cluster rect { fill: var(--cherrie-surface-sunken); stroke: var(--cherrie-border-strong); }"
  ].join("\n");

  function config(host) {
    const fam = getComputedStyle(host).getPropertyValue("--cherrie-font-sans").trim() || "sans-serif";
    return {
      startOnLoad: false, securityLevel: "strict", theme: "base", themeVariables: themeVariables(host), themeCSS: THEME_CSS, fontFamily: fam,
      flowchart: { curve: "step", nodeSpacing: 48, rankSpacing: 80, padding: 16, useMaxWidth: false },
      sequence: {
        useMaxWidth: false, mirrorActors: false, width: 152, height: 48, actorMargin: 48, boxMargin: 12, boxTextMargin: 8, noteMargin: 12, messageMargin: 40, diagramMarginX: 16, diagramMarginY: 16,
        actorFontFamily: fam, actorFontSize: 13, actorFontWeight: 600, messageFontFamily: fam, messageFontSize: 12, messageFontWeight: 500, noteFontFamily: fam, noteFontSize: 12, noteFontWeight: 400
      },
      state: { useMaxWidth: false }
    };
  }

  function dedent(text) {
    const lines = text.replace(/\r\n?/g, "\n").replace(/^\n+|\s+$/g, "").split("\n");
    let min = Infinity;
    lines.forEach(l => { if (l.trim()) min = Math.min(min, /^[ \t]*/.exec(l)[0].length); });
    if (!isFinite(min) || !min) return lines.join("\n");
    return lines.map(l => l.slice(min)).join("\n");
  }

  function mk(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function iconBtn(label, icon, part) {
    const anchor = mk("span", "cherrie-tooltip-anchor");
    anchor.setAttribute("data-cherrie", "tooltip");
    const b = mk("button", "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon");
    b.type = "button"; b.setAttribute("aria-label", label);
    b.setAttribute("data-cherrie-part", part);
    b.appendChild(Cherrie.icon(icon));
    anchor.appendChild(b);
    anchor.appendChild(mk("span", "cherrie-tooltip", label));
    return { anchor, button: b };
  }

  Cherrie.register("mermaid", root => {
    const srcEl = root.querySelector("[data-mermaid-src]") || root.querySelector("script[type='text/plain']");
    const source = dedent(srcEl ? srcEl.textContent : (root.getAttribute("data-source") || ""));
    const accT = /^\s*accTitle\s*:\s*(.+)$/m.exec(source);
    const accD = /^\s*accDescr\s*:\s*(.+)$/m.exec(source) || /accDescr\s*\{([\s\S]*?)\}/.exec(source);
    const title = root.getAttribute("data-title") || (accT && accT[1].trim()) || "다이어그램";
    /* 캡션: 이 그림이 말하는 주장 한 문장. data-caption 이 먼저, 없으면 원문의 accDescr */
    const caption = (root.getAttribute("data-caption") || (accD && accD[1].replace(/\s+/g, " ").trim()) || "");
    const id = ++uid;
    let z = 1, auto = true, nat = null, state = "idle", view = "diagram", dead = false;
    const was = kept.get(root);
    kept.delete(root);
    if (was) { z = was.z; auto = was.auto; }

    root.classList.add("cherrie-mermaid");
    if (srcEl) srcEl.remove();
    root.textContent = "";
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", title);

    /* 머리줄 */
    const head = mk("div", "cherrie-mermaid__head");
    head.appendChild(mk("span", "cherrie-mermaid__title", title));
    const tabs = mk("div", "cherrie-tabs cherrie-tabs--segmented");
    const list = mk("div", "cherrie-tabs__list"); list.setAttribute("role", "tablist"); list.setAttribute("aria-label", `${title} 보기 방식`);
    list.setAttribute("data-cherrie-part", "tablist");
    const tabD = mk("button", "cherrie-tabs__tab", "다이어그램");
    const tabS = mk("button", "cherrie-tabs__tab", "원문");
    [tabD, tabS].forEach((t, i) => {
      t.type = "button"; t.setAttribute("role", "tab");
      t.id = `cherrie-mmd-tab-${id}-${i}`;
      t.setAttribute("data-cherrie-part", "tab");
      t.setAttribute("data-mermaid-view", i ? "source" : "diagram");
    });
    list.appendChild(tabD); list.appendChild(tabS); tabs.appendChild(list); head.appendChild(tabs);

    const tools = mk("div", "cherrie-mermaid__tools");
    const zoomOut = iconBtn("축소", "magnifying-glass-minus", "zoom-out");
    const zoomLabel = mk("span", "cherrie-mermaid__zoom", "100%");
    zoomLabel.setAttribute("data-cherrie-part", "zoom-label");
    const zoomIn = iconBtn("확대", "magnifying-glass-plus", "zoom-in");
    const fitBtn = iconBtn("화면에 맞추기", "corners-in", "fit");
    const zoomGroup = mk("div", "cherrie-mermaid__tools");
    [zoomOut.anchor, zoomLabel, zoomIn.anchor, fitBtn.anchor].forEach(n => { zoomGroup.appendChild(n); });
    const copyBtn = iconBtn("원문 복사", "copy", "copy");
    tools.appendChild(zoomGroup); tools.appendChild(mk("span", "cherrie-mermaid__sep")); tools.appendChild(copyBtn.anchor);
    head.appendChild(tools);
    root.appendChild(head);

    /* 본문 */
    const body = mk("div", "cherrie-mermaid__body");
    const viewport = mk("div", "cherrie-mermaid__viewport");
    viewport.tabIndex = 0; viewport.setAttribute("role", "region"); viewport.setAttribute("aria-label", `${title} 그림`);
    viewport.setAttribute("data-cherrie-part", "viewport");
    const sizer = mk("div", "cherrie-mermaid__sizer");
    const stage = mk("div", "cherrie-mermaid__stage");
    sizer.appendChild(stage); viewport.appendChild(sizer);
    const wait = mk("div", "cherrie-mermaid__wait"); wait.setAttribute("aria-busy", "true");
    wait.appendChild(mk("span", "cherrie-skeleton cherrie-skeleton--title"));
    wait.appendChild(mk("span", "cherrie-skeleton cherrie-skeleton--block"));
    const sr = mk("span", "cherrie-sr-only", "다이어그램을 그리는 중입니다."); wait.appendChild(sr);
    const err = mk("div", "cherrie-mermaid__error"); err.hidden = true;
    const srcPre = mk("pre", "cherrie-mermaid__source", source); srcPre.hidden = true; srcPre.tabIndex = 0;
    srcPre.setAttribute("role", "region"); srcPre.setAttribute("aria-label", `${title} 원문`);
    srcPre.setAttribute("data-cherrie-part", "source");
    viewport.hidden = true;
    [wait, viewport, err, srcPre].forEach(n => { body.appendChild(n); });
    root.appendChild(body);
    if (caption) {
      root.classList.add("cherrie-mermaid--captioned");
      root.appendChild(mk("figcaption", "cherrie-mermaid__caption", caption));
    }
    const status = mk("span", "cherrie-mermaid__status"); status.setAttribute("role", "status");
    status.setAttribute("data-cherrie-part", "status");
    root.appendChild(status);

    /* 처음 보기(다시 붙으면 이어받은 보기)는 그리기가 적는다. 탭 상태는 동작이 이 값을 보고 맞춘다 */
    function setView(v) {
      view = v;
      const isD = v === "diagram";
      root.setAttribute("data-view", v);
      tabD.setAttribute("aria-selected", String(isD)); tabD.tabIndex = isD ? 0 : -1;
      tabS.setAttribute("aria-selected", String(!isD)); tabS.tabIndex = isD ? -1 : 0;
      refreshPanels();
    }
    const onView = e => { view = e.detail.view === "source" ? "source" : "diagram"; refreshPanels(); };
    root.addEventListener("cherrie-mermaid:view", onView);
    /* state: idle(아직 안 그림) · loading · drawn · error. 바깥(캡처 도구·시험)이 그리기가 끝났는지 알 수 있게 data-status 로도 둔다 */
    function refreshPanels() {
      const isD = view === "diagram";
      root.setAttribute("data-status", state);
      wait.hidden = !(isD && (state === "idle" || state === "loading"));
      viewport.hidden = !(isD && state === "drawn");
      err.hidden = !(isD && state === "error");
      srcPre.hidden = isD;
      zoomGroup.hidden = !(isD && state === "drawn");
    }


    /* 확대·축소·맞추기 */
    if (root.hasAttribute("data-max")) root.style.setProperty("--_max", root.getAttribute("data-max"));
    const hint = document.createElement("p");
    hint.className = "cherrie-mermaid__overflow-hint";
    hint.textContent = "그림이 넓어 옆으로 넘겨 보아야 합니다(가로 스크롤).";
    viewport.parentNode.insertBefore(hint, viewport.nextSibling);
    function apply() {
      if (!nat) return;
      root.style.setProperty("--_z", String(z));
      sizer.style.width = `${Math.ceil(nat.w * z)}px`;
      sizer.style.height = `${Math.ceil(nat.h * z)}px`;
      // 실제로 가로로 넘칠 때만(계산값 대신 상자의 스크롤 폭으로 판정)
      root.toggleAttribute("data-overflow-x", viewport.scrollWidth - viewport.clientWidth > 24 && !(auto && z < 1)); // 반올림으로 생기는 몇 px 넘침은 무시
      root.setAttribute("data-zoom", String(z));
    }
    /* 저절로 줄이는 한도. 두 렌더러(Mermaid·Armatura) 모두 같다. 이보다 더 줄여야 들어가면 줄이지 않고(100%) 가로 스크롤로 보인다.
       390 폭에서 Mermaid 그림을 61% 로 줄여 13px 상자 글자가 8px 남짓이 되던 것을 막는다(13px × 0.7 ≈ 9px).
       0.85 로 올리면 700 폭에서 76% 로 다 보이던 그림까지 100% + 가로 스크롤이 된다 */
    const READABLE = 0.7;
    let fitAll = was ? was.fitAll : false;   // 「화면에 맞추기」를 눌렀으면 한도 없이 맞춘다(창 크기가 바뀌어도)
    function fit(force = fitAll) {
      if (!nat) return;
      const avail = viewport.clientWidth - 2 * parseFloat(getComputedStyle(viewport).paddingLeft || 0);
      z = Math.max(0.25, Math.min(1, avail > 0 ? avail / nat.w : 1));
      if (!force && z < READABLE) z = 1;
      apply();
    }
    const onZoom = e => { auto = false; fitAll = false; z = e.detail.zoom; apply(); };
    const onFit = () => { auto = true; fitAll = true; fit(); };
    root.addEventListener("cherrie-mermaid:zoom", onZoom);
    root.addEventListener("cherrie-mermaid:fit", onFit);
    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => { if (auto && state === "drawn" && view === "diagram") fit(); });
      ro.observe(viewport);
    }

    /* 원문 복사는 동작이 맡는다(원문 칸 data-cherrie-part="source" 의 글자) */

    /* 오류 상자 */
    function showError(e) {
      const raw = (e && (e.str || e.message)) || String(e);
      const m = /line\s+(\d+)/i.exec(raw);
      const line = m ? +m[1] : 0;
      err.textContent = "";
      const box = mk("div", "cherrie-alert cherrie-alert--danger"); box.setAttribute("role", "alert");
      box.appendChild(Cherrie.icon("warning-circle"));
      const b = mk("div", "cherrie-alert__body");
      b.appendChild(mk("div", "cherrie-alert__title", line ? `다이어그램 문법 오류: ${line}번째 줄` : "다이어그램을 그리지 못했습니다"));
      b.appendChild(mk("div", "cherrie-alert__text", "원문을 고친 뒤 다시 확인해 주세요. 아래 메시지에 틀린 자리가 적혀 있습니다."));
      b.appendChild(mk("pre", "cherrie-mermaid__msg", raw.trim()));
      if (line) {
        const rows = source.split("\n"), ex = mk("div", "cherrie-mermaid__excerpt");
        for (let i = Math.max(1, line - 2); i <= Math.min(rows.length, line + 1); i++) {
          const l = mk("span", "cherrie-mermaid__ln", rows[i - 1] || " ");
          l.setAttribute("data-n", String(i));
          if (i === line) l.setAttribute("data-err", "");
          ex.appendChild(l);
        }
        b.appendChild(ex);
      }
      box.appendChild(b); err.appendChild(box);
      state = "error";
      refreshPanels();
    }

    function cleanLeftovers(rid) {
      [rid, `d${rid}`].forEach(x => { const n = document.getElementById(x); if (n) n.remove(); });
    }

    /* 그리기 */
    /* Armatura 렌더: 흐름도·상태도·시퀀스의 일부 문법은 Diagram 규칙대로 직접 그린다.
       data-renderer="mermaid" 면 건너뛰고, 지원 밖이면 null 이 와서 아래 Mermaid 렌더로 간다 */
    const forced = (root.getAttribute("data-renderer") || "").toLowerCase() === "mermaid";
    let own = null; // "armatura" 로 그렸으면 그 이름
    function tryOwn() {
      if (forced || !source.trim() || !(window.Cherrie && Cherrie.diagram && Cherrie.diagram.fromMermaid)) return Promise.resolve(null);
      const o = { caption };
      const dt = root.getAttribute("data-title");
      if (dt) o.title = dt;
      return Promise.resolve(Cherrie.diagram.fromMermaid(source, o)).catch(() => null);
    }
    function showOwn(fig) {
      if (dead) return;
      const svg = fig.querySelector("svg");
      const meta = fig.__armaturaDiagram || {};
      const w = meta.width || 600, h = meta.height || 300;
      svg.setAttribute("width", String(w)); svg.setAttribute("height", String(h));
      svg.style.cssText = `width:${w}px;height:${h}px;max-width:none;min-width:0`;
      const wrap = mk("div", "cherrie-diagram cherrie-diagram--bare cherrie-diagram--rendered");
      wrap.setAttribute("data-renderer", "armatura");
      wrap.appendChild(svg);
      stage.innerHTML = ""; stage.appendChild(wrap);
      if (meta.overBudget && !root.querySelector(".cherrie-diagram__budget")) {
        const note = mk("p", "cherrie-text cherrie-text--caption cherrie-text--subtle cherrie-diagram__budget", "노드가 많습니다 — 개요와 세부로 나눠 그리기를 권합니다");
        note.style.padding = "0 var(--cherrie-space-16) var(--cherrie-space-12)";
        root.insertBefore(note, status);
      }
      own = "armatura";
      root.setAttribute("data-renderer-used", "armatura");
      nat = { w, h };
      const first = state !== "drawn";
      state = "drawn";
      refreshPanels();
      if (first) { stage.classList.remove("cherrie-mermaid__rendered"); void stage.offsetWidth; stage.classList.add("cherrie-mermaid__rendered"); }
      /* 칸보다 조금 넓은 그림(70% 이상으로 줄여 들어가는 그림)은 칸에 맞춰 줄인다. 글자가 70% 밑으로 작아질 만큼 넓은 그림은
         읽을 수 있는 크기를 지켜 100%로 두고 가로로 넘긴다. 「화면에 맞추기」를 누르면 그때는 끝까지 줄인다 */
      auto = true; fit();
    }

    function draw() {
      if (dead) return;
      if (own === "armatura") return; // 클래스로 칠해져 테마가 바뀌어도 다시 그릴 필요가 없다
      if (state === "idle") state = "loading";
      return tryOwn().then(fig => {
        if (dead) return;
        if (fig) { showOwn(fig); return; }
        root.setAttribute("data-renderer-used", "mermaid");
        return drawMermaid();
      });
    }

    function drawMermaid() {
      if (dead) return;
      if (!window.mermaid) {
        showError(new Error("다이어그램 라이브러리(mermaid)를 불러오지 못했습니다. 원문 탭에서 내용을 볼 수 있습니다."));
        return;
      }
      if (!source.trim()) { showError(new Error("그릴 내용이 없습니다.")); return; }
      return enqueue(() => {
        const rid = `cherrie-mmd-svg-${id}-${++uid}`;
        const key = `${themeOf(root)}\u0000${source}`;
        if (cache[key]) return Promise.resolve({ svg: cache[key] }).then(onDrawn);
        try {
          window.mermaid.initialize(config(root));
        } catch (e) { /* 이미 초기화됐으면 그대로 */ }
        return Promise.resolve(window.mermaid.parse(source)).then(() => window.mermaid.render(rid, source)).then(out => {
          cleanLeftovers(rid);
          cache[key] = out.svg;
          return onDrawn(out);
        }).catch(e => {
          cleanLeftovers(rid);
          showError(e);
        });
        function onDrawn(out) {
          if (dead) return;
          stage.innerHTML = out.svg;
          const svg = stage.querySelector("svg");
          const vb = svg && svg.viewBox && svg.viewBox.baseVal;
          const w = vb && vb.width ? vb.width : parseFloat(svg.getAttribute("width")) || 600;
          const h = vb && vb.height ? vb.height : parseFloat(svg.getAttribute("height")) || 300;
          svg.setAttribute("width", String(w)); svg.setAttribute("height", String(h));
          svg.style.maxWidth = "none";
          /* 그림은 하나의 이미지로 읽힌다. accTitle 이 있으면 라이브러리가 단 제목·설명 연결을 그대로 쓴다 */
          svg.setAttribute("role", "img");
          if (!svg.getAttribute("aria-labelledby")) svg.setAttribute("aria-label", caption ? `${title}. ${caption}` : title);
          nat = { w, h };
          const first = state !== "drawn";
          state = "drawn";
          refreshPanels();
          if (first) { stage.classList.remove("cherrie-mermaid__rendered"); void stage.offsetWidth; stage.classList.add("cherrie-mermaid__rendered"); }
          if (auto) fit(); else apply();
        }
      });
    }

    let io = null;
    const entry = { root, redraw() { if (state !== "idle" && !dead) draw(); } };
    instances = instances.filter(i => i.root.isConnected);
    instances.push(entry);
    setView(was ? was.view : "diagram");
    root.setAttribute("data-zoom", String(z));
    refreshPanels();
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(items => {
        if (items.some(i => i.isIntersecting)) { io.disconnect(); io = null; draw(); }
      }, { rootMargin: "200px" });
      io.observe(root);
    } else draw();

    root.__armaturaMermaid = { redraw: draw, source() { return source; } };

    return function cleanup() {
      dead = true;
      root.removeEventListener("cherrie-mermaid:view", onView);
      root.removeEventListener("cherrie-mermaid:zoom", onZoom);
      root.removeEventListener("cherrie-mermaid:fit", onFit);
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      instances = instances.filter(x => x !== entry);
      kept.set(root, { view, z, auto, fitAll });
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 그린 칸을 걷고 원문 요소를 되돌려 둔다 */
      root.textContent = "";
      if (srcEl) root.appendChild(srcEl);
      delete root.__armaturaMermaid;
    };
  });

  /* data-theme 이 바뀌면 그 상자 안에서 이미 그린 것을 새 색으로 다시 그린다.
     쪽(html)뿐 아니라 Example 캔버스처럼 안쪽 상자의 테마가 바뀌어도 그 안 그림만 다시 그린다 */
  function redrawWithin(box) {
    instances = instances.filter(i => i.root.isConnected);
    instances.slice().forEach(i => { if (!box || box.contains(i.root)) i.redraw(); });
  }
  new MutationObserver(records => {
    const boxes = records.map(r => r.target);
    if (boxes.includes(document.documentElement)) redrawWithin(null);
    else boxes.forEach(redrawWithin);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"], subtree: true });
  /* 시스템 자동 모드(data-theme 없음)에서 운영체제 테마가 바뀌면 다시 그린다 */
  if (window.matchMedia) {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      instances = instances.filter(i => i.root.isConnected);
      instances.slice().forEach(i => { if (!i.root.closest("[data-theme]")) i.redraw(); });
    };
    if (mq.addEventListener) mq.addEventListener("change", onScheme);
  }

  Cherrie.mermaid = {
    /* 코드로 그리는 쪽: 요소를 만들어 붙이면 data-cherrie 로 자동 연결된다 */
    create(source, opts) {
      opts ??= {};
      const el = document.createElement("figure");
      el.setAttribute("data-cherrie", "mermaid");
      if (opts.title) el.setAttribute("data-title", opts.title);
      if (opts.renderer) el.setAttribute("data-renderer", opts.renderer);
      const s = document.createElement("script");
      s.type = "text/plain";s.setAttribute("data-mermaid-src", "");s.textContent = source;
      el.appendChild(s);
      return el;
    },
    redrawAll() { instances.slice().forEach(i => { i.redraw(); }); }
  };
})();

/* ── metadata-list.js ── */
/* MetadataList — 복사가 성공한 뒤에만 체크를 보인다. 단추 이름(aria-label)은 작성자 것을 그대로 두고 「복사했습니다.」는 알림 칸만 읽는다. */
(() => {
  const states = new WeakMap();
  Cherrie.register("metadata-list", root => {
    const timers = new Map();
    function restore(button) {
      clearTimeout(timers.get(button)); timers.delete(button);
      button.removeAttribute("data-copied");
      const icon = button.querySelector(".cherrie-icon"); if (icon) icon.replaceWith(Cherrie.icon("copy"));
    }
    function copy(button) {
      const value = button.getAttribute("data-copy");
      if (value === null || !navigator.clipboard || !navigator.clipboard.writeText) { restore(button); status("이 환경에서는 복사할 수 없습니다. 값을 선택해 직접 복사해 주세요."); return Promise.resolve(false); }
      return navigator.clipboard.writeText(value).then(() => {
        if (!button.hasAttribute("aria-label")) button.setAttribute("aria-label", "값 복사");
        button.setAttribute("data-copied", "");
        const icon = button.querySelector(".cherrie-icon"); if (icon) icon.replaceWith(Cherrie.icon("check"));
        status("복사했습니다.");
        clearTimeout(timers.get(button));
        timers.set(button, setTimeout(() => { restore(button); }, 1500));
        return true;
      }, () => { restore(button); status("복사하지 못했습니다. 값을 선택해 직접 복사해 주세요."); return false; });
    }
    const live = document.createElement("span"); live.className = "cherrie-sr-only"; live.setAttribute("role", "status");
    root.insertAdjacentElement("afterend", live);
    function status(message) { live.textContent = message; }
    function click(e) { const button = e.target.closest("button[data-copy]"); if (button && root.contains(button)) copy(button); }
    root.addEventListener("click", click); states.set(root, copy);
    return () => { root.removeEventListener("click", click); timers.forEach(clearTimeout); states.delete(root); live.remove(); };
  });
  Cherrie.metadataList = { copy(button) { button = Cherrie.byId(button); const root = button && button.closest('[data-cherrie~="metadata-list"]'); return root && states.has(root) ? states.get(root)(button) : Promise.resolve(false); } };
})();

/* ── mobile-nav.js ── */
/* MobileNav — 아래 탭 막대와 전체 화면 메뉴.
   탭 막대: <nav class="cherrie-mobile-nav" data-cherrie="mobile-nav" data-select>. data-select 가 있으면 누른 탭이 선택된다(aria-current="page"),
            이벤트 cherrie-mobile-nav:select (detail.item).
   전체 화면 메뉴: <dialog class="cherrie-mobile-menu" id="id" data-cherrie="mobile-menu" aria-label="메뉴"><div class="cherrie-mobile-menu__panel">…</div></dialog>
            여는 단추 data-cherrie-open="id", 닫는 단추 data-cherrie-close, 메뉴 안 링크를 누르면 닫힌다. Esc·포커스 가두기·복귀는 <dialog> 가 한다. */
(() => {
  function isMenu(el) {
    return !!el && el.tagName === "DIALOG" && /(^|\s)mobile-menu(\s|$)/.test(el.getAttribute("data-cherrie") || "");
  }

  function setOpener(menu, expanded) {
    [].forEach.call(document.querySelectorAll(`[data-cherrie-open="${menu.id}"]`), b => {
      b.setAttribute("aria-expanded", expanded ? "true" : "false");
    });
  }

  function open(idOrEl) {
    const menu = Cherrie.byId(idOrEl);
    if (!isMenu(menu) || !Cherrie.modal.open(menu)) return;
    setOpener(menu, true);
    const first = menu.querySelector(".cherrie-mobile-menu__link");
    if (first) first.focus();
  }

  function close(idOrEl) {
    Cherrie.modal.close(Cherrie.byId(idOrEl));
  }

  Cherrie.register("mobile-menu", menu => {
    if (!isMenu(menu)) return null;
    const unbind = Cherrie.modal.bind(menu, () => { close(menu); });
    function onClick(e) {
      const c = e.target.closest && e.target.closest("[data-cherrie-close], a[href]");
      if (c && menu.contains(c)) close(menu);
    }
    function onClose() { setOpener(menu, false); }
    menu.addEventListener("click", onClick);
    menu.addEventListener("close", onClose);
    return function cleanup() {
      unbind();
      menu.removeEventListener("click", onClick);
      menu.removeEventListener("close", onClose);
    };
  });

  Cherrie.register("mobile-nav", nav => {
    function onClick(e) {
      if (!nav.hasAttribute("data-select")) return;
      const item = e.target.closest && e.target.closest(".cherrie-mobile-nav__item");
      if (!item || !nav.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      [].forEach.call(nav.querySelectorAll('[aria-current="page"]'), n => { n.removeAttribute("aria-current"); });
      item.setAttribute("aria-current", "page");
      nav.dispatchEvent(new CustomEvent("cherrie-mobile-nav:select", { bubbles: true, detail: { item } }));
    }
    nav.addEventListener("click", onClick);
    return function cleanup() { nav.removeEventListener("click", onClick); };
  });

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!btn) return;
    const target = Cherrie.byId(btn.getAttribute("data-cherrie-open"));
    if (isMenu(target)) { e.preventDefault(); open(target); }
  });

  Cherrie.mobileNav = { open, close };
})();

/* ── multi-select.js ── */
/* MultiSelect — 여러 개를 골라 칸 안 태그로 보이는 선택 상자 (WAI-ARIA combobox + 다중 선택 listbox).
   마크업: <div class="cherrie-multi-select" data-cherrie="multi-select" data-name="폼이름" data-max-visible="3"> 안에
   .cherrie-multi-select__control > .cherrie-multi-select__tags > input.cherrie-multi-select__input, 옵션 원천 <select class="cherrie-multi-select__source" hidden multiple>. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 옵션·고른 값. 다시 붙으면 이어받는다

  function setup(root) {
    const LB = Cherrie.listbox;
    const control = root.querySelector(".cherrie-multi-select__control");
    const tagsBox = root.querySelector(".cherrie-multi-select__tags");
    const input = root.querySelector(".cherrie-multi-select__input");
    if (!control || !tagsBox || !input) return null;
    const was = kept.get(root);
    kept.delete(root);
    let options = was ? was.options : LB.parseSource(root.querySelector(".cherrie-multi-select__source"));
    let picked = was ? was.picked : options.filter(o => o.selected);
    const maxVisible = parseInt(root.getAttribute("data-max-visible") || "3", 10);
    const max = parseInt(root.getAttribute("data-max") || "0", 10);
    const placeholder = input.getAttribute("placeholder") || "";
    const ownName = input.getAttribute("name");
    const name = root.getAttribute("data-name") || ownName;
    input.removeAttribute("name");

    input.setAttribute("role", "combobox");
    input.setAttribute("autocomplete", "off");

    const more = document.createElement("span");
    more.className = "cherrie-tag cherrie-multi-select__more";
    more.hidden = true;
    tagsBox.insertBefore(more, input);

    const values = document.createElement("span");
    values.hidden = true;
    root.appendChild(values);

    const clear = document.createElement("button");
    clear.type = "button"; clear.className = "cherrie-multi-select__clear"; clear.tabIndex = -1; clear.hidden = true;
    clear.setAttribute("aria-label", "모두 지우기");
    clear.appendChild(Cherrie.icon("x", { weight: "bold" }));
    const toggle = document.createElement("button");
    toggle.type = "button"; toggle.className = "cherrie-multi-select__toggle"; toggle.tabIndex = -1;
    toggle.setAttribute("aria-label", "목록 열기");
    toggle.appendChild(Cherrie.icon("caret-down", { weight: "bold" }));
    control.appendChild(clear);
    control.appendChild(toggle);

    const lb = LB.create({
      input, anchor: root, multiple: true, id: `${input.id || `cherrie-ms-${Math.random().toString(36).slice(2, 7)}`}-list`,
      onOpen() { renderList(); },
      onSelect(opt) { toggleOpt(opt); }
    });

    function inactive() { return input.disabled || input.readOnly; }
    function isPicked(v) { return picked.some(o => String(o.value) === String(v)); }

    function renderList() {
      const q = input.value;
      const items = LB.filter(options, q).map(o => {
        // 개수 상한에 닿으면 안 고른 항목은 꺼 둔다.
        if (max && picked.length >= max && !isPicked(o.value)) return Object.assign({}, o, { disabled: true });
        return o;
      });
      const prev = lb.hasActive();
      lb.render(items, { query: q, emptyText: root.getAttribute("data-empty") || "결과가 없습니다" });
      lb.setSelected(picked.map(o => o.value));
      if (lb.isOpen() && q.trim()) lb.setActive(0, false);
      return prev;
    }

    function drawTags() {
      Array.prototype.slice.call(tagsBox.querySelectorAll(".cherrie-multi-select__tag")).forEach(n => { n.remove(); });
      picked.forEach((o, i) => {
        const t = document.createElement("span");
        t.className = "cherrie-tag cherrie-multi-select__tag";
        if (i >= maxVisible) t.setAttribute("data-extra", "");
        const txt = document.createElement("span");
        txt.className = "cherrie-tag__text";
        txt.textContent = o.label;
        const rm = document.createElement("button");
        rm.type = "button"; rm.className = "cherrie-tag__remove";
        rm.setAttribute("aria-label", `${o.label} 지우기`);
        rm.appendChild(Cherrie.icon("x", { weight: "bold" }));
        rm.addEventListener("mousedown", e => { e.preventDefault(); });
        rm.addEventListener("click", () => { if (!inactive()) { removeOpt(o); input.focus(); } });
        t.appendChild(txt);
        t.appendChild(rm);
        tagsBox.insertBefore(t, more);
      });
      const extra = picked.length - maxVisible;
      more.hidden = extra <= 0;
      more.textContent = extra > 0 ? `+${extra}` : "";
      more.setAttribute("aria-label", extra > 0 ? `외 ${extra}개 더 선택됨` : "");
      input.setAttribute("placeholder", picked.length ? "" : placeholder);
      clear.hidden = !picked.length;
    }

    function syncValues() {
      values.textContent = "";
      if (name) picked.forEach(o => {
        const h = document.createElement("input");
        h.type = "hidden"; h.name = name; h.value = o.value;
        values.appendChild(h);
      });
      drawTags();
      lb.setSelected(picked.map(o => o.value));
      const ev = new CustomEvent("cherrie-multi-select:change", { bubbles: true, detail: { values: picked.map(o => o.value), options: picked.slice() } });
      root.dispatchEvent(ev);
    }

    function toggleOpt(opt) {
      if (isPicked(opt.value)) { removeOpt(opt); return; }
      if (max && picked.length >= max) return;
      const keep = input.value === "" ? lb.activeIndex() : -1; // 입력 없이 고르는 중이면 활성 행을 그 자리에 둔다
      picked = picked.concat([opt]);
      input.value = "";
      syncValues();
      renderList();
      if (keep >= 0) lb.setActive(Math.min(keep, lb.rowCount() - 1));
      lb.announce(`${opt.label} 선택함. 현재 ${picked.length}개`);
    }

    function removeOpt(opt) {
      const keep = lb.isOpen() && input.value === "" ? lb.activeIndex() : -1;
      picked = picked.filter(o => String(o.value) !== String(opt.value));
      syncValues();
      if (lb.isOpen()) { renderList(); if (keep >= 0) lb.setActive(Math.min(keep, lb.rowCount() - 1)); }
      lb.announce(`${opt.label} 지움. 현재 ${picked.length}개`);
    }

    function clearAll() {
      if (!picked.length) return;
      picked = [];
      syncValues();
      if (lb.isOpen()) renderList();
      lb.announce("모두 지움");
    }

    function onInput() { if (inactive()) return; if (lb.isOpen()) renderList(); else lb.open(); }

    function onKey(e) {
      if (inactive()) return;
      if (lb.keydown(e)) return;
      if (e.key === "Backspace" && input.value === "" && picked.length && !e.isComposing) {
        e.preventDefault();
        removeOpt(picked[picked.length - 1]);
      }
    }

    function onControlDown(e) {
      if (inactive()) return;
      if (e.target === input || (e.target.closest && e.target.closest("button"))) return;
      e.preventDefault();
      input.focus();
    }
    function onInputClick() { if (!inactive() && !lb.isOpen()) lb.open(); }
    function onFocusOut(e) {
      if (e.relatedTarget && root.contains(e.relatedTarget)) return;
      lb.close();
      input.value = "";
    }
    function btnDown(e) { e.preventDefault(); }
    function onToggle() { if (inactive()) return; if (lb.isOpen()) lb.close(); else { input.focus(); lb.open(); } }
    function onClear() { if (inactive()) return; clearAll(); input.focus(); }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    input.addEventListener("click", onInputClick);
    control.addEventListener("mousedown", onControlDown);
    root.addEventListener("focusout", onFocusOut);
    toggle.addEventListener("mousedown", btnDown);
    clear.addEventListener("mousedown", btnDown);
    toggle.addEventListener("click", onToggle);
    clear.addEventListener("click", onClear);

    drawTags();
    if (name) picked.forEach(o => {
      const h = document.createElement("input");
      h.type = "hidden"; h.name = name; h.value = o.value;
      values.appendChild(h);
    });

    const api = {
      setOptions(list) { options = (list || []).slice(); if (lb.isOpen()) renderList(); },
      setValue(vals) {
        picked = [];
        (vals || []).forEach(v => {
          const f = options.filter(o => String(o.value) === String(v))[0];
          if (f) picked.push(f);
        });
        syncValues();
        if (lb.isOpen()) renderList();
      },
      getValue() { return picked.map(o => o.value); },
      open() { if (!inactive()) { input.focus(); lb.open(); } },
      close() { lb.close(); },
      clear: clearAll
    };
    inst.set(root, api);

    return function cleanup() {
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("click", onInputClick);
      control.removeEventListener("mousedown", onControlDown);
      root.removeEventListener("focusout", onFocusOut);
      toggle.removeEventListener("mousedown", btnDown);
      clear.removeEventListener("mousedown", btnDown);
      toggle.removeEventListener("click", onToggle);
      clear.removeEventListener("click", onClear);
      lb.destroy();
      clear.remove(); toggle.remove(); more.remove(); values.remove();
      tagsBox.querySelectorAll(".cherrie-multi-select__tag").forEach(n => { n.remove(); });
      inst.delete(root);
      kept.set(root, { options, picked });
      if (placeholder) input.setAttribute("placeholder", placeholder); else input.removeAttribute("placeholder");
      if (ownName !== null) input.setAttribute("name", ownName);
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-multi-select") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Cherrie.register("multi-select", root => {
    if (Cherrie.listbox) return setup(root);
    let cleanup = null, dead = false;
    Promise.resolve().then(() => { if (!dead) cleanup = setup(root); });
    return () => { dead = true; if (cleanup) cleanup(); };
  });

  Cherrie.multiSelect = {
    setOptions(el, list) { const a = get(el); if (a) a.setOptions(list); },
    setValue(el, vals) { const a = get(el); if (a) a.setValue(vals); },
    getValue(el) { const a = get(el); return a ? a.getValue() : []; },
    open(el) { const a = get(el); if (a) a.open(); },
    close(el) { const a = get(el); if (a) a.close(); },
    clear(el) { const a = get(el); if (a) a.clear(); }
  };
})();

/* ── number-input.js ── */
/* NumberInput — 숫자 입력 칸과 빼기·더하기 단추 (WAI-ARIA spinbutton).
   마크업: <div class="cherrie-number-input" data-cherrie="number-input" data-min="0" data-max="100000" data-step="1000" data-unit="원"> 안에 input.cherrie-number-input__input.
   보이는 칸은 천 단위 쉼표를 달고(입력 중에는 원값), 폼 값은 숨은 input 에 숫자만 담긴다. */
(() => {
  const inst = new WeakMap();

  function num(attr, d) {
    if (attr == null || attr === "") return d;
    const n = Number(attr);
    return isFinite(n) ? n : d;
  }
  function decimals(x) {
    const s = String(x);
    if (s.includes("e-")) return parseInt(s.split("e-")[1], 10);
    const i = s.indexOf(".");
    return i < 0 ? 0 : s.length - i - 1;
  }
  function group(n) {
    let s = String(n);
    const neg = s.charAt(0) === "-";
    if (neg) s = s.slice(1);
    const p = s.split(".");
    p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "-" : "") + p.join(".");
  }

  function setup(root) {
    const input = root.querySelector(".cherrie-number-input__input");
    if (!input) return null;
    const min = num(root.getAttribute("data-min"), null);
    const max = num(root.getAttribute("data-max"), null);
    const step = num(root.getAttribute("data-step"), 1);
    const pageStep = num(root.getAttribute("data-page-step"), step * 10);
    const unit = root.getAttribute("data-unit") || "";
    const plain = root.getAttribute("data-format") === "plain";
    const precision = Math.max(decimals(step), min == null ? 0 : decimals(min), num(root.getAttribute("data-decimals"), 0));
    let value = null;
    let holdTimer = 0, holdIv = 0;

    const name = root.getAttribute("data-name") || input.getAttribute("name");
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    if (name) hidden.name = name;
    input.removeAttribute("name");
    root.appendChild(hidden);

    input.setAttribute("role", "spinbutton");
    input.setAttribute("inputmode", "decimal");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");
    if (min != null) input.setAttribute("aria-valuemin", String(min));
    if (max != null) input.setAttribute("aria-valuemax", String(max));

    function mkBtn(cls, label, icon) {
      const b = document.createElement("button");
      b.type = "button"; b.tabIndex = -1;
      b.className = `cherrie-number-input__btn ${cls}`;
      b.setAttribute("aria-label", label);
      b.appendChild(Cherrie.icon(icon, { weight: "bold" }));
      return b;
    }
    const minus = mkBtn("cherrie-number-input__minus", root.getAttribute("data-minus-label") || "값 줄이기", "minus");
    const plus = mkBtn("cherrie-number-input__plus", root.getAttribute("data-plus-label") || "값 늘리기", "plus");
    root.insertBefore(minus, input);
    let unitEl = null;
    if (unit) {
      unitEl = document.createElement("span");
      unitEl.className = "cherrie-number-input__unit";
      unitEl.textContent = unit;
      unitEl.setAttribute("aria-hidden", "true");
      root.setAttribute("data-has-unit", "");
      root.appendChild(unitEl);
    }
    root.appendChild(plus);

    const field = root.closest(".cherrie-field");
    let errBox = field && field.querySelector(".cherrie-field__error");
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "cherrie-field__error";
      errBox.hidden = true;
      errBox.id = `${input.id || `cherrie-num-${Math.random().toString(36).slice(2, 7)}`}-err`;
      errBox.appendChild(Cherrie.icon("warning-circle"));
      errBox.appendChild(document.createElement("span"));
    }
    Cherrie.fieldError.place(errBox, field, root);
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (errBox.id && !ids.includes(errBox.id)) { ids.push(errBox.id); input.setAttribute("aria-describedby", ids.join(" ")); }

    function inactive() { return input.disabled || input.readOnly; }
    function round(n) { return Number(n.toFixed(precision)); }
    function clamp(n) { if (min != null && n < min) n = min; if (max != null && n > max) n = max; return n; }
    function fmt(n) { return plain ? String(n) : group(n); }
    function outOfRange(n) { return n != null && ((min != null && n < min) || (max != null && n > max)); }

    function parse(str) {
      const s = str.replace(/[,\s]/g, "");
      if (s === "" || s === "-" || s === "." || s === "-.") return null;
      const n = Number(s);
      return isFinite(n) ? n : null;
    }

    function rangeText() {
      const custom = root.getAttribute("data-range-error");
      if (custom) return custom;
      if (min != null && max != null) return `${fmt(min) + unit} 이상 ${fmt(max)}${unit} 이하로 입력해 주세요.`;
      if (min != null) return `${fmt(min) + unit} 이상으로 입력해 주세요.`;
      return `${fmt(max) + unit} 이하로 입력해 주세요.`;
    }

    function showError(on) {
      if (on) {
        errBox.querySelector("span").textContent = rangeText();
        Cherrie.fieldError.place(errBox, field, root);
        errBox.hidden = false;
        input.setAttribute("aria-invalid", "true");
        input.setCustomValidity(errBox.textContent); /* FieldValidate 가 제출 때 이 오류를 알아본다 */
        input.setAttribute("data-range-invalid", "");
      } else if (input.hasAttribute("data-range-invalid")) {
        input.removeAttribute("data-range-invalid");
        input.removeAttribute("aria-invalid");
        input.setCustomValidity("");
        errBox.hidden = true;
      }
    }

    function syncAria() {
      hidden.value = value == null ? "" : String(value);
      if (value == null) { input.removeAttribute("aria-valuenow"); input.removeAttribute("aria-valuetext"); }
      else { input.setAttribute("aria-valuenow", String(value)); input.setAttribute("aria-valuetext", fmt(value) + unit); }
      const lock = inactive();
      minus.disabled = lock || (value != null && min != null && value <= min);
      plus.disabled = lock || (value != null && max != null && value >= max);
    }

    function show(focused) {
      input.value = value == null ? "" : (focused ? String(value) : fmt(value));
    }

    function emit() {
      root.dispatchEvent(new CustomEvent("cherrie-number-input:change", { bubbles: true, detail: { value, valid: !outOfRange(value) } }));
    }

    function commit(announce) {
      const n = parse(input.value);
      value = n == null ? null : round(n);
      show(document.activeElement === input);
      showError(outOfRange(value));
      syncAria();
      if (announce !== false) emit();
    }

    function stepBy(dir, mult) {
      if (inactive()) return;
      let next;
      if (value == null) next = clamp(0);
      else next = clamp(round(value + dir * step * (mult || 1)));
      value = next;
      show(document.activeElement === input);
      showError(false);
      syncAria();
      emit();
    }

    function jump(target) {
      if (inactive() || target == null) return;
      value = target;
      show(document.activeElement === input);
      showError(false);
      syncAria();
      emit();
    }

    function onInput() {
      let v = input.value.replace(/,/g, "");
      const neg = v.charAt(0) === "-" && (min == null || min < 0);
      v = v.replace(/[^\d.]/g, "");
      const dot = v.indexOf(".");
      if (dot >= 0) v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, "");
      if (precision === 0) v = v.replace(/\./g, "");
      else if (dot >= 0) v = v.slice(0, v.indexOf(".") + 1 + precision + 20); // 너무 긴 소수는 확정할 때 반올림한다
      v = (neg ? "-" : "") + v;
      if (v !== input.value) input.value = v;
      const n = parse(v);
      value = n;
      if (!outOfRange(value) && input.hasAttribute("data-range-invalid")) showError(false);
      syncAria();
    }

    function onKey(e) {
      if (inactive()) return;
      const k = e.key;
      if (k === "ArrowUp" || k === "ArrowDown") { e.preventDefault(); stepBy(k === "ArrowUp" ? 1 : -1, e.shiftKey ? 10 : 1); }
      else if (k === "PageUp" || k === "PageDown") { e.preventDefault(); stepBy(k === "PageUp" ? 1 : -1, pageStep / step); }
      else if (k === "Home" && min != null) { e.preventDefault(); jump(min); }
      else if (k === "End" && max != null) { e.preventDefault(); jump(max); }
      else if (k === "Enter") commit();
    }

    function onFocus() { if (!inactive()) { show(true); } }
    function onBlur() { commit(); }

    function stopHold() { clearTimeout(holdTimer); clearInterval(holdIv); holdTimer = 0; holdIv = 0; }
    function holdStart(dir) {
      return e => {
        if (e.button !== 0 || inactive()) return;
        e.preventDefault();
        stepBy(dir, 1);
        holdTimer = setTimeout(() => {
          holdIv = setInterval(() => {
            const b = dir > 0 ? plus : minus;
            if (b.disabled) { stopHold(); return; }
            stepBy(dir, 1);
          }, 80);
        }, 400);
      };
    }
    function btnKeyClick(dir) {
      return e => { if (e.detail === 0) stepBy(dir, 1); }; // 키보드·보조기기가 누른 경우
    }
    const downMinus = holdStart(-1), downPlus = holdStart(1), clickMinus = btnKeyClick(-1), clickPlus = btnKeyClick(1);
    minus.addEventListener("pointerdown", downMinus);
    plus.addEventListener("pointerdown", downPlus);
    minus.addEventListener("click", clickMinus);
    plus.addEventListener("click", clickPlus);
    document.addEventListener("pointerup", stopHold);
    document.addEventListener("pointercancel", stopHold);
    minus.addEventListener("pointerleave", stopHold);
    plus.addEventListener("pointerleave", stopHold);
    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    input.addEventListener("focus", onFocus);
    input.addEventListener("blur", onBlur);

    // 처음 값
    const n0 = parse(input.value);
    value = n0 == null ? null : round(n0);
    show(false);
    showError(outOfRange(value));
    syncAria();

    const api = {
      getValue() { return value; },
      setValue(v) {
        value = v == null || v === "" ? null : round(Number(v));
        show(document.activeElement === input);
        showError(outOfRange(value));
        syncAria();
      },
      refresh() { syncAria(); }
    };
    inst.set(root, api);

    return function cleanup() {
      stopHold();
      minus.removeEventListener("pointerdown", downMinus);
      plus.removeEventListener("pointerdown", downPlus);
      minus.removeEventListener("click", clickMinus);
      plus.removeEventListener("click", clickPlus);
      document.removeEventListener("pointerup", stopHold);
      document.removeEventListener("pointercancel", stopHold);
      minus.removeEventListener("pointerleave", stopHold);
      plus.removeEventListener("pointerleave", stopHold);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("focus", onFocus);
      input.removeEventListener("blur", onBlur);
      minus.remove(); plus.remove(); hidden.remove();
      if (unitEl) unitEl.remove();
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-number-input") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("number-input", setup);
  Cherrie.numberInput = {
    getValue(el) { const a = get(el); return a ? a.getValue() : null; },
    setValue(el, v) { const a = get(el); if (a) a.setValue(v); },
    refresh(el) { const a = get(el); if (a) a.refresh(); }
  };
})();

/* ── otp-input.js ── */
/* OtpInput — 인증번호 칸. 한 칸에 한 자리, 자동 이동, 붙여넣기로 한 번에 채움.
   마크업: <div class="cherrie-otp-input" data-cherrie="otp-input" data-length="6" data-name="code" role="group" aria-labelledby="라벨id"> (칸은 스크립트가 만든다)
   다 채우면 cherrie-otp:complete {value}. 틀리면 Cherrie.otpInput.setError(el, "문장").
   다시 보내기 줄: 안에 [data-otp-timer](남은 시간) 와 [data-otp-resend](단추) 를 두면 data-timer="180"(초)로 시작한다. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 값·오류 문장·남은 시간. 다시 붙으면 이어받는다

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function clockText(sec) { return `${pad(Math.floor(sec / 60))}:${pad(sec % 60)}`; }

  function setup(root) {
    const length = Math.max(1, parseInt(root.getAttribute("data-length") || "6", 10));
    const was = kept.get(root);
    kept.delete(root);
    const name = root.getAttribute("data-name");
    let cellsBox = root.querySelector(".cherrie-otp-input__cells");
    if (!cellsBox) {
      cellsBox = document.createElement("div");
      cellsBox.className = "cherrie-otp-input__cells";
      root.insertBefore(cellsBox, root.firstChild);
    }
    const labelBase = root.getAttribute("data-cell-label") || "인증번호";
    const cells = [];
    for (let i = 0; i < length; i++) {
      const c = document.createElement("input");
      c.type = "text";
      c.className = "cherrie-otp-input__cell";
      c.setAttribute("inputmode", "numeric");
      c.setAttribute("pattern", "[0-9]*");
      c.setAttribute("autocomplete", i === 0 ? "one-time-code" : "off");
      c.setAttribute("aria-label", `${labelBase} ${length}자리 중 ${i + 1}번째`);
      c.setAttribute("enterkeyhint", "done");
      cellsBox.appendChild(c);
      cells.push(c);
    }
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    if (name) hidden.name = name;
    root.appendChild(hidden);

    const field = root.closest(".cherrie-field");
    let errBox = field && field.querySelector(".cherrie-field__error");
    const ownErrBox = !errBox;
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "cherrie-field__error";
      errBox.hidden = true;
      errBox.setAttribute("role", "alert");
      errBox.id = `${root.id || `cherrie-otp-${Math.random().toString(36).slice(2, 7)}`}-err`;
      errBox.appendChild(Cherrie.icon("warning-circle"));
      errBox.appendChild(document.createElement("span"));
    }
    Cherrie.fieldError.place(errBox, field, cellsBox);
    cells.forEach(c => { c.setAttribute("aria-describedby", errBox.id); });

    const timerEl = root.querySelector("[data-otp-timer]");
    const resendBtn = root.querySelector("[data-otp-resend]");
    const hint = root.querySelector("[data-otp-hint]");
    let tick = 0, left = 0;

    function locked() { return root.hasAttribute("data-disabled") || root.hasAttribute("data-readonly"); }
    function applyLock() {
      const dis = root.hasAttribute("data-disabled"), ro = root.hasAttribute("data-readonly");
      cells.forEach(c => { c.disabled = dis; c.readOnly = ro; });
    }
    function value() { return cells.map(c => c.value).join(""); }
    function digits(s) { return String(s).replace(/\D/g, ""); }

    function clearError() {
      if (!root.hasAttribute("data-error")) return;
      root.removeAttribute("data-error");
      cells.forEach(c => { c.removeAttribute("aria-invalid"); });
      errBox.hidden = true;
    }

    function update(fromUser) {
      const v = value();
      hidden.value = v;
      cells.forEach(c => { c.toggleAttribute("data-filled", c.value !== ""); });
      root.dispatchEvent(new CustomEvent("cherrie-otp:change", { bubbles: true, detail: { value: v } }));
      if (fromUser && v.length === length) {
        root.dispatchEvent(new CustomEvent("cherrie-otp:complete", { bubbles: true, detail: { value: v } }));
      }
    }

    /* idx 칸부터 숫자를 채운다. 마지막으로 채운 칸 다음(없으면 마지막 칸)으로 포커스를 옮긴다. */
    function fill(idx, str) {
      const d = digits(str);
      if (!d) return;
      clearError();
      for (let k = 0; k < d.length && idx + k < length; k++) cells[idx + k].value = d.charAt(k);
      const next = Math.min(idx + d.length, length - 1);
      cells[next].focus();
      cells[next].select();
      update(true);
    }

    function onInput(e) {
      const c = e.target, idx = cells.indexOf(c);
      if (idx < 0) return;
      let d = digits(c.value);
      // 이미 숫자가 든 칸에 한 글자를 치면 새로 친 글자만 쓴다.
      if (e.inputType === "insertText" && e.data && digits(e.data)) d = digits(e.data);
      if (!d) { c.value = ""; update(false); return; }
      c.value = "";
      fill(idx, d); // 한 글자든 자동 채움으로 통째로 들어온 여러 글자든 같은 길
    }

    function onKey(e) {
      const c = e.target, idx = cells.indexOf(c);
      if (idx < 0 || locked()) return;
      const k = e.key;
      if (k === "Backspace") {
        e.preventDefault();
        clearError();
        if (c.value) { c.value = ""; update(false); }
        else if (idx > 0) { cells[idx - 1].value = ""; cells[idx - 1].focus(); update(false); }
      } else if (k === "Delete") {
        e.preventDefault(); c.value = ""; update(false);
      } else if (k === "ArrowLeft") { e.preventDefault(); if (idx > 0) cells[idx - 1].focus(); }
      else if (k === "ArrowRight") { e.preventDefault(); if (idx < length - 1) cells[idx + 1].focus(); }
      else if (k === "Home") { e.preventDefault(); cells[0].focus(); }
      else if (k === "End") { e.preventDefault(); cells[length - 1].focus(); }
      else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && !/\d/.test(k)) e.preventDefault(); // 숫자만
    }

    function onPaste(e) {
      const c = e.target, idx = cells.indexOf(c);
      if (idx < 0 || locked()) return;
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData("text");
      const d = digits(text);
      // 한 번에 전체 자리를 붙여넣으면 어느 칸에서든 처음부터 채운다.
      fill(d.length >= length ? 0 : idx, d);
    }

    function onFocus(e) { e.target.select(); }

    function onResend() {
      if (!resendBtn || resendBtn.disabled) return;
      root.dispatchEvent(new CustomEvent("cherrie-otp:resend", { bubbles: true }));
    }

    function drawTimer() {
      if (timerEl) timerEl.textContent = clockText(left);
      if (resendBtn) resendBtn.disabled = left > 0;
      if (hint) hint.hidden = left > 0 ? false : true;
      root.toggleAttribute("data-expired", left === 0);
    }
    function startTimer(sec) {
      clearInterval(tick);
      left = Math.max(0, Math.floor(sec));
      drawTimer();
      if (left === 0) return;
      tick = setInterval(() => {
        left -= 1;
        drawTimer();
        if (left <= 0) { clearInterval(tick); root.dispatchEvent(new CustomEvent("cherrie-otp:expire", { bubbles: true })); }
      }, 1000);
    }

    cells.forEach(c => {
      c.addEventListener("input", onInput);
      c.addEventListener("keydown", onKey);
      c.addEventListener("paste", onPaste);
      c.addEventListener("focus", onFocus);
    });
    if (resendBtn) resendBtn.addEventListener("click", onResend);
    // 다시 붙은 칸은 떼기 직전의 값·오류 문장·남은 시간을 쓴다. 원문의 data-value·data-invalid·data-timer 로 돌아가지 않는다
    const initVal = was ? was.value : digits(root.getAttribute("data-value") || "");
    for (let j = 0; j < initVal.length && j < length; j++) cells[j].value = initVal.charAt(j);
    if (initVal) update(false);
    applyLock();
    const initErr = was ? was.error : root.getAttribute("data-invalid");
    if (was) root.removeAttribute("data-error");
    if (initErr) {
      root.setAttribute("data-error", "");
      cells.forEach(c => { c.setAttribute("aria-invalid", "true"); });
      errBox.querySelector("span").textContent = initErr;
      errBox.hidden = false;
    }
    if (was) { if (was.ticking && (timerEl || resendBtn)) startTimer(Math.max(0, was.left - Math.floor((Date.now() - was.at) / 1000))); }
    else {
      const t0 = parseInt(root.getAttribute("data-timer") || "0", 10);
      if (t0 > 0 && (timerEl || resendBtn)) startTimer(t0);
    }

    const api = {
      getValue: value,
      setError(msg) {
        root.setAttribute("data-error", "");
        cells.forEach(c => { c.setAttribute("aria-invalid", "true"); });
        errBox.querySelector("span").textContent = msg || "인증번호가 맞지 않습니다. 다시 확인해 주세요.";
        errBox.hidden = false;
        Cherrie.motion.replay(cellsBox, "cherrie-shake");
        cells[0].focus();
      },
      clearError,
      reset() { cells.forEach(c => { c.value = ""; }); clearError(); update(false); cells[0].focus(); },
      focus() { const f = cells.filter(c => !c.value)[0] || cells[length - 1]; f.focus(); },
      startTimer,
      refresh: applyLock
    };
    inst.set(root, api);

    return function cleanup() {
      clearInterval(tick);
      cells.forEach(c => {
        c.removeEventListener("input", onInput);
        c.removeEventListener("keydown", onKey);
        c.removeEventListener("paste", onPaste);
        c.removeEventListener("focus", onFocus);
        c.remove();
      });
      if (resendBtn) resendBtn.removeEventListener("click", onResend);
      hidden.remove();
      if (ownErrBox) errBox.remove();
      inst.delete(root);
      const error = root.hasAttribute("data-error") ? errBox.querySelector("span").textContent : "";
      kept.set(root, { value: value(), error, ticking: !!tick && left > 0, left, at: Date.now() });
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-otp-input") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("otp-input", setup);
  Cherrie.otpInput = {
    getValue(el) { const a = get(el); return a ? a.getValue() : ""; },
    setError(el, msg) { const a = get(el); if (a) a.setError(msg); },
    clearError(el) { const a = get(el); if (a) a.clearError(); },
    reset(el) { const a = get(el); if (a) a.reset(); },
    focus(el) { const a = get(el); if (a) a.focus(); },
    startTimer(el, sec) { const a = get(el); if (a) a.startTimer(sec); },
    refresh(el) { const a = get(el); if (a) a.refresh(); }
  };
})();

/* ── overflow-list.js ── */
/* OverflowList — 원본 항목을 유지한 채 한 줄과 펼친 상자 사이로 옮긴다.
   펼친 상자는 +N 단추의 popover(popovertarget)다. 바깥 누르기·Esc 로 닫히는 것과 자리 잡기는 브라우저가 한다. */
(() => {
  const states = new WeakMap();
  let sequence = 0;
  Cherrie.register("overflow-list", root => {
    const track = root.querySelector(".cherrie-overflow__track"), more = root.querySelector(".cherrie-overflow__more"), panel = root.querySelector(".cherrie-overflow__panel"), list = root.querySelector(".cherrie-overflow__panel-list");
    if (!track || !more || !panel || !list) return;
    let items = [].slice.call(track.querySelectorAll(".cherrie-overflow__item")), frame;
    if (!panel.id) panel.id = `cherrie-overflow-panel-${++sequence}`;
    more.setAttribute("aria-controls", panel.id); more.setAttribute("aria-expanded", "false"); more.setAttribute("aria-haspopup", "dialog");
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "나머지 항목"); panel.tabIndex = -1;
    Cherrie.float.to(panel, more); more.setAttribute("popovertarget", panel.id);
    function isOpen() { return Cherrie.float.isOpen(panel); }
    function close(restore) {
      if (!isOpen()) return;
      Cherrie.float.hide(panel);
      if (restore) more.focus();
    }
    function open() { if (!more.hidden) Cherrie.float.show(panel); }
    function toggle(e) {
      more.setAttribute("aria-expanded", e.newState === "open" ? "true" : "false");
      if (e.newState === "open") panel.focus();
      else if (document.activeElement === document.body) more.focus();
    }
    function refresh() {
      items = items.filter(i => root.contains(i));
      [].forEach.call(root.querySelectorAll(".cherrie-overflow__item"), i => { if (!items.includes(i)) items.push(i); });
      const measure = document.createElement("div"); measure.className = "cherrie-overflow__measure cherrie-overflow__track"; measure.setAttribute("aria-hidden", "true"); measure.setAttribute("inert", "");
      const clones = items.map(i => { const c = i.cloneNode(true); c.removeAttribute("hidden"); measure.appendChild(c); return c; });
      const button = more.cloneNode(true); button.hidden = false; button.textContent = `+${items.length}`; measure.appendChild(button);
      [].forEach.call(measure.querySelectorAll("[id]"), i => { i.removeAttribute("id"); }); [].forEach.call(measure.querySelectorAll("[data-cherrie]"), i => { i.removeAttribute("data-cherrie"); }); root.appendChild(measure);
      const widths = clones.map(c => c.getBoundingClientRect().width);
      const trackStyle = getComputedStyle(track), buttonWidth = button.getBoundingClientRect().width, gap = parseFloat(trackStyle.columnGap) || 0, available = track.clientWidth - (parseFloat(trackStyle.paddingLeft) || 0) - (parseFloat(trackStyle.paddingRight) || 0);
      measure.remove();
      let max = Number(root.getAttribute("data-max")); if (!root.hasAttribute("data-max") || !isFinite(max)) max = items.length; max = Math.max(0, Math.floor(max));
      let count = 0, used = 0;
      const total = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, widths.length - 1) * gap;
      if (items.length <= max && total <= available) count = items.length;
      widths.forEach((width, index) => {
        if (index !== count || count >= max) return;
        const next = used + (count ? gap : 0) + width;
        const reserve = index < items.length - 1 ? gap + buttonWidth : 0;
        if (next + reserve <= available) { used = next; count++; }
      });
      const active = document.activeElement;
      items.forEach((i, index) => { const target = index < count ? track : list; if (i.parentElement !== target) target.insertBefore(i, target === track ? more : null); });
      const remaining = items.length - count;
      more.hidden = remaining === 0; more.textContent = `+${remaining}`; more.setAttribute("aria-label", `항목 ${remaining}개 더 보기`);
      if (!remaining) close(false);
      if (list.contains(active) && !isOpen()) more.hidden ? items[0] && items[0].querySelector(Cherrie.focus.selector) && items[0].querySelector(Cherrie.focus.selector).focus() : more.focus();
    }
    function focusout(e) { if (e.relatedTarget && !root.contains(e.relatedTarget)) close(false); }
    function schedule() { cancelAnimationFrame(frame); frame = requestAnimationFrame(refresh); }
    const resize = new ResizeObserver(schedule); resize.observe(track); items.forEach(i => { resize.observe(i); });
    const mutation = new MutationObserver(schedule); mutation.observe(root, { attributes: true, attributeFilter: ["data-max"] });
    panel.addEventListener("toggle", toggle); root.addEventListener("focusout", focusout);
    if (document.fonts) document.fonts.ready.then(schedule);
    refresh(); states.set(root, { refresh, open, close() { close(true); } });
    return () => { cancelAnimationFrame(frame); resize.disconnect(); mutation.disconnect(); panel.removeEventListener("toggle", toggle); root.removeEventListener("focusout", focusout); states.delete(root); };
  });
  Cherrie.overflowList = {};
  ["refresh", "open", "close"].forEach(method => { Cherrie.overflowList[method] = root => { root = Cherrie.byId(root); if (states.has(root)) states.get(root)[method](); }; });
})();

/* ── pagination.js ── */
(() => {
  const CHEV_L = '<i class="cherrie-icon" data-icon="caret-left"></i>';
  const CHEV_R = '<i class="cherrie-icon" data-icon="caret-right"></i>';

  function num(v, d) { const n = parseInt(v, 10); return isNaN(n) ? d : n; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* 보일 쪽 번호. 숫자는 쪽, null 은 「…」. 처음·끝·현재 앞뒤 하나씩 둔다. */
  function pageItems(total, page) {
    if (total <= 7) {
      const all = [];
      for (let i = 1; i <= total; i++) all.push(i);
      return all;
    }
    const keep = {};
    [1, total, page - 1, page, page + 1].forEach(p => { if (p >= 1 && p <= total) keep[p] = true; });
    if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
    if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
    const out = [];
    let last = 0;
    Object.keys(keep).map(Number).sort((a, b) => a - b).forEach(p => {
      if (p - last > 1) out.push(null);
      out.push(p);
      last = p;
    });
    return out;
  }

  function fmt(n) { return n.toLocaleString("en-US"); }

  function render(el, focusKey) {
    const st = el._pg;
    const compact = st.count != null;
    const prev = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="prev"${st.page <= 1 ? " disabled" : ""}>${CHEV_L}이전</button>`;
    const next = `<button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-pg="next"${st.page >= st.total ? " disabled" : ""}>다음${CHEV_R}</button>`;
    // 「3 / 60」 위치는 좁은 폭에서 쪽 번호 목록(또는 건수 요약) 대신 보인다
    const position = `<span class="cherrie-pagination__summary cherrie-pagination__position"><span class="cherrie-sr-only">${st.total}쪽 중 </span>${st.page}<span aria-hidden="true"> / ${fmt(st.total)}</span><span class="cherrie-sr-only">쪽</span></span>`;
    if (compact) {
      const from = (st.page - 1) * st.size + 1;
      const to = Math.min(st.page * st.size, st.count);
      el.innerHTML = `<span class="cherrie-pagination__summary cherrie-pagination__range">${fmt(from)}–${fmt(to)} / ${fmt(st.count)}건</span><span class="cherrie-pagination__nav">${prev}${position}${next}</span>`;
    } else {
      const items = pageItems(st.total, st.page).map(p => {
        if (p === null) return '<li><span class="cherrie-pagination__gap" aria-hidden="true">…</span></li>';
        return `<li><button type="button" class="cherrie-pagination__page" data-pg="${p}" aria-label="${p}쪽"${p === st.page ? ' aria-current="page"' : ""}>${p}</button></li>`;
      }).join("");
      el.innerHTML = `${prev}<ul class="cherrie-pagination__list">${items}</ul>${position}${next}`;
    }
    // 쪽이 하나뿐이면 넘길 곳이 없으니 숨긴다(건수 요약이 있는 compact 형은 요약을 위해 남긴다)
    el.hidden = !compact && st.total <= 1;
    // 쪽이 하나뿐인 compact 형: 640px 미만에서는 넘길 곳 없는 「이전 · 1 / 1 · 다음」 대신 건수 글자를 남긴다(CSS)
    el.toggleAttribute("data-single", compact && st.total <= 1);
    if (focusKey) {
      const target = el.querySelector(`[data-pg="${focusKey}"]:not(:disabled)`) || el.querySelector('[aria-current="page"]') || el.querySelector("button:not(:disabled)");
      if (target) target.focus();
    }
  }

  function totalOf(count, size, total) {
    return count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, total);
  }

  /* 상태를 바꾸고 다시 그린다. 쪽이 달라졌을 때만 change 를 올린다. 현재 쪽이 새 전체보다 크면 마지막 쪽으로 당긴다. */
  function apply(el, patch, silent) {
    const st = el._pg;
    const count = "count" in patch ? patch.count : st.count;
    const size = patch.size != null ? Math.max(1, patch.size) : st.size;
    let total = patch.total != null ? patch.total : (count != null ? 0 : st.total);
    total = totalOf(count, size, total);
    const page = clamp(patch.page != null ? patch.page : st.page, 1, total);
    if (page === st.page && total === st.total && count === st.count && size === st.size) return;
    const moved = page !== st.page;
    const hadFocus = el.contains(document.activeElement);
    el._pg = { total, page, count, size };
    el.setAttribute("data-page", String(page));
    if (count == null) el.setAttribute("data-total", String(total));
    render(el, hadFocus ? String(page) : null);
    if (moved && !silent) el.dispatchEvent(new CustomEvent("cherrie-pagination:change", { bubbles: true, detail: { page } }));
  }

  /* set(el, 3) · set(el, 3, true) 는 옛 형태 그대로다. set(el, { total, page, count, size, silent }) 으로 전체 쪽 수도 바꾼다. */
  function set(idOrEl, arg, silent) {
    const el = Cherrie.byId(idOrEl);
    if (!el || !el._pg) return;
    const patch = typeof arg === "object" && arg ? arg : { page: arg };
    const quiet = typeof arg === "object" && arg ? !!arg.silent : !!silent;
    const clean = {};
    ["total", "page", "size"].forEach(k => { if (patch[k] != null) { const n = parseInt(patch[k], 10); if (!isNaN(n)) clean[k] = n; } });
    if ("count" in patch) clean.count = patch.count == null ? null : Math.max(0, parseInt(patch.count, 10) || 0);
    apply(el, clean, quiet);
  }

  function readAttrs(el) {
    const patch = {};
    if (el.hasAttribute("data-count")) patch.count = num(el.getAttribute("data-count"), 0); else patch.count = null;
    if (el.hasAttribute("data-size")) patch.size = num(el.getAttribute("data-size"), 20);
    if (patch.count == null) patch.total = num(el.getAttribute("data-total"), 1);
    if (el.hasAttribute("data-page")) patch.page = num(el.getAttribute("data-page"), 1);
    return patch;
  }

  Cherrie.register("pagination", el => {
    const count = el.hasAttribute("data-count") ? num(el.getAttribute("data-count"), 0) : null;
    const size = num(el.getAttribute("data-size"), 20);
    const total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, num(el.getAttribute("data-total"), 1));
    el._pg = { total, page: clamp(num(el.getAttribute("data-page"), 1), 1, total), count, size };
    el.setAttribute("data-page", String(el._pg.page));
    render(el);
    function onClick(e) {
      const b = e.target.closest("[data-pg]");
      if (!b || !el.contains(b) || b.disabled) return;
      const key = b.getAttribute("data-pg");
      const page = key === "prev" ? el._pg.page - 1 : key === "next" ? el._pg.page + 1 : num(key, el._pg.page);
      if (page === el._pg.page) return;
      el._pg.page = clamp(page, 1, el._pg.total);
      el.setAttribute("data-page", String(el._pg.page));
      render(el, key);
      el.dispatchEvent(new CustomEvent("cherrie-pagination:change", { bubbles: true, detail: { page: el._pg.page } }));
    }
    el.addEventListener("click", onClick);
    /* data-total·data-page·data-count·data-size 를 바꾸면 따라간다(이벤트 없이). 스크립트가 쓴 값은 상태와 같아 건너뛴다 */
    let mo = null;
    if (typeof MutationObserver === "function") {
      mo = new MutationObserver(() => { apply(el, readAttrs(el), true); });
      mo.observe(el, { attributes: true, attributeFilter: ["data-total", "data-page", "data-count", "data-size"] });
    }
    return function cleanup() { el.removeEventListener("click", onClick); if (mo) mo.disconnect(); };
  });

  Cherrie.pagination = { set, get(idOrEl) { const el = Cherrie.byId(idOrEl); return el && el._pg ? el._pg.page : null; } };
})();

/* ── popover.js ── */
/* Popover — 단추 옆에 뜨는 작은 상자.
   트리거: <button data-cherrie="popover" aria-controls="상자id">. 상자: <div class="cherrie-popover" id="상자id" popover>, role="dialog".
   열고 닫기·바깥 누르기·Esc 는 popover 속성(popovertarget)이 하고, 자리는 CSS anchor positioning 이 잡는다. */
(() => {
  const inst = new WeakMap();

  function setup(trigger) {
    const pop = Cherrie.byId(trigger.getAttribute("aria-controls"));
    if (!pop) return null;
    Cherrie.float.to(pop, trigger);
    trigger.setAttribute("popovertarget", pop.id);
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");
    pop.setAttribute("role", "dialog");
    if (!pop.hasAttribute("tabindex")) pop.tabIndex = -1;
    let byKeyboard = false;

    /* 키보드로 열면 첫 조작 요소로, 포인터·스크립트로 열면 상자 자체로 초점을 옮긴다.
       상자에 초점이 있으면 윤곽이 없고, Tab 한 번에 첫 요소로 간다. 포인터로 연 목록의 첫 행에 링이 서지 않는다 */
    function onToggle(e) {
      const open = e.newState === "open";
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        const first = byKeyboard ? pop.querySelector(Cherrie.focus.selector) : null;
        (first || pop).focus();
      } else if (!document.activeElement || document.activeElement === document.body || pop.contains(document.activeElement)) {
        trigger.focus();
      }
      byKeyboard = false;
    }
    /* Enter·Space 로 누른 단추의 click 은 detail 이 0 이다. toggle 은 click 뒤에 오므로 여기서 적어 둔다 */
    function onTriggerClick(e) { byKeyboard = e.detail === 0; }
    function onInnerClose(e) {
      if (e.target.closest && e.target.closest("[data-cherrie-close]")) Cherrie.float.hide(pop);
    }
    trigger.addEventListener("click", onTriggerClick);
    pop.addEventListener("toggle", onToggle);
    pop.addEventListener("click", onInnerClose);

    inst.set(trigger, {
      open() { byKeyboard = false; Cherrie.float.show(pop); },
      close() { Cherrie.float.hide(pop); }
    });
    return function cleanup() {
      trigger.removeEventListener("click", onTriggerClick);
      pop.removeEventListener("toggle", onToggle);
      pop.removeEventListener("click", onInnerClose);
      inst.delete(trigger);
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("popover", setup);
  Cherrie.popover = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();

/* ── row-list.js ── */
/* RowList — 행 전체가 눌린다. 행 안의 링크·단추는 행보다 먼저 받는다.
   마크업: <div class="cherrie-row-list" data-cherrie="row-list"> … <li class="cherrie-row-list__row" role="button" tabindex="0" data-key="…">
   행을 누르거나 Enter·Space 를 누르면 cherrie-row-list:open {key, row} 이 난다. 이동하는 행은 a.cherrie-row-list__row 로 쓴다. */
(() => {
  Cherrie.register("row-list", root => {
    function fire(row) {
      root.dispatchEvent(new CustomEvent("cherrie-row-list:open", { bubbles: true, detail: { key: row.getAttribute("data-key"), row: row } }));
    }
    function inner(e, row) {
      const t = e.target.closest && e.target.closest("a, button, input, select, textarea, [role='button']");
      return t && t !== row && row.contains(t);
    }
    function onClick(e) {
      const row = e.target.closest && e.target.closest('.cherrie-row-list__row[role="button"]');
      if (!row || !root.contains(row) || inner(e, row)) return;
      fire(row);
    }
    function onKey(e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      const row = e.target.closest && e.target.closest('.cherrie-row-list__row[role="button"]');
      if (!row || e.target !== row) return;
      e.preventDefault();
      fire(row);
    }
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);
    return function cleanup() { root.removeEventListener("click", onClick); root.removeEventListener("keydown", onKey); };
  });
})();

/* ── scroll-area.js ── */
/* ScrollArea — 위/아래(가로는 시작/끝)에 내용이 남았는지 표시한다.
   표시는 CSS 의 scroll-driven animation 이 그린다. 이 스크립트는 키보드 포커스(tabindex)를 주고,
   animation-timeline 을 모르는 브라우저에서만 스크롤을 지켜 data-at-top·data-at-bottom 을 단다. */
(() => {
  const updates = new WeakMap();
  const cssDriven = !!(window.CSS && CSS.supports && CSS.supports("animation-timeline: scroll()"));
  Cherrie.register("scroll-area", root => {
    if (cssDriven) { if (!root.hasAttribute("tabindex")) root.tabIndex = 0; return null; }
    function update() {
      const horizontal = root.classList.contains("cherrie-scroll-area--horizontal");
      const position = horizontal ? Math.abs(root.scrollLeft) : root.scrollTop;
      const size = horizontal ? root.clientWidth : root.clientHeight;
      const extent = horizontal ? root.scrollWidth : root.scrollHeight;
      root.setAttribute("data-at-top", position <= 1 ? "true" : "false");
      root.setAttribute("data-at-bottom", position + size >= extent - 1 ? "true" : "false");
    }
    if (!root.hasAttribute("tabindex")) root.tabIndex = 0;
    root.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    function observe() { resize.observe(root); [].forEach.call(root.children, el => { resize.observe(el); }); }
    const mutation = new MutationObserver(() => { resize.disconnect(); observe(); update(); });
    mutation.observe(root, { childList: true, subtree: true, characterData: true });
    observe(); update(); updates.set(root, update);
    return () => { root.removeEventListener("scroll", update); resize.disconnect(); mutation.disconnect(); updates.delete(root); };
  });
  Cherrie.scrollArea = { refresh(root) { root = Cherrie.byId(root); if (updates.has(root)) updates.get(root)(); } };
})();

/* ── segmented.js ── */
/* SegmentedControl — 알약이 고른 칸으로 미끄러진다. 선택·키보드는 실제 radio input 이 맡는다.
   마크업: <div class="cherrie-segmented" data-cherrie="segmented" role="radiogroup" aria-label="…">
             <span class="cherrie-segmented__thumb" aria-hidden="true"></span>
             <label class="cherrie-segmented__item"><input class="cherrie-segmented__input" type="radio" name="…" value="…"><span>…</span></label> … */
(() => {
  const inst = new WeakMap();

  function setup(root) {
    if (!root.querySelector(".cherrie-segmented__thumb")) {
      const t = document.createElement("span");
      t.className = "cherrie-segmented__thumb";
      t.setAttribute("aria-hidden", "true");
      root.insertBefore(t, root.firstChild);
    }
    if (!root.getAttribute("role")) root.setAttribute("role", "radiogroup");

    function inputs() { return Array.prototype.slice.call(root.querySelectorAll(".cherrie-segmented__input")); }

    /* 알약은 고른 칸의 실제 자리와 폭에 놓는다. 칸이 넘쳐 가로로 밀릴 때도 맞는다 */
    function place(reveal) {
      const list = inputs();
      let idx = 0;
      list.forEach((inp, i) => { if (inp.checked) idx = i; });
      root.style.setProperty("--_n", String(list.length || 1));
      root.style.setProperty("--_i", String(idx));
      const item = list[idx] && list[idx].closest(".cherrie-segmented__item");
      if (!item || !item.offsetWidth) return;
      /* 소수점 폭까지 잰다(offsetWidth 는 정수로 반올림해 알약이 칸보다 0.5px 넓거나 좁아진다).
         누르는 동안 칸이 97% 로 줄어 있으면(scale) 화면 상자가 작으니 offset 값을 쓴다 */
      const ir = item.getBoundingClientRect(), rr = root.getBoundingClientRect();
      const exact = Math.abs(ir.width - item.offsetWidth) <= 1;
      root.style.setProperty("--_x", `${exact ? ir.left - rr.left - root.clientLeft + root.scrollLeft : item.offsetLeft}px`);
      root.style.setProperty("--_w", `${exact ? ir.width : item.offsetWidth}px`);
      if (reveal && root.scrollWidth > root.clientWidth) {
        /* 고른 칸을 틀의 안쪽 여백 안으로 들인다. 상자는 최소 8px 비켜 둔다.
           화면 끝까지 밀린 띠는 CSS 가 scroll-padding 으로 준 값(시작 = 쪽 여백 − 칸 여백, 끝 = 흐림 24)을 그대로 써서 고른 칸 글자가 쪽 여백선에 온다 */
        const cs = getComputedStyle(root);
        const edge = (scrollPad, pad) => {
          const sp = parseFloat(scrollPad);
          return Number.isFinite(sp) ? sp : Math.max(8, parseFloat(pad) || 0);
        };
        const padStart = edge(cs.scrollPaddingInlineStart, cs.paddingInlineStart);
        const padEnd = edge(cs.scrollPaddingInlineEnd, cs.paddingInlineEnd);
        const left = item.offsetLeft, right = left + item.offsetWidth;
        if (left - padStart < root.scrollLeft) root.scrollLeft = left - padStart;
        else if (right + padEnd > root.scrollLeft + root.clientWidth) root.scrollLeft = right + padEnd - root.clientWidth;
      }
    }
    /* 처음 자리는 움직임 없이 잡고, 그다음 변화부터 미끄러지게 한다 */
    place(true);
    requestAnimationFrame(() => { requestAnimationFrame(() => { place(true); root.setAttribute("data-ready", ""); }); });
    /* 글꼴이 늦게 들어오거나, 고른 칸이 굵어지거나, 건수 글자가 바뀌면 칸 폭도 바뀌므로 다시 잰다.
       ResizeObserver 는 틀과 지금 있는 칸을 본다. 칸이 다시 그려지거나 새로 들어오면 MutationObserver 가 새 칸을 관찰에 넣는다 */
    const ro = window.ResizeObserver ? new ResizeObserver(() => { place(false); }) : null;
    const observed = new Set();
    function observeItems() {
      if (!ro) return;
      Array.prototype.forEach.call(root.querySelectorAll(".cherrie-segmented__item"), it => {
        if (!observed.has(it)) { observed.add(it); ro.observe(it); }
      });
      observed.forEach(it => { if (!root.contains(it)) { observed.delete(it); ro.unobserve(it); } });
    }
    if (ro) { ro.observe(root); observeItems(); }
    const mo = window.MutationObserver ? new MutationObserver(() => { observeItems(); place(false); }) : null;
    if (mo) mo.observe(root, { childList: true, subtree: true, characterData: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { place(false); });
    if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", onFonts);
    function onFonts() { place(false); }

    function onChange(e) {
      if (!e.target.matches || !e.target.matches(".cherrie-segmented__input")) return;
      place(true);
      root.dispatchEvent(new CustomEvent("cherrie-segmented:change", { bubbles: true, detail: { value: e.target.value } }));
    }
    root.addEventListener("change", onChange);

    inst.set(root, {
      value() { const c = inputs().filter(i => i.checked)[0]; return c ? c.value : null; },
      set(v) { inputs().forEach(i => { i.checked = i.value === v; }); place(true); }
    });
    return function cleanup() {
      root.removeEventListener("change", onChange);
      if (ro) ro.disconnect();
      if (mo) mo.disconnect();
      if (document.fonts && document.fonts.removeEventListener) document.fonts.removeEventListener("loadingdone", onFonts);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    const r = Cherrie.byId(idOrEl);
    if (r && !inst.get(r)) Cherrie.init(r.parentNode || document);
    return r && inst.get(r);
  }

  Cherrie.register("segmented", setup);
  Cherrie.segmented = {
    value(idOrEl) { const a = get(idOrEl); return a ? a.value() : null; },
    set(idOrEl, v) { const a = get(idOrEl); if (a) a.set(v); }
  };
})();

/* ── select.js ── */
/* Select — 기본 <select class="cherrie-select"> 를 Armatura 목록 팝업으로 연다.
   원본 select 는 값·폼 제출·required·disabled·change 이벤트의 원천으로 남는다. 스크립트는 같은 자리에
   같은 모양의 트리거 단추(role=combobox)와 목록(role=listbox)을 만들고, 원본은 보이지 않게 덮어 둔다.
   목록은 Menu 와 같은 면(cherrie-menu)이고 최상위 층(popover)에 뜬다. 640px 미만 손가락 화면에서는 같은 목록을 바닥 시트로 연다.
   스크립트가 없으면 원본 select 가 그대로 OS 목록을 연다.
   data-cherrie 를 달 필요가 없다: select.cherrie-select 마다 한 번 붙는다(여럿 고르기·size 목록은 붙지 않는다). */
(() => {
  let seq = 0;
  const inst = new WeakMap();
  const PHONE = "(max-width: 639.98px) and (pointer: coarse)";
  const MIRROR = ["disabled", "required", "aria-invalid", "aria-describedby", "aria-label", "aria-labelledby", "class"];
  /* 원본 안의 option·optgroup 속성 중 목록과 트리거 글자를 바꾸는 것. 속성 감시(attributeFilter)는 원본과 자식 모두에 걸린다 */
  const OPTION_ATTRS = ["selected", "label", "hidden", "value"];
  /* 이미 바닥 시트 모양으로 뜬 층. 이 안의 Select 는 시트를 겹쳐 쌓지 않고 팝업으로 연다 */
  const SHEET_LIKE = ".cherrie-bottom-sheet, .cherrie-overlay--sheet, .cherrie-drawer, .cherrie-mobile-menu";
  const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
  const proto = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
  const protoIndex = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "selectedIndex");

  function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }

  /* 글자 찾기: 한글 음절은 첫소리로도 맞춘다(「ㅂ」을 치면 「보통」으로 간다) */
  function initial(ch) {
    const c = ch.charCodeAt(0) - 0xac00;
    return c >= 0 && c < 11172 ? CHO[Math.floor(c / 588)] : ch;
  }
  function startsWith(label, q) {
    label = label.toLowerCase();
    for (let i = 0; i < q.length; i++) {
      const a = label[i], b = q[i];
      if (a == null) return false;
      if (a !== b && !(CHO.includes(b) && initial(a) === b)) return false;
    }
    return true;
  }

  function setup(select) {
    if (select.multiple || select.size > 1 || inst.has(select)) return null;
    let wrap = select.parentElement;
    let madeWrap = false;
    if (!wrap || !wrap.classList.contains("cherrie-select-wrap")) {
      // 감싸개는 블록(div)이다. 트리거가 감싸개 폭을 채우고 화살표가 그 오른쪽 끝에 놓인다
      wrap = el("div", "cherrie-select-wrap");
      select.before(wrap);
      wrap.appendChild(select);
      const caret = el("i", "cherrie-icon");
      caret.setAttribute("data-icon", "caret-down");
      wrap.appendChild(caret);
      madeWrap = true;
    }
    const id = select.id || `cherrie-select-${++seq}`;
    const tid = `${id}-trigger`, lid = `${id}-list`, vid = `${id}-value`;

    const trigger = el("button");
    trigger.type = "button";
    trigger.id = tid;
    trigger.setAttribute("role", "combobox");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", lid);
    const value = el("span", "cherrie-select__value");
    value.id = vid;
    trigger.appendChild(value);
    select.after(trigger);

    const list = el("div", "cherrie-menu cherrie-select__list");
    list.id = lid;
    list.setAttribute("role", "listbox");
    list.tabIndex = -1;
    wrap.appendChild(list);
    Cherrie.float.to(list, trigger, "auto");

    // 원본은 값의 원천으로만 남는다. 탭 순서와 낭독에서 빠지고, 포커스가 오면(이름표 누르기·폼 검사) 트리거로 넘긴다
    const prevTab = select.getAttribute("tabindex");
    select.tabIndex = -1;
    select.setAttribute("aria-hidden", "true");
    wrap.setAttribute("data-enhanced", "");

    let rows = [];      // { el, option } — 고를 수 있는 항목만
    let active = -1;
    let sheet = null, sheetList = null;
    let mode = null;    // 열린 곳: "pop" | "sheet" | null
    let typed = "", typedAt = 0;
    let pressOpen = false;
    let pointerType = "";

    /* ── 원본과 맞추기 ── */
    function labelIds() {
      return Array.prototype.map.call(select.labels || [], lab => {
        if (!lab.id) lab.id = `${id}-label-${++seq}`;
        return lab.id;
      });
    }
    function mirror() {
      trigger.className = Array.prototype.filter.call(select.classList, c => /^cherrie-select(--|$)/.test(c)).join(" ") + " cherrie-select__trigger";
      trigger.disabled = select.matches(":disabled");
      ["aria-invalid", "aria-describedby"].forEach(a => {
        if (select.hasAttribute(a)) trigger.setAttribute(a, select.getAttribute(a)); else trigger.removeAttribute(a);
      });
      if (select.required) trigger.setAttribute("aria-required", "true"); else trigger.removeAttribute("aria-required");
      const ids = labelIds();
      const own = select.getAttribute("aria-labelledby");
      if (own || ids.length) { trigger.setAttribute("aria-labelledby", own || ids.join(" ")); trigger.removeAttribute("aria-label"); }
      else if (select.hasAttribute("aria-label")) { trigger.setAttribute("aria-label", select.getAttribute("aria-label")); trigger.removeAttribute("aria-labelledby"); }
      list.setAttribute("aria-labelledby", trigger.getAttribute("aria-labelledby") || tid);
      if (trigger.disabled && mode) close(false);
    }
    function current() { return select.selectedIndex >= 0 ? select.options[select.selectedIndex] : null; }
    function syncValue() {
      const o = current();
      value.textContent = o ? o.label || o.textContent.trim() : "";
      // 값이 빈 첫 항목(「선택해 주세요」)은 자리 글자처럼 옅게 보인다
      value.toggleAttribute("data-placeholder", !!o && o.value === "" && o.index === 0);
      rows.forEach(r => { r.el.setAttribute("aria-selected", r.option.selected ? "true" : "false"); });
    }

    /* ── 목록 그리기 ── */
    function option(o, host) {
      const n = el("div", "cherrie-menu__item cherrie-select__option");
      n.id = `${prefix}-o${o.index}`;
      n.setAttribute("role", "option");
      n.setAttribute("aria-selected", o.selected ? "true" : "false");
      const ck = el("span", "cherrie-menu__check");
      ck.setAttribute("aria-hidden", "true");
      const svg = Cherrie.icon("check", { weight: "bold" });
      if (svg) ck.appendChild(svg);
      n.appendChild(ck);
      const t = el("span", "cherrie-menu__text");
      t.textContent = o.label || o.textContent.trim();
      n.appendChild(t);
      // 꺼진 묶음(optgroup disabled) 안의 항목도 꺼진 것이다
      if (o.matches(":disabled")) n.setAttribute("aria-disabled", "true");
      else rows.push({ el: n, option: o });
      host.appendChild(n);
    }
    let prefix = lid; // 항목 id 의 앞부분. 팝업 목록과 시트 목록의 항목 id 가 겹치지 않게 그리는 곳의 id 를 쓴다
    function render(host) {
      prefix = host.id;
      host.textContent = "";
      rows = [];
      active = -1;
      Array.prototype.forEach.call(select.children, c => {
        if (c.tagName === "OPTION") { if (!c.hidden) option(c, host); return; }
        if (c.tagName !== "OPTGROUP") return;
        const g = el("div", "cherrie-select__group");
        g.setAttribute("role", "group");
        const h = el("div", "cherrie-menu__label");
        h.id = `${lid}-g${++seq}`;
        h.setAttribute("role", "presentation");
        h.textContent = c.label;
        g.setAttribute("aria-labelledby", h.id);
        g.appendChild(h);
        Array.prototype.forEach.call(c.children, o => { if (o.tagName === "OPTION" && !o.hidden) option(o, g); });
        host.appendChild(g);
      });
    }

    /* ── 활성 항목(키보드가 가리키는 항목) ── */
    function owner() { return mode === "sheet" ? sheetList : trigger; }
    function box() { return mode === "sheet" ? sheetList : list; }
    function setActive(i) {
      if (active >= 0 && rows[active]) rows[active].el.removeAttribute("data-highlighted");
      active = i;
      const host = owner();
      if (i < 0 || !rows[i]) { active = -1; host.removeAttribute("aria-activedescendant"); return; }
      const n = rows[i].el;
      n.setAttribute("data-highlighted", "");
      host.setAttribute("aria-activedescendant", n.id);
      const b = box(), top = n.offsetTop, bottom = top + n.offsetHeight;
      if (top < b.scrollTop) b.scrollTop = top - 4;
      else if (bottom > b.scrollTop + b.clientHeight) b.scrollTop = bottom - b.clientHeight + 4;
    }
    function selectedRow() { return rows.findIndex(r => r.option.selected); }

    /* ── 고르기: 원본에 넣고 input·change 를 올린다 ── */
    function choose(i) {
      const r = rows[i];
      if (!r) return;
      const changed = !r.option.selected;
      protoIndex.set.call(select, r.option.index);
      syncValue();
      close(true);
      if (changed) {
        select.dispatchEvent(new Event("input", { bubbles: true }));
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    /* ── 열고 닫기 ── */
    function usesSheet() {
      return !!(window.matchMedia && window.matchMedia(PHONE).matches && Cherrie.bottomSheet && !wrap.closest(SHEET_LIKE));
    }
    function open(where, noSheet) {
      if (mode || trigger.disabled) return;
      if (!noSheet && usesSheet()) { openSheet(where); return; }
      render(list);
      syncValue();
      list.style.minWidth = `${trigger.offsetWidth}px`;
      mode = "pop";
      trigger.setAttribute("aria-expanded", "true");
      Cherrie.float.show(list);
      const s = selectedRow();
      setActive(where === "last" ? rows.length - 1 : where === "first" ? 0 : (s >= 0 ? s : 0));
    }
    function close(focusTrigger) {
      if (!mode) return;
      const was = mode;
      setActive(-1);
      mode = null;
      trigger.setAttribute("aria-expanded", "false");
      if (was === "pop") { Cherrie.float.hide(list); if (focusTrigger) trigger.focus(); }
      else if (sheet) Cherrie.bottomSheet.close(sheet); // 시트(<dialog>)는 닫히면 브라우저가 트리거로 포커스를 돌려준다
    }
    // 바깥 누르기·Esc 로 브라우저가 팝업을 닫아도 상태를 맞춘다
    function onListToggle(e) {
      if (e.newState === "closed" && mode === "pop") { setActive(-1); mode = null; trigger.setAttribute("aria-expanded", "false"); }
    }

    function buildSheet() {
      sheet = el("dialog", "cherrie-bottom-sheet cherrie-select__sheet");
      // 같은 id 의 select 가 다시 그려져도 시트·항목 id 가 겹치지 않게 번호를 붙인다
      const sid = `${id}-sheet-${++seq}`;
      sheet.id = sid;
      sheet.setAttribute("data-cherrie", "bottom-sheet");
      sheet.setAttribute("data-snap", "half");
      // 시트 높이는 항목 수에 맞춘다(select.css). 화면 절반을 넘으면 절반에서 멈추고 끌어 올리면 전체가 된다
      sheet.setAttribute("data-fit", "");
      const title = (select.labels && select.labels[0] ? select.labels[0].textContent : select.getAttribute("aria-label") || "").trim() || "고르기";
      sheet.innerHTML = '<section class="cherrie-bottom-sheet__panel"><button type="button" class="cherrie-bottom-sheet__grabber"></button>'
        + '<div class="cherrie-bottom-sheet__head"><h2 class="cherrie-bottom-sheet__title"></h2>'
        + '<button type="button" class="cherrie-bottom-sheet__close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button></div>'
        + '<div class="cherrie-bottom-sheet__body"></div></section>';
      const h = sheet.querySelector(".cherrie-bottom-sheet__title");
      h.id = `${sid}-title`;
      h.textContent = title;
      sheet.setAttribute("aria-labelledby", h.id);
      sheetList = el("div", "cherrie-select__sheet-list");
      sheetList.id = `${sid}-list`;
      sheetList.setAttribute("role", "listbox");
      sheetList.setAttribute("aria-labelledby", h.id);
      sheetList.tabIndex = 0;
      sheetList.setAttribute("data-autofocus", "");
      sheet.querySelector(".cherrie-bottom-sheet__body").appendChild(sheetList);
      document.body.appendChild(sheet);
      Cherrie.init(sheet);
      sheet.addEventListener("cherrie-bottom-sheet:close", () => {
        if (mode === "sheet") { setActive(-1); mode = null; trigger.setAttribute("aria-expanded", "false"); }
      });
      // 손가락으로 연 동안은 활성 항목 바탕을 그리지 않는다(눌러 본 적 없는 항목이 칠해져 보이지 않게). 키를 누르면 다시 그린다
      sheetList.addEventListener("keydown", e => { sheetList.removeAttribute("data-touch"); onKey(e); });
      sheetList.addEventListener("click", onListClick);
    }
    function openSheet(where) {
      if (!sheet) buildSheet();
      render(sheetList);
      syncValue();
      sheetList.toggleAttribute("data-touch", pointerType === "touch" || pointerType === "pen");
      mode = "sheet";
      trigger.setAttribute("aria-expanded", "true");
      Cherrie.bottomSheet.open(sheet);
      const s = selectedRow();
      setActive(where === "last" ? rows.length - 1 : where === "first" ? 0 : (s >= 0 ? s : 0));
    }

    /* ── 키보드 ── */
    function find(ch) {
      const now = Date.now();
      typed = now - typedAt > 600 ? ch : typed + ch;
      typedAt = now;
      const q = typed.toLowerCase();
      // 같은 글자를 거듭 치면 그 글자로 시작하는 다음 항목으로 간다
      const same = q.split("").every(c => c === q[0]);
      const from = same && q.length > 1 ? active + 1 : (q.length === 1 ? active + 1 : active);
      for (let k = 0; k < rows.length; k++) {
        const i = (Math.max(0, from) + k) % rows.length;
        const label = rows[i].option.label || rows[i].option.textContent.trim();
        if (startsWith(label, same ? q[0] : q)) return i;
      }
      return -1;
    }
    function onKey(e) {
      if (e.isComposing || e.metaKey || e.ctrlKey) return;
      const k = e.key;
      if (!mode) {
        pointerType = "";
        if (k === "ArrowDown" || k === "ArrowUp" || k === "Enter" || k === " " || k === "Home" || k === "End") {
          e.preventDefault();
          open(k === "Home" ? "first" : k === "End" ? "last" : null);
          return;
        }
        if (k.length === 1 && k !== " " && !e.altKey) {
          e.preventDefault();
          open(null);
          const i = find(k.toLowerCase());
          if (i >= 0) setActive(i);
        }
        return;
      }
      if (k === "ArrowDown") { e.preventDefault(); setActive(Math.min(rows.length - 1, active + 1)); }
      else if (k === "ArrowUp") { e.preventDefault(); if (e.altKey) choose(active); else setActive(Math.max(0, active - 1)); }
      else if (k === "Home") { e.preventDefault(); setActive(0); }
      else if (k === "End") { e.preventDefault(); setActive(rows.length - 1); }
      else if (k === "PageDown") { e.preventDefault(); setActive(Math.min(rows.length - 1, active + 10)); }
      else if (k === "PageUp") { e.preventDefault(); setActive(Math.max(0, active - 10)); }
      else if (k === "Enter" || (k === " " && Date.now() - typedAt > 600)) { e.preventDefault(); if (active >= 0) choose(active); else close(true); }
      else if (k === "Escape") {
        // 대화상자 안이면 Esc 가 대화상자까지 닫지 않게 여기서 멈춘다
        e.preventDefault(); e.stopPropagation(); close(true);
      }
      else if (k === "Tab") { if (mode === "pop") close(false); }
      else if (k.length === 1 && !e.altKey) { e.preventDefault(); const i = find(k.toLowerCase()); if (i >= 0) setActive(i); }
    }
    function onKeyUp(e) { if (e.key === " ") e.preventDefault(); } // 단추의 Space 누르기(keyup)가 다시 열지 않게

    /* ── 마우스·손가락 ── */
    // 열린 팝업은 트리거를 누르는 순간 바깥 누르기로 먼저 닫힌다. 그 누르기가 곧바로 다시 열지 않게 기억해 둔다
    function onPointerDown(e) { pressOpen = mode === "pop"; pointerType = e.pointerType || ""; }
    function onClick(e) {
      if (e.detail === 0) return; // 키보드로 생긴 click 은 onKey 가 이미 처리했다
      if (pressOpen || mode) { pressOpen = false; close(true); return; }
      open(null);
    }
    function onListDown(e) { e.preventDefault(); } // 목록을 눌러도 포커스는 트리거에 남는다
    function onListClick(e) {
      const n = e.target.closest ? e.target.closest('[role="option"]') : null;
      if (!n || n.getAttribute("aria-disabled") === "true") return;
      const i = rows.findIndex(r => r.el === n);
      if (i >= 0) choose(i);
    }
    function onListMove(e) {
      const n = e.target.closest ? e.target.closest('[role="option"]') : null;
      if (!n) return;
      const i = rows.findIndex(r => r.el === n);
      if (i >= 0 && i !== active) setActive(i);
    }
    function onFocusOut(e) {
      if (mode === "pop" && e.relatedTarget && !list.contains(e.relatedTarget)) close(false);
    }
    function onSelectFocus() { trigger.focus(); }
    function onInvalid() { if (document.activeElement === select) trigger.focus(); }
    function onFormReset() { setTimeout(syncValue, 0); }

    /* ── 원본 값이 스크립트로 바뀌어도(select.value = …) 트리거 글자를 맞춘다 ── */
    Object.defineProperty(select, "value", {
      configurable: true,
      get() { return proto.get.call(this); },
      set(v) { proto.set.call(this, v); syncValue(); }
    });
    Object.defineProperty(select, "selectedIndex", {
      configurable: true,
      get() { return protoIndex.get.call(this); },
      set(v) { protoIndex.set.call(this, v); syncValue(); }
    });
    const watch = new MutationObserver(records => {
      let attrs = false, opts = false;
      records.forEach(r => {
        if (r.type === "attributes" && r.target === select) { if (r.attributeName !== "value") attrs = true; }
        else if (r.type !== "attributes" || r.target !== select && (OPTION_ATTRS.includes(r.attributeName) || r.attributeName === "disabled")) opts = true;
      });
      if (attrs) mirror();
      if (opts) { if (mode) render(box()); syncValue(); }
    });
    watch.observe(select, { attributes: true, attributeFilter: MIRROR.concat(OPTION_ATTRS), childList: true, subtree: true, characterData: true });
    // 바깥 조상의 disabled(fieldset)는 트리거에 포커스가 올 때 다시 본다(focus → mirror)
    const form = select.form;

    trigger.addEventListener("keydown", onKey);
    trigger.addEventListener("keyup", onKeyUp);
    trigger.addEventListener("pointerdown", onPointerDown);
    trigger.addEventListener("click", onClick);
    trigger.addEventListener("focusout", onFocusOut);
    trigger.addEventListener("focus", mirror);
    list.addEventListener("mousedown", onListDown);
    list.addEventListener("click", onListClick);
    list.addEventListener("mousemove", onListMove);
    list.addEventListener("toggle", onListToggle);
    select.addEventListener("focus", onSelectFocus);
    select.addEventListener("invalid", onInvalid);
    select.addEventListener("change", syncValue);
    select.addEventListener("input", syncValue);
    if (form) form.addEventListener("reset", onFormReset);

    mirror();
    syncValue();

    const api = { open(opts) { opts = opts || {}; if (opts.focus !== false) trigger.focus(); open(null, opts.sheet === false); }, close() { close(true); }, sync() { mirror(); syncValue(); }, trigger, list };
    inst.set(select, api);
    return function cleanup() {
      close(false);
      watch.disconnect();
      delete select.value;
      delete select.selectedIndex;
      select.removeEventListener("focus", onSelectFocus);
      select.removeEventListener("invalid", onInvalid);
      select.removeEventListener("change", syncValue);
      select.removeEventListener("input", syncValue);
      if (form) form.removeEventListener("reset", onFormReset);
      if (prevTab == null) select.removeAttribute("tabindex"); else select.setAttribute("tabindex", prevTab);
      select.removeAttribute("aria-hidden");
      wrap.removeAttribute("data-enhanced");
      trigger.remove();
      list.remove();
      if (sheet) sheet.remove();
      if (madeWrap) { wrap.before(select); wrap.remove(); }
      inst.delete(select);
    };
  }

  function get(idOrEl) {
    const s = Cherrie.byId(idOrEl);
    return s && inst.get(s);
  }

  Cherrie.register("select", setup, { selector: "select.cherrie-select" });
  Cherrie.select = {
    /* opts.focus === false 면 포커스를 옮기지 않고, opts.sheet === false 면 휴대폰에서도 팝업으로 연다(미리보기의 열린 견본) */
    open(idOrEl, opts) { const a = get(idOrEl); if (a) a.open(opts); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); },
    /* 원본 select 의 option[selected] 를 바꾼 뒤처럼 트리거 글자가 어긋났을 때 다시 맞춘다 */
    sync(idOrEl) { const a = get(idOrEl); if (a) a.sync(); }
  };
})();

/* ── sidebar.js ── */
(() => {
  function toggle(btn, open) {
    const id = btn.getAttribute("aria-controls");
    const sub = id && document.getElementById(id);
    if (!sub) return;
    const next = typeof open === "boolean" ? open : btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    sub.hidden = !next;
  }

  function select(item) {
    const root = item.closest(".cherrie-sidebar");
    if (!root) return;
    root.querySelectorAll('[aria-current="page"]').forEach(n => { n.removeAttribute("aria-current"); });
    item.setAttribute("aria-current", "page");
    root.dispatchEvent(new CustomEvent("cherrie-sidebar:select", { bubbles: true, detail: { item } }));
  }

  Cherrie.register("sidebar", el => {
    el.querySelectorAll("[aria-controls][aria-expanded]").forEach(b => {
      const sub = document.getElementById(b.getAttribute("aria-controls"));
      if (sub) sub.hidden = b.getAttribute("aria-expanded") !== "true";
    });
    function onClick(e) {
      const exp = e.target.closest("[aria-expanded]");
      if (exp && el.contains(exp)) { toggle(exp); return; }
      if (!el.hasAttribute("data-select")) return;
      const item = e.target.closest(".cherrie-sidebar__item, .cherrie-sidebar__sublink");
      if (!item || !el.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      select(item);
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  Cherrie.sidebar = { toggle, select };
})();

/* ── slider.js ── */
(() => {
  function fmt(el, v) {
    const n = Number(v);
    const text = el.getAttribute("data-format") === "comma" ? n.toLocaleString("ko-KR") : String(v);
    return text + (el.getAttribute("data-unit") || "");
  }

  function sync(root, input, out) {
    const min = Number(input.min || 0), max = Number(input.max || 100);
    const p = max > min ? (Number(input.value) - min) / (max - min) : 0;
    input.style.setProperty("--_p", String(Math.min(1, Math.max(0, p))));
    if (out) out.textContent = fmt(root, input.value);
    input.setAttribute("aria-valuetext", fmt(root, input.value));
  }

  /* data-cherrie="slider" 는 .cherrie-slider 에 단다. data-unit="원" data-format="comma" 로 output 글자를 고른다 */
  Cherrie.register("slider", el => {
    const input = el.querySelector(".cherrie-slider__input");
    const out = el.querySelector(".cherrie-slider__value");
    if (!input) return;
    function on() { sync(el, input, out); }
    input.addEventListener("input", on);
    on();
    return function cleanup() { input.removeEventListener("input", on); };
  });

  Cherrie.slider = {
    /* 값을 코드로 바꾼다 */
    set(idOrEl, value) {
      const el = Cherrie.byId(idOrEl);
      if (!el) return;
      const input = el.querySelector(".cherrie-slider__input");
      if (!input) return;
      input.value = value;
      sync(el, input, el.querySelector(".cherrie-slider__value"));
    }
  };
})();

/* ── stat.js ── */
(() => {
  const nf = {};
  /* 숫자 꼴은 묶음(.cherrie-stat-group)의 data-format 이 정한다. 한 묶음 안의 숫자는 모두 같은 꼴이다.
     exact(기본): 3,012,345 · compact: 301.2만(영어 화면은 3M). data-decimals 는 exact 의 소수 자릿수, compact 의 줄임 소수 자릿수(기본 1)다 */
  function groupFormat(el) {
    const g = el.closest(".cherrie-stat-group");
    return g && g.getAttribute("data-format") === "compact" ? "compact" : "exact";
  }
  function format(el, value) {
    if (typeof value !== "number") return String(value);
    const dAttr = el.getAttribute("data-decimals");
    if (groupFormat(el) === "compact") {
      const locale = document.documentElement.lang || "ko";
      return Cherrie.format.compact(value, { locale, decimals: dAttr === null ? 1 : Number(dAttr), trim: true });
    }
    const d = Number(dAttr || 0);
    nf[d] = nf[d] || new Intl.NumberFormat("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
    return nf[d].format(value);
  }
  /* 마크업에 쓴 「3,012,345」를 수로 읽는다. 수가 아니면(「—」 등) null */
  function parse(text) {
    const n = Number(text.replace(/,/g, ""));
    return text !== "" && Number.isFinite(n) ? n : null;
  }

  /* 글자 하나가 한 칸이다. animate 면 칸마다 data-pop 을 달아 튀어 오르게 한다 */
  function render(el, text, animate) {
    const pop = animate && !Cherrie.motion.reduced();
    el.textContent = "";
    const sr = document.createElement("span");
    sr.className = "cherrie-sr-only";
    sr.textContent = text;
    el.appendChild(sr);
    for (let i = 0; i < text.length; i++) {
      const s = document.createElement("span");
      s.className = "cherrie-stat__digit";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--_i", String(i));
      if (pop) s.setAttribute("data-pop", "");
      s.textContent = text.charAt(i);
      el.appendChild(s);
    }
  }

  function set(idOrEl, value) {
    const el = Cherrie.byId(idOrEl);
    if (!el) return;
    render(el, format(el, value), true);
  }

  /* data-cherrie="stat" 는 큰 숫자 요소(.cherrie-stat__number)에 단다. 처음 글자를 칸으로 쪼갠다(움직임 없이) */
  Cherrie.register("stat", el => {
    const text = el.textContent.trim();
    /* 줄인 꼴(compact)은 정확한 값을 화면에 남기지 않는다. 정확한 값이 필요한 묶음은 exact 로 둔다 */
    const n = groupFormat(el) === "compact" ? parse(text) : null;
    render(el, n === null ? text : format(el, n), false);
  });

  Cherrie.stat = { set };
})();

/* ── stepper.js ── */
(() => {
  const STATUS = { done: "완료", current: "진행 중", upcoming: "예정" };
  /* 낭독 문구는 루트의 data-label-done · data-label-current · data-label-upcoming 으로 바꾼다. 없으면 위 기본값 */
  const ATTR = { done: "data-label-done", current: "data-label-current", upcoming: "data-label-upcoming" };
  function label(el, kind) {
    const v = el.getAttribute(ATTR[kind]);
    return v == null || v === "" ? STATUS[kind] : v;
  }

  function steps(el) { return Array.prototype.slice.call(el.querySelectorAll(".cherrie-stepper__step")); }

  /* index 앞 단계는 끝남, index 는 현재, 뒤는 예정. steps.length 를 주면 모두 끝난다. */
  function set(idOrEl, index) {
    const el = Cherrie.byId(idOrEl);
    if (!el) return;
    const list = steps(el);
    index = Math.max(0, Math.min(list.length, index));
    list.forEach((s, i) => {
      const kind = i < index ? "done" : i === index ? "current" : "upcoming";
      if (kind === "done") s.setAttribute("data-status", "done"); else s.removeAttribute("data-status");
      if (kind === "current") s.setAttribute("aria-current", "step"); else s.removeAttribute("aria-current");
      const st = s.querySelector(".cherrie-stepper__status");
      if (st) st.textContent = ` (${label(el, kind)})`;
    });
    el.setAttribute("data-step", String(index));
    el.dispatchEvent(new CustomEvent("cherrie-stepper:change", { bubbles: true, detail: { index } }));
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    return el ? parseInt(el.getAttribute("data-step"), 10) || 0 : 0;
  }

  Cherrie.register("stepper", el => {
    const cur = el.querySelector('.cherrie-stepper__step[aria-current="step"]');
    const idx = cur ? steps(el).indexOf(cur) : parseInt(el.getAttribute("data-step"), 10) || 0;
    set(el, idx);
  });

  Cherrie.stepper = { set, get };
})();

/* ── table-of-contents.js ── */
/* TableOfContents — 쪽 안 목차.
   마크업: <nav class="cherrie-toc" data-cherrie="toc" aria-label="이 쪽 목차"><p class="cherrie-toc__title">이 쪽 목차</p>
             <ol class="cherrie-toc__list"><li><a class="cherrie-toc__link" href="#절-id">절 이름</a></li></ol></nav>
   링크의 #id 가 가리키는 절을 보고, 화면 위쪽 기준선을 지난 마지막 절의 링크에 aria-current="location" 을 단다.
   data-fold="1200" 이면 화면 폭이 그 값보다 좁을 때 접힌다(data-folded). cherrie-toc--fold 는 늘 접힌다.
   읽는 쪽 틀의 옆 칸(.cherrie-page__aside) 안에 있으면 쪽 틀이 정한 대로 접힌다: 쪽 안쪽 폭이 896px 미만이면 옆 칸의 --_folded 가 1 이다(page.css).
   기준선은 data-offset(px), 없으면 스크롤 상자의 scroll-padding-top + 8px 에 절 제목의 scroll-margin-top 을 더한 선이다.
   목차 링크로 간 제목은 scroll-padding-top + scroll-margin-top 자리에 멈추므로, 더하지 않으면 방금 간 절이 아직 지나지 않은 절로 읽힌다.
   스크롤 상자는 data-scroll-target(id), 없으면 감싸는 앱 틀 본문(.cherrie-app-shell__main), 그것도 없으면 창.
   창이 스크롤하는 앱 틀(cherrie-app-shell--window) 안에서는 창이다.
   목차 링크 이름의 낙타 표기 경계(소문자 → 대문자)에 <wbr> 을 넣어, 긴 함수 이름이 낱말 경계에서 꺾인다. */
(() => {
  let uid = 0;
  const inst = new WeakMap();

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
  /* 낙타 표기 경계(소문자·숫자 → 대문자)에 줄을 꺾을 자리(<wbr>)를 둔다. 240px 칸에서 긴 함수 이름이 낱말 중간이 아니라 낱말 경계에서 꺾인다 */
  const CAMEL = /([a-z0-9])(?=[A-Z])/g;
  function breakable(s) { return esc(s).replace(CAMEL, "$1<wbr>"); }
  /* 마크업에 적어 둔 링크도 글자만 있으면 같은 자리를 넣는다 */
  function breakLinks(nav) {
    nav.querySelectorAll(".cherrie-toc__link").forEach(a => {
      if (a.children.length || !CAMEL.test(a.textContent)) return;
      CAMEL.lastIndex = 0;
      a.innerHTML = breakable(a.textContent);
    });
    CAMEL.lastIndex = 0;
  }

  /* items: [{ id, label, level }] — level 2 는 첫 단계, 3 은 바로 앞 2 아래의 하위 목록 */
  function listHtml(items) {
    let html = "", open = false;
    items.forEach((it, i) => {
      const link = `<a class="cherrie-toc__link" href="#${encodeURIComponent(it.id)}">${breakable(it.label)}</a>`;
      const sub = (it.level || 2) > 2 && i > 0;
      if (sub && !open) { html = html.replace(/<\/li>$/, ""); html += `<ol class="cherrie-toc__list">`; open = true; }
      if (!sub && open) { html += "</ol></li>"; open = false; }
      html += `<li>${link}</li>`;
    });
    if (open) html += "</ol></li>";
    return html;
  }

  function setup(nav) {
    let list = nav.querySelector(":scope > .cherrie-toc__list");
    if (!list) { list = document.createElement("ol"); list.className = "cherrie-toc__list"; nav.appendChild(list); }
    if (!list.id) list.id = `cherrie-toc-${++uid}`;
    if (!nav.hasAttribute("aria-label") && !nav.hasAttribute("aria-labelledby")) nav.setAttribute("aria-label", "이 쪽 목차");
    const titleEl = nav.querySelector(":scope > .cherrie-toc__title");
    const name = (titleEl && titleEl.textContent.trim()) || nav.getAttribute("aria-label") || "이 쪽 목차";

    /* 접힌 모양의 단추. 마크업에 없으면 만든다 */
    let toggle = nav.querySelector(":scope > .cherrie-toc__toggle");
    if (!toggle) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "cherrie-toc__toggle";
      const l = document.createElement("span"); l.className = "cherrie-toc__toggle-label"; l.textContent = name;
      const c = document.createElement("span"); c.className = "cherrie-toc__toggle-current";
      toggle.appendChild(l); toggle.appendChild(c);
      const caret = Cherrie.icon && Cherrie.icon("caret-down");
      if (caret) toggle.appendChild(caret);
      nav.insertBefore(toggle, list);
    }
    toggle.setAttribute("aria-controls", list.id);
    // 펼침 상태는 nav 의 data-open 이 기억한다. 떼었다 다시 붙은 목차도 펼친 채로 이어진다
    toggle.setAttribute("aria-expanded", nav.hasAttribute("data-open") ? "true" : "false");
    const currentLabel = toggle.querySelector(".cherrie-toc__toggle-current");

    const foldAt = parseFloat(nav.getAttribute("data-fold"));
    const mq = foldAt > 0 && window.matchMedia ? window.matchMedia(`(max-width: ${foldAt - 0.02}px)`) : null;
    /* 읽는 쪽 틀의 옆 칸: 접힘은 CSS 컨테이너 쿼리가 정하고, 스크립트는 쪽 틀의 폭이 바뀔 때 그 값을 읽는다 */
    const aside = nav.closest(".cherrie-page__aside");
    const page = aside && aside.closest(".cherrie-page");
    function pageFolded() { return !!aside && getComputedStyle(aside).getPropertyValue("--_folded").trim() === "1"; }
    function folded() { return nav.classList.contains("cherrie-toc--fold") || !!(mq && mq.matches) || pageFolded(); }
    function setOpen(open) {
      nav.toggleAttribute("data-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    function applyFold() {
      const f = folded();
      nav.toggleAttribute("data-folded", f);
      if (!f) setOpen(false);
    }

    const scrollTarget = nav.getAttribute("data-scroll-target");
    const scroller = scrollTarget ? document.getElementById(scrollTarget) : nav.closest(".cherrie-app-shell:not(.cherrie-app-shell--window) .cherrie-app-shell__main");
    let links = [], targets = [], margins = [], current = null, frame = 0;

    function collect() {
      breakLinks(nav);
      links = Array.prototype.slice.call(nav.querySelectorAll(".cherrie-toc__link"));
      targets = links.map(a => {
        const h = a.getAttribute("href") || "";
        if (h.charAt(0) !== "#") return null;
        try { return document.getElementById(decodeURIComponent(h.slice(1))); } catch (e) { return null; }
      });
      /* 제목마다 scroll-margin-top(cherrie-prose 제목은 24px). data-offset 을 적은 목차는 그 값을 그대로 기준선으로 쓴다 */
      const fixed = !isNaN(parseFloat(nav.getAttribute("data-offset")));
      margins = targets.map(t => {
        if (!t || fixed) return 0;
        const m = parseFloat(getComputedStyle(t).scrollMarginTop);
        return isNaN(m) ? 0 : m;
      });
    }
    function offset() {
      const o = parseFloat(nav.getAttribute("data-offset"));
      if (!isNaN(o)) return o;
      const pad = parseFloat(getComputedStyle(scroller || document.documentElement).scrollPaddingTop);
      return (isNaN(pad) ? 0 : pad) + 8;
    }
    function setCurrent(link) {
      if (link === current) return;
      if (current) current.removeAttribute("aria-current");
      current = link;
      if (link) link.setAttribute("aria-current", "location");
      if (currentLabel) currentLabel.textContent = link ? link.textContent : "";
      /* 목차가 스스로 스크롤하는 상자면 지금 링크가 보이게 목차만 움직인다(창은 움직이지 않는다) */
      if (link && nav.scrollHeight > nav.clientHeight + 1 && !nav.hasAttribute("data-folded")) {
        const n = nav.getBoundingClientRect(), r = link.getBoundingClientRect();
        if (r.top < n.top) nav.scrollTop -= n.top - r.top + 8;
        else if (r.bottom > n.bottom) nav.scrollTop += r.bottom - n.bottom + 8;
      }
      nav.dispatchEvent(new CustomEvent("cherrie-toc:change", { bubbles: true, detail: { link, id: link ? link.hash.slice(1) : null } }));
    }
    function update() {
      frame = 0;
      if (!links.length) return;
      const top = scroller ? scroller.getBoundingClientRect().top : 0;
      const view = scroller ? scroller.clientHeight : window.innerHeight;
      const line = top + offset();
      const el = scroller || document.documentElement;
      const scrolled = scroller ? scroller.scrollTop : window.scrollY;
      const atEnd = scrolled > 0 && scrolled + view >= el.scrollHeight - 2;
      let pick = -1;
      targets.forEach((t, i) => {
        if (!t) return;
        const y = t.getBoundingClientRect().top;
        /* 끝까지 내려왔으면 화면 안에 들어온 마지막 절, 아니면 기준선을 지난 마지막 절 */
        if (atEnd ? y < top + view : y <= line + margins[i] + 1) pick = i;
      });
      if (pick < 0) pick = targets.findIndex(Boolean);
      setCurrent(pick >= 0 ? links[pick] : null);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }

    function onClick(e) {
      if (e.target.closest(".cherrie-toc__toggle")) { setOpen(!nav.hasAttribute("data-open")); return; }
      const link = e.target.closest(".cherrie-toc__link");
      if (!link || !nav.contains(link)) return;
      if (nav.hasAttribute("data-folded")) setOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape" && nav.hasAttribute("data-open")) { setOpen(false); toggle.focus(); }
    }

    collect();
    applyFold();
    update();
    const src = scroller || window;
    src.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    nav.addEventListener("click", onClick);
    nav.addEventListener("keydown", onKey);
    if (mq) (mq.addEventListener ? mq.addEventListener("change", applyFold) : mq.addListener(applyFold));
    let ro = null, lastFold = folded();
    if (page && window.ResizeObserver) {
      ro = new ResizeObserver(() => { const f = folded(); if (f !== lastFold) { lastFold = f; applyFold(); } });
      ro.observe(page);
      /* 쪽 폭이 그대로여도 옆 칸이 접힐 수 있다(예시 틀 「넓게」). 접히면 옆 칸 폭이 바뀐다 */
      ro.observe(aside);
    }

    const api = {
      refresh() { current = null; collect(); applyFold(); update(); },
      build(items) { list.innerHTML = listHtml(items || []); api.refresh(); },
      open() { if (nav.hasAttribute("data-folded")) setOpen(true); },
      close() { setOpen(false); }
    };
    inst.set(nav, api);
    return function cleanup() {
      src.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      nav.removeEventListener("click", onClick);
      nav.removeEventListener("keydown", onKey);
      if (mq && mq.removeEventListener) mq.removeEventListener("change", applyFold);
      if (ro) ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
      inst.delete(nav);
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("toc", setup);
  Cherrie.toc = {
    /* 목록을 items([{ id, label, level }])로 다시 그린다 */
    build(idOrEl, items) { const a = get(idOrEl); if (a) a.build(items); },
    /* root 안의 제목(기본 h2[id]·h3[id])으로 목록을 만든다. 만든 항목 수를 돌려준다 */
    fromHeadings(idOrEl, root, selector) {
      const scope = Cherrie.byId(root) || document;
      /* 제목 안의 고리 링크(Markdown 의 cherrie-prose__anchor, 숨긴 링크) 글자는 이름에서 뺀다 */
      function label(h) {
        if (h.hasAttribute("data-toc-label")) return h.getAttribute("data-toc-label").trim();
        const c = h.cloneNode(true);
        c.querySelectorAll(".cherrie-prose__anchor, [aria-hidden=\"true\"]").forEach(n => { n.remove(); });
        return c.textContent.replace(/\s+/g, " ").trim();
      }
      const items = Array.prototype.map.call(scope.querySelectorAll(selector || "h2[id], h3[id]"), h => ({
        id: h.id, label: label(h), level: Number(h.tagName.charAt(1)) || 2
      })).filter(it => it.label);
      Cherrie.toc.build(idOrEl, items);
      return items.length;
    },
    refresh(idOrEl) { const a = get(idOrEl); if (a) a.refresh(); },
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();

/* ── tabs.js ── */
/* Tabs — 선택, 화살표·Home/End, 미끄러지는 표시줄. */
(() => {
  Cherrie.register("tabs", root => {
    const list = root.querySelector('[role="tablist"]');
    if (!list) return;
    const segmented = root.classList.contains("cherrie-tabs--segmented");
    let indicator = list.querySelector(".cherrie-tabs__indicator");
    if (!indicator) {
      indicator = document.createElement("span");
      indicator.className = "cherrie-tabs__indicator";
      indicator.setAttribute("aria-hidden", "true");
      list.insertBefore(indicator, list.firstChild);
    }

    function tabs() { return Array.prototype.slice.call(list.querySelectorAll('[role="tab"]')); }
    function enabled() { return tabs().filter(t => !t.disabled); }
    function current() { return tabs().filter(t => t.getAttribute("aria-selected") === "true")[0]; }

    function place(animate) {
      const tab = current();
      if (!tab) return;
      // 밑줄은 ::after 와 같은 안쪽 여백(탭 좌우 여백 − 4, 글자 양쪽으로 4px 나온다). 앞 여백이 없는 첫 탭은 글자 x 에서 시작한다
      const pad = segmented ? null : getComputedStyle(tab);
      const start = segmented ? 0 : Math.max(0, parseFloat(pad.paddingLeft) - 4);
      const end = segmented ? 0 : Math.max(0, parseFloat(pad.paddingRight) - 4);
      if (!animate) list.removeAttribute("data-ready");
      else if (!list.hasAttribute("data-ready")) { list.setAttribute("data-ready", ""); void list.offsetWidth; }
      list.style.setProperty("--_x", `${tab.offsetLeft + start}px`);
      list.style.setProperty("--_w", String(tab.offsetWidth - start - end));
      list.style.setProperty("--_px", `${tab.offsetWidth - start - end}px`);
    }

    function select(tab, focus) {
      if (!tab || tab.disabled) return;
      tabs().forEach(t => {
        const on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      // 패널: 선택된 탭이 가리키는 것만 보인다. 패널 하나를 나눠 쓰면 이름표만 바꾼다.
      tabs().forEach(t => {
        const p = document.getElementById(t.getAttribute("aria-controls"));
        if (!p) return;
        if (t === tab) { p.hidden = false; p.setAttribute("aria-labelledby", t.id); }
        else if (p.id !== tab.getAttribute("aria-controls")) p.hidden = true;
      });
      place(true);
      if (focus) tab.focus();
      root.dispatchEvent(new CustomEvent("cherrie-tabs:change", { bubbles: true, detail: { tab } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ root.dispatchEvent(new CustomEvent("cherrie-tabs-change", { bubbles: true, detail: { tab } }));
    }

    function onClick(e) {
      const tab = e.target.closest && e.target.closest('[role="tab"]');
      if (tab && list.contains(tab)) select(tab, false);
    }
    function onKey(e) {
      const tab = e.target.closest && e.target.closest('[role="tab"]');
      if (!tab) return;
      const items = enabled();
      const i = items.indexOf(tab);
      let next;
      if (e.key === "ArrowRight") next = items[(i + 1) % items.length];
      else if (e.key === "ArrowLeft") next = items[(i - 1 + items.length) % items.length];
      else if (e.key === "Home") next = items[0];
      else if (e.key === "End") next = items[items.length - 1];
      else return;
      e.preventDefault();
      select(next, true);
    }
    list.addEventListener("click", onClick);
    list.addEventListener("keydown", onKey);

    let ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => { place(false); requestAnimationFrame(() => { place(true); }); });
      ro.observe(list);
      tabs().forEach(t => { ro.observe(t); });
    }

    // 처음 자리는 움직임 없이 잡는다
    if (!current()) { const f = enabled()[0]; if (f) select(f, false); }
    place(false);
    requestAnimationFrame(() => { place(true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { place(false); requestAnimationFrame(() => { place(true); }); });

    return function cleanup() {
      list.removeEventListener("click", onClick);
      list.removeEventListener("keydown", onKey);
      if (ro) ro.disconnect();
      indicator.remove();
    };
  });
})();

/* ── tag-input.js ── */
/* TagInput — 자유 입력 태그 (Tokenizer). Enter·쉼표로 태그를 만들고, 붙여넣은 글은 쉼표·줄바꿈으로 나눈다.
   마크업: <div class="cherrie-tag-input" data-cherrie="tag-input" data-name="폼이름" data-max="5" data-validate="email"> 안에
   .cherrie-tag-input__control > input.cherrie-tag-input__input. 제안 목록은 <select class="cherrie-tag-input__source" hidden>. */
(() => {
  const inst = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 태그·제안·검사 함수. 다시 붙으면 이어받는다
  const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setup(root) {
    const LB = Cherrie.listbox;
    const control = root.querySelector(".cherrie-tag-input__control");
    const input = root.querySelector(".cherrie-tag-input__input");
    if (!control || !input) return null;
    const src = root.querySelector(".cherrie-tag-input__source");
    const was = kept.get(root);
    kept.delete(root);
    let suggestions = was ? was.suggestions : LB.parseSource(src);
    const max = parseInt(root.getAttribute("data-max") || "0", 10);
    const kind = root.getAttribute("data-validate") || "";
    const pattern = root.getAttribute("data-pattern") ? new RegExp(root.getAttribute("data-pattern")) : null;
    const invalidText = root.getAttribute("data-invalid-text") || "";
    const ownName = input.getAttribute("name");
    const name = root.getAttribute("data-name") || ownName;
    input.removeAttribute("name");
    const basePlaceholder = input.getAttribute("placeholder") || "";
    let customValidator = was ? was.customValidator : null;
    let tags = was ? was.tags : [];  // { text, error }
    let transient = "";      // 중복·상한 안내(다음 입력에서 사라진다)
    const field = root.closest(".cherrie-field");

    const values = document.createElement("span");
    values.hidden = true;
    root.appendChild(values);

    // 오류 문장 자리: 같은 cherrie-field 안의 .cherrie-field__error 를 쓰고, 없으면 만든다.
    let errBox = field && field.querySelector(".cherrie-field__error");
    const ownErrBox = !errBox;
    if (!errBox) {
      errBox = document.createElement("div");
      errBox.className = "cherrie-field__error";
      errBox.hidden = true;
      errBox.id = `${input.id || `cherrie-ti-${Math.random().toString(36).slice(2, 7)}`}-err`;
      errBox.setAttribute("role", "alert");
      errBox.appendChild(Cherrie.icon("warning-circle"));
      errBox.appendChild(document.createElement("span"));
    }
    Cherrie.fieldError.place(errBox, field, root);
    const ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (errBox.id && !ids.includes(errBox.id)) { ids.push(errBox.id); input.setAttribute("aria-describedby", ids.join(" ")); }

    const hasList = suggestions.length > 0;
    let lb = null;
    if (hasList) {
      input.setAttribute("role", "combobox");
      input.setAttribute("autocomplete", "off");
      lb = LB.create({
        input, anchor: root, id: `${input.id || `cherrie-ti-${Math.random().toString(36).slice(2, 7)}`}-list`,
        onOpen() { renderList(); },
        onSelect(opt) { addMany([opt.label], true); input.value = ""; renderList(); }
      });
    }

    function inactive() { return input.disabled || input.readOnly; }
    function normalize(t) { return t.replace(/\s+/g, " ").trim(); }

    function validate(text) {
      if (customValidator) { const c = customValidator(text); if (c) return String(c); }
      if (kind === "email" && !EMAIL.test(text)) return invalidText || `“${text}”${Cherrie.format.josa(text, "은/는")} 이메일 주소 형식이 아닙니다. name@example.com 처럼 입력해 주세요.`;
      if (pattern && !pattern.test(text)) return invalidText || `“${text}”${Cherrie.format.josa(text, "은/는")} 형식이 맞지 않습니다. 다시 확인해 주세요.`;
      return "";
    }

    function renderList() {
      if (!lb) return;
      const q = input.value;
      const have = {};
      tags.forEach(t => { have[t.text.toLowerCase()] = true; });
      const items = LB.filter(suggestions, q).filter(o => !have[o.label.toLowerCase()]);
      lb.render(items, { query: q, emptyText: "추천할 항목이 없습니다" });
    }

    function drawTags() {
      Array.prototype.slice.call(control.querySelectorAll(".cherrie-tag-input__tag")).forEach(n => { n.remove(); });
      tags.forEach((t, i) => {
        const n = document.createElement("span");
        n.className = "cherrie-tag cherrie-tag-input__tag";
        if (t.error) n.setAttribute("aria-invalid", "true");
        const txt = document.createElement("span");
        txt.className = "cherrie-tag__text";
        txt.textContent = t.text;
        const rm = document.createElement("button");
        rm.type = "button"; rm.className = "cherrie-tag__remove";
        rm.setAttribute("aria-label", `${t.text} 지우기`);
        rm.appendChild(Cherrie.icon("x", { weight: "bold" }));
        rm.addEventListener("mousedown", e => { e.preventDefault(); });
        rm.addEventListener("click", () => { if (!inactive()) { removeAt(i); input.focus(); } });
        n.appendChild(txt);
        n.appendChild(rm);
        control.insertBefore(n, input);
      });
    }

    function refresh() {
      drawTags();
      values.textContent = "";
      if (name) tags.forEach(t => {
        if (t.error) return;
        const h = document.createElement("input");
        h.type = "hidden"; h.name = name; h.value = t.text;
        values.appendChild(h);
      });
      const bad = tags.filter(t => t.error);
      const msg = transient || (bad.length ? (bad.length > 1 ? `${bad[0].error} 외 ${bad.length - 1}개도 지우거나 고쳐 주세요.` : bad[0].error) : "");
      errBox.querySelector("span").textContent = msg;
      errBox.hidden = !msg;
      if (bad.length) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
      input.setAttribute("placeholder", tags.length ? "" : basePlaceholder);
      root.dispatchEvent(new CustomEvent("cherrie-tag-input:change", {
        bubbles: true,
        detail: { values: tags.filter(t => !t.error).map(t => t.text), invalid: bad.map(t => t.text) }
      }));
    }

    function shake(msg) {
      transient = msg;
      refresh();
      Cherrie.motion.replay(control, "cherrie-shake");
    }

    /* 글 여러 조각을 태그로 만든다. 중복·상한에 걸린 조각은 건너뛰고 안내만 남긴다. */
    function addMany(parts, fromList) {
      let skipped = "";
      let added = 0;
      parts.forEach(raw => {
        const text = normalize(raw);
        if (!text) return;
        if (tags.some(t => t.text.toLowerCase() === text.toLowerCase())) { skipped = `“${text}”${Cherrie.format.josa(text, "은/는")} 이미 추가했습니다.`; return; }
        if (max && tags.length >= max) { skipped = `최대 ${max}개까지 추가할 수 있습니다.`; return; }
        tags.push({ text, error: fromList ? "" : validate(text) });
        added++;
      });
      transient = skipped;
      refresh();
      if (skipped) Cherrie.motion.replay(control, "cherrie-shake");
      return added;
    }

    function removeAt(i) {
      const t = tags[i];
      tags.splice(i, 1);
      transient = "";
      refresh();
      if (lb && lb.isOpen()) renderList();
      if (t && lb) lb.announce(`${t.text} 지움`);
    }

    function commit() {
      const text = input.value;
      if (!normalize(text)) { input.value = ""; return; }
      addMany([text]);
      input.value = "";
    }

    function onKey(e) {
      if (inactive()) return;
      if (lb && lb.keydown(e)) return;
      if (e.isComposing) return;
      if (e.key === "Enter" || e.key === ",") {
        if (e.key === "Enter" && !normalize(input.value)) return; // 빈 칸의 Enter 는 폼에 맡긴다
        e.preventDefault();
        commit();
        if (lb && lb.isOpen()) renderList();
      } else if (e.key === "Backspace" && input.value === "" && tags.length) {
        e.preventDefault();
        removeAt(tags.length - 1);
      }
    }

    function onInput() {
      if (inactive()) return;
      if (transient) { transient = ""; refresh(); }
      // 한글 조합 중이 아닐 때 입력 칸에 쉼표가 들어오면(붙여넣기 포함) 그 자리에서 나눈다.
      if (input.value.includes(",") && !isComposing) {
        const parts = input.value.split(/[,\n;]+/);
        const rest = parts.pop();
        addMany(parts);
        input.value = rest;
      }
      if (lb) { if (input.value.trim()) { if (lb.isOpen()) renderList(); else lb.open(); } else lb.close(); }
    }
    let isComposing = false;
    function onCompStart() { isComposing = true; }
    function onCompEnd() { isComposing = false; onInput(); }

    function onPaste(e) {
      if (inactive()) return;
      const text = (e.clipboardData || window.clipboardData).getData("text");
      if (!/[,\n;]/.test(text)) return;
      e.preventDefault();
      const start = input.selectionStart, end = input.selectionEnd;
      const merged = input.value.slice(0, start) + text + input.value.slice(end);
      const parts = merged.split(/[,\n;]+/);
      const rest = parts.pop();
      addMany(parts);
      input.value = rest;
    }

    function onControlDown(e) {
      if (inactive()) return;
      if (e.target === input || (e.target.closest && e.target.closest("button"))) return;
      e.preventDefault();
      input.focus();
    }
    function onFocusOut(e) {
      if (e.relatedTarget && root.contains(e.relatedTarget)) return;
      if (lb) lb.close();
      if (normalize(input.value) && !inactive()) commit();
    }

    input.addEventListener("keydown", onKey);
    input.addEventListener("input", onInput);
    input.addEventListener("paste", onPaste);
    input.addEventListener("compositionstart", onCompStart);
    input.addEventListener("compositionend", onCompEnd);
    control.addEventListener("mousedown", onControlDown);
    root.addEventListener("focusout", onFocusOut);

    // 처음에 들어 있는 태그: data-initial="a,b,c". 다시 붙은 칸은 떼기 직전의 태그를 그대로 쓴다
    const init = root.getAttribute("data-initial");
    if (!was && init) addMany(init.split(","));
    else refresh();

    const api = {
      getValue() { return tags.filter(t => !t.error).map(t => t.text); },
      setValue(arr) { tags = []; transient = ""; addMany(arr || []); transient = ""; refresh(); },
      add(arr) { return addMany(arr); },
      clear() { tags = []; transient = ""; refresh(); },
      setValidator(fn) { customValidator = fn; tags.forEach(t => { t.error = validate(t.text); }); refresh(); },
      setSuggestions(list) { suggestions = list || []; if (lb && lb.isOpen()) renderList(); }
    };
    inst.set(root, api);

    return function cleanup() {
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      input.removeEventListener("paste", onPaste);
      input.removeEventListener("compositionstart", onCompStart);
      input.removeEventListener("compositionend", onCompEnd);
      control.removeEventListener("mousedown", onControlDown);
      root.removeEventListener("focusout", onFocusOut);
      if (lb) lb.destroy();
      values.remove();
      control.querySelectorAll(".cherrie-tag-input__tag").forEach(n => { n.remove(); });
      if (ownErrBox) {
        errBox.remove();
        const rest = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(t => t && t !== errBox.id);
        if (rest.length) input.setAttribute("aria-describedby", rest.join(" ")); else input.removeAttribute("aria-describedby");
      }
      if (basePlaceholder) input.setAttribute("placeholder", basePlaceholder); else input.removeAttribute("placeholder");
      if (ownName !== null) input.setAttribute("name", ownName);
      inst.delete(root);
      kept.set(root, { tags, suggestions, customValidator });
    };
  }

  function get(idOrEl) {
    let t = Cherrie.byId(idOrEl);
    if (t && t.closest && !inst.get(t)) t = t.closest(".cherrie-tag-input") || t;
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  /* 번들에서 이 파일이 listbox.js 보다 앞이라, 목록 상자가 준비된 뒤에 붙인다. */
  Cherrie.register("tag-input", root => {
    if (Cherrie.listbox) return setup(root);
    let cleanup = null, dead = false;
    Promise.resolve().then(() => { if (!dead) cleanup = setup(root); });
    return () => { dead = true; if (cleanup) cleanup(); };
  });

  Cherrie.tagInput = {
    getValue(el) { const a = get(el); return a ? a.getValue() : []; },
    setValue(el, arr) { const a = get(el); if (a) a.setValue(arr); },
    add(el, arr) { const a = get(el); return a ? a.add(arr) : 0; },
    clear(el) { const a = get(el); if (a) a.clear(); },
    setValidator(el, fn) { const a = get(el); if (a) a.setValidator(fn); },
    setSuggestions(el, list) { const a = get(el); if (a) a.setSuggestions(list); }
  };
})();

/* ── time-input.js ── */
/* TimeInput — 시각 칸. 직접 입력(14:30 · 오후 2:30)하거나 간격 목록에서 고른다. 폼 값은 HH:MM 이다.
   <div class="cherrie-field cherrie-time-input" data-cherrie="time-input" data-name="start" data-value="14:30"
        data-step="30" data-min="09:00" data-max="18:00" data-hour12>
     <label class="cherrie-field__label" for="start">시작 시각</label>
     <input class="cherrie-input" id="start">
   </div>
   명령형: Cherrie.timeInput.get(el) → {getValue, setValue, setOptions, open, close, setDisabled, setReadOnly}. */
(() => {
  const inst = new WeakMap();
  let U;

  function setup(host) {
    U = Cherrie.dateUtil;
    const d = host.dataset;

    let input = host.querySelector("input:not([type=hidden])");
    if (!input) { input = document.createElement("input"); host.appendChild(input); }
    input.classList.add("cherrie-input");
    input.type = "text"; input.autocomplete = "off"; input.spellcheck = false;
    if (!input.id) input.id = U.uid("cherrie-time");
    const label = host.querySelector(".cherrie-field__label");
    if (label && !label.getAttribute("for")) label.setAttribute("for", input.id);

    const ownName = input.getAttribute("name");
    const name = d.name || ownName || "";
    input.removeAttribute("name");
    const hidden = document.createElement("input");
    hidden.type = "hidden"; if (name) hidden.name = name;
    host.appendChild(hidden);

    const box = document.createElement("div");
    box.className = "cherrie-input-wrap cherrie-time-input__box";
    input.parentNode.insertBefore(box, input);
    box.appendChild(input);

    const openBtn = U.button("cherrie-time-input__open", "clock", "시각 목록 열기");
    openBtn.tabIndex = -1;
    box.appendChild(openBtn);

    const pop = document.createElement("div");
    pop.className = "cherrie-popover cherrie-time-input__pop";
    pop.hidden = true;
    const list = document.createElement("ul");
    list.className = "cherrie-time-input__list";
    list.id = U.uid("cherrie-time-list");
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", `${label ? `${label.textContent.replace(/\(선택\)/, "").trim()} ` : ""}시각 목록`);
    pop.appendChild(list);
    box.appendChild(pop);
    Cherrie.init(box);

    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "none");
    input.setAttribute("aria-haspopup", "listbox");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-controls", list.id);

    let value = "";
    let touched = false;
    let active = null;

    function hour12() { return d.hour12 !== undefined && d.hour12 !== "false"; }
    function step() { const n = parseInt(d.step, 10); return n > 0 && n <= 120 ? n : 30; }
    function min() { return d.min || ""; }
    function max() { return d.max || ""; }
    function show(hhmm) { const t = U.parseHHMM(hhmm); return t ? U.formatTime(t, hour12()) : ""; }
    function example() { return hour12() ? "오후 2:30" : "14:30"; }
    function problem(hhmm) {
      if ((min() && hhmm < min()) || (max() && hhmm > max())) {
        if (min() && max()) return `${show(min())}부터 ${show(max())}까지 고를 수 있습니다.`;
        return min() ? `${show(min())}부터 고를 수 있습니다.` : `${show(max())}까지 고를 수 있습니다.`;
      }
      return "";
    }
    function setError(msg) { U.showError(host, input, msg, box); }

    function render() {
      input.value = show(value);
      hidden.value = value;
    }
    function emit() {
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
      host.dispatchEvent(new CustomEvent("cherrie-time-input:change", { bubbles: true, detail: { value } })); /* 옛 이름도 보낸다(저장소 안 사용처를 다 옮기면 뺀다) */ host.dispatchEvent(new CustomEvent("time-input:change", { bubbles: true, detail: { value } }));
    }
    function set(hhmm, notify) {
      const changed = hhmm !== value;
      value = hhmm;
      render();
      setError("");
      if (changed && notify) emit();
    }
    function commit() {
      const r = U.parseTimeText(input.value);
      if (r.empty) {
        set("", true);
        if (touched && (input.required || d.required !== undefined)) setError("시각을 입력해 주세요.");
        return;
      }
      let msg = "";
      if (r.error) msg = r.error === "invalid" ? "없는 시각입니다. 시는 0~23, 분은 0~59로 입력해 주세요." : "시각 형식이 맞지 않습니다. 14:30 또는 오후 2:30 꼴로 입력해 주세요.";
      else msg = problem(U.toHHMM(r.h, r.m));
      if (msg) {
        const had = value !== "";
        value = ""; hidden.value = "";
        setError(msg);
        if (had) emit();
        return;
      }
      set(U.toHHMM(r.h, r.m), true);
    }

    /* ── 목록 ── */
    function toMin(hhmm) { const t = U.parseHHMM(hhmm); return t.h * 60 + t.m; }
    function build() {
      const from = min() && U.parseHHMM(min()) ? toMin(min()) : 0;
      const to = max() && U.parseHHMM(max()) ? toMin(max()) : 24 * 60 - 1;
      const st = step();
      const start = Math.ceil(from / st) * st;
      let h = "";
      for (let m = start; m <= to; m += st) {
        const hhmm = U.toHHMM(Math.floor(m / 60), m % 60);
        h += `<li role="option" class="cherrie-time-input__option" id="${list.id}-${m}" data-value="${hhmm}" aria-selected="false">${U.formatTime({ h: Math.floor(m / 60), m: m % 60 }, hour12())}</li>`;
      }
      list.innerHTML = h;
    }
    function options() { return [].slice.call(list.children); }
    function setActive(li, scroll) {
      if (active) active.removeAttribute("data-highlighted");
      active = li || null;
      if (active) {
        active.setAttribute("data-highlighted", "");
        input.setAttribute("aria-activedescendant", active.id);
        if (scroll !== false) {
          const top = active.offsetTop, bottom = top + active.offsetHeight;
          if (top < list.scrollTop) list.scrollTop = top;
          else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight;
        }
      } else input.removeAttribute("aria-activedescendant");
    }
    function nearest(hhmm) {
      const opts = options();
      if (!hhmm || !opts.length) return null;
      for (let i = 0; i < opts.length; i++) if (opts[i].getAttribute("data-value") >= hhmm) return opts[i];
      return opts[opts.length - 1];
    }
    function markSelected() {
      options().forEach(li => { li.setAttribute("aria-selected", li.getAttribute("data-value") === value ? "true" : "false"); });
    }
    const pv = U.floating(box, pop, {
      field: host,
      focusEl: input,
      onOpen() {
        input.setAttribute("aria-expanded", "true");
        build();
        markSelected();
        let base = value;
        if (!base) { const n = Cherrie.now(); base = U.toHHMM(n.getHours(), n.getMinutes()); }
        const target = nearest(base);
        setActive(target, false);
        if (target) list.scrollTop = Math.max(0, target.offsetTop - list.clientHeight / 2 + target.offsetHeight / 2);
      },
      onClose() { input.setAttribute("aria-expanded", "false"); setActive(null); }
    });

    function pick(li) {
      if (!li) return;
      set(li.getAttribute("data-value"), true);
      pv.close(true);
    }

    /* ── 이벤트 ── */
    function canEdit() { return !input.disabled && !input.readOnly; }
    function move(delta) {
      const opts = options();
      if (!opts.length) return;
      let i = active ? opts.indexOf(active) : -1;
      i = Math.max(0, Math.min(opts.length - 1, i + delta));
      setActive(opts[i]);
    }
    function onKey(e) {
      if (!canEdit()) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!pv.isOpen()) { pv.open(); return; }
        move(e.key === "ArrowDown" ? 1 : -1);
      } else if (e.key === "Enter") {
        if (pv.isOpen() && active) { e.preventDefault(); pick(active); return; }
        const before = input.value;
        commit();
        if (input.value !== before || input.getAttribute("aria-invalid") === "true") e.preventDefault();
      } else if (e.key === "PageDown" && pv.isOpen()) { e.preventDefault(); move(4); }
      else if (e.key === "PageUp" && pv.isOpen()) { e.preventDefault(); move(-4); }
    }
    function onInput() {
      const r = U.parseTimeText(input.value);
      if (input.getAttribute("aria-invalid") === "true" && r.h != null && !problem(U.toHHMM(r.h, r.m))) setError("");
      if (pv.isOpen() && r.h != null) setActive(nearest(U.toHHMM(r.h, r.m)));
    }
    function onListDown(e) { e.preventDefault(); }  /* 목록을 눌러도 입력 칸의 포커스를 지킨다 */
    function onListClick(e) { pick(e.target.closest && e.target.closest("[role=option]")); }
    function onInputClick() { if (canEdit() && !pv.isOpen()) pv.open(); }
    function onBtn() { if (!canEdit()) return; if (pv.isOpen()) pv.close(true); else { input.focus(); pv.open(); } }
    function onFocusIn() { touched = true; }
    function onFocusOut(e) {
      if (e.relatedTarget && host.contains(e.relatedTarget)) return;
      if (!pv.isOpen() && touched && value === "" && input.value.trim() === "" && (input.required || d.required !== undefined)) setError("시각을 입력해 주세요.");
    }

    input.addEventListener("change", commit);
    input.addEventListener("keydown", onKey);
    input.addEventListener("input", onInput);
    input.addEventListener("click", onInputClick);
    list.addEventListener("mousedown", onListDown);
    list.addEventListener("click", onListClick);
    openBtn.addEventListener("mousedown", e => { e.preventDefault(); });
    openBtn.addEventListener("click", onBtn);
    host.addEventListener("focusin", onFocusIn);
    host.addEventListener("focusout", onFocusOut);

    function applyState() {
      const off = input.disabled || input.readOnly;
      openBtn.disabled = off;
      if (off && pv.isOpen()) pv.close(false);
    }
    const mo = new MutationObserver(applyState);
    mo.observe(input, { attributes: true, attributeFilter: ["disabled", "readonly"] });

    const r0 = U.parseTimeText(d.value || input.value || "");
    if (r0.h != null && !problem(U.toHHMM(r0.h, r0.m))) value = U.toHHMM(r0.h, r0.m);
    // 못 읽은 글자(떼었다 다시 붙은 칸에 남은 잘못 친 시각 등)는 지우지 않고 둔다. DateInput 과 같다
    if (value || !input.value) render(); else hidden.value = "";
    applyState();

    const api = {
      el: host,
      getValue() { return value; },
      setValue(hhmm) { set(U.parseHHMM(hhmm) ? hhmm : "", false); },
      setOptions(patch) {
        ["min", "max", "step"].forEach(k => { if (k in patch) { patch[k] ? d[k] = String(patch[k]) : delete d[k]; } });
        if ("hour12" in patch) { patch.hour12 ? d.hour12 = "true" : delete d.hour12; }
        render();
      },
      open() { if (canEdit()) pv.open(); },
      close() { pv.close(false); },
      setDisabled(on) { input.disabled = !!on; },
      setReadOnly(on) { input.readOnly = !!on; },
      validate() { commit(); return !input.hasAttribute("aria-invalid"); }
    };
    inst.set(host, api);
    return function cleanup() {
      mo.disconnect(); pv.destroy();
      input.removeEventListener("change", commit);
      input.removeEventListener("keydown", onKey);
      input.removeEventListener("input", onInput);
      input.removeEventListener("click", onInputClick);
      host.removeEventListener("focusin", onFocusIn);
      host.removeEventListener("focusout", onFocusOut);
      inst.delete(host);
      /* 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 처음 마크업으로 되돌리고 지금 값은 data-value 로 넘긴다 */
      box.before(input); box.remove(); hidden.remove();
      ["role", "aria-autocomplete", "aria-haspopup", "aria-expanded", "aria-controls", "aria-activedescendant"].forEach(a => { input.removeAttribute(a); });
      if (ownName !== null) input.setAttribute("name", ownName);
      if (value) d.value = value; else delete d.value;
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el && !inst.get(el)) Cherrie.init(el.parentNode || document);
    return el && inst.get(el);
  }

  Promise.resolve().then(() => { Cherrie.register("time-input", setup); });
  Cherrie.timeInput = {
    get,
    open(id) { const a = get(id); a && a.open(); },
    close(id) { const a = get(id); a && a.close(); }
  };
})();

/* ── timer.js ── */
(() => {
  const instances = new WeakMap();
  const kept = new WeakMap(); // 문서에서 빠질 때의 상태·지난 시간. 다시 붙으면 이어받는다

  function pad(n) { return n < 10 ? `0${n}` : String(n); }

  function clock(sec, withHours) {
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return (withHours || h > 0) ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function emit(el, name, inst) {
    el.dispatchEvent(new CustomEvent(`cherrie-timer:${name}`, {
      bubbles: true,
      detail: { state: inst.state, elapsed: inst.elapsed(), remaining: inst.remaining() }
    }));
  }

  function create(el) {
    const mode = el.getAttribute("data-mode") === "stopwatch" ? "stopwatch" : "countdown";
    const total = Math.max(0, Number(el.getAttribute("data-duration")) || 0) * 1000;
    let warnAt = Number(el.getAttribute("data-warn-at"));
    if (!isFinite(warnAt) || el.getAttribute("data-warn-at") === null) warnAt = 60;
    const useHours = total >= 3600000;
    const displays = el.querySelectorAll("[data-timer-display]");
    const toggles = el.querySelectorAll('[data-timer-action="toggle"]');
    const restarts = el.querySelectorAll('[data-timer-action="restart"]');
    const live = document.createElement("span");
    live.className = "cherrie-sr-only";
    live.setAttribute("role", "status");
    el.appendChild(live);

    const inst = { state: "idle", base: 0, t0: 0, id: null, lastShown: null };

    inst.elapsed = () => inst.base + (inst.state === "running" ? Date.now() - inst.t0 : 0);
    inst.remaining = () => mode === "countdown" ? Math.max(0, total - inst.elapsed()) : null;

    function shownSeconds() {
      return mode === "countdown" ? Math.ceil(inst.remaining() / 1000) : Math.floor(inst.elapsed() / 1000);
    }

    function paint() {
      const sec = shownSeconds();
      if (sec === inst.lastShown) return;
      inst.lastShown = sec;

      for (const d of displays) {
        d.textContent = d.getAttribute("data-format") === "seconds" ? String(sec) : clock(sec, useHours);
      }

      if (mode === "countdown") {
        let tone = null;
        if (inst.state === "ended") tone = "danger";
        else if (inst.state === "running" && total > warnAt * 1000 && sec <= warnAt) tone = "warning";
        if (tone) el.setAttribute("data-tone", tone); else el.removeAttribute("data-tone");
      }
    }

    function sync() {
      el.setAttribute("data-status", inst.state);
      el.querySelectorAll("[data-timer-when]").forEach(n => {
        n.hidden = !(n.getAttribute("data-timer-when") || "").split(/\s+/).includes(inst.state);
      });
      for (let i = 0; i < restarts.length; i++) restarts[i].disabled = inst.state === "running";
      for (let j = 0; j < toggles.length; j++) toggles[j].setAttribute("aria-pressed", inst.state === "running" ? "true" : "false");
    }

    function stopLoop() { if (inst.id) { clearInterval(inst.id); inst.id = null; } }

    function tick() {
      paint();
      if (mode === "countdown" && inst.remaining() <= 0) end();
    }

    function end() {
      stopLoop();
      inst.base = total;
      inst.state = "ended";
      inst.lastShown = null;
      paint();
      sync();
      live.textContent = el.getAttribute("data-end-label") || "시간이 끝났습니다";
      emit(el, "end", inst);
    }

    function start() {
      if (inst.state === "running") return;
      if (inst.state === "ended") reset();
      if (mode === "countdown" && total <= 0) return;
      inst.t0 = Date.now();
      inst.state = "running";
      inst.id = setInterval(tick, 250);
      live.textContent = "";
      paint();
      sync();
      emit(el, "start", inst);
    }

    function pause() {
      if (inst.state !== "running") return;
      inst.base = inst.elapsed();
      stopLoop();
      inst.state = "paused";
      sync();
      emit(el, "pause", inst);
    }

    function reset() {
      stopLoop();
      inst.base = 0;
      inst.state = "idle";
      inst.lastShown = null;
      live.textContent = "";
      paint();
      sync();
      emit(el, "reset", inst);
    }

    function toggle() { if (inst.state === "running") pause(); else start(); }

    function onClick(e) {
      const b = e.target.closest("[data-timer-action]");
      if (!b || !el.contains(b) || b.disabled) return;
      const a = b.getAttribute("data-timer-action");
      if (a === "toggle") toggle();
      else if (a === "reset") reset();
      else if (a === "restart") { reset(); start(); }
    }
    el.addEventListener("click", onClick);

    inst.start = start; inst.pause = pause; inst.reset = reset; inst.toggle = toggle;
    instances.set(el, inst);
    /* 다시 붙은 타이머는 떼기 직전 상태를 잇는다. 돌던 타이머는 떨어져 있던 동안도 시간이 흐른 것으로 센다 */
    const was = kept.get(el);
    kept.delete(el);
    if (was) {
      inst.state = was.state; inst.base = was.base; inst.t0 = was.t0;
      if (inst.state === "running") inst.id = setInterval(tick, 250);
    }
    paint();
    sync();
    if (was) { if (inst.state === "running") tick(); }
    else if (el.hasAttribute("data-timer-autostart")) start();
    // 같은 요소가 문서에 다시 붙으면 setup 이 다시 돈다. 듣개와 알림 칸을 걷어 두 번 붙지 않게 하고 상태는 kept 로 넘긴다
    return function cleanup() {
      stopLoop();
      kept.set(el, { state: inst.state, base: inst.base, t0: inst.t0 });
      instances.delete(el); el.removeEventListener("click", onClick); live.remove();
    };
  }

  function get(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    return el ? instances.get(el) : null;
  }
  function call(name) {
    return idOrEl => { const i = get(idOrEl); if (i) i[name](); };
  }

  Cherrie.register("timer", create);
  Cherrie.timer = {
    start: call("start"), pause: call("pause"), reset: call("reset"), toggle: call("toggle"),
    state(idOrEl) {
      const i = get(idOrEl);
      return i ? { state: i.state, elapsed: i.elapsed(), remaining: i.remaining() } : null;
    }
  };
})();

/* ── timestamp.js ── */
(() => {
  const INTERVAL = 60000;

  /* 전체 시각을 title 말풍선에 두지 않는다. 손가락 화면에는 마우스 올림이 없어 볼 수 없다.
     하루 안은 「3시간 전」, 그보다 오래면 날짜(「12월 3일」)가 보이는 글자에 들어간다 */
  function render(el, animate) {
    const iso = el.getAttribute("datetime");
    const style = el.getAttribute("data-style") || "relative";
    const f = Cherrie.format;
    const text = style === "relative" ? f.relative(iso, Cherrie.nowFor(el)) : f.date(iso, style);
    if (el.textContent === text) return;
    el.textContent = text;
    if (animate && !Cherrie.motion.reduced()) {
      el.removeAttribute("data-swap");
      void el.offsetWidth;
      el.setAttribute("data-swap", "");
      el.addEventListener("animationend", function off() {
        el.removeAttribute("data-swap");
        el.removeEventListener("animationend", off);
      });
    }
  }

  function refresh(idOrEl) {
    const el = Cherrie.byId(idOrEl);
    if (el) render(el, true);
  }

  /* 화면에 보일 때만 60초마다 다시 센다. 숨으면 멈추고, 다시 보이면 곧바로 한 번 센다. 상대 시각이 아니면 한 번만 쓴다 */
  Cherrie.register("timestamp", el => {
    render(el, false);
    if ((el.getAttribute("data-style") || "relative") !== "relative") return;
    let timer = null;
    function start() { if (!timer) timer = setInterval(() => { render(el, true); }, INTERVAL); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    if (!("IntersectionObserver" in window)) { start(); return stop; }
    const io = new IntersectionObserver(entries => {
      const seen = entries[entries.length - 1].isIntersecting;
      if (seen) { render(el, true); start(); } else stop();
    });
    io.observe(el);
    return function cleanup() { stop(); io.disconnect(); };
  });

  Cherrie.timestamp = { refresh };
})();

/* ── toast.js ── */
/* Toast — 쌓기, 자동 닫힘, 멈춤, 되돌리기 단추. */
(() => {
  const ICONS = { success: "check-circle", danger: "warning-circle", warning: "warning", info: "info" };
  const CLOSE = "x";
  function mark(name) { return `<i class="cherrie-icon" data-icon="${name}"></i>`; }

  function region() {
    let r = document.querySelector(".cherrie-toast-region");
    if (!r) {
      r = document.createElement("div");
      r.className = "cherrie-toast-region";
      document.body.appendChild(r);
    }
    home(r);
    // 낭독 영역 둘: 알림은 polite, 오류는 assertive
    const lists = {};
    ["status", "alert"].forEach(role => {
      let l = r.querySelector(`[data-role="${role}"]`);
      if (!l) {
        l = document.createElement("div");
        l.className = "cherrie-toast-region__list";
        l.setAttribute("data-role", role);
        l.setAttribute("role", role);
        r.appendChild(l);
      }
      lists[role] = l;
    });
    return lists;
  }

  /* 모달이 열려 있으면 그 바깥은 비활성이라 토스트를 누를 수 없다. 영역을 맨 위 모달 안으로 옮기고, 그 모달이 닫히면 다시 옮긴다 */
  function home(r) {
    const host = Cherrie.modal.top() || document.body;
    if (r.parentNode === host) return;
    host.appendChild(r);
    if (host !== document.body) {
      host.addEventListener("close", function off() {
        host.removeEventListener("close", off);
        if (r.parentNode === host) home(r);
      });
    }
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function show(opts) {
    opts ??= {};
    const tone = ICONS[opts.tone] ? opts.tone : "info";
    const lists = region();
    const list = tone === "danger" ? lists.alert : lists.status;
    const duration = opts.duration != null ? opts.duration : (tone === "danger" ? 0 : 5000);

    const t = el("div", `cherrie-toast cherrie-toast--${tone}`);
    t.insertAdjacentHTML("beforeend", mark(ICONS[tone]));
    const body = el("div", "cherrie-toast__body");
    if (opts.title) body.appendChild(el("div", "cherrie-toast__title", opts.title));
    if (opts.text) body.appendChild(el("div", "cherrie-toast__text", opts.text));
    let closed = false, timer = null, left = duration, started = 0;

    function dismiss() {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      Cherrie.motion.leave(t, () => { t.remove(); });
    }
    if (opts.action && opts.action.label) {
      const a = el("button", "cherrie-toast__action", opts.action.label);
      a.type = "button";
      a.addEventListener("click", () => {
        if (typeof opts.action.onClick === "function") opts.action.onClick();
        dismiss();
      });
      body.appendChild(a);
    }
    t.appendChild(body);
    const x = el("button", "cherrie-toast__close");
    x.type = "button";
    x.setAttribute("aria-label", "닫기");
    x.insertAdjacentHTML("beforeend", mark(CLOSE));
    x.addEventListener("click", dismiss);
    t.appendChild(x);

    function start() {
      if (!duration || closed) return;
      started = Date.now();
      clearTimeout(timer);
      timer = setTimeout(dismiss, left);
    }
    function pause() {
      if (!duration || closed) return;
      clearTimeout(timer);
      left = Math.max(1000, left - (Date.now() - started));
    }
    t.addEventListener("mouseenter", pause);
    t.addEventListener("mouseleave", start);
    t.addEventListener("focusin", pause);
    t.addEventListener("focusout", e => { if (!t.contains(e.relatedTarget)) start(); });

    list.appendChild(t);
    start();
    return { el: t, close: dismiss };
  }

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-cherrie-toast]");
    if (!b) return;
    let opts;
    try { opts = JSON.parse(b.getAttribute("data-cherrie-toast")); } catch (err) { return; }
    show(opts);
  });

  Cherrie.toast = { show };
})();

/* ── toggle-button.js ── */
/* ToggleButton — 켜고 끄는 단추. aria-pressed 를 바꾸고, 모양 아이콘(별·하트·종 …)은 켜지면 fill 굵기로 다시 그린다.
   글자·정렬 아이콘(text-italic, text-align-left …)은 fill 굵기가 속이 찬 네모라 알아볼 수 없으므로 regular 로 둔다.
   켜짐은 단추 바탕(accent-soft)이 보여 준다. 목록 밖 아이콘을 채우려면 아이콘에 data-fill-on 을 단다.
   마크업: <button class="cherrie-toggle-button" aria-pressed="false"><i class="cherrie-icon" data-icon="text-b"></i></button>
   ToggleGroup 안의 단추는 묶음이 켜짐을 맡는다. DateRangeInput 의 미리 정한 기간 단추(data-preset)는
   DateRangeInput 이 고른 기간에 맞춰 aria-pressed 를 정하므로, 이 스크립트가 붙잡지 않는다(누름을 뒤집지 않고 cherrie-toggle:change 도 보내지 않는다). */
(() => {
  const SVGNS = "http://www.w3.org/2000/svg";
  /* 채워도 모양이 그대로 읽히는 아이콘만 켜질 때 fill 로 바꾼다 */
  /* 아이콘 묶음(src/js/01-icons.js)에 있는 이름만 적는다. 새 모양 아이콘을 더하면 여기에도 적고, test-audit-marks.mjs 가
     목록의 모든 아이콘이 묶음에 있고 fill 칠 면적이 75% 이하인지 본다(네모에 가까운 아이콘은 넣지 않는다) */
  const FILL_ON = new Set(["star", "heart", "bell", "eye", "lock-simple"]);

  function fillsOn(n) {
    const opt = n.getAttribute("data-fill-on");
    if (opt !== null) return opt !== "false";
    return FILL_ON.has(n.getAttribute("data-icon"));
  }

  function redraw(btn, weight) {
    const nodes = btn.querySelectorAll("[data-icon]");
    Array.prototype.forEach.call(nodes, n => {
      const w = weight === "fill" && !fillsOn(n) ? "regular" : weight;
      if (n.getAttribute("data-weight") === w) return;
      if (n.namespaceURI === SVGNS && Cherrie.icon) {
        const cls = (n.getAttribute("class") || "").split(/\s+/).filter(c => c && c !== "cherrie-icon").join(" ");
        const svg = Cherrie.icon(n.getAttribute("data-icon"), { weight: w, className: cls, label: n.getAttribute("aria-label") });
        if (svg && n.hasAttribute("data-fill-on")) svg.setAttribute("data-fill-on", n.getAttribute("data-fill-on"));
        if (svg) n.replaceWith(svg);
      } else {
        n.setAttribute("data-weight", w); // 아직 svg 가 되기 전이면 속성만 바꾼다
      }
    });
  }

  function isOn(btn) {
    return btn.getAttribute("aria-pressed") === "true" || btn.getAttribute("aria-checked") === "true";
  }

  /* 켜짐 상태를 맞춘다. 단추가 radio 역할이면 aria-checked 를 쓴다. */
  function setPressed(btn, on) {
    const attr = btn.getAttribute("role") === "radio" ? "aria-checked" : "aria-pressed";
    btn.setAttribute(attr, on ? "true" : "false");
    redraw(btn, on ? "fill" : "regular");
  }

  Cherrie.register("toggle-button", btn => {
    redraw(btn, isOn(btn) ? "fill" : "regular");
    if (btn.closest(".cherrie-toggle-group")) return;
    function onClick() {
      if (btn.disabled || btn.getAttribute("aria-disabled") === "true") return;
      const next = !isOn(btn);
      setPressed(btn, next);
      btn.dispatchEvent(new CustomEvent("cherrie-toggle:change", { bubbles: true, detail: { pressed: next } }));
    }
    btn.addEventListener("click", onClick);
    return function cleanup() { btn.removeEventListener("click", onClick); };
  }, { selector: ".cherrie-toggle-button[aria-pressed]:not([data-preset])" });

  Cherrie.toggleButton = {
    set(idOrEl, on) { const b = Cherrie.byId(idOrEl); if (b) setPressed(b, !!on); },
    toggle(idOrEl) { const b = Cherrie.byId(idOrEl); if (b) setPressed(b, !isOn(b)); },
    isOn(idOrEl) { const b = Cherrie.byId(idOrEl); return !!b && isOn(b); },
    fillOn: [...FILL_ON]   // 켜질 때 fill 로 바꾸는 아이콘 이름(읽기용 사본)
  };
})();

/* ── toggle-group.js ── */
/* ToggleGroup — 여러 개 켜기(체크 성격, role=group) 또는 하나만(라디오 성격, role=radiogroup).
   마크업: <div class="cherrie-toggle-group" data-cherrie="toggle-group" data-mode="multiple|single" aria-label="…">
             <button class="cherrie-toggle-button" data-value="left" aria-pressed="false">…</button> …
   single 이면 단추는 role=radio·aria-checked 를 쓴다(스크립트가 바꿔 준다). 도구 막대 안이면 이동은 Toolbar 가 맡는다. */
(() => {
  const inst = new WeakMap();

  function setup(root) {
    const single = root.getAttribute("data-mode") === "single";
    const inToolbar = !!root.closest('[role="toolbar"]');
    root.setAttribute("role", single ? "radiogroup" : "group");

    function items() { return Array.prototype.slice.call(root.querySelectorAll(".cherrie-toggle-button")); }
    function enabled() { return items().filter(b => !b.disabled && b.getAttribute("aria-disabled") !== "true"); }
    function on(b) { return b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-checked") === "true"; }
    function paint(b, v) {
      if (Cherrie.toggleButton) Cherrie.toggleButton.set(b, v);
      else b.setAttribute(single ? "aria-checked" : "aria-pressed", v ? "true" : "false");
    }
    function value() {
      const v = items().filter(on).map(b => b.getAttribute("data-value") || b.textContent.trim());
      return single ? (v[0] || null) : v;
    }
    function emit() { root.dispatchEvent(new CustomEvent("cherrie-toggle-group:change", { bubbles: true, detail: { value: value() } })); }

    const start = items().map(on);
    if (single) {
      items().forEach(b => { b.setAttribute("role", "radio"); b.removeAttribute("aria-pressed"); });
    } else {
      items().forEach(b => { b.removeAttribute("role"); b.removeAttribute("aria-checked"); });
    }
    items().forEach((b, i) => { paint(b, start[i]); });

    /* 이동할 칸은 하나만 tabindex 0 (roving). 도구 막대 안이면 Toolbar 가 맡는다. */
    function rove(target) {
      if (inToolbar) return;
      const list = enabled();
      const cur = target || (single ? list.filter(on)[0] : null) || list[0];
      items().forEach(b => { b.tabIndex = b === cur ? 0 : -1; });
    }
    rove();

    function select(b) {
      if (single) {
        if (on(b)) return;
        items().forEach(x => { paint(x, x === b); });
      } else {
        paint(b, !on(b));
      }
      emit();
    }

    function onClick(e) {
      const b = e.target.closest && e.target.closest(".cherrie-toggle-button");
      if (!b || !root.contains(b) || b.disabled || b.getAttribute("aria-disabled") === "true") return;
      select(b);
      rove(b);
    }
    function onKey(e) {
      if (inToolbar) return;
      const b = e.target.closest && e.target.closest(".cherrie-toggle-button");
      if (!b) return;
      const list = enabled();
      const i = list.indexOf(b);
      let next;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = list[(i + 1) % list.length];
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = list[(i - 1 + list.length) % list.length];
      else if (e.key === "Home") next = list[0];
      else if (e.key === "End") next = list[list.length - 1];
      else return;
      e.preventDefault();
      next.focus();
      rove(next);
      if (single) select(next); // 라디오는 이동하면서 고른다
    }
    root.addEventListener("click", onClick);
    root.addEventListener("keydown", onKey);

    inst.set(root, {
      value,
      set(v) {
        const vals = [].concat(v == null ? [] : v);
        items().forEach(b => { paint(b, vals.includes(b.getAttribute("data-value") || b.textContent.trim())); });
        rove();
        emit();
      }
    });
    return function cleanup() {
      root.removeEventListener("click", onClick);
      root.removeEventListener("keydown", onKey);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    const r = Cherrie.byId(idOrEl);
    if (r && !inst.get(r)) Cherrie.init(r.parentNode || document);
    return r && inst.get(r);
  }

  Cherrie.register("toggle-group", setup);
  Cherrie.toggleGroup = {
    value(idOrEl) { const a = get(idOrEl); return a ? a.value() : null; },
    set(idOrEl, v) { const a = get(idOrEl); if (a) a.set(v); }
  };
})();

/* ── toolbar.js ── */
/* Toolbar — role=toolbar. 화살표 키로 이동(roving tabindex), 넘치면 뒤쪽 묶음이 「더보기」 Menu 로 접힌다.
   마크업: <div class="cherrie-toolbar" data-cherrie="toolbar" role="toolbar" aria-label="…">
             <div class="cherrie-toolbar__items"> <div class="cherrie-toolbar__group">…</div> <hr class="cherrie-toolbar__sep" role="separator" aria-orientation="vertical"> … </div>
           </div>
   접히는 단위는 묶음(.cherrie-toolbar__group)이다. 접힌 단추의 이름은 aria-label · title · data-label 순으로 읽는다. */
(() => {
  const inst = new WeakMap();
  let uid = 0;
  const ITEM = 'button, [role="radio"], [role="checkbox"], a[href], input';

  function setup(root) {
    const items = root.querySelector(".cherrie-toolbar__items") || root;
    const vertical = root.getAttribute("aria-orientation") === "vertical";
    let more = null, moreTrigger = null, moreMenu = null, sources = [];
    let current = null;

    /* ── 이동 ── */
    function focusables() {
      return Array.prototype.filter.call(root.querySelectorAll(ITEM), el => !el.disabled && el.getAttribute("aria-disabled") !== "true" && !el.closest("[hidden]") && !el.closest(".cherrie-menu"));
    }
    function rove(target) {
      const list = focusables();
      if (!list.length) return;
      if (target) current = target;
      if (!current || !list.includes(current)) current = list[0];
      list.forEach(el => { el.tabIndex = el === current ? 0 : -1; });
    }
    function onKey(e) {
      const t = e.target.closest && e.target.closest(ITEM);
      if (!t || t.closest(".cherrie-menu")) return;
      const list = focusables();
      const i = list.indexOf(t);
      let next;
      const fwd = vertical ? "ArrowDown" : "ArrowRight", back = vertical ? "ArrowUp" : "ArrowLeft";
      if (e.key === fwd) next = list[(i + 1) % list.length];
      else if (e.key === back) next = list[(i - 1 + list.length) % list.length];
      else if (e.key === "Home") next = list[0];
      else if (e.key === "End") next = list[list.length - 1];
      else return;
      e.preventDefault();
      rove(next);
      next.focus();
    }
    function onFocusIn(e) {
      const t = e.target.closest && e.target.closest(ITEM);
      if (t && !t.closest(".cherrie-menu") && t !== current) rove(t);
    }
    root.addEventListener("keydown", onKey);
    root.addEventListener("focusin", onFocusIn);

    /* ── 넘침 ── */
    function groups() { return Array.prototype.slice.call(items.querySelectorAll(":scope > .cherrie-toolbar__group")); }
    function sepBefore(g) {
      const p = g.previousElementSibling;
      return p && p.classList.contains("cherrie-toolbar__sep") ? p : null;
    }
    function labelOf(b) {
      return b.getAttribute("aria-label") || b.getAttribute("title") || b.getAttribute("data-label") || b.textContent.trim();
    }

    function buildMenu(hidden) {
      moreMenu.textContent = "";
      sources = [];
      hidden.forEach((g, gi) => {
        if (gi > 0 || moreMenu.firstChild) {
          const sep = document.createElement("hr");
          sep.className = "cherrie-menu__sep"; sep.setAttribute("role", "separator");
          moreMenu.appendChild(sep);
        }
        Array.prototype.forEach.call(g.querySelectorAll(ITEM), b => {
          const pressed = b.getAttribute("aria-pressed"), checked = b.getAttribute("aria-checked");
          const role = b.getAttribute("role") === "radio" ? "menuitemradio" : (pressed !== null ? "menuitemcheckbox" : "menuitem");
          const it = document.createElement("button");
          it.type = "button"; it.className = "cherrie-menu__item"; it.setAttribute("role", role); it.tabIndex = -1;
          if (b.disabled) it.disabled = true;
          if (role !== "menuitem") {
            it.setAttribute("aria-checked", (pressed === "true" || checked === "true") ? "true" : "false");
            if (role === "menuitemradio") it.setAttribute("name", g.id || `g${gi}`);
          }
          const ic = b.querySelector("[data-icon]");
          if (ic && Cherrie.icon) { const s = Cherrie.icon(ic.getAttribute("data-icon")); if (s) it.appendChild(s); }
          const tx = document.createElement("span"); tx.className = "cherrie-menu__text"; tx.textContent = labelOf(b);
          it.appendChild(tx);
          if (role !== "menuitem") {
            const ck = document.createElement("span"); ck.className = "cherrie-menu__check";
            if (Cherrie.icon) ck.appendChild(Cherrie.icon("check"));
            it.appendChild(ck);
          }
          it._src = b;
          sources.push(it);
          moreMenu.appendChild(it);
        });
      });
    }

    function ensureMore() {
      if (more) return;
      const n = ++uid, id = `cherrie-toolbar-menu-${n}`;
      more = document.createElement("div");
      more.className = "cherrie-menu-anchor cherrie-toolbar__more";
      more.hidden = true;
      more.innerHTML = `<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-btn--sm" data-cherrie="menu" aria-controls="${id}" aria-label="더보기"></button><div class="cherrie-menu cherrie-menu--end" id="${id}" popover></div>`;
      moreTrigger = more.firstChild; moreMenu = more.lastChild;
      const ic = Cherrie.icon && Cherrie.icon("dots-three");
      if (ic) moreTrigger.appendChild(ic);
      moreTrigger.addEventListener("cherrie-menu:select", e => {
        const it = e.detail && e.detail.item;
        if (!it || !it._src) return;
        it._src.click();
        // 원래 단추의 켜짐을 메뉴 표시에 다시 맞춘다
        sources.forEach(x => {
          const b = x._src, role = x.getAttribute("role");
          if (role === "menuitem") return;
          x.setAttribute("aria-checked", (b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-checked") === "true") ? "true" : "false");
        });
      });
      root.appendChild(more);
    }

    function fit() {
      const gs = groups();
      gs.forEach(g => { g.hidden = false; const s = sepBefore(g); if (s) s.hidden = false; });
      if (more) more.hidden = true;
      if (items.scrollWidth <= items.clientWidth + 1) { rove(); return; }
      ensureMore();
      more.hidden = false;
      const hidden = [];
      for (let i = gs.length - 1; i > 0 && items.scrollWidth > items.clientWidth + 1; i--) {
        gs[i].hidden = true;
        const s = sepBefore(gs[i]); if (s) s.hidden = true;
        hidden.unshift(gs[i]);
      }
      if (hidden.length) buildMenu(hidden); else more.hidden = true;
      rove();
    }

    let raf = 0;
    function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); }
    let ro = null;
    if (window.ResizeObserver) { ro = new ResizeObserver(schedule); ro.observe(root); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    rove();
    fit();

    inst.set(root, { update: schedule });
    return function cleanup() {
      root.removeEventListener("keydown", onKey);
      root.removeEventListener("focusin", onFocusIn);
      if (ro) ro.disconnect();
      cancelAnimationFrame(raf);
      if (more) more.remove();
      inst.delete(root);
    };
  }

  Cherrie.register("toolbar", setup);
  Cherrie.toolbar = {
    /* 단추를 더하거나 뺀 뒤 넘침을 다시 잰다 */
    update(idOrEl) {
      const r = Cherrie.byId(idOrEl);
      const a = r && inst.get(r);
      if (a) a.update();
    }
  };
})();

/* ── tooltip.js ── */
/* Tooltip — aria-describedby 연결, Esc 로 닫기. 보이고 숨기는 것은 CSS 가 한다. */
(() => {
  let uid = 0;
  Cherrie.register("tooltip", anchor => {
    const tip = anchor.querySelector(".cherrie-tooltip");
    if (!tip) return;
    if (!tip.id) tip.id = `cherrie-tip-${++uid}`;
    tip.setAttribute("role", "tooltip");
    const trigger = anchor.querySelector(Cherrie.focus.selector) || anchor.firstElementChild;
    if (trigger && trigger !== tip) {
      const ids = (trigger.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      if (!ids.includes(tip.id)) { ids.push(tip.id); trigger.setAttribute("aria-describedby", ids.join(" ")); }
    }

    function active() { return anchor.matches(":hover") || anchor.contains(document.activeElement); }
    function onKey(e) {
      if (e.key === "Escape" && active()) {
        anchor.setAttribute("data-dismissed", "");
        tip.removeAttribute("data-open");
      }
    }
    function reset() { anchor.removeAttribute("data-dismissed"); }
    document.addEventListener("keydown", onKey);
    anchor.addEventListener("mouseenter", reset);
    anchor.addEventListener("focusin", reset);

    return function cleanup() {
      document.removeEventListener("keydown", onKey);
      anchor.removeEventListener("mouseenter", reset);
      anchor.removeEventListener("focusin", reset);
    };
  });
})();

/* ── top-nav.js ── */
/* TopNav — 스크롤하면 그림자가 생긴다(data-scrolled).
   마크업: <header class="cherrie-top-nav" data-cherrie="top-nav">. 스크롤하는 상자가 창이 아니면 data-scroll-target="상자 id" 를 단다.
   없으면 가장 가까운 스크롤 상자, 그것도 없으면 창을 본다. */
(() => {
  function scrollParent(el) {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const o = getComputedStyle(p).overflowY;
      if (o === "auto" || o === "scroll") return p;
    }
    return null;
  }

  function setup(el) {
    const id = el.getAttribute("data-scroll-target");
    const target = id ? document.getElementById(id) : scrollParent(el);
    const src = target || window;
    function pos() { return target ? target.scrollTop : window.pageYOffset; }
    function update() {
      if (pos() > 0) el.setAttribute("data-scrolled", "");
      else el.removeAttribute("data-scrolled");
    }
    src.addEventListener("scroll", update, { passive: true });
    update();
    return function cleanup() { src.removeEventListener("scroll", update); };
  }

  Cherrie.register("top-nav", setup);
  Cherrie.topNav = { refresh(el) { const n = Cherrie.byId(el); if (n) { n.dispatchEvent(new Event("scroll")); } } };
})();

/* ── tree-list.js ── */
/* TreeList — 단일 선택 또는 체크 선택, 가시 노드 사이를 이동한다. */
(() => {
  const states = new WeakMap();
  Cherrie.register("tree-list", root => {
    const checking = root.hasAttribute("data-checkable");
    let typed = "";
    let timer;
    function items() { return [].slice.call(root.querySelectorAll('[role="treeitem"]')).filter(i => i.closest('[role="tree"]') === root); }
    function visible() { return items().filter(i => !i.closest('[hidden]')); }
    function group(i) { return [].filter.call(i.children, n => n.getAttribute("role") === "group")[0]; }
    function row(i) { return [].filter.call(i.children, n => n.classList.contains("cherrie-tree__row"))[0]; }
    function box(i) { return row(i).querySelector('input[type="checkbox"]'); }
    function parent(i) { return i.parentElement.closest('[role="treeitem"]'); }
    function name(i) { const label = row(i).querySelector(".cherrie-tree__label"); return (label ? label.textContent : row(i).textContent).trim(); }
    function emit(action, i) { root.dispatchEvent(new CustomEvent(`cherrie-tree:${action}`, { bubbles: true, detail: { item: i, value: i.getAttribute("data-value"), checked: i.getAttribute("aria-checked") } })); }
    function focus(i) { if (!i) return; items().forEach(n => { n.tabIndex = n === i ? 0 : -1; }); i.focus(); }
    function expand(i, open) {
      const g = group(i); if (!g) return;
      if (!open && g.contains(document.activeElement)) focus(i);
      i.setAttribute("aria-expanded", open ? "true" : "false"); g.hidden = !open;
      const icon = row(i).querySelector(".cherrie-tree__folder");
      if (icon) icon.replaceWith(Cherrie.icon(open ? "folder-open" : "folder", { weight: "fill", className: "cherrie-tree__folder" }));
      emit("toggle", i);
    }
    function writeCheck(i, state) { i.setAttribute("aria-checked", state); const b = box(i); if (b) { b.checked = state === "true"; b.indeterminate = state === "mixed"; } }
    function reconcile(i) {
      const g = group(i); if (!g) return;
      const children = [].filter.call(g.children, n => n.getAttribute("role") === "treeitem");
      const values = children.map(n => n.getAttribute("aria-checked"));
      writeCheck(i, values.every(v => v === "true") ? "true" : values.every(v => v === "false") ? "false" : "mixed");
    }
    function select(i) {
      if (checking) {
        const state = i.getAttribute("aria-checked") !== "true" ? "true" : "false";
        writeCheck(i, state); [].forEach.call(i.querySelectorAll('[role="treeitem"]'), n => { writeCheck(n, state); });
        for (let p = parent(i); p && root.contains(p); p = parent(p)) reconcile(p);
        emit("check", i);
      } else { items().forEach(n => { n.setAttribute("aria-selected", n === i ? "true" : "false"); }); emit("select", i); }
    }
    items().forEach(i => {
      i.tabIndex = -1;
      if (checking) { i.removeAttribute("aria-selected"); writeCheck(i, i.getAttribute("aria-checked") || "false"); }
      else if (!i.hasAttribute("aria-selected")) i.setAttribute("aria-selected", "false");
      const g = group(i); if (g) expand(i, i.getAttribute("aria-expanded") === "true"); else i.removeAttribute("aria-expanded");
      if (!i.hasAttribute("aria-label") && !i.hasAttribute("aria-labelledby")) i.setAttribute("aria-label", name(i));
    });
    if (checking) { root.setAttribute("aria-multiselectable", "true"); items().slice().reverse().forEach(reconcile); }
    const first = visible().filter(i => i.getAttribute("aria-selected") === "true" || i.getAttribute("aria-checked") === "true")[0] || visible()[0];
    if (first) first.tabIndex = 0;
    function click(e) {
      const r = e.target.closest(".cherrie-tree__row"), i = r && r.parentElement;
      if (!i || !items().includes(i)) return;
      focus(i);
      if (e.target.closest(".cherrie-tree__caret")) expand(i, i.getAttribute("aria-expanded") !== "true"); else select(i);
    }
    function key(e) {
      const i = e.target.closest('[role="treeitem"]');
      const all = visible();
      const index = all.indexOf(i);
      let next;
      if (index < 0 || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowDown") next = all[Math.min(index + 1, all.length - 1)];
      else if (e.key === "ArrowUp") next = all[Math.max(index - 1, 0)];
      else if (e.key === "Home") next = all[0];
      else if (e.key === "End") next = all[all.length - 1];
      else if (e.key === "ArrowRight") { if (group(i)) { if (i.getAttribute("aria-expanded") !== "true") expand(i, true); else next = group(i).querySelector('[role="treeitem"]'); } }
      else if (e.key === "ArrowLeft") { if (i.getAttribute("aria-expanded") === "true") expand(i, false); else next = parent(i); }
      else if (e.key === "Enter" || e.key === " ") select(i);
      else if (e.key.length === 1 && !e.isComposing) {
        clearTimeout(timer); typed += e.key.toLocaleLowerCase(); timer = setTimeout(() => { typed = ""; }, 700);
        const query = typed.split("").every(c => c === typed[0]) ? typed[0] : typed;
        for (let j = 1; j <= all.length; j++) { const candidate = all[(index + j) % all.length]; if (name(candidate).toLocaleLowerCase().indexOf(query) === 0) { next = candidate; break; } }
      } else return;
      e.preventDefault();if (next) focus(next);
    }
    root.addEventListener("click", click);root.addEventListener("keydown", key);
    states.set(root, { expand, select });
    return () => { clearTimeout(timer); root.removeEventListener("click", click); root.removeEventListener("keydown", key); states.delete(root); };
  });
  Cherrie.treeList = {
    expand(item, open) { item = Cherrie.byId(item); const root = item && item.closest('[data-cherrie~="tree-list"]'); if (states.has(root)) states.get(root).expand(item, open !== false); },
    select(item) { item = Cherrie.byId(item); const root = item && item.closest('[data-cherrie~="tree-list"]'); if (states.has(root)) states.get(root).select(item); }
  };
})();

/* ── upload.js ── */
(() => {
  const ICON_X = '<i class="cherrie-icon" data-icon="x"></i>';

  function sizeText(bytes) {
    if (bytes < 1024) return `${bytes}B`;
    if (bytes < 1048576) return `${Math.round(bytes / 1024)}KB`;
    return `${Math.round(bytes / 104857.6) / 10}MB`;
  }

  function emit(root, name, detail) {
    root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail }));
  }

  function makeRow(root, file, error) {
    const li = document.createElement("li");
    li.className = "cherrie-upload__item";

    const info = document.createElement("div");
    info.className = "cherrie-upload__info";
    const name = document.createElement("span");
    name.className = "cherrie-upload__name";
    name.textContent = file.name;
    const size = document.createElement("span");
    size.className = "cherrie-upload__size";
    size.textContent = sizeText(file.size);
    info.appendChild(name);
    info.appendChild(size);
    li.appendChild(info);

    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "cherrie-btn cherrie-btn--ghost cherrie-btn--sm cherrie-btn--icon";
    rm.setAttribute("aria-label", `${file.name} 지우기`);
    rm.innerHTML = ICON_X;
    rm.addEventListener("click", () => { remove(root, li, file); });
    li.appendChild(rm);

    if (error) {
      li.setAttribute("data-status", "error");
      const msg = document.createElement("p");
      msg.className = "cherrie-upload__error";
      msg.textContent = error;
      li.appendChild(msg);
    } else {
      const bar = document.createElement("div");
      bar.className = "cherrie-progress cherrie-progress--sm";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", `${file.name} 올리는 중`);
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");
      bar.setAttribute("aria-valuenow", "0");
      bar.style.setProperty("--_v", "0");
      bar.innerHTML = '<div class="cherrie-progress__bar"></div>';
      li.appendChild(bar);
    }
    return li;
  }

  /* 필수(input 의 required 또는 .cherrie-upload 의 data-required)면 올린 파일이 하나도 없을 때 칸에 setCustomValidity 를 건다.
     file input 은 고를 때마다 값을 비우므로 브라우저의 required 대신 이 검사를 쓴다. FieldValidate 가 제출 때 이 문장으로
     aria-invalid 와 오류 문구(.cherrie-field__error)를 붙이고, 파일이 들어오면 여기서 떼어 낸다 */
  function syncValidity(root) {
    const input = root.querySelector(".cherrie-upload__input");
    if (!input || !root.hasAttribute("data-required")) return;
    const ok = root.querySelectorAll('.cherrie-upload__item:not([data-status="error"]):not([data-closing])').length;
    input.setCustomValidity(ok ? "" : input.getAttribute("data-error-missing") || "파일을 하나 이상 올려 주세요.");
    if (ok && input.getAttribute("aria-invalid") === "true") {
      input.removeAttribute("aria-invalid");
      const field = root.closest(".cherrie-field");
      const box = field && field.querySelector(".cherrie-field__error");
      if (box && !field.querySelector('[aria-invalid="true"]')) box.hidden = true;
    }
  }

  function remove(root, li, file) {
    li.setAttribute("data-closing", "");
    syncValidity(root);
    Cherrie.motion.leave(li, () => {
      if (li.parentNode) li.parentNode.removeChild(li);
      syncValidity(root);
      emit(root, "cherrie-upload:remove", { file });
    });
  }

  function addFiles(root, list, files) {
    const max = Number(root.getAttribute("data-max-size") || 0);
    const accepted = [], rows = [], rejected = [];
    Array.prototype.forEach.call(files, file => {
      if (max && file.size > max) {
        const limit = sizeText(max);
        list.appendChild(makeRow(root, file, `파일이 너무 큽니다. ${limit} 이하로 올려 주세요.`));
        rejected.push({ file, reason: "size" });
      } else {
        const row = makeRow(root, file);
        list.appendChild(row);
        accepted.push(file);
        rows.push(row);
      }
    });
    syncValidity(root);
    /* 실제 올리기는 소비자 몫이다. 받은 File 목록과 행을 넘긴다 */
    emit(root, "cherrie-upload:files", { files: accepted, rows, rejected });
  }

  /* data-cherrie="upload" 는 .cherrie-upload 에 단다. data-max-size 는 바이트 */
  Cherrie.register("upload", el => {
    const drop = el.querySelector(".cherrie-upload__drop");
    const input = el.querySelector(".cherrie-upload__input");
    const list = el.querySelector(".cherrie-upload__list");
    if (!drop || !input || !list) return;
    if (input.required) { input.required = false; el.setAttribute("data-required", ""); }
    syncValidity(el);
    let depth = 0;

    function onEnter(e) { e.preventDefault(); depth++; drop.setAttribute("data-dragging", ""); }
    function onOver(e) { e.preventDefault(); }
    function onLeave() { depth = Math.max(0, depth - 1); if (!depth) drop.removeAttribute("data-dragging"); }
    function onDrop(e) {
      e.preventDefault();
      depth = 0;
      drop.removeAttribute("data-dragging");
      if (input.disabled) return;
      const files = e.dataTransfer && e.dataTransfer.files;
      if (files && files.length) addFiles(el, list, files);
    }
    function onChange() {
      if (input.files && input.files.length) addFiles(el, list, input.files);
      input.value = "";
    }

    drop.addEventListener("dragenter", onEnter);
    drop.addEventListener("dragover", onOver);
    drop.addEventListener("dragleave", onLeave);
    drop.addEventListener("drop", onDrop);
    input.addEventListener("change", onChange);
    return function cleanup() {
      drop.removeEventListener("dragenter", onEnter);
      drop.removeEventListener("dragover", onOver);
      drop.removeEventListener("dragleave", onLeave);
      drop.removeEventListener("drop", onDrop);
      input.removeEventListener("change", onChange);
    };
  });

  function rowOf(idOrRow) { return Cherrie.byId(idOrRow); }

  Cherrie.upload = {
    /* 행의 진행률(0~1)을 바꾼다 */
    progress(row, fraction) {
      row = rowOf(row);
      const bar = row && row.querySelector(".cherrie-progress");
      if (!bar) return;
      const f = Math.min(1, Math.max(0, fraction));
      bar.style.setProperty("--_v", String(f));
      bar.setAttribute("aria-valuenow", String(Math.round(f * 100)));
    },
    /* 행을 오류로 바꾼다 */
    fail(row, message) {
      row = rowOf(row);
      if (!row) return;
      const bar = row.querySelector(".cherrie-progress");
      if (bar) bar.parentNode.removeChild(bar);
      row.setAttribute("data-status", "error");
      syncValidity(row.closest(".cherrie-upload"));
      let msg = row.querySelector(".cherrie-upload__error");
      if (!msg) { msg = document.createElement("p"); msg.className = "cherrie-upload__error"; row.appendChild(msg); }
      msg.textContent = message;
    }
  };
})();
