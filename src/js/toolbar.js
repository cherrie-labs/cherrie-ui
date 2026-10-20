/* Toolbar — role=toolbar. 화살표 키로 이동(roving tabindex), 넘치면 뒤쪽 묶음이 「더보기」 Menu 로 접힌다.
   마크업: <div class="ui-toolbar" data-ui="toolbar" role="toolbar" aria-label="…">
             <div class="ui-toolbar__items"> <div class="ui-toolbar__group">…</div> <hr class="ui-toolbar__sep" role="separator" aria-orientation="vertical"> … </div>
           </div>
   접히는 단위는 묶음(.ui-toolbar__group)이다. 접힌 단추의 이름은 aria-label · title · data-label 순으로 읽는다. */
(function () {
  var inst = new WeakMap();
  var uid = 0;
  var ITEM = 'button, [role="radio"], [role="checkbox"], a[href], input';

  function setup(root) {
    var items = root.querySelector(".ui-toolbar__items") || root;
    var vertical = root.getAttribute("aria-orientation") === "vertical";
    var more = null, moreTrigger = null, moreMenu = null, sources = [];
    var current = null;

    /* ── 이동 ── */
    function focusables() {
      return Array.prototype.filter.call(root.querySelectorAll(ITEM), function (el) {
        return !el.disabled && el.getAttribute("aria-disabled") !== "true" && !el.closest("[hidden]") && !el.closest(".ui-menu");
      });
    }
    function rove(target) {
      var list = focusables();
      if (!list.length) return;
      if (target) current = target;
      if (!current || list.indexOf(current) < 0) current = list[0];
      list.forEach(function (el) { el.tabIndex = el === current ? 0 : -1; });
    }
    function onKey(e) {
      var t = e.target.closest && e.target.closest(ITEM);
      if (!t || t.closest(".ui-menu")) return;
      var list = focusables(), i = list.indexOf(t), next;
      var fwd = vertical ? "ArrowDown" : "ArrowRight", back = vertical ? "ArrowUp" : "ArrowLeft";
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
      var t = e.target.closest && e.target.closest(ITEM);
      if (t && !t.closest(".ui-menu") && t !== current) rove(t);
    }
    root.addEventListener("keydown", onKey);
    root.addEventListener("focusin", onFocusIn);

    /* ── 넘침 ── */
    function groups() { return Array.prototype.slice.call(items.querySelectorAll(":scope > .ui-toolbar__group")); }
    function sepBefore(g) {
      var p = g.previousElementSibling;
      return p && p.classList.contains("ui-toolbar__sep") ? p : null;
    }
    function labelOf(b) {
      return b.getAttribute("aria-label") || b.getAttribute("title") || b.getAttribute("data-label") || b.textContent.trim();
    }

    function buildMenu(hidden) {
      moreMenu.textContent = "";
      sources = [];
      hidden.forEach(function (g, gi) {
        if (gi > 0 || moreMenu.firstChild) {
          var sep = document.createElement("hr");
          sep.className = "ui-menu__sep"; sep.setAttribute("role", "separator");
          moreMenu.appendChild(sep);
        }
        Array.prototype.forEach.call(g.querySelectorAll(ITEM), function (b) {
          var pressed = b.getAttribute("aria-pressed"), checked = b.getAttribute("aria-checked");
          var role = b.getAttribute("role") === "radio" ? "menuitemradio" : (pressed !== null ? "menuitemcheckbox" : "menuitem");
          var it = document.createElement("button");
          it.type = "button"; it.className = "ui-menu__item"; it.setAttribute("role", role); it.tabIndex = -1;
          if (b.disabled) it.disabled = true;
          if (role !== "menuitem") {
            it.setAttribute("aria-checked", (pressed === "true" || checked === "true") ? "true" : "false");
            if (role === "menuitemradio") it.setAttribute("name", g.id || "g" + gi);
          }
          var ic = b.querySelector("[data-icon]");
          if (ic && Armatura.icon) { var s = Armatura.icon(ic.getAttribute("data-icon")); if (s) it.appendChild(s); }
          var tx = document.createElement("span"); tx.className = "ui-menu__text"; tx.textContent = labelOf(b);
          it.appendChild(tx);
          if (role !== "menuitem") {
            var ck = document.createElement("span"); ck.className = "ui-menu__check";
            if (Armatura.icon) ck.appendChild(Armatura.icon("check"));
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
      var n = ++uid, id = "ui-toolbar-menu-" + n;
      more = document.createElement("div");
      more.className = "ui-menu-anchor ui-toolbar__more";
      more.hidden = true;
      more.innerHTML = '<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm" data-ui="menu" aria-controls="' + id + '" aria-label="더보기"></button>' +
        '<div class="ui-menu ui-menu--end" id="' + id + '" popover></div>';
      moreTrigger = more.firstChild; moreMenu = more.lastChild;
      var ic = Armatura.icon && Armatura.icon("dots-three");
      if (ic) moreTrigger.appendChild(ic);
      moreTrigger.addEventListener("ui-menu:select", function (e) {
        var it = e.detail && e.detail.item;
        if (!it || !it._src) return;
        it._src.click();
        // 원래 단추의 켜짐을 메뉴 표시에 다시 맞춘다
        sources.forEach(function (x) {
          var b = x._src, role = x.getAttribute("role");
          if (role === "menuitem") return;
          x.setAttribute("aria-checked", (b.getAttribute("aria-pressed") === "true" || b.getAttribute("aria-checked") === "true") ? "true" : "false");
        });
      });
      root.appendChild(more);
    }

    function fit() {
      var gs = groups();
      gs.forEach(function (g) { g.hidden = false; var s = sepBefore(g); if (s) s.hidden = false; });
      if (more) more.hidden = true;
      if (items.scrollWidth <= items.clientWidth + 1) { rove(); return; }
      ensureMore();
      more.hidden = false;
      var hidden = [];
      for (var i = gs.length - 1; i > 0 && items.scrollWidth > items.clientWidth + 1; i--) {
        gs[i].hidden = true;
        var s = sepBefore(gs[i]); if (s) s.hidden = true;
        hidden.unshift(gs[i]);
      }
      if (hidden.length) buildMenu(hidden); else more.hidden = true;
      rove();
    }

    var raf = 0;
    function schedule() { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); }
    var ro = null;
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

  Armatura.register("toolbar", setup);
  Armatura.toolbar = {
    /* 단추를 더하거나 뺀 뒤 넘침을 다시 잰다 */
    update: function (idOrEl) {
      var r = Armatura.byId(idOrEl);
      var a = r && inst.get(r);
      if (a) a.update();
    }
  };
})();
