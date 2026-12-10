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
      sheet.innerHTML = '<section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel"><button type="button" class="cherrie-bottom-sheet__grabber" data-cherrie-part="grabber"></button>'
        + '<div class="cherrie-bottom-sheet__head" data-cherrie-part="head"><h2 class="cherrie-bottom-sheet__title"></h2>'
        + '<button type="button" class="cherrie-bottom-sheet__close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button></div>'
        + '<div class="cherrie-bottom-sheet__body" data-cherrie-part="body"></div></section>';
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
