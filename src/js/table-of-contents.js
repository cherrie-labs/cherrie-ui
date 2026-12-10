/* TableOfContents — 쪽 안 목차.
   마크업: <nav class="cherrie-toc" data-cherrie="toc" aria-label="이 쪽 목차"><p class="cherrie-toc__title">이 쪽 목차</p>
             <ol class="cherrie-toc__list"><li><a class="cherrie-toc__link" href="#절-id">절 이름</a></li></ol></nav>
   링크의 #id 가 가리키는 절을 보고, 화면 위쪽 기준선을 지난 마지막 절의 링크에 aria-current="location" 을 단다.
   data-fold="1200" 이면 화면 폭이 그 값보다 좁을 때 접힌다(data-folded). cherrie-toc--fold 는 늘 접힌다.
   읽는 쪽 틀의 옆 칸(.cherrie-page__aside) 안에 있으면 쪽 틀이 정한 대로 접힌다: 쪽 안쪽 폭이 896px 미만이면 옆 칸의 --_folded 가 1 이다(page.css).
   기준선은 data-offset(px), 없으면 스크롤 상자의 scroll-padding-top + 8px 에 절 제목의 scroll-margin-top 을 더한 선이다.
   목차 링크로 간 제목은 scroll-padding-top + scroll-margin-top 자리에 멈추므로, 더하지 않으면 방금 간 절이 아직 지나지 않은 절로 읽힌다.
   스크롤 상자는 data-scroll-target(id), 없으면 감싸는 앱 틀 본문(.cherrie-app-shell__main), 그것도 없으면 창.
   창이 스크롤하는 앱 틀(cherrie-app-shell--window) 안에서는 창이다.
   목차 링크 이름의 낙타 표기 경계(소문자 → 대문자)에 <wbr> 을 넣어, 긴 함수 이름이 낱말 경계에서 꺾인다. */
