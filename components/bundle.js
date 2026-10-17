/* @ds-bundle: {"format": 4, "namespace": "Armatura", "components": [{"name": "Accordion"}, {"name": "Alert"}, {"name": "Avatar"}, {"name": "Badge"}, {"name": "Breadcrumb"}, {"name": "Button"}, {"name": "Card"}, {"name": "Checkbox"}, {"name": "Dialog"}, {"name": "Drawer"}, {"name": "EmptyState"}, {"name": "FileUpload"}, {"name": "Link"}, {"name": "Menu"}, {"name": "Pagination"}, {"name": "Popover"}, {"name": "Progress"}, {"name": "Radio"}, {"name": "Section"}, {"name": "Select"}, {"name": "SidebarNav"}, {"name": "Skeleton"}, {"name": "Slider"}, {"name": "Spinner"}, {"name": "Stat"}, {"name": "Stepper"}, {"name": "Switch"}, {"name": "Table"}, {"name": "Tabs"}, {"name": "Tag"}, {"name": "TextField"}, {"name": "Timeline"}, {"name": "Toast"}, {"name": "Tooltip"}]} */
/* Armatura — 컴포넌트 행동. src/js 에서 만든다 — 이 파일을 고치지 않는다. */
/* ── 00-core.js ── */
/* Armatura 코어 — 행동 등록, 자동 연결, 움직임 도우미.
   컴포넌트 행동은 마크업의 data-ui="<이름>" 에 붙는다. 문서에 새 요소가 들어와도 자동으로 붙는다. */
