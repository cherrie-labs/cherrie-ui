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