(() => {
  let uid = 0;
  const inst = new WeakMap();

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
  /* 낙타 표기 경계(소문자·숫자 → 대문자)에 줄을 꺾을 자리(<wbr>)를 둔다. 240px 칸에서 긴 함수 이름이 낱말 중간이 아니라 낱말 경계에서 꺾인다 */
  const CAMEL = /([a-z0-9])(?=[A-Z])/g;
  function breakable(s) { return esc(s).replace(CAMEL, "$1<wbr>"); }
  /* 마크업에 적어 둔 링크도 글자만 있으면 같은 자리를 넣는다 */
  function breakLinks(nav) {
    nav.querySelectorAll(".cherrie-toc__link").forEach(a => {
      if (a.children.length || !CAMEL.test(a.textContent)) return;
      CAMEL.lastIndex = 0;
      a.innerHTML = breakable(a.textContent);
    });
    CAMEL.lastIndex = 0;
  }

  /* items: [{ id, label, level }] — level 2 는 첫 단계, 3 은 바로 앞 2 아래의 하위 목록 */
  function listHtml(items) {
    let html = "", open = false;
    items.forEach((it, i) => {
      const link = `<a class="cherrie-toc__link" href="#${encodeURIComponent(it.id)}">${breakable(it.label)}</a>`;
      const sub = (it.level || 2) > 2 && i > 0;
      if (sub && !open) { html = html.replace(/<\/li>$/, ""); html += `<ol class="cherrie-toc__list">`; open = true; }
      if (!sub && open) { html += "</ol></li>"; open = false; }
      html += `<li>${link}</li>`;
    });
    if (open) html += "</ol></li>";
    return html;
  }

  function setup(nav) {
    let list = nav.querySelector(":scope > .cherrie-toc__list");
    if (!list) { list = document.createElement("ol"); list.className = "cherrie-toc__list"; nav.appendChild(list); }
    if (!list.id) list.id = `cherrie-toc-${++uid}`;
    if (!nav.hasAttribute("aria-label") && !nav.hasAttribute("aria-labelledby")) nav.setAttribute("aria-label", "이 쪽 목차");
    const titleEl = nav.querySelector(":scope > .cherrie-toc__title");
    const name = (titleEl && titleEl.textContent.trim()) || nav.getAttribute("aria-label") || "이 쪽 목차";

    /* 접힌 모양의 단추. 마크업에 없으면 만든다 */
    let toggle = nav.querySelector(":scope > .cherrie-toc__toggle");
    if (!toggle) {
      toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "cherrie-toc__toggle";
      const l = document.createElement("span"); l.className = "cherrie-toc__toggle-label"; l.textContent = name;
      const c = document.createElement("span"); c.className = "cherrie-toc__toggle-current";
      toggle.appendChild(l); toggle.appendChild(c);
      const caret = Cherrie.icon && Cherrie.icon("caret-down");
      if (caret) toggle.appendChild(caret);
      nav.insertBefore(toggle, list);
    }
    toggle.setAttribute("aria-controls", list.id);
    // 펼침 상태는 nav 의 data-open 이 기억한다. 떼었다 다시 붙은 목차도 펼친 채로 이어진다
    toggle.setAttribute("aria-expanded", nav.hasAttribute("data-open") ? "true" : "false");
    const currentLabel = toggle.querySelector(".cherrie-toc__toggle-current");

    const foldAt = parseFloat(nav.getAttribute("data-fold"));
    const mq = foldAt > 0 && window.matchMedia ? window.matchMedia(`(max-width: ${foldAt - 0.02}px)`) : null;
    /* 읽는 쪽 틀의 옆 칸: 접힘은 CSS 컨테이너 쿼리가 정하고, 스크립트는 쪽 틀의 폭이 바뀔 때 그 값을 읽는다 */
    const aside = nav.closest(".cherrie-page__aside");
    const page = aside && aside.closest(".cherrie-page");
    function pageFolded() { return !!aside && getComputedStyle(aside).getPropertyValue("--_folded").trim() === "1"; }
    function folded() { return nav.classList.contains("cherrie-toc--fold") || !!(mq && mq.matches) || pageFolded(); }
    function setOpen(open) {
      nav.toggleAttribute("data-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }
    function applyFold() {
      const f = folded();
      nav.toggleAttribute("data-folded", f);
      if (!f) setOpen(false);
    }

    const scrollTarget = nav.getAttribute("data-scroll-target");
    const scroller = scrollTarget ? document.getElementById(scrollTarget) : nav.closest(".cherrie-app-shell:not(.cherrie-app-shell--window) .cherrie-app-shell__main");
    let links = [], targets = [], margins = [], current = null, frame = 0;

    function collect() {
      breakLinks(nav);
      links = Array.prototype.slice.call(nav.querySelectorAll(".cherrie-toc__link"));
      targets = links.map(a => {
        const h = a.getAttribute("href") || "";
        if (h.charAt(0) !== "#") return null;
        try { return document.getElementById(decodeURIComponent(h.slice(1))); } catch (e) { return null; }
      });
      /* 제목마다 scroll-margin-top(cherrie-prose 제목은 24px). data-offset 을 적은 목차는 그 값을 그대로 기준선으로 쓴다 */
      const fixed = !isNaN(parseFloat(nav.getAttribute("data-offset")));
      margins = targets.map(t => {
        if (!t || fixed) return 0;
        const m = parseFloat(getComputedStyle(t).scrollMarginTop);
        return isNaN(m) ? 0 : m;
      });
    }
    function offset() {
      const o = parseFloat(nav.getAttribute("data-offset"));
      if (!isNaN(o)) return o;
      const pad = parseFloat(getComputedStyle(scroller || document.documentElement).scrollPaddingTop);
      return (isNaN(pad) ? 0 : pad) + 8;
    }
    function setCurrent(link) {
      if (link === current) return;
      if (current) current.removeAttribute("aria-current");
      current = link;
      if (link) link.setAttribute("aria-current", "location");
      if (currentLabel) currentLabel.textContent = link ? link.textContent : "";
      /* 목차가 스스로 스크롤하는 상자면 지금 링크가 보이게 목차만 움직인다(창은 움직이지 않는다) */
      if (link && nav.scrollHeight > nav.clientHeight + 1 && !nav.hasAttribute("data-folded")) {
        const n = nav.getBoundingClientRect(), r = link.getBoundingClientRect();
        if (r.top < n.top) nav.scrollTop -= n.top - r.top + 8;
        else if (r.bottom > n.bottom) nav.scrollTop += r.bottom - n.bottom + 8;
      }
      nav.dispatchEvent(new CustomEvent("cherrie-toc:change", { bubbles: true, detail: { link, id: link ? link.hash.slice(1) : null } }));
    }
    function update() {
      frame = 0;
      if (!links.length) return;
      const top = scroller ? scroller.getBoundingClientRect().top : 0;
      const view = scroller ? scroller.clientHeight : window.innerHeight;
      const line = top + offset();
      const el = scroller || document.documentElement;
      const scrolled = scroller ? scroller.scrollTop : window.scrollY;
      const atEnd = scrolled > 0 && scrolled + view >= el.scrollHeight - 2;
      let pick = -1;
      targets.forEach((t, i) => {
        if (!t) return;
        const y = t.getBoundingClientRect().top;
        /* 끝까지 내려왔으면 화면 안에 들어온 마지막 절, 아니면 기준선을 지난 마지막 절 */
        if (atEnd ? y < top + view : y <= line + margins[i] + 1) pick = i;
      });
      if (pick < 0) pick = targets.findIndex(Boolean);
      setCurrent(pick >= 0 ? links[pick] : null);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(update); }

    function onClick(e) {
      if (e.target.closest(".cherrie-toc__toggle")) { setOpen(!nav.hasAttribute("data-open")); return; }
      const link = e.target.closest(".cherrie-toc__link");
      if (!link || !nav.contains(link)) return;
      if (nav.hasAttribute("data-folded")) setOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape" && nav.hasAttribute("data-open")) { setOpen(false); toggle.focus(); }
    }

    collect();
    applyFold();
    update();
    const src = scroller || window;
    src.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    nav.addEventListener("click", onClick);
    nav.addEventListener("keydown", onKey);
    if (mq) (mq.addEventListener ? mq.addEventListener("change", applyFold) : mq.addListener(applyFold));
    let ro = null, lastFold = folded();
    if (page && window.ResizeObserver) {
      ro = new ResizeObserver(() => { const f = folded(); if (f !== lastFold) { lastFold = f; applyFold(); } });
      ro.observe(page);
      /* 쪽 폭이 그대로여도 옆 칸이 접힐 수 있다(예시 틀 「넓게」). 접히면 옆 칸 폭이 바뀐다 */
      ro.observe(aside);
    }

    const api = {
      refresh() { current = null; collect(); applyFold(); update(); },
      build(items) { list.innerHTML = listHtml(items || []); api.refresh(); },
      open() { if (nav.hasAttribute("data-folded")) setOpen(true); },
      close() { setOpen(false); }
    };
    inst.set(nav, api);
    return function cleanup() {
      src.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      nav.removeEventListener("click", onClick);
      nav.removeEventListener("keydown", onKey);
      if (mq && mq.removeEventListener) mq.removeEventListener("change", applyFold);
      if (ro) ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
      inst.delete(nav);
    };
  }

  function get(idOrEl) {
    const t = Cherrie.byId(idOrEl);
    if (t && !inst.get(t)) Cherrie.init(t.parentNode || document);
    return t && inst.get(t);
  }

  Cherrie.register("toc", setup);
  Cherrie.toc = {
    /* 목록을 items([{ id, label, level }])로 다시 그린다 */
    build(idOrEl, items) { const a = get(idOrEl); if (a) a.build(items); },
    /* root 안의 제목(기본 h2[id]·h3[id])으로 목록을 만든다. 만든 항목 수를 돌려준다 */
    fromHeadings(idOrEl, root, selector) {
      const scope = Cherrie.byId(root) || document;
      /* 제목 안의 고리 링크(Markdown 의 cherrie-prose__anchor, 숨긴 링크) 글자는 이름에서 뺀다 */
      function label(h) {
        if (h.hasAttribute("data-toc-label")) return h.getAttribute("data-toc-label").trim();
        const c = h.cloneNode(true);
        c.querySelectorAll(".cherrie-prose__anchor, [aria-hidden=\"true\"]").forEach(n => { n.remove(); });
        return c.textContent.replace(/\s+/g, " ").trim();
      }
      const items = Array.prototype.map.call(scope.querySelectorAll(selector || "h2[id], h3[id]"), h => ({
        id: h.id, label: label(h), level: Number(h.tagName.charAt(1)) || 2
      })).filter(it => it.label);
      Cherrie.toc.build(idOrEl, items);
      return items.length;
    },
    refresh(idOrEl) { const a = get(idOrEl); if (a) a.refresh(); },
    open(idOrEl) { const a = get(idOrEl); if (a) a.open(); },
    close(idOrEl) { const a = get(idOrEl); if (a) a.close(); }
  };
})();