var Armatura = (function () {
  var behaviors = {};
  var bound = new WeakMap();

  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* 이름 하나에 행동 하나를 등록한다. fn(el) 은 정리 함수를 돌려줄 수 있다. */
  function register(name, fn) {
    behaviors[name] = fn;
    if (document.readyState !== "loading") init(document);
  }

  function bind(el) {
    var names = (el.getAttribute("data-ui") || "").split(/\s+/);
    var done = bound.get(el) || {};
    names.forEach(function (n) {
      if (!n || done[n] || !behaviors[n]) return;
      done[n] = behaviors[n](el) || true;
    });
    bound.set(el, done);
  }

  function init(root) {
    root = root || document;
    if (root.nodeType === 1 && root.hasAttribute("data-ui")) bind(root);
    var list = (root.querySelectorAll ? root.querySelectorAll("[data-ui]") : []);
    for (var i = 0; i < list.length; i++) bind(list[i]);
  }

  /* 나가는 움직임을 끝까지 보여 준 뒤 done 을 부른다.
     el 에 data-state="closing" 을 걸고, CSS 의 animation 이 끝나면 지운다. 움직임 줄이기면 바로 끝낸다. */
  function leave(el, done) {
    if (reducedMotion()) { done && done(); return; }
    el.setAttribute("data-state", "closing");
    var finished = false;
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

  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

  /* 열린 층 안에서만 Tab 이 돈다. 돌려준 함수를 부르면 풀린다. */
  function trapFocus(container) {
    function onKey(e) {
      if (e.key !== "Tab") return;
      var items = container.querySelectorAll(FOCUSABLE);
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    container.addEventListener("keydown", onKey);
    return function () { container.removeEventListener("keydown", onKey); };
  }

  function byId(idOrEl) {
    return typeof idOrEl === "string" ? document.getElementById(idOrEl) : idOrEl;
  }

  function start() {
    init(document);
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        r.addedNodes.forEach(function (n) { if (n.nodeType === 1) init(n); });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  return {
    version: "0.2.0",
    register: register,
    init: init,
    motion: { leave: leave, replay: replay, reduced: reducedMotion },
    focus: { trap: trapFocus, selector: FOCUSABLE },
    byId: byId
  };
})();
window.Armatura = Armatura;

/* ── accordion.js ── */
/* Accordion — 접고 펴는 절. 머리 단추의 aria-expanded 가 상태이고, 높이 전환은 CSS(grid-template-rows)가 한다.
   <div class="ui-accordion" data-ui="accordion" data-single> … </div> */
(function () {
  Armatura.register("accordion", function (root) {
    function triggers() {
      return Array.prototype.filter.call(root.querySelectorAll(".ui-accordion__trigger"), function (t) {
        return t.closest('[data-ui~="accordion"]') === root;
      });
    }
    function panelOf(t) { return Armatura.byId(t.getAttribute("aria-controls")); }
    function set(t, expanded) {
      t.setAttribute("aria-expanded", expanded ? "true" : "false");
    }
    triggers().forEach(function (t) {
      if (!t.hasAttribute("aria-expanded")) set(t, false);
      var p = panelOf(t);
      if (p) { p.setAttribute("role", "region"); if (!p.hasAttribute("aria-labelledby") && t.id) p.setAttribute("aria-labelledby", t.id); }
    });
    // 하나만 열기: 처음에 둘 이상 열려 있으면 첫 번째만 남긴다
    if (root.hasAttribute("data-single")) {
      var seen = false;
      triggers().forEach(function (t) {
        if (t.getAttribute("aria-expanded") === "true") { if (seen) set(t, false); seen = true; }
      });
    }
    function onClick(e) {
      var t = e.target.closest && e.target.closest(".ui-accordion__trigger");
      if (!t || !root.contains(t) || t.closest('[data-ui~="accordion"]') !== root) return;
      var next = t.getAttribute("aria-expanded") !== "true";
      if (next && root.hasAttribute("data-single")) triggers().forEach(function (o) { if (o !== t) set(o, false); });
      set(t, next);
    }
    root.addEventListener("click", onClick);
    return function cleanup() { root.removeEventListener("click", onClick); };
  });
  Armatura.accordion = {
    toggle: function (trigger, force) {
      var t = Armatura.byId(trigger);
      if (!t) return;
      var next = typeof force === "boolean" ? force : t.getAttribute("aria-expanded") !== "true";
      if (next !== (t.getAttribute("aria-expanded") === "true")) t.click();
    }
  };
})();

/* ── dialog.js ── */
/* Dialog — 열기·닫기, 포커스 가두기, 연 요소로 복귀. */
(function () {
  var states = new WeakMap(); // overlay -> { opener, release, onKey, onClick }
  var stack = [];             // 열린 overlay (맨 뒤가 맨 위)

  function dialogOf(overlay) { return overlay.querySelector(".ui-dialog") || overlay; }

  function firstFocus(overlay) {
    var dlg = dialogOf(overlay);
    return dlg.querySelector("[data-autofocus],[autofocus]") ||
      dlg.querySelector(Armatura.focus.selector) || dlg;
  }

  function open(idOrEl, opener) {
    var overlay = Armatura.byId(idOrEl);
    if (!overlay || states.has(overlay)) return;
    var dlg = dialogOf(overlay);
    var state = { opener: opener || document.activeElement, release: null };

    state.onClick = function (e) {
      if (e.target === overlay || (e.target.closest && e.target.closest("[data-ui-close]") && overlay.contains(e.target))) close(overlay);
    };
    state.onKey = function (e) {
      if (e.key === "Escape" && stack[stack.length - 1] === overlay) { e.preventDefault(); close(overlay); }
    };
    overlay.addEventListener("click", state.onClick);
    document.addEventListener("keydown", state.onKey);
    state.release = Armatura.focus.trap(dlg);
    states.set(overlay, state);
    stack.push(overlay);

    overlay.removeAttribute("data-state");
    overlay.hidden = false;
    if (dlg !== overlay && !dlg.hasAttribute("tabindex")) dlg.setAttribute("tabindex", "-1");
    document.body.style.overflow = "hidden";
    firstFocus(overlay).focus();
    overlay.dispatchEvent(new CustomEvent("ui-dialog-open", { bubbles: true }));
  }

  function close(idOrEl) {
    var overlay = Armatura.byId(idOrEl);
    var state = overlay && states.get(overlay);
    if (!state) return;
    states.delete(overlay); // 닫는 중에 다시 불리지 않게
    overlay.removeEventListener("click", state.onClick);
    document.removeEventListener("keydown", state.onKey);
    state.release();
    stack.splice(stack.indexOf(overlay), 1);
    Armatura.motion.leave(overlay, function () {
      overlay.hidden = true;
      if (!stack.length) document.body.style.overflow = "";
      var back = state.opener;
      if (back && back.focus && document.contains(back)) back.focus();
      overlay.dispatchEvent(new CustomEvent("ui-dialog-close", { bubbles: true }));
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-ui-open]");
    if (!t) return;
    var overlay = document.getElementById(t.getAttribute("data-ui-open"));
    if (overlay && overlay.classList.contains("ui-overlay") && !overlay.classList.contains("ui-overlay--drawer")) { e.preventDefault(); open(overlay, t); }
  });

  Armatura.register("dialog", function (overlay) {
    if (!overlay.hasAttribute("hidden") && !states.has(overlay)) overlay.hidden = true;
  });
  Armatura.dialog = { open: open, close: close };
})();

/* ── drawer.js ── */
/* Drawer — 옆·아래에서 들어오는 패널. Dialog 와 같은 규약:
   여는 단추 data-ui-open="id", 닫는 단추 data-ui-close, 막·Esc, 포커스 가두기와 복귀.
   마크업: <div class="ui-overlay ui-overlay--drawer" id="id" data-ui="drawer" hidden><section class="ui-drawer" role="dialog" aria-modal="true" aria-labelledby="…">…</section></div> */
(function () {
  var MAX = 2;
  var stack = [];          // 열린 서랍 막 요소, 아래 단부터
  var state = new WeakMap(); // overlay -> { release, opener }
  var locked = 0, prevOverflow = "";

  function isDrawer(el) {
    return !!el && el.nodeType === 1 && /(^|\s)drawer(\s|$)/.test(el.getAttribute("data-ui") || "");
  }

  function lockScroll() {
    if (locked++ === 0) { prevOverflow = document.body.style.overflow; document.body.style.overflow = "hidden"; }
  }
  function unlockScroll() {
    if (--locked === 0) document.body.style.overflow = prevOverflow;
  }

  function open(idOrEl) {
    var overlay = Armatura.byId(idOrEl);
    if (!isDrawer(overlay) || stack.indexOf(overlay) >= 0 || stack.length >= MAX) return;
    var panel = overlay.querySelector(".ui-drawer");
    if (!panel) return;
    var below = stack[stack.length - 1];
    if (below) { below.setAttribute("data-under", "true"); below.setAttribute("inert", ""); }
    stack.push(overlay);
    overlay.setAttribute("data-level", String(stack.length));
    overlay.removeAttribute("data-state");
    overlay.hidden = false;
    lockScroll();
    state.set(overlay, { release: Armatura.focus.trap(overlay), opener: document.activeElement });
    var first = panel.querySelector(".ui-drawer__body " + "a[href],.ui-drawer__body button,.ui-drawer__body input,.ui-drawer__body select,.ui-drawer__body textarea") || panel.querySelector(Armatura.focus.selector);
    (first || panel).focus();
  }

  function close(idOrEl) {
    var overlay = Armatura.byId(idOrEl);
    var i = stack.indexOf(overlay);
    if (i < 0) return;
    // 위에 쌓인 서랍이 있으면 먼저 닫는다
    while (stack.length > i + 1) close(stack[stack.length - 1]);
    stack.pop();
    var st = state.get(overlay);
    state.delete(overlay);
    if (st) st.release();
    var below = stack[stack.length - 1];
    if (below) { below.removeAttribute("data-under"); below.removeAttribute("inert"); }
    Armatura.motion.leave(overlay, function () {
      if (stack.indexOf(overlay) < 0) { overlay.hidden = true; overlay.removeAttribute("data-level"); }
    });
    unlockScroll();
    var back = st && st.opener;
    if (back && document.contains(back) && back.focus) back.focus();
  }

  Armatura.register("drawer", function (overlay) {
    if (!overlay.hasAttribute("hidden") && stack.indexOf(overlay) < 0) overlay.hidden = true;
    var panel = overlay.querySelector(".ui-drawer");
    if (panel) {
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      if (!panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    }
    function onClick(e) {
      if (e.target === overlay) { close(overlay); return; }
      var c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && overlay.contains(c) && c.closest('[data-ui="drawer"]') === overlay) close(overlay);
    }
    overlay.addEventListener("click", onClick);
    return function cleanup() { overlay.removeEventListener("click", onClick); };
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    var target = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (isDrawer(target)) { e.preventDefault(); open(target); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !stack.length) return;
    e.preventDefault();
    close(stack[stack.length - 1]);
  });

  Armatura.drawer = { open: open, close: close };
})();

/* ── field.js ── */
/* Field — 제출 시 빈 필수 칸에 오류 문장과 흔들림. */
(function () {
  var ALERT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>';

  function errorBox(input) {
    var field = input.closest(".ui-field");
    var box = field && field.querySelector(".ui-field__error");
    if (!box) {
      box = document.createElement("div");
      box.className = "ui-field__error";
      box.id = (input.id || "ui-field-" + Math.random().toString(36).slice(2, 7)) + "-err";
      box.innerHTML = ALERT + "<span></span>";
      var anchor = input.closest(".ui-input-wrap, .ui-select-wrap") || input;
      anchor.insertAdjacentElement("afterend", box);
    }
    var ids = (input.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    if (box.id && ids.indexOf(box.id) < 0) { ids.push(box.id); input.setAttribute("aria-describedby", ids.join(" ")); }
    return box;
  }

  function message(input) {
    var custom = input.getAttribute("data-error");
    if (custom) return custom;
    return input.value.trim() === "" ? "필수 항목입니다. 값을 입력해 주세요." : "형식이 올바르지 않습니다. 다시 확인해 주세요.";
  }

  function mark(input) {
    var box = errorBox(input);
    box.querySelector("span").textContent = message(input);
    box.hidden = false;
    input.setAttribute("aria-invalid", "true");
  }
  function clear(input) {
    input.removeAttribute("aria-invalid");
    var field = input.closest(".ui-field");
    var box = field && field.querySelector(".ui-field__error");
    if (box) box.hidden = true;
  }
  function bad(input) {
    return input.value.trim() === "" || (input.validity && !input.validity.valid && input.value !== "");
  }

  Armatura.register("field-validate", function (form) {
    form.noValidate = true;
    function fields() { return Array.prototype.slice.call(form.querySelectorAll("input[required],select[required],textarea[required]")); }

    function onSubmit(e) {
      var invalid = fields().filter(function (f) {
        var isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
        if (isBad) mark(f); else clear(f);
        return isBad;
      });
      if (!invalid.length) return;
      e.preventDefault();
      invalid[0].focus();
      invalid.forEach(function (f) {
        var target = f.closest(".ui-input-wrap, .ui-select-wrap") || f;
        Armatura.motion.replay(target, "ui-shake");
      });
    }
    function onInput(e) {
      var f = e.target;
      if (!f.getAttribute || f.getAttribute("aria-invalid") !== "true") return;
      var isBad = f.type === "checkbox" || f.type === "radio" ? !f.checked : bad(f);
      if (!isBad) clear(f);
    }
    form.addEventListener("submit", onSubmit);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onInput);
    return function () {
      form.removeEventListener("submit", onSubmit);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onInput);
    };
  });
})();

/* ── menu.js ── */
/* Menu — 단추를 누르면 열리는 동작 목록.
   트리거: <button data-ui="menu" aria-controls="메뉴id">. 메뉴 항목은 role=menuitem|menuitemcheckbox|menuitemradio. */
(function () {
  var inst = new WeakMap();
  var ITEM = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';

  function items(menu) {
    return Array.prototype.filter.call(menu.querySelectorAll(ITEM), function (it) {
      return !it.disabled && it.getAttribute("aria-disabled") !== "true";
    });
  }

  function setup(trigger) {
    var menu = Armatura.byId(trigger.getAttribute("aria-controls"));
    if (!menu) return null;
    var isOpen = false;
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    menu.setAttribute("role", "menu");
    if (!menu.hasAttribute("hidden")) menu.hidden = true;
    Array.prototype.forEach.call(menu.querySelectorAll(ITEM), function (it) { it.tabIndex = -1; });

    function focusItem(i) {
      var list = items(menu);
      if (!list.length) return;
      list[(i + list.length) % list.length].focus();
    }

    function place() {
      menu.removeAttribute("data-align");
      var r = menu.getBoundingClientRect();
      if (r.right > window.innerWidth) menu.setAttribute("data-align", "end");
    }

    function onDocPointer(e) {
      if (menu.contains(e.target) || trigger.contains(e.target)) return;
      close(false);
    }

    function onMenuKey(e) {
      var list = items(menu), i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); focusItem(i + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); focusItem(i < 0 ? -1 : i - 1); }
      else if (e.key === "Home") { e.preventDefault(); focusItem(0); }
      else if (e.key === "End") { e.preventDefault(); focusItem(-1); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === "Tab") { close(false); }
    }

    function onMenuClick(e) {
      var item = e.target.closest ? e.target.closest(ITEM) : null;
      if (!item || !menu.contains(item) || item.disabled || item.getAttribute("aria-disabled") === "true") return;
      var role = item.getAttribute("role");
      if (role === "menuitemcheckbox") {
        item.setAttribute("aria-checked", item.getAttribute("aria-checked") === "true" ? "false" : "true");
      } else if (role === "menuitemradio") {
        Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitemradio"]'), function (r) {
          if (r.getAttribute("name") === item.getAttribute("name")) r.setAttribute("aria-checked", r === item ? "true" : "false");
        });
      }
      trigger.dispatchEvent(new CustomEvent("ui-menu:select", {
        bubbles: true,
        detail: { item: item, value: item.getAttribute("data-value") || item.textContent.trim(), checked: item.getAttribute("aria-checked") === "true" }
      }));
      close(true);
    }

    function open(focusFirst) {
      if (isOpen) return;
      isOpen = true;
      menu.removeAttribute("data-state");
      menu.hidden = false;
      place();
      trigger.setAttribute("aria-expanded", "true");
      document.addEventListener("pointerdown", onDocPointer, true);
      if (focusFirst !== false) {
        var list = items(menu), checked = menu.querySelector('[aria-checked="true"]');
        var first = checked && list.indexOf(checked) >= 0 ? checked : list[0];
        if (first) first.focus();
      }
    }

    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", onDocPointer, true);
      Armatura.motion.leave(menu, function () { if (!isOpen) menu.hidden = true; });
      if (returnFocus) trigger.focus();
    }

    function onTriggerClick(e) { isOpen ? close(true) : open(e.detail === 0); }
    function onTriggerKey(e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) open(true);
        else focusItem(e.key === "ArrowDown" ? 0 : -1);
      }
    }
    trigger.addEventListener("click", onTriggerClick);
    trigger.addEventListener("keydown", onTriggerKey);
    menu.addEventListener("keydown", onMenuKey);
    menu.addEventListener("click", onMenuClick);

    var api = { open: function () { open(true); }, close: function () { close(true); } };
    inst.set(trigger, api);
    return function cleanup() {
      document.removeEventListener("pointerdown", onDocPointer, true);
      trigger.removeEventListener("click", onTriggerClick);
      trigger.removeEventListener("keydown", onTriggerKey);
      menu.removeEventListener("keydown", onMenuKey);
      menu.removeEventListener("click", onMenuClick);
      inst.delete(trigger);
    };
  }

  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Armatura.register("menu", setup);
  Armatura.menu = {
    open: function (idOrEl) { var a = get(idOrEl); if (a) a.open(); },
    close: function (idOrEl) { var a = get(idOrEl); if (a) a.close(); }
  };
})();

