/* Menu — 단추를 누르면 열리는 동작 목록.
   트리거: <button data-ui="menu" aria-controls="메뉴id">. 메뉴: <div class="ui-menu" id="메뉴id" popover>.
   메뉴 항목은 role=menuitem|menuitemcheckbox|menuitemradio.
   열고 닫기·바깥 누르기·Esc 는 popover 속성(popovertarget)이, 자리는 CSS anchor positioning 이 맡는다. 여기서는 키보드와 고르기만 한다. */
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
    var focusFirst = true;
    Armatura.float.to(menu, trigger);
    trigger.setAttribute("popovertarget", menu.id);
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    menu.setAttribute("role", "menu");
    Array.prototype.forEach.call(menu.querySelectorAll(ITEM), function (it) { it.tabIndex = -1; });

    function focusItem(i) {
      var list = items(menu);
      if (!list.length) return;
      list[(i + list.length) % list.length].focus();
    }

    function onMenuKey(e) {
      var list = items(menu), i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); focusItem(i + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); focusItem(i < 0 ? -1 : i - 1); }
      else if (e.key === "Home") { e.preventDefault(); focusItem(0); }
      else if (e.key === "End") { e.preventDefault(); focusItem(-1); }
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

    function open(first) {
      focusFirst = first !== false;
      Armatura.float.show(menu);
    }

    function close(returnFocus) {
      if (!Armatura.float.isOpen(menu)) return;
      Armatura.float.hide(menu);
      if (returnFocus) trigger.focus();
    }

    /* 열림·닫힘은 바깥 누르기·Esc 로도 오므로 toggle 하나에서 맞춘다 */
    function onToggle(e) {
      var isOpen = e.newState === "open";
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      if (isOpen && focusFirst) {
        var list = items(menu), checked = menu.querySelector('[aria-checked="true"]');
        var first = checked && list.indexOf(checked) >= 0 ? checked : list[0];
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
        if (!Armatura.float.isOpen(menu)) open(true);
        else focusItem(e.key === "ArrowDown" ? 0 : -1);
      }
    }
    trigger.addEventListener("click", onTriggerClick);
    trigger.addEventListener("keydown", onTriggerKey);
    menu.addEventListener("keydown", onMenuKey);
    menu.addEventListener("click", onMenuClick);
    menu.addEventListener("toggle", onToggle);

    var api = { open: function () { open(true); }, close: function () { close(true); } };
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
