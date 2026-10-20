/* ContextMenu — 우클릭·메뉴 키·Shift+F10·터치 길게 누르기(500ms)로 포인터 자리에 여는 메뉴.
   영역: <div data-ui="context-menu" data-context-menu="메뉴id">. 영역 안 어디서든 열리고, 어느 요소에서 열었는지는
   가장 가까운 [data-context-target] (없으면 눌린 요소)가 ui-context-menu:select 의 detail.target 으로 간다.
   메뉴: <div class="ui-menu ui-context-menu" id="…" role="menu" popover="manual"> 안에 Menu 의 항목을 쓴다. 최상위 층에 떠 잘리지 않는다.
   하위 메뉴: <div class="ui-context-menu__sub"><button class="ui-menu__item" role="menuitem" aria-haspopup="menu" aria-controls="sub">…</button><div class="ui-menu ui-context-menu__submenu" id="sub" role="menu" hidden>…</div></div> */
(function () {
  var ITEM = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';
  var LONG_PRESS = 500, MOVE_SLOP = 10, EDGE = 8;
  var current = null; // 지금 열린 영역의 api

  function itemsOf(menu) {
    return Array.prototype.filter.call(menu.querySelectorAll(ITEM), function (it) {
      return it.closest('[role="menu"]') === menu && !it.disabled && it.getAttribute("aria-disabled") !== "true";
    });
  }
  function isSub(item) { return item.getAttribute("aria-haspopup") === "menu"; }

  function setup(region) {
    var menu = Armatura.byId(region.getAttribute("data-context-menu"));
    if (!menu) return null;
    var isOpen = false, target = null, returnTo = null, timer = 0, press = null, openedAt = 0, suppressClick = false;
    var openSub = null; // { item, sub }

    menu.setAttribute("role", "menu");
    menu.setAttribute("popover", "manual"); // 자리는 포인터 좌표라 anchor 없이 쓴다. 닫기는 아래에서 직접 한다
    menu.removeAttribute("hidden");
    if (!menu.hasAttribute("tabindex")) menu.tabIndex = -1;
    Array.prototype.forEach.call(menu.querySelectorAll(ITEM), function (it) { it.tabIndex = -1; });
    Array.prototype.forEach.call(menu.querySelectorAll('[role="menuitem"][aria-haspopup="menu"]'), function (it) {
      it.setAttribute("aria-expanded", "false");
      if (!it.querySelector(".ui-context-menu__next") && Armatura.icon) {
        var c = Armatura.icon("caret-right", { className: "ui-context-menu__next" });
        if (c) it.appendChild(c);
      }
    });

    function place(x, y) {
      menu.removeAttribute("data-x"); menu.removeAttribute("data-y");
      menu.style.left = "0px"; menu.style.top = "0px";
      var w = menu.offsetWidth, h = menu.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
      var left = x, top = y;
      if (left + w > vw - EDGE) { left = x - w; menu.setAttribute("data-x", "end"); }
      if (top + h > vh - EDGE) { top = y - h; menu.setAttribute("data-y", "end"); }
      menu.style.left = Math.max(EDGE, left) + "px";
      menu.style.top = Math.max(EDGE, top) + "px";
    }

    function placeSub(item, sub) {
      sub.removeAttribute("data-side");
      sub.style.translate = "";
      var r = sub.getBoundingClientRect();
      if (r.right > window.innerWidth - EDGE) sub.setAttribute("data-side", "left");
      r = sub.getBoundingClientRect();
      var dy = 0;
      if (r.bottom > window.innerHeight - EDGE) dy = window.innerHeight - EDGE - r.bottom;
      if (r.top + dy < EDGE) dy = EDGE - r.top;
      if (dy) sub.style.translate = "0 " + dy + "px";
    }

    function showSub(item, focusFirst) {
      var sub = Armatura.byId(item.getAttribute("aria-controls"));
      if (!sub) return;
      if (openSub && openSub.item === item) { if (focusFirst) focusAt(sub, 0); return; }
      hideSub(false);
      sub.removeAttribute("data-state");
      sub.hidden = false;
      item.setAttribute("aria-expanded", "true");
      placeSub(item, sub);
      openSub = { item: item, sub: sub };
      if (focusFirst) focusAt(sub, 0);
    }
    function hideSub(returnFocus) {
      if (!openSub) return;
      var s = openSub;
      openSub = null;
      s.item.setAttribute("aria-expanded", "false");
      Armatura.motion.leave(s.sub, function () { if (!openSub || openSub.sub !== s.sub) s.sub.hidden = true; });
      if (returnFocus) s.item.focus();
    }

    function focusAt(m, i) {
      var list = itemsOf(m);
      if (list.length) list[(i + list.length) % list.length].focus();
    }

    function onDocPointer(e) {
      if (menu.contains(e.target)) return;
      close(false);
    }
    function onWinChange() { close(false); }

    function onMenuKey(e) {
      var m = e.target.closest ? e.target.closest('[role="menu"]') : menu;
      if (!m) m = menu;
      var list = itemsOf(m), i = list.indexOf(document.activeElement);
      var k = e.key;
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
      var item = e.target.closest ? e.target.closest(ITEM) : null;
      if (!item || !menu.contains(item) || item.disabled || item.getAttribute("aria-disabled") === "true") return;
      if (isSub(item)) { showSub(item, e.detail === 0); return; }
      var role = item.getAttribute("role");
      if (role === "menuitemcheckbox") item.setAttribute("aria-checked", item.getAttribute("aria-checked") === "true" ? "false" : "true");
      else if (role === "menuitemradio") {
        Array.prototype.forEach.call(item.parentNode.querySelectorAll('[role="menuitemradio"]'), function (r) {
          if (r.getAttribute("name") === item.getAttribute("name")) r.setAttribute("aria-checked", r === item ? "true" : "false");
        });
      }
      var tgt = target;
      region.dispatchEvent(new CustomEvent("ui-context-menu:select", {
        bubbles: true,
        detail: { item: item, value: item.getAttribute("data-value") || item.textContent.trim(), checked: item.getAttribute("aria-checked") === "true", target: tgt }
      }));
      close(true);
    }
    function onMenuOver(e) {
      var item = e.target.closest ? e.target.closest(ITEM) : null;
      if (!item || !menu.contains(item)) return;
      var m = item.closest('[role="menu"]');
      if (isSub(item)) { if (m === menu || (openSub && m === openSub.sub)) showSub(item, false); }
      else if (m === menu && openSub) hideSub(false);
    }

    function open(x, y, from, viaKeyboard) {
      if (current && current !== api) current.close(false);
      target = from || region;
      var wasOpen = isOpen;
      if (!wasOpen) returnTo = document.activeElement;
      isOpen = true; current = api;
      Armatura.float.show(menu);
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
      region.dispatchEvent(new CustomEvent("ui-context-menu:open", { bubbles: true, detail: { target: target, x: x, y: y } }));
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
      Armatura.float.hide(menu);
      if (returnFocus && returnTo && returnTo.focus && document.contains(returnTo)) returnTo.focus({ preventScroll: true });
    }

    function targetOf(el) { return (el.closest && el.closest("[data-context-target]")) || el; }
    function anchorOf(el) {
      var r = el.getBoundingClientRect();
      return { x: r.left + Math.min(r.width / 2, 48), y: r.bottom };
    }

    function onContext(e) {
      if (menu.contains(e.target)) { e.preventDefault(); return; }
      e.preventDefault();
      if (Date.now() - openedAt < 400 && isOpen) return; // 길게 누르기·키보드가 방금 연 뒤 따라온 이벤트
      var t = targetOf(e.target);
      if (e.clientX === 0 && e.clientY === 0 && e.detail === 0) { var a = anchorOf(document.activeElement && region.contains(document.activeElement) ? document.activeElement : t); open(a.x, a.y, t, true); }
      else open(e.clientX, e.clientY, t, false);
    }
    function onRegionKey(e) {
      if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
        e.preventDefault();
        var el = e.target.nodeType === 1 ? e.target : region;
        var a = anchorOf(el);
        open(a.x, a.y, targetOf(el), true);
      }
    }
    function cancelPress() { clearTimeout(timer); timer = 0; press = null; }
    function onPointerDown(e) {
      if (e.pointerType === "mouse" || menu.contains(e.target)) return;
      cancelPress();
      press = { x: e.clientX, y: e.clientY, el: e.target };
      timer = setTimeout(function () {
        if (!press) return;
        var p = press; press = null; timer = 0;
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
    menu.addEventListener("contextmenu", function (e) { e.preventDefault(); });

    var api = { open: open, close: close };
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

  var inst = new WeakMap();
  function get(idOrEl) {
    var t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Armatura.register("context-menu", setup);
  Armatura.contextMenu = {
    open: function (idOrEl, x, y, from) { var a = get(idOrEl); if (a) a.open(x, y, from, false); },
    close: function (idOrEl) { var a = get(idOrEl); if (a) a.close(true); }
  };
})();
