/* BottomSheet — 휴대폰 아래에서 올라오는 시트. 높이 단계(half·full), 끌어 내려 닫기, 본문 스크롤과 끌기 구분.
   마크업: <div class="ui-bottom-sheet" id="id" data-ui="bottom-sheet" data-snap="half" hidden>
             <section class="ui-bottom-sheet__panel" aria-labelledby="…"> 손잡이(button.__grabber) · __head · __body </section></div>
   여는 단추 data-ui-open="id", 닫는 단추 data-ui-close. ui-bottom-sheet--adaptive 는 768px 이상에서 가운데 상자로 보인다. */
(function () {
  var stack = [];
  var state = new WeakMap(); // root -> { release, opener, api }
  var locked = 0, prevOverflow = "";
  var TOP_GAP = 32;          // CSS 의 --space-32 (full 일 때 위에 남는 틈)
  var DRAG_START = 6;

  function isSheet(el) { return !!el && el.nodeType === 1 && /(^|\s)bottom-sheet(\s|$)/.test(el.getAttribute("data-ui") || ""); }
  function lock() { if (locked++ === 0) { prevOverflow = document.body.style.overflow; document.body.style.overflow = "hidden"; } }
  function unlock() { if (--locked === 0) document.body.style.overflow = prevOverflow; }
  function modalMode(root) {
    return root.classList.contains("ui-bottom-sheet--adaptive") && window.matchMedia("(min-width: 768px)").matches;
  }
  function dispatch(root, name, detail) { root.dispatchEvent(new CustomEvent("ui-bottom-sheet:" + name, { bubbles: true, detail: detail || {} })); }

  function setup(root) {
    var panel = root.querySelector(".ui-bottom-sheet__panel");
    var body = root.querySelector(".ui-bottom-sheet__body");
    var grabber = root.querySelector(".ui-bottom-sheet__grabber");
    if (!panel) return null;
    var isOpen = false;
    var drag = null;       // 진행 중인 포인터 제스처
    var swallowClick = false;
    var dismissible = root.getAttribute("data-dismissible") !== "false";

    root.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    if (!panel.hasAttribute("tabindex")) panel.tabIndex = -1;
    if (grabber) {
      grabber.setAttribute("type", "button");
      if (!grabber.hasAttribute("aria-label")) grabber.setAttribute("aria-label", "시트 높이 바꾸기");
    }
    if (!root.hasAttribute("data-snap")) root.setAttribute("data-snap", "half");

    function snapName() { return root.getAttribute("data-snap") === "full" ? "full" : "half"; }
    function heights() {
      var O = root.clientHeight, H = panel.offsetHeight;
      return { O: O, H: H, full: 0, half: Math.max(0, H - Math.round(O * 0.5)), closed: H };
    }
    function yFor(name) { var h = heights(); return name === "full" ? h.full : h.half; }
    function applySnap() {
      if (modalMode(root)) { panel.style.removeProperty("--_y"); return; }
      panel.style.setProperty("--_y", yFor(snapName()) + "px");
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
      var fromBody = !!(body && body.contains(e.target));
      drag = { id: e.pointerId, y0: e.clientY, t0: performance.now(), last: e.clientY, lastT: performance.now(), v: 0, base: yFor(snapName()), fromBody: fromBody, scroll0: body ? body.scrollTop : 0, active: false, touch: e.pointerType === "touch" };
    }
    function startDrag() {
      drag.active = true;
      root.setAttribute("data-dragging", "");
      try { panel.setPointerCapture(drag.id); } catch (err) { /* 무시 */ }
    }
    function onMove(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dy = e.clientY - drag.y0;
      var now = performance.now();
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
      var y = drag.base + dy;
      var h = heights();
      if (y < 0) y = 0;
      if (y > h.closed) y = h.closed;
      if (!dismissible && y > h.half) y = h.half;
      panel.style.setProperty("--_y", y + "px");
      drag.y = y;
    }
    function onUp(e) {
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null;
      if (!d.active) return;
      root.removeAttribute("data-dragging");
      try { panel.releasePointerCapture(d.id); } catch (err) { /* 무시 */ }
      swallowClick = true; setTimeout(function () { swallowClick = false; }, 0);
      var h = heights();
      var y = d.y != null ? d.y : d.base;
      var proj = y + d.v * 200; // 지금 속도가 200ms 더 이어졌을 때의 자리
      var targets = [{ n: "full", y: h.full }, { n: "half", y: h.half }];
      if (dismissible) targets.push({ n: "close", y: h.closed });
      var best = targets[0];
      targets.forEach(function (t) { if (Math.abs(t.y - proj) < Math.abs(best.y - proj)) best = t; });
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
      if (e.target === root) { close(true); return; }
      var c = e.target.closest && e.target.closest("[data-ui-close]");
      if (c && root.contains(c) && c.closest('[data-ui~="bottom-sheet"]') === root) close(true);
    }
    function onResize() { if (isOpen) applySnap(); }

    function open() {
      if (isOpen) return;
      isOpen = true;
      stack.push(root);
      var st = { opener: document.activeElement, release: null };
      state.set(root, st);
      root.removeAttribute("data-state");
      root.removeAttribute("data-dragging");
      root.hidden = false;
      applySnap();
      lock();
      updateTop();
      st.release = Armatura.focus.trap(panel);
      var first = panel.querySelector("[data-autofocus],[autofocus]") ||
        (body && body.querySelector(Armatura.focus.selector)) || panel;
      first.focus({ preventScroll: true });
      dispatch(root, "open");
    }
    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      drag = null;
      var st = state.get(root);
      state.delete(root);
      stack.splice(stack.indexOf(root), 1);
      if (st && st.release) st.release();
      root.removeAttribute("data-dragging");
      Armatura.motion.leave(root, function () {
        if (isOpen) return;
        root.hidden = true;
        dispatch(root, "close");
      });
      unlock();
      var back = st && st.opener;
      if (returnFocus !== false && back && back.focus && document.contains(back)) back.focus();
    }

    root.addEventListener("click", onRootClick);
    panel.addEventListener("pointerdown", onDown);
    panel.addEventListener("pointermove", onMove);
    panel.addEventListener("pointerup", onUp);
    panel.addEventListener("pointercancel", onUp);
    panel.addEventListener("click", onClickCapture, true);
    if (grabber) { grabber.addEventListener("keydown", onGrabberKey); grabber.addEventListener("click", onGrabberClick); }
    if (body) body.addEventListener("scroll", updateTop, { passive: true });
    window.addEventListener("resize", onResize);

    var api = {
      open: open, close: function () { close(true); },
      snap: function (n) { if (n) setSnap(n); return snapName(); },
      isOpen: function () { return isOpen; }
    };
    inst.set(root, api);
    return function cleanup() {
      root.removeEventListener("click", onRootClick);
      panel.removeEventListener("pointerdown", onDown);
      panel.removeEventListener("pointermove", onMove);
      panel.removeEventListener("pointerup", onUp);
      panel.removeEventListener("pointercancel", onUp);
      panel.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("resize", onResize);
      inst.delete(root);
    };
  }

  var inst = new WeakMap();
  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    var t = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (isSheet(t)) { e.preventDefault(); var a = get(t); if (a) a.open(); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !stack.length) return;
    var top = stack[stack.length - 1];
    if (top.getAttribute("data-dismissible") === "false") return;
    e.preventDefault();
    var a = inst.get(top);
    if (a) a.close();
  });

  Armatura.register("bottom-sheet", setup);
  Armatura.bottomSheet = {
    open: function (idOrEl) { var a = get(idOrEl); if (a) a.open(); },
    close: function (idOrEl) { var a = get(idOrEl); if (a) a.close(); },
    snap: function (idOrEl, name) { var a = get(idOrEl); return a ? a.snap(name) : undefined; }
  };
})();
