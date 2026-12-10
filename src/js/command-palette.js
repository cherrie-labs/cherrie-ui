/* CommandPalette — ⌘K / Ctrl+K 로 여는 검색 대화상자.
   마크업: <dialog class="cherrie-command-palette" id="id" data-cherrie="command-palette" aria-label="명령 팔레트">
             <div class="cherrie-command-palette__panel"> 검색 칸(__search > input.__input) · 목록(div.__list) · 빈 상태(__empty) · 바닥 줄(__foot) </div></dialog>
   <dialog> 의 showModal() 로 열린다. 바깥 비활성·포커스 가두기·연 요소로 복귀는 브라우저가 한다.
   여는 단추 data-cherrie-open="id". 항목은 Cherrie.commandPalette.setItems(el, items) 로 준다. 실행하면 cherrie-command-palette:run 이 오른다. */
(() => {
  const inst = new WeakMap();   // overlay -> api
  const all = [];               // 등록된 팔레트(단축키 대상)
  let counter = 0;
  let openOne = null;         // 지금 열린 팔레트 api

  function lc(s) { return String(s == null ? "" : s).toLowerCase(); }
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(name, cls) {
    return name && Cherrie.icon ? Cherrie.icon(name, { className: cls }) : null;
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
    parent.appendChild(el("mark", "cherrie-command-palette__mark", text.slice(i, i + q.length)));
    parent.appendChild(document.createTextNode(text.slice(i + q.length)));
  }

  /* 마지막 글자가 받침으로 끝나면 first(과), 아니면 second(와). 한글이 아니면 second */
  function josa(word, first, second) {
    const w = String(word).replace(/[\s」』"')\]]+$/, "");
    const c = w.charCodeAt(w.length - 1);
    return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0 ? first : second;
  }

  function setup(root) {
    const panel = root.querySelector(".cherrie-command-palette__panel");
    const input = root.querySelector(".cherrie-command-palette__input");
    const list = root.querySelector(".cherrie-command-palette__list");
    if (root.tagName !== "DIALOG" || !panel || !input || !list) return null;
    const uid = `cherrie-cp${++counter}`;
    const emptyEl = root.querySelector(".cherrie-command-palette__empty");
    const crumb = root.querySelector(".cherrie-command-palette__crumb");
    let status = root.querySelector(".cherrie-command-palette__status");
    if (!status) { status = el("div", "cherrie-command-palette__status"); status.setAttribute("role", "status"); panel.appendChild(status); }
    const baseHolder = input.getAttribute("placeholder") || "";
    let emptySpoken = "", items = [], levels = [], rows = [], active = -1, isOpen = false;

    if (!root.hasAttribute("aria-label") && !root.hasAttribute("aria-labelledby")) root.setAttribute("aria-label", "명령 팔레트");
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
        const wrap = el("div", "cherrie-command-palette__group");
        wrap.setAttribute("role", "group");
        if (g.label) {
          const h = el("div", "cherrie-command-palette__group-label", g.label);
          h.id = `${uid}-g${gi}`;
          h.setAttribute("role", "presentation");
          wrap.setAttribute("aria-labelledby", h.id);
          wrap.appendChild(h);
        }
        g.list.forEach(it => {
          const row = el("div", "cherrie-command-palette__item");
          row.id = `${uid}-o${rows.length}`;
          row.setAttribute("role", "option");
          row.setAttribute("aria-selected", "false");
          const ic = icon(it.icon, "cherrie-command-palette__icon");
          if (ic) row.appendChild(ic);
          const text = el("span", "cherrie-command-palette__text");
          const nm = el("span", "cherrie-command-palette__name");
          marked(nm, String(it.name), q);
          text.appendChild(nm);
          if (it.hint) text.appendChild(el("span", "cherrie-command-palette__hint", it.hint));
          row.appendChild(text);
          if (it.kbd) {
            const keys = el("span", "cherrie-command-palette__keys");
            (Array.isArray(it.kbd) ? it.kbd : String(it.kbd).split(" ")).forEach(k => { keys.appendChild(el("kbd", "cherrie-kbd", k)); });
            row.appendChild(keys);
          }
          if (it.children && it.children.length) {
            const nx = icon("caret-right", "cherrie-command-palette__next");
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
       마크업에 .cherrie-command-palette__empty-actions 를 두면 그 안의 단추가 제목·설명 아래에 보인다 */
    function fillEmpty(q) {
      const slot = emptyEl.querySelector(".cherrie-command-palette__empty-actions");
      const tTitle = root.getAttribute("data-empty-title");
      const tText = root.getAttribute("data-empty-text");
      const title = tTitle != null ? tTitle.split("{q}").join(q)
        : q ? `「${q}」${josa(q, "과", "와")} 맞는 결과가 없습니다` : "맞는 결과가 없습니다";
      const text = tText != null ? tText.split("{q}").join(q) : "검색어를 바꿔 보세요.";
      Array.prototype.slice.call(emptyEl.children).forEach(c => { if (c !== slot) emptyEl.removeChild(c); });
      emptyEl.classList.add("cherrie-empty");
      const t = el("p", "cherrie-empty__title", title);
      t.setAttribute("data-cp-empty", "");
      emptyEl.insertBefore(t, slot || null);
      if (text) { const d = el("p", "cherrie-empty__text", text); d.setAttribute("data-cp-empty", ""); emptyEl.insertBefore(d, slot || null); }
      if (slot) slot.classList.add("cherrie-empty__actions");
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
      root.dispatchEvent(new CustomEvent("cherrie-command-palette:run", { bubbles: true, detail: { id: item.id, item } }));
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
    function onListClick(e) {
      const t = e.target.closest && e.target.closest(".cherrie-command-palette__item");
      for (let i = 0; t && i < rows.length; i++) if (rows[i].el === t) { run(rows[i].item); return; }
    }
    function onListMove(e) {
      const t = e.target.closest && e.target.closest(".cherrie-command-palette__item");
      for (let i = 0; t && i < rows.length; i++) if (rows[i].el === t) { if (i !== active) setActive(i, false); return; }
    }
    function onInput() { render(); }

    function open() {
      if (isOpen) return;
      if (openOne && openOne !== api) openOne.close();
      isOpen = true; openOne = api;
      levels = []; input.value = ""; syncLevel(); render();
      Cherrie.modal.open(root);
      input.setAttribute("aria-expanded", "true");
      input.focus();
      root.dispatchEvent(new CustomEvent("cherrie-command-palette:open", { bubbles: true }));
    }
    function close() {
      if (!isOpen) return;
      Cherrie.modal.close(root);
    }
    /* 닫힘의 끝. Esc 를 거푸 눌러 움직임 없이 바로 닫혀도 여기로 온다 */
    function onClose() {
      isOpen = false;
      if (openOne === api) openOne = null;
      input.setAttribute("aria-expanded", "false");
      root.dispatchEvent(new CustomEvent("cherrie-command-palette:close", { bubbles: true }));
    }

    input.addEventListener("input", onInput);
    input.addEventListener("keydown", onKey);
    list.addEventListener("mousedown", e => { e.preventDefault(); });
    list.addEventListener("click", onListClick);
    list.addEventListener("pointermove", onListMove);
    root.addEventListener("close", onClose);
    const unbind = Cherrie.modal.bind(root, close);

    const api = {
      open, close, toggle() { isOpen ? close() : open(); },
      isOpen() { return isOpen; },
      setItems(next) { items = Array.isArray(next) ? next : []; if (isOpen) render(); }
    };
    inst.set(root, api);
    all.push(root);
    return function cleanup() {
      unbind();
      root.removeEventListener("close", onClose);
      input.removeEventListener("input", onInput);
      input.removeEventListener("keydown", onKey);
      all.splice(all.indexOf(root), 1);
      inst.delete(root);
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest && e.target.closest("[data-cherrie-open]");
    if (!btn) return;
    const t = Cherrie.byId(btn.getAttribute("data-cherrie-open"));
    if (t && /(^|\s)command-palette(\s|$)/.test(t.getAttribute("data-cherrie") || "")) { e.preventDefault(); const a = get(t); if (a) a.open(); }
  });
  function shortcutTarget() {
    for (let i = 0; i < all.length; i++) {
      if (all[i].getAttribute("data-shortcut") !== "off") return inst.get(all[i]);
    }
    return null;
  }
  document.addEventListener("keydown", e => {
    if (!(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey || e.isComposing || String(e.key).toLowerCase() !== "k") return;
    const target = shortcutTarget();
    if (!target) return;
    e.preventDefault();
    target.toggle();
  });
  /* 초점이 쪽 안 iframe(미리보기 문서) 안에 있으면 키가 이 문서까지 오지 않는다.
     그 문서의 components/standalone.js 가 ⌘K 를 armatura:shortcut 메시지로 넘겨 주면 같은 일을 한다. 이 문서 안 iframe 이 보낸 것만 받는다 */
  window.addEventListener("message", e => {
    if (!e.data || e.data.type !== "armatura:shortcut" || e.data.key !== "k") return;
    if (!Array.prototype.some.call(document.querySelectorAll("iframe"), f => f.contentWindow === e.source)) return;
    const target = shortcutTarget();
    if (target) target.toggle();
  });
  Cherrie.register("command-palette", setup);
  Cherrie.commandPalette = {
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); },
    toggle(idOrEl) { const a = get(idOrEl); if (a) a.toggle(); },
    setItems(idOrEl, items) { const a = get(idOrEl); if (a) a.setItems(items); }
  };
})();
