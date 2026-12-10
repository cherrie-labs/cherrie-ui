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
