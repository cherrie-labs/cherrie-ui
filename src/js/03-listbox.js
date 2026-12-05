/* Listbox — Combobox·MultiSelect·TagInput 이 같이 쓰는 목록 상자.
   입력 칸(role=combobox)에 붙는 role=listbox 하나를 만들고, 옵션 그리기·활성 항목·키보드·열고 닫기를 맡는다.
   Armatura.listbox.create({ input, anchor, multiple, onSelect, onOpen }) → 컨트롤러. */
(() => {
  let uid = 0;

  function norm(s) { return String(s == null ? "" : s).toLowerCase(); }

  /* <select> 의 option·optgroup 을 옵션 배열로 바꾼다. 옵션 속성: data-icon · data-meta, optgroup 의 label 이 묶음 이름이다. */
  function parseSource(src) {
    const out = [];
    if (!src) return out;
    Array.prototype.forEach.call(src.querySelectorAll("option"), o => {
      const g = o.parentNode && o.parentNode.tagName === "OPTGROUP" ? o.parentNode.label : "";
      out.push({
        value: o.value, label: o.textContent.trim(), icon: o.getAttribute("data-icon") || "",
        meta: o.getAttribute("data-meta") || "", group: g || "", disabled: o.disabled, selected: o.hasAttribute("selected")
      });
    });
    return out;
  }

  /* 포함 검색(대소문자 무시). 한글 초성 검색은 하지 않는다. */
  function filter(options, q) {
    q = norm(q).trim();
    if (!q) return options.slice();
    return options.filter(o => norm(o.label).includes(q));
  }

  /* 일치한 부분을 굵게. 글자는 텍스트 노드로 넣어 마크업이 끼어들지 못한다. */
  function highlight(parent, text, q) {
    q = norm(q).trim();
    const i = q ? norm(text).indexOf(q) : -1;
    if (i < 0) { parent.textContent = text; return; }
    parent.textContent = "";
    parent.appendChild(document.createTextNode(text.slice(0, i)));
    const b = document.createElement("b");
    b.className = "ui-listbox__hit";
    b.textContent = text.slice(i, i + q.length);
    parent.appendChild(b);
    parent.appendChild(document.createTextNode(text.slice(i + q.length)));
  }

  function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }

  function create(cfg) {
    const input = cfg.input, anchor = cfg.anchor;
    const id = cfg.id || `ui-lb-${++uid}`;
    const list = el("div", "ui-listbox");
    list.id = id;
    list.setAttribute("role", "listbox");
    list.hidden = true;
    if (cfg.multiple) list.setAttribute("aria-multiselectable", "true");
    if (cfg.label) list.setAttribute("aria-label", cfg.label);
    anchor.appendChild(list);
    const live = el("div", "ui-sr-only");
    live.setAttribute("role", "status");
    live.setAttribute("aria-live", "polite");
    anchor.appendChild(live);

    input.setAttribute("aria-controls", id);
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-haspopup", "listbox");

    let rows = [];       // 고를 수 있는 항목: { el, opt, create }
    let active = -1;
    let selected = {};   // String(value) → true
    let isOpen = false;
    let seq = 0;

    function announce(msg) { live.textContent = ""; live.textContent = msg; }

    function isSel(v) { return selected[String(v)] === true; }

    function optionEl(o, ctx, isCreate) {
      const n = el("div", "ui-listbox__option");
      n.id = `${id}-o${seq++}`;
      n.setAttribute("role", "option");
      if (isCreate) {
        n.setAttribute("data-create", "");
        n.setAttribute("aria-selected", "false");
        const ic = el("span", "ui-listbox__icon ui-listbox__icon--create");
        ic.appendChild(Armatura.icon("plus", { weight: "bold" }));
        n.appendChild(ic);
        const t = el("span", "ui-listbox__label");
        t.appendChild(document.createTextNode("“"));
        const b = el("b", "ui-listbox__hit");
        b.textContent = o.label;
        t.appendChild(b);
        t.appendChild(document.createTextNode("” 새로 만들기"));
        n.appendChild(t);
        return n;
      }
      n.setAttribute("aria-selected", isSel(o.value) ? "true" : "false");
      if (o.disabled) n.setAttribute("aria-disabled", "true");
      if (o.icon) {
        const ico = el("span", "ui-listbox__icon");
        const svg = Armatura.icon(o.icon);
        if (svg) ico.appendChild(svg);
        n.appendChild(ico);
      }
      const lab = el("span", "ui-listbox__label");
      highlight(lab, o.label, ctx.query);
      n.appendChild(lab);
      if (o.meta) { const m = el("span", "ui-listbox__meta"); m.textContent = o.meta; n.appendChild(m); }
      const ck = el("span", "ui-listbox__check");
      ck.setAttribute("aria-hidden", "true");
      ck.appendChild(Armatura.icon("check", { weight: "bold" }));
      n.appendChild(ck);
      return n;
    }

    function statusRow(text, spinner) {
      const s = el("div", "ui-listbox__status");
      s.setAttribute("role", "presentation");
      if (spinner) { const sp = el("span", "ui-spinner"); sp.setAttribute("aria-hidden", "true"); s.appendChild(sp); }
      s.appendChild(document.createTextNode(text));
      return s;
    }

    /* items: [{value,label,icon,meta,group,disabled}]
       ctx: { query, loading, create: "새 항목 글자"(있으면 만들기 행), emptyText, loadingText } */
    function render(items, ctx) {
      ctx ??= {};
      list.textContent = "";
      rows = [];
      active = -1;
      input.removeAttribute("aria-activedescendant");
      list.removeAttribute("aria-busy");
      if (ctx.loading) {
        list.setAttribute("aria-busy", "true");
        list.appendChild(statusRow(ctx.loadingText || "검색하는 중", true));
        announce(ctx.loadingText || "검색하는 중");
        place();
        return;
      }
      const order = [], byGroup = new Map();
      items.forEach(o => {
        const g = o.group || "";
        if (!byGroup.has(g)) { byGroup.set(g, []); order.push(g); }
        byGroup.get(g).push(o);
      });
      order.forEach(g => {
        let host = list;
        if (g) {
          host = el("div", "ui-listbox__groupbox");
          host.setAttribute("role", "group");
          const gh = el("div", "ui-listbox__group");
          gh.id = `${id}-g${seq++}`;
          gh.setAttribute("role", "presentation");
          gh.textContent = g;
          host.setAttribute("aria-labelledby", gh.id);
          host.appendChild(gh);
          list.appendChild(host);
        }
        byGroup.get(g).forEach(o => {
          const n = optionEl(o, ctx, false);
          host.appendChild(n);
          if (!o.disabled) rows.push({ el: n, opt: o, create: false });
        });
      });
      if (ctx.create) {
        if (items.length) { const sep = el("div", "ui-listbox__sep"); sep.setAttribute("role", "presentation"); list.appendChild(sep); }
        const co = { value: ctx.create, label: ctx.create, created: true };
        const cn = optionEl(co, ctx, true);
        list.appendChild(cn);
        rows.push({ el: cn, opt: co, create: true });
      }
      if (!items.length && !ctx.create) {
        list.appendChild(statusRow(ctx.emptyText || "결과가 없습니다"));
        announce(ctx.emptyText || "결과가 없습니다");
      } else {
        announce(`${items.length}개 결과`);
      }
      place();
    }

    function setActive(i, scroll) {
      if (active >= 0 && rows[active]) rows[active].el.removeAttribute("data-active");
      active = i;
      if (i < 0 || !rows[i]) { active = -1; input.removeAttribute("aria-activedescendant"); return; }
      const n = rows[i].el;
      n.setAttribute("data-active", "");
      input.setAttribute("aria-activedescendant", n.id);
      if (scroll !== false) {
        const top = n.offsetTop, bottom = top + n.offsetHeight;
        if (top < list.scrollTop) list.scrollTop = top - 4;
        else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 4;
      }
    }

    function firstSelectedIndex() {
      for (let i = 0; i < rows.length; i++) if (!rows[i].create && isSel(rows[i].opt.value)) return i;
      return -1;
    }

    function place() {
      list.removeAttribute("data-placement");
      if (list.hidden) return;
      const r = anchor.getBoundingClientRect();
      const below = window.innerHeight - r.bottom;
      const h = Math.min(list.scrollHeight, 280) + 8;
      if (below < h && r.top > below) list.setAttribute("data-placement", "top");
    }

    function open() {
      if (isOpen) return;
      isOpen = true;
      if (cfg.onOpen) cfg.onOpen();
      list.removeAttribute("data-state");
      list.hidden = false;
      place();
      input.setAttribute("aria-expanded", "true");
    }

    function close() {
      if (!isOpen) return;
      isOpen = false;
      input.setAttribute("aria-expanded", "false");
      setActive(-1);
      Armatura.motion.leave(list, () => { if (!isOpen) list.hidden = true; });
    }

    function move(delta) {
      if (!rows.length) return;
      let next;
      if (active < 0) next = delta > 0 ? 0 : rows.length - 1;
      else next = (active + delta + rows.length) % rows.length;
      setActive(next);
    }

    function choose(i) {
      const row = rows[i];
      if (!row) return;
      cfg.onSelect && cfg.onSelect(row.opt, { create: row.create });
    }

    /* 키보드. 처리했으면 true. */
    function keydown(e) {
      const k = e.key;
      if (e.isComposing) return false;
      if (k === "ArrowDown" || k === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) {
          open();
          const s = firstSelectedIndex();
          if (k === "ArrowDown") setActive(s >= 0 ? s : 0);
          else setActive(rows.length - 1);
        } else move(k === "ArrowDown" ? 1 : -1);
        return true;
      }
      if (k === "Enter" && isOpen && active >= 0) { e.preventDefault(); choose(active); return true; }
      if (k === "Escape" && isOpen) { e.preventDefault(); e.stopPropagation(); close(); return true; }
      if ((k === "Home" || k === "End") && isOpen && active >= 0) {
        e.preventDefault();
        setActive(k === "Home" ? 0 : rows.length - 1);
        return true;
      }
      if (k === "Tab" && isOpen) close();
      return false;
    }

    function onListDown(e) { e.preventDefault(); }
    function onListClick(e) {
      const n = e.target.closest ? e.target.closest(".ui-listbox__option") : null;
      if (!n || !list.contains(n) || n.getAttribute("aria-disabled") === "true") return;
      for (let i = 0; i < rows.length; i++) if (rows[i].el === n) { choose(i); return; }
    }
    function onListMove(e) {
      const n = e.target.closest ? e.target.closest(".ui-listbox__option") : null;
      if (!n) return;
      for (let i = 0; i < rows.length; i++) if (rows[i].el === n) { if (i !== active) setActive(i, false); return; }
    }
    list.addEventListener("mousedown", onListDown);
    list.addEventListener("click", onListClick);
    list.addEventListener("mousemove", onListMove);

    return {
      element: list,
      render,
      open,
      close,
      isOpen() { return isOpen; },
      keydown,
      move,
      setActive,
      hasActive() { return active >= 0; },
      activeIndex() { return active; },
      rowCount() { return rows.length; },
      place,
      announce,
      setSelected(values) {
        selected = {};
        values.forEach(v => { selected[String(v)] = true; });
        rows.forEach(r => { if (!r.create) r.el.setAttribute("aria-selected", isSel(r.opt.value) ? "true" : "false"); });
      },
      destroy() {
        list.removeEventListener("mousedown", onListDown);
        list.removeEventListener("click", onListClick);
        list.removeEventListener("mousemove", onListMove);
        list.remove();
        live.remove();
      }
    };
  }

  Armatura.listbox = { create, parseSource, filter, highlight };
})();