/* ── pagination.js ── */
(function () {
  var CHEV_L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';
  var CHEV_R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';

  function num(v, d) { var n = parseInt(v, 10); return isNaN(n) ? d : n; }
  function clamp(n, lo, hi) { return Math.min(hi, Math.max(lo, n)); }

  /* 보일 쪽 번호. 숫자는 쪽, null 은 「…」. 처음·끝·현재 앞뒤 하나씩 둔다. */
  function pageItems(total, page) {
    if (total <= 7) {
      var all = [];
      for (var i = 1; i <= total; i++) all.push(i);
      return all;
    }
    var keep = {};
    [1, total, page - 1, page, page + 1].forEach(function (p) { if (p >= 1 && p <= total) keep[p] = true; });
    if (page <= 3) { keep[2] = keep[3] = keep[4] = true; }
    if (page >= total - 2) { keep[total - 1] = keep[total - 2] = keep[total - 3] = true; }
    var out = [], last = 0;
    Object.keys(keep).map(Number).sort(function (a, b) { return a - b; }).forEach(function (p) {
      if (p - last > 1) out.push(null);
      out.push(p);
      last = p;
    });
    return out;
  }

  function fmt(n) { return n.toLocaleString("en-US"); }

  function render(el, focusKey) {
    var st = el._pg;
    var compact = st.count != null;
    var prev = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-pg="prev"' + (st.page <= 1 ? " disabled" : "") + '>' + CHEV_L + '이전</button>';
    var next = '<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-pg="next"' + (st.page >= st.total ? " disabled" : "") + '>다음' + CHEV_R + '</button>';
    if (compact) {
      var from = (st.page - 1) * st.size + 1;
      var to = Math.min(st.page * st.size, st.count);
      el.innerHTML = '<span class="ui-pagination__summary">' + fmt(from) + '–' + fmt(to) + ' / ' + fmt(st.count) + '건</span>' +
        '<span class="ui-pagination__nav">' + prev + next + '</span>';
    } else {
      var items = pageItems(st.total, st.page).map(function (p) {
        if (p === null) return '<li><span class="ui-pagination__gap" aria-hidden="true">…</span></li>';
        return '<li><button type="button" class="ui-pagination__page" data-pg="' + p + '" aria-label="' + p + '쪽"' +
          (p === st.page ? ' aria-current="page"' : "") + '>' + p + '</button></li>';
      }).join("");
      el.innerHTML = prev + '<ul class="ui-pagination__list">' + items + '</ul>' + next;
    }
    if (focusKey) {
      var target = el.querySelector('[data-pg="' + focusKey + '"]:not(:disabled)') || el.querySelector('[aria-current="page"]') || el.querySelector("button:not(:disabled)");
      if (target) target.focus();
    }
  }

  function set(idOrEl, page, silent) {
    var el = Armatura.byId(idOrEl);
    if (!el || !el._pg) return;
    var next = clamp(page, 1, el._pg.total);
    if (next === el._pg.page) return;
    var hadFocus = el.contains(document.activeElement);
    el._pg.page = next;
    el.setAttribute("data-page", String(next));
    render(el, hadFocus ? String(next) : null);
    if (!silent) el.dispatchEvent(new CustomEvent("ui-pagination:change", { bubbles: true, detail: { page: next } }));
  }

  Armatura.register("pagination", function (el) {
    var count = el.hasAttribute("data-count") ? num(el.getAttribute("data-count"), 0) : null;
    var size = num(el.getAttribute("data-size"), 20);
    var total = count != null ? Math.max(1, Math.ceil(count / size)) : Math.max(1, num(el.getAttribute("data-total"), 1));
    el._pg = { total: total, page: clamp(num(el.getAttribute("data-page"), 1), 1, total), count: count, size: size };
    el.setAttribute("data-page", String(el._pg.page));
    render(el);
    function onClick(e) {
      var b = e.target.closest("[data-pg]");
      if (!b || !el.contains(b) || b.disabled) return;
      var key = b.getAttribute("data-pg");
      var page = key === "prev" ? el._pg.page - 1 : key === "next" ? el._pg.page + 1 : num(key, el._pg.page);
      if (page === el._pg.page) return;
      el._pg.page = clamp(page, 1, el._pg.total);
      el.setAttribute("data-page", String(el._pg.page));
      render(el, key);
      el.dispatchEvent(new CustomEvent("ui-pagination:change", { bubbles: true, detail: { page: el._pg.page } }));
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  Armatura.pagination = { set: set, get: function (idOrEl) { var el = Armatura.byId(idOrEl); return el && el._pg ? el._pg.page : null; } };
})();

/* ── popover.js ── */
/* Popover — 단추 옆에 뜨는 작은 상자.
   트리거: <button data-ui="popover" aria-controls="상자id">. 상자는 role="dialog". */
(function () {
  var inst = new WeakMap();

  function setup(trigger) {
    var pop = Armatura.byId(trigger.getAttribute("aria-controls"));
    if (!pop) return null;
    var isOpen = false;
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-haspopup", "dialog");
    pop.setAttribute("role", "dialog");
    if (!pop.hasAttribute("tabindex")) pop.tabIndex = -1;
    if (!pop.hasAttribute("hidden")) pop.hidden = true;

    function onDocPointer(e) {
      if (pop.contains(e.target) || trigger.contains(e.target)) return;
      close(false);
    }
    function onKey(e) {
      if (e.key === "Escape") { e.stopPropagation(); close(true); }
    }

    function open() {
      if (isOpen) return;
      isOpen = true;
      pop.removeAttribute("data-state");
      pop.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      document.addEventListener("pointerdown", onDocPointer, true);
      pop.addEventListener("keydown", onKey);
      trigger.addEventListener("keydown", onKey);
      var first = pop.querySelector(Armatura.focus.selector);
      (first || pop).focus();
    }

    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", onDocPointer, true);
      pop.removeEventListener("keydown", onKey);
      trigger.removeEventListener("keydown", onKey);
      Armatura.motion.leave(pop, function () { if (!isOpen) pop.hidden = true; });
      if (returnFocus) trigger.focus();
    }

    function onClick() { isOpen ? close(true) : open(); }
    function onInnerClose(e) {
      if (e.target.closest && e.target.closest("[data-ui-close]")) close(true);
    }
    trigger.addEventListener("click", onClick);
    pop.addEventListener("click", onInnerClose);

    inst.set(trigger, { open: open, close: function () { close(true); } });
    return function cleanup() {
      document.removeEventListener("pointerdown", onDocPointer, true);
      trigger.removeEventListener("click", onClick);
      pop.removeEventListener("click", onInnerClose);
      inst.delete(trigger);
    };
  }

  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Armatura.register("popover", setup);
  Armatura.popover = {
    open: function (idOrEl) { var a = get(idOrEl); if (a) a.open(); },
    close: function (idOrEl) { var a = get(idOrEl); if (a) a.close(); }
  };
})();

/* ── sidebar.js ── */
(function () {
  function toggle(btn, open) {
    var id = btn.getAttribute("aria-controls");
    var sub = id && document.getElementById(id);
    if (!sub) return;
    var next = typeof open === "boolean" ? open : btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    sub.hidden = !next;
  }

  function select(item) {
    var root = item.closest(".ui-sidebar");
    if (!root) return;
    root.querySelectorAll('[aria-current="page"]').forEach(function (n) { n.removeAttribute("aria-current"); });
    item.setAttribute("aria-current", "page");
    root.dispatchEvent(new CustomEvent("ui-sidebar:select", { bubbles: true, detail: { item: item } }));
  }

  Armatura.register("sidebar", function (el) {
    el.querySelectorAll("[aria-controls][aria-expanded]").forEach(function (b) {
      var sub = document.getElementById(b.getAttribute("aria-controls"));
      if (sub) sub.hidden = b.getAttribute("aria-expanded") !== "true";
    });
    function onClick(e) {
      var exp = e.target.closest("[aria-expanded]");
      if (exp && el.contains(exp)) { toggle(exp); return; }
      if (!el.hasAttribute("data-select")) return;
      var item = e.target.closest(".ui-sidebar__item, .ui-sidebar__sublink");
      if (!item || !el.contains(item)) return;
      if (item.tagName === "A") e.preventDefault();
      select(item);
    }
    el.addEventListener("click", onClick);
    return function cleanup() { el.removeEventListener("click", onClick); };
  });

  Armatura.sidebar = { toggle: toggle, select: select };
})();

/* ── slider.js ── */
(function () {
  function fmt(el, v) {
    var n = Number(v);
    var text = el.getAttribute("data-format") === "comma" ? n.toLocaleString("ko-KR") : String(v);
    return text + (el.getAttribute("data-unit") || "");
  }

  function sync(root, input, out) {
    var min = Number(input.min || 0), max = Number(input.max || 100);
    var p = max > min ? (Number(input.value) - min) / (max - min) : 0;
    input.style.setProperty("--_p", String(Math.min(1, Math.max(0, p))));
    if (out) out.textContent = fmt(root, input.value);
    input.setAttribute("aria-valuetext", fmt(root, input.value));
  }

  /* data-ui="slider" 는 .ui-slider 에 단다. data-unit="원" data-format="comma" 로 output 글자를 고른다 */
  Armatura.register("slider", function (el) {
    var input = el.querySelector(".ui-slider__input");
    var out = el.querySelector(".ui-slider__value");
    if (!input) return;
    function on() { sync(el, input, out); }
    input.addEventListener("input", on);
    on();
    return function cleanup() { input.removeEventListener("input", on); };
  });

  Armatura.slider = {
    /* 값을 코드로 바꾼다 */
    set: function (idOrEl, value) {
      var el = Armatura.byId(idOrEl);
      if (!el) return;
      var input = el.querySelector(".ui-slider__input");
      if (!input) return;
      input.value = value;
      sync(el, input, el.querySelector(".ui-slider__value"));
    }
  };
})();

/* ── stat.js ── */
(function () {
  var nf = {};
  function format(el, value) {
    if (typeof value !== "number") return String(value);
    var d = Number(el.getAttribute("data-decimals") || 0);
    nf[d] = nf[d] || new Intl.NumberFormat("ko-KR", { minimumFractionDigits: d, maximumFractionDigits: d });
    return nf[d].format(value);
  }

  /* 글자 하나가 한 칸이다. animate 면 칸마다 data-pop 을 달아 튀어 오르게 한다 */
  function render(el, text, animate) {
    var pop = animate && !Armatura.motion.reduced();
    el.textContent = "";
    var sr = document.createElement("span");
    sr.className = "ui-sr-only";
    sr.textContent = text;
    el.appendChild(sr);
    for (var i = 0; i < text.length; i++) {
      var s = document.createElement("span");
      s.className = "ui-stat__digit";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--_i", String(i));
      if (pop) s.setAttribute("data-pop", "");
      s.textContent = text.charAt(i);
      el.appendChild(s);
    }
  }

  function set(idOrEl, value) {
    var el = Armatura.byId(idOrEl);
    if (el) render(el, format(el, value), true);
  }

  /* data-ui="stat" 는 큰 숫자 요소(.ui-stat__number)에 단다. 처음 글자를 칸으로 쪼갠다(움직임 없이) */
  Armatura.register("stat", function (el) {
    render(el, el.textContent.trim(), false);
  });

  Armatura.stat = { set: set };
})();

/* ── stepper.js ── */
(function () {
  var STATUS = { done: "완료", current: "진행 중", upcoming: "예정" };

  function steps(el) { return Array.prototype.slice.call(el.querySelectorAll(".ui-stepper__step")); }

  /* index 앞 단계는 끝남, index 는 현재, 뒤는 예정. steps.length 를 주면 모두 끝난다. */
  function set(idOrEl, index) {
    var el = Armatura.byId(idOrEl);
    if (!el) return;
    var list = steps(el);
    index = Math.max(0, Math.min(list.length, index));
    list.forEach(function (s, i) {
      var kind = i < index ? "done" : i === index ? "current" : "upcoming";
      if (kind === "done") s.setAttribute("data-state", "done"); else s.removeAttribute("data-state");
      if (kind === "current") s.setAttribute("aria-current", "step"); else s.removeAttribute("aria-current");
      var st = s.querySelector(".ui-stepper__status");
      if (st) st.textContent = " (" + STATUS[kind] + ")";
    });
    el.setAttribute("data-current", String(index));
    el.dispatchEvent(new CustomEvent("ui-stepper:change", { bubbles: true, detail: { index: index } }));
  }

  function get(idOrEl) {
    var el = Armatura.byId(idOrEl);
    return el ? parseInt(el.getAttribute("data-current"), 10) || 0 : 0;
  }

  Armatura.register("stepper", function (el) {
    var cur = el.querySelector('.ui-stepper__step[aria-current="step"]');
    var idx = cur ? steps(el).indexOf(cur) : parseInt(el.getAttribute("data-current"), 10) || 0;
    set(el, idx);
  });

  Armatura.stepper = { set: set, get: get };
})();

/* ── tabs.js ── */
/* Tabs — 선택, 화살표·Home/End, 미끄러지는 표시줄. */
(function () {
  Armatura.register("tabs", function (root) {
    var list = root.querySelector('[role="tablist"]');
    if (!list) return;
    var segmented = root.classList.contains("ui-tabs--segmented");
    var indicator = list.querySelector(".ui-tabs__indicator");
    if (!indicator) {
      indicator = document.createElement("span");
      indicator.className = "ui-tabs__indicator";
      indicator.setAttribute("aria-hidden", "true");
      list.insertBefore(indicator, list.firstChild);
    }

    function tabs() { return Array.prototype.slice.call(list.querySelectorAll('[role="tab"]')); }
    function enabled() { return tabs().filter(function (t) { return !t.disabled; }); }
    function current() { return tabs().filter(function (t) { return t.getAttribute("aria-selected") === "true"; })[0]; }

    function place(animate) {
      var tab = current();
      if (!tab) return;
      var inset = segmented ? 0 : 8; // 밑줄은 ::after 와 같은 안쪽 여백
      if (!animate) list.removeAttribute("data-ready");
      else if (!list.hasAttribute("data-ready")) { list.setAttribute("data-ready", ""); void list.offsetWidth; }
      list.style.setProperty("--_x", (tab.offsetLeft + inset) + "px");
      list.style.setProperty("--_w", String(tab.offsetWidth - inset * 2));
      list.style.setProperty("--_px", (tab.offsetWidth - inset * 2) + "px");
    }

    function select(tab, focus) {
      if (!tab || tab.disabled) return;
      tabs().forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
      });
      // 패널: 선택된 탭이 가리키는 것만 보인다. 패널 하나를 나눠 쓰면 이름표만 바꾼다.
      tabs().forEach(function (t) {
        var p = document.getElementById(t.getAttribute("aria-controls"));
        if (!p) return;
        if (t === tab) { p.hidden = false; p.setAttribute("aria-labelledby", t.id); }
        else if (p.id !== tab.getAttribute("aria-controls")) p.hidden = true;
      });
      place(true);
      if (focus) tab.focus();
      root.dispatchEvent(new CustomEvent("ui-tabs-change", { bubbles: true, detail: { tab: tab } }));
    }

    function onClick(e) {
      var tab = e.target.closest && e.target.closest('[role="tab"]');
      if (tab && list.contains(tab)) select(tab, false);
    }
    function onKey(e) {
      var tab = e.target.closest && e.target.closest('[role="tab"]');
      if (!tab) return;
      var items = enabled(), i = items.indexOf(tab), next;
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

    var ro = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(function () { place(false); requestAnimationFrame(function () { place(true); }); });
      ro.observe(list);
      tabs().forEach(function (t) { ro.observe(t); });
    }

    // 처음 자리는 움직임 없이 잡는다
    if (!current()) { var f = enabled()[0]; if (f) select(f, false); }
    place(false);
    requestAnimationFrame(function () { place(true); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { place(false); requestAnimationFrame(function () { place(true); }); });

    return function cleanup() {
      list.removeEventListener("click", onClick);
      list.removeEventListener("keydown", onKey);
      if (ro) ro.disconnect();
      indicator.remove();
    };
  });
})();

/* ── toast.js ── */
/* Toast — 쌓기, 자동 닫힘, 멈춤, 되돌리기 단추. */
(function () {
  var ICONS = {
    success: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    danger: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
    warning: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'
  };
  var CLOSE = '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>';
  var SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';

  function region() {
    var r = document.querySelector(".ui-toast-region");
    if (!r) {
      r = document.createElement("div");
      r.className = "ui-toast-region";
      document.body.appendChild(r);
    }
    // 낭독 영역 둘: 알림은 polite, 오류는 assertive
    var lists = {};
    ["status", "alert"].forEach(function (role) {
      var l = r.querySelector('[data-role="' + role + '"]');
      if (!l) {
        l = document.createElement("div");
        l.className = "ui-toast-region__list";
        l.setAttribute("data-role", role);
        l.setAttribute("role", role);
        r.appendChild(l);
      }
      lists[role] = l;
    });
    return lists;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function show(opts) {
    opts = opts || {};
    var tone = ICONS[opts.tone] ? opts.tone : "info";
    var lists = region();
    var list = tone === "danger" ? lists.alert : lists.status;
    var duration = opts.duration != null ? opts.duration : (tone === "danger" ? 0 : 5000);

    var t = el("div", "ui-toast ui-toast--" + tone);
    t.insertAdjacentHTML("beforeend", SVG + ICONS[tone] + "</svg>");
    var body = el("div", "ui-toast__body");
    if (opts.title) body.appendChild(el("div", "ui-toast__title", opts.title));
    if (opts.text) body.appendChild(el("div", "ui-toast__text", opts.text));
    var closed = false, timer = null, left = duration, started = 0;

    function dismiss() {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      Armatura.motion.leave(t, function () { t.remove(); });
    }
    if (opts.action && opts.action.label) {
      var a = el("button", "ui-toast__action", opts.action.label);
      a.type = "button";
      a.addEventListener("click", function () {
        if (typeof opts.action.onClick === "function") opts.action.onClick();
        dismiss();
      });
      body.appendChild(a);
    }
    t.appendChild(body);
    var x = el("button", "ui-toast__close");
    x.type = "button";
    x.setAttribute("aria-label", "닫기");
    x.insertAdjacentHTML("beforeend", SVG + CLOSE + "</svg>");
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
    t.addEventListener("focusout", function (e) { if (!t.contains(e.relatedTarget)) start(); });

    list.appendChild(t);
    start();
    return { el: t, close: dismiss };
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-ui-toast]");
    if (!b) return;
    var opts;
    try { opts = JSON.parse(b.getAttribute("data-ui-toast")); } catch (err) { return; }
    show(opts);
  });

  Armatura.toast = { show: show };
})();

