/* CommandPalette — ⌘K / Ctrl+K 로 여는 검색 대화상자.
   마크업: <div class="ui-command-palette" id="id" data-ui="command-palette" hidden>
             <div class="ui-command-palette__panel"> 검색 칸(__search > input.__input) · 목록(div.__list) · 빈 상태(__empty) · 바닥 줄(__foot) </div></div>
   여는 단추 data-ui-open="id". 항목은 Armatura.commandPalette.setItems(el, items) 로 준다. 실행하면 ui-command:run 이 오른다. */
(() => {
  const inst = new WeakMap();   // overlay -> api
  const all = [];               // 등록된 팔레트(단축키 대상)
  let counter = 0;
  let openOne = null;         // 지금 열린 팔레트 api
  let prevOverflow = "";

  function lc(s) { return String(s == null ? "" : s).toLowerCase(); }
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(name, cls) {
    return name && Armatura.icon ? Armatura.icon(name, { className: cls }) : null;
  }
  function matches(item, q) {
    if (!q) return true;
    const kw = item.keywords;
    const hay = `${lc(item.name)} ${lc(item.hint)} ${lc(Array.isArray(kw) ? kw.join(" ") : kw)}`;
    return hay.includes(q);
  }
  function marked(parent, text, q) {
    const i = q ? lc(text).indexOf(q) : -1;
    if (i < 0) { parent.textContent = text; return; }
    parent.appendChild(document.createTextNode(text.slice(0, i)));
    parent.appendChild(el("mark", "ui-command-palette__mark", text.slice(i, i + q.length)));
    parent.appendChild(document.createTextNode(text.slice(i + q.length)));
  }

  /* 마지막 글자가 받침으로 끝나면 first(과), 아니면 second(와). 한글이 아니면 second */
  function josa(word, first, second) {
    const w = String(word).replace(/[\s」』"')\]]+$/, "");
    const c = w.charCodeAt(w.length - 1);
    return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0 ? first : second;
  }

  function setup(root) {
    const panel = root.querySelector(".ui-command-palette__panel");
    const input = root.querySelector(".ui-command-palette__input");
    const list = root.querySelector(".ui-command-palette__list");
    if (!panel || !input || !list) return null;
    const uid = `ui-cp${++counter}`;
    const emptyEl = root.querySelector(".ui-command-palette__empty");
    const crumb = root.querySelector(".ui-command-palette__crumb");
    let status = root.querySelector(".ui-command-palette__status");
    if (!status) { status = el("div", "ui-command-palette__status"); status.setAttribute("role", "status"); panel.appendChild(status); }
    const baseHolder = input.getAttribute("placeholder") || "";
    let emptySpoken = "", items = [], levels = [], rows = [], active = -1, isOpen = false, opener = null, release = null;

    root.hidden = !isOpen;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    if (!panel.hasAttribute("aria-label") && !panel.hasAttribute("aria-labelledby")) panel.setAttribute("aria-label", "명령 팔레트");
    list.id = list.id || `${uid}-list`;
    list.setAttribute("role", "listbox");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-controls", list.id);
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("autocomplete", "off");
    input.setAttribute("spellcheck", "false");

    function current() { return levels.length ? levels[levels.length - 1].items : items; }

    function render() {
      const q = lc(input.value.trim());
      const shown = current().filter(it => matches(it, q));
      list.textContent = "";
      rows = [];
      const groups = [], byName = {};
      shown.forEach(it => {
        const g = it.group || "";
        if (!byName.hasOwnProperty(g)) { byName[g] = { label: g, list: [] }; groups.push(byName[g]); }
        byName[g].list.push(it);
      });
      groups.forEach((g, gi) => {
        const wrap = el("div", "ui-command-palette__group");
        wrap.setAttribute("role", "group");
        if (g.label) {
          const h = el("div", "ui-command-palette__group-label", g.label);
          h.id = `${uid}-g${gi}`;
          h.setAttribute("role", "presentation");
          wrap.setAttribute("aria-labelledby", h.id);
          wrap.appendChild(h);
        }
        g.list.forEach(it => {
          const row = el("div", "ui-command-palette__item");
          row.id = `${uid}-o${rows.length}`;
          row.setAttribute("role", "option");
          row.setAttribute("aria-selected", "false");
          const ic = icon(it.icon, "ui-command-palette__icon");
          if (ic) row.appendChild(ic);
          const text = el("span", "ui-command-palette__text");
          const nm = el("span", "ui-command-palette__name");
          marked(nm, String(it.name), q);
          text.appendChild(nm);
          if (it.hint) text.appendChild(el("span", "ui-command-palette__hint", it.hint));
          row.appendChild(text);
          if (it.kbd) {
            const keys = el("span", "ui-command-palette__keys");
            (Array.isArray(it.kbd) ? it.kbd : String(it.kbd).split(" ")).forEach(k => { keys.appendChild(el("kbd", "ui-kbd", k)); });
            row.appendChild(keys);
          }
          if (it.children && it.children.length) {
            const nx = icon("caret-right", "ui-command-palette__next");
            if (nx) row.appendChild(nx);
          }
          rows.push({ item: it, el: row });
          wrap.appendChild(row);
        });
        list.appendChild(wrap);
      });
      const none = rows.length === 0;
      if (emptyEl) {
        emptyEl.hidden = !none;
        if (none) emptySpoken = fillEmpty(input.value.trim());
      }
      status.textContent = none ? (emptySpoken || "결과가 없습니다.") : `결과 ${rows.length}개`;
      active = -1;
      setActive(none ? -1 : 0, false);
    }

    /* 제목·설명은 루트의 data-empty-title · data-empty-text 로 바꾼다({q} 는 검색어). 없으면 copy.md 의 빈 상태 틀.
       마크업에 .ui-command-palette__empty-actions 를 두면 그 안의 단추가 제목·설명 아래에 보인다 */
    function fillEmpty(q) {
      const slot = emptyEl.querySelector(".ui-command-palette__empty-actions");
      const tTitle = root.getAttribute("data-empty-title");
      const tText = root.getAttribute("data-empty-text");
      const title = tTitle != null ? tTitle.split("{q}").join(q)
        : q ? `「${q}」${josa(q, "과", "와")} 맞는 결과가 없습니다` : "맞는 결과가 없습니다";
      const text = tText != null ? tText.split("{q}").join(q) : "검색어를 바꿔 보세요.";
      Array.prototype.slice.call(emptyEl.children).forEach(c => { if (c !== slot) emptyEl.removeChild(c); });
      emptyEl.classList.add("ui-empty");
      const t = el("p", "ui-empty__title", title);
      t.setAttribute("data-cp-empty", "");
      emptyEl.insertBefore(t, slot || null);
      if (text) { const d = el("p", "ui-empty__text", text); d.setAttribute("data-cp-empty", ""); emptyEl.insertBefore(d, slot || null); }
      if (slot) slot.classList.add("ui-empty__actions");
      return text ? `${title}. ${text}` : title;
    }

    function setActive(i, scroll) {
      if (active >= 0 && rows[active]) rows[active].el.setAttribute("aria-selected", "false");
      active = i;
      if (i >= 0 && rows[i]) {
        rows[i].el.setAttribute("aria-selected", "true");
        input.setAttribute("aria-activedescendant", rows[i].el.id);
        if (scroll !== false) rows[i].el.scrollIntoView({ block: "nearest" });
      } else {
        input.removeAttribute("aria-activedescendant");
      }
    }

    function syncLevel() {
      if (crumb) {
        crumb.hidden = !levels.length;
        crumb.textContent = levels.map(l => l.item.name).join(" › ");
      }
      const top = levels[levels.length - 1];
      input.placeholder = top ? (top.item.placeholder || `${top.item.name} 안에서 검색`) : baseHolder;
    }
    function enter(item) { levels.push({ item, items: item.children }); input.value = ""; syncLevel(); render(); }
    function back() { levels.pop(); input.value = ""; syncLevel(); render(); }

    function run(item) {
      if (item.children && item.children.length) { enter(item); return; }
      root.dispatchEvent(new CustomEvent("ui-command:run", { bubbles: true, detail: { id: item.id, item } }));
      close();
    }

    function onKey(e) {
      if (e.isComposing) return;
      const n = rows.length;
      if (e.key === "ArrowDown") { e.preventDefault(); if (n) setActive((active + 1) % n); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (n) setActive((active - 1 + n) % n); }
      else if (e.key === "Enter") { e.preventDefault(); if (rows[active]) run(rows[active].item); }
      else if (e.key === "Backspace" && input.value === "" && levels.length) { e.preventDefault(); back(); }
    }
    function onDocKey(e) {
      if (e.key === "Escape" && openOne === api) { e.preventDefault(); e.stopPropagation(); close(); }
    }
    function onListClick(e) {
      const t = e.target.closest && e.target.closest(".ui-command-palette__item");
      for (let i = 0; t && i < rows.length; i++) if (rows[i].el === t) { run(rows[i].item); return; }
    }
    function onListMove(e) {
      const t = e.target.closest && e.target.closest(".ui-command-palette__item");
      for (let i = 0; t && i < rows.length; i++) if (rows[i].el === t) { if (i !== active) setActive(i, false); return; }
    }
    function onRootClick(e) { if (e.target === root) close(); }
    function onInput() { render(); }

    function open() {
      if (isOpen) return;
      if (openOne && openOne !== api) openOne.close();
      isOpen = true; openOne = api;
      opener = document.activeElement;
      levels = []; input.value = ""; syncLevel(); render();
      root.removeAttribute("data-state");
      root.hidden = false;
      input.setAttribute("aria-expanded", "true");
      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      release = Armatura.focus.trap(panel);
      document.addEventListener("keydown", onDocKey, true);
      input.focus();
      root.dispatchEvent(new CustomEvent("ui-command:open", { bubbles: true }));
    }
    function close() {
      if (!isOpen) return;
      isOpen = false;
      if (openOne === api) openOne = null;
      if (release) release();
      release = null;
      input.setAttribute("aria-expanded", "false");
      document.removeEventListener("keydown", onDocKey, true);
      Armatura.motion.leave(root, () => {
        if (isOpen) return;
        root.hidden = true;
        document.body.style.overflow = prevOverflow;
        if (opener && opener.focus && document.contains(opener)) opener.focus();
        root.dispatchEvent(new CustomEvent("ui-command:close", { bubbles: true }));
      });
    }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    list.addEventListener("mousedown", e => { e.preventDefault(); });
    list.addEventListener("click", onListClick);
    list.addEventListener("pointermove", onListMove);
    root.addEventListener("click", onRootClick);

    const api = {
      open, close, toggle() { isOpen ? close() : open(); },
      isOpen() { return isOpen; },
      setItems(next) { items = Array.isArray(next) ? next : []; if (isOpen) render(); }
    };
    inst.set(root, api);
    all.push(root);
    return function cleanup() {
      document.removeEventListener("keydown", onDocKey, true);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      root.removeEventListener("click", onRootClick);
      all.splice(all.indexOf(root), 1);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    const t = Armatura.byId(idOrEl);
    if (t && !inst.get(t)) Armatura.init(t.parentNode || document);
    return t && inst.get(t);
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-ui-open]");
    if (!btn) return;
    const t = Armatura.byId(btn.getAttribute("data-ui-open"));
    if (t && /(^|\s)command-palette(\s|$)/.test(t.getAttribute("data-ui") || "")) { e.preventDefault(); const a = get(t); if (a) a.open(); }
  });
  document.addEventListener("keydown", e => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.isComposing || String(e.key).toLowerCase() !== "k") return;
    let target = null;
    for (let i = 0; i < all.length; i++) {
      if (all[i].getAttribute("data-shortcut") !== "off") { target = inst.get(all[i]); break; }
    }
    if (!target) return;
    e.preventDefault();
    target.toggle();
  });

  Armatura.register("command-palette", setup);
  Armatura.commandPalette = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); },
    toggle(idOrEl) { const a = get(idOrEl); if (a) a.toggle(); },
    setItems(idOrEl, items) { const a = get(idOrEl); if (a) a.setItems(items); }
  };
})();
