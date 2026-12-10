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