/* ── tooltip.js ── */
/* Tooltip — aria-describedby 연결, Esc 로 닫기. 보이고 숨기는 것은 CSS 가 한다. */
(function () {
  var uid = 0;
  Armatura.register("tooltip", function (anchor) {
    var tip = anchor.querySelector(".ui-tooltip");
    if (!tip) return;
    if (!tip.id) tip.id = "ui-tip-" + (++uid);
    tip.setAttribute("role", "tooltip");
    var trigger = anchor.querySelector(Armatura.focus.selector) || anchor.firstElementChild;
    if (trigger && trigger !== tip) {
      var ids = (trigger.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
      if (ids.indexOf(tip.id) < 0) { ids.push(tip.id); trigger.setAttribute("aria-describedby", ids.join(" ")); }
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

/* ── upload.js ── */
(function () {
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  function sizeText(bytes) {
    if (bytes < 1024) return bytes + "B";
    if (bytes < 1048576) return Math.round(bytes / 1024) + "KB";
    return (Math.round(bytes / 104857.6) / 10) + "MB";
  }

  function emit(root, name, detail) {
    root.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail }));
  }

  function makeRow(root, file, error) {
    var li = document.createElement("li");
    li.className = "ui-upload__item";

    var info = document.createElement("div");
    info.className = "ui-upload__info";
    var name = document.createElement("span");
    name.className = "ui-upload__name";
    name.textContent = file.name;
    name.title = file.name;
    var size = document.createElement("span");
    size.className = "ui-upload__size";
    size.textContent = sizeText(file.size);
    info.appendChild(name);
    info.appendChild(size);
    li.appendChild(info);

    var rm = document.createElement("button");
    rm.type = "button";
    rm.className = "ui-btn ui-btn--ghost ui-btn--sm ui-btn--icon";
    rm.setAttribute("aria-label", file.name + " 지우기");
    rm.innerHTML = ICON_X;
    rm.addEventListener("click", function () { remove(root, li, file); });
    li.appendChild(rm);

    if (error) {
      li.setAttribute("data-state", "error");
      var msg = document.createElement("p");
      msg.className = "ui-upload__error";
      msg.textContent = error;
      li.appendChild(msg);
    } else {
      var bar = document.createElement("div");
      bar.className = "ui-progress ui-progress--sm";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", file.name + " 올리는 중");
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");
      bar.setAttribute("aria-valuenow", "0");
      bar.style.setProperty("--_v", "0");
      bar.innerHTML = '<div class="ui-progress__bar"></div>';
      li.appendChild(bar);
    }
    return li;
  }

  function remove(root, li, file) {
    Armatura.motion.leave(li, function () {
      if (li.parentNode) li.parentNode.removeChild(li);
      emit(root, "ui-upload:remove", { file: file });
    });
  }

  function addFiles(root, list, files) {
    var max = Number(root.getAttribute("data-max-size") || 0);
    var accepted = [], rows = [], rejected = [];
    Array.prototype.forEach.call(files, function (file) {
      if (max && file.size > max) {
        var limit = sizeText(max);
        list.appendChild(makeRow(root, file, "파일이 너무 큽니다. " + limit + " 이하로 올려 주세요."));
        rejected.push({ file: file, reason: "size" });
      } else {
        var row = makeRow(root, file);
        list.appendChild(row);
        accepted.push(file);
        rows.push(row);
      }
    });
    /* 실제 올리기는 소비자 몫이다. 받은 File 목록과 행을 넘긴다 */
    emit(root, "ui-upload:files", { files: accepted, rows: rows, rejected: rejected });
  }

  /* data-ui="upload" 는 .ui-upload 에 단다. data-max-size 는 바이트 */
  Armatura.register("upload", function (el) {
    var drop = el.querySelector(".ui-upload__drop");
    var input = el.querySelector(".ui-upload__input");
    var list = el.querySelector(".ui-upload__list");
    if (!drop || !input || !list) return;
    var depth = 0;

    function onEnter(e) { e.preventDefault(); depth++; drop.setAttribute("data-dragging", ""); }
    function onOver(e) { e.preventDefault(); }
    function onLeave() { depth = Math.max(0, depth - 1); if (!depth) drop.removeAttribute("data-dragging"); }
    function onDrop(e) {
      e.preventDefault();
      depth = 0;
      drop.removeAttribute("data-dragging");
      if (input.disabled) return;
      var files = e.dataTransfer && e.dataTransfer.files;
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

  function rowOf(idOrRow) { return Armatura.byId(idOrRow); }

  Armatura.upload = {
    /* 행의 진행률(0~1)을 바꾼다 */
    progress: function (row, fraction) {
      row = rowOf(row);
      var bar = row && row.querySelector(".ui-progress");
      if (!bar) return;
      var f = Math.min(1, Math.max(0, fraction));
      bar.style.setProperty("--_v", String(f));
      bar.setAttribute("aria-valuenow", String(Math.round(f * 100)));
    },
    /* 행을 오류로 바꾼다 */
    fail: function (row, message) {
      row = rowOf(row);
      if (!row) return;
      var bar = row.querySelector(".ui-progress");
      if (bar) bar.parentNode.removeChild(bar);
      row.setAttribute("data-state", "error");
      var msg = row.querySelector(".ui-upload__error");
      if (!msg) { msg = document.createElement("p"); msg.className = "ui-upload__error"; row.appendChild(msg); }
      msg.textContent = message;
    }
  };
})();
