/* Menu — 단추를 누르면 열리는 동작 목록.
   트리거: <button data-ui="menu" aria-controls="메뉴id">. 메뉴 항목은 role=menuitem|menuitemcheckbox|menuitemradio. */
(() => {
  const inst = new WeakMap();
  const ITEM = '[role="menuitem"],[role="menuitemcheckbox"],[role="menuitemradio"]';

  function items(menu) {
    return Array.prototype.filter.call(menu.querySelectorAll(ITEM), it => !it.disabled && it.getAttribute("aria-disabled") !== "true");
  }

  function setup(trigger) {
    const menu = Armatura.byId(trigger.getAttribute("aria-controls"));
    if (!menu) return null;
    let isOpen = false;
    trigger.setAttribute("aria-haspopup", "menu");
    trigger.setAttribute("aria-expanded", "false");
    menu.setAttribute("role", "menu");
    if (!menu.hasAttribute("hidden")) menu.hidden = true;
    Array.prototype.forEach.call(menu.querySelectorAll(ITEM), it => { it.tabIndex = -1; });

    function focusItem(i) {
      const list = items(menu);
      if (!list.length) return;
      list[(i + list.length) % list.length].focus();
    }

    /* 자리 잡기: 오른쪽이 넘치면 data-align="end"(단추 오른쪽 끝에 맞춤).
       아래 공간이 메뉴 높이보다 모자라고 위 공간이 더 크면 data-side="top"(단추 위로 연다).
       고른 쪽도 모자라면 data-fit 과 그 공간 높이(--_menu-max-h)를 두고 메뉴 안에서 스크롤한다.
       크기는 배율 움직임의 영향을 받지 않는 offset 값으로 잰다 */
    function place() {
      menu.removeAttribute("data-align");
      menu.removeAttribute("data-side");
      menu.removeAttribute("data-fit");
      menu.style.removeProperty("--_menu-max-h");
      const edge = 8;
      const anchor = (menu.offsetParent && menu.offsetParent !== document.body ? menu.offsetParent : trigger).getBoundingClientRect();
      const gap = Math.min(Math.max(menu.getBoundingClientRect().top - anchor.bottom, 0), 16); /* top: calc(100% + 4px). 배율 원점이 위라 top 은 움직임과 무관하다 */
      const h = menu.scrollHeight + (menu.offsetHeight - menu.clientHeight);
      const below = window.innerHeight - anchor.bottom - gap - edge;
      const above = anchor.top - gap - edge;
      let room = below;
      if (h > below && above > below) { menu.setAttribute("data-side", "top"); room = above; }
      if (h > room) { menu.setAttribute("data-fit", ""); menu.style.setProperty("--_menu-max-h", `${Math.max(room, 0)}px`); }
      const left = menu.getBoundingClientRect().left;
      if (left + menu.offsetWidth > window.innerWidth) menu.setAttribute("data-align", "end");
    }

    function onDocPointer(e) {
      if (menu.contains(e.target) || trigger.contains(e.target)) return;
      close(false);
    }

    function onMenuKey(e) {
      const list = items(menu), i = list.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); focusItem(i + 1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); focusItem(i < 0 ? -1 : i - 1); }
      else if (e.key === "Home") { e.preventDefault(); focusItem(0); }
      else if (e.key === "End") { e.preventDefault(); focusItem(-1); }
      else if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); }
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
      trigger.dispatchEvent(new CustomEvent("ui-menu:select", {
        bubbles: true,
        detail: { item, value: item.getAttribute("data-value") || item.textContent.trim(), checked: item.getAttribute("aria-checked") === "true" }
      }));
      /* 선택 처리(제품의 듣개)가 대화상자 등으로 포커스를 옮겼으면 단추로 되돌리지 않는다 */
      const now = document.activeElement;
      const moved = now && now !== document.body && now !== item && now !== trigger && !menu.contains(now);
      close(!moved);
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
        const list = items(menu), checked = menu.querySelector('[aria-checked="true"]');
        const first = checked && list.includes(checked) ? checked : list[0];
        if (first) first.focus();
      }
    }

    function close(returnFocus) {
      if (!isOpen) return;
      isOpen = false;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", onDocPointer, true);
      Armatura.motion.leave(menu, () => { if (!isOpen) menu.hidden = true; });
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

    const api = { open() { open(true); }, close() { close(true); } };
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
    const t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Armatura.register("menu", setup);
  Armatura.menu = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();
