/* 모든 쪽이 함께 쓰는 쪽 틀과 조각.
   쪽 틀: 위 막대(TopNav: 이름 · ⌘K 검색 · 테마 · 샘플 모음), 왼쪽 탐색(SidebarNav), 본문, 오른쪽 쪽 안 목차(TableOfContents),
          쪽 끝 이전·다음, 좁은 폭 전체 화면 메뉴(MobileNav, 왼쪽 탐색과 같은 나무), 검색 대화상자(CommandPalette).
   조각: 시나리오, 데이터 불러오기(불러오는 중·오류·다시 시도), 글자 꼴(esc·inline·code), 빈 상태.
   값은 build.py 가 만든 window.SystemData 에서만 가져온다. 탐색 나무·검색 색인도 data.js 의 nav·search 다.

   새 쪽의 뼈대(이 순서로 둔다 — 틀은 이 파일이 bundle.js 보다 먼저 그려, Armatura 가 처음 훑을 때 완성된 마크업을 본다):
     <body class="ui-root" data-page="<nav 의 key>">
     <a class="ui-app-shell__skip" href="#main">본문으로 건너뛰기</a>
     <div data-shell="top"></div>
     <div class="app-frame" data-shell="frame"><main id="main" class="app-main" tabindex="-1"><div id="view">…불러오는 중…</div></main></div>
     <script src="assets/data.js"></script><script src="assets/app.js"></script><script src="../../../components/bundle.js"></script>
     <script>SystemApp.boot((data, view) => { view.innerHTML = …; });</script>
   boot 이 render 를 부른 뒤 본문의 h2[id] 로 목차를 만든다(body[data-toc-levels="3"] 이면 h3[id] 까지). 본문을 나중에 바꾸면 SystemApp.frame.refresh() 를 부른다.
   목차 자리: 1200px 이상에서는 본문 뒤(DOM)에 두고 격자로 오른쪽 칸에 세운다. 그보다 좁으면 접힌 목차를 쪽 머리(h1 과 설명) 바로 뒤에 끼운다.
     쪽 머리 뒤가 아닌 곳에 두려면 render 가 그 자리에 <div data-toc-slot></div> 를 둔다. 키보드·화면 낭독기는 어느 폭에서나 h1 을 목차보다 먼저 만난다. */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";
  /* 시나리오 변환: 쪽 본문(load)과 틀(탐색·이전/다음·검색)이 같은 데이터를 쓰게 한 곳에서 바꾼다 */
  function forScenario(d) {
    if (!d || scenario !== "empty") return d;
    return Object.assign({}, d, {
      components: [],
      componentGroups: d.componentGroups.map(g => Object.assign({}, g, { count: 0 })),
      search: d.search ? Object.assign({}, d.search, { components: [], classes: [] }) : d.search
    });
  }
  const D = forScenario(window.SystemData || null);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  /* README·tokens.json 문장의 `코드` 를 인라인 코드로 */
  function inline(s) {
    const codes = [];
    return esc(s)
      .replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; })
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="ui-link" href="$2">$1</a>')
      .replace(/\u0000(\d+)\u0000/g, (_, i) => `<code class="ui-code">${codes[i]}</code>`);
  }
  function code(s) { return `<code class="ui-code">${esc(s)}</code>`; }

  function emptyState(o) {
    return `<section class="ui-empty${o.tone ? ` ui-empty--${o.tone}` : ""}${o.compact ? " ui-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="ui-empty__mark"><i class="ui-icon" data-icon="${o.icon}"></i></div><h2 class="ui-empty__title">${esc(o.title)}</h2>${o.text ? `<p class="ui-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="ui-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* ── 테마: 밝음·어두움·자동(시스템). 고른 값은 localStorage 에 두고 html[data-theme] 에 건다.
        미리보기 iframe 은 주소의 ?theme= 로 같은 값을 받는다(components/standalone.js). ── */
  const THEMES = [{ v: "light", label: "밝음" }, { v: "dark", label: "어두움" }, { v: "system", label: "자동" }];
  let themeChoice = "system";
  try { themeChoice = localStorage.getItem("armatura-docs-theme") || "system"; } catch (e) { /* 저장소를 못 쓰면 시스템 설정 */ }
  function applyTheme(t) {
    themeChoice = t;
    if (t === "system") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
  }
  applyTheme(themeChoice);
  /* 미리보기에 넘길 테마: 자동이면 지금 시스템 설정을 읽는다 */
  function theme() {
    return themeChoice !== "system" ? themeChoice
      : (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  window.SystemTheme = theme;

  /* ── 탐색 나무(data.js 의 nav). 아직 없는 쪽(exists: false)은 거른다 ── */
  const file = location.pathname.split("/").pop() || "index.html";
  const currentKey = file === "component.html" ? `component:${params.get("name") || ""}` : (document.body.getAttribute("data-page") || file.replace(/\.html$/, ""));
  function href(h) {
    if (!scenario || scenario === "default") return h;
    const i = h.indexOf("#");
    const base = i >= 0 ? h.slice(0, i) : h, hash = i >= 0 ? h.slice(i) : "";
    return `${base}${base.indexOf("?") >= 0 ? "&" : "?"}scenario=${encodeURIComponent(scenario)}${hash}`;
  }
  function componentHref(n) { return href(`component.html?name=${encodeURIComponent(n)}`); }
  const groupKo = {};
  if (D) D.componentGroups.forEach(g => { groupKo[g.id] = g.label; });

  /* 차례: 왼쪽 탐색과 같은 순서로 편 목록. 컴포넌트는 「전체 목록」 뒤에 묶음 순서대로 끼운다 */
  function order() {
    if (!D || !D.nav) return [];
    const out = [];
    D.nav.groups.forEach(g => {
      g.items.filter(i => i.exists).forEach(i => out.push({ key: i.key, href: href(i.href), label: i.label, group: g.label }));
      if (g.components) D.components.forEach(c => out.push({ key: `component:${c.name}`, href: componentHref(c.name), label: c.name, group: `${g.label} · ${groupKo[c.group] || c.group}` }));
    });
    return out;
  }
  const ORDER = order();

  /* 왼쪽 탐색과 휴대폰 메뉴가 같은 마크업을 쓴다. 접히는 묶음의 id 가 겹치지 않게 prefix 를 붙인다 */
  function tree(prefix) {
    if (!D || !D.nav) return "";
    const cur = k => k === currentKey ? ' aria-current="page"' : "";
    const curComp = D.components.find(c => `component:${c.name}` === currentKey) || null;
    return D.nav.groups.map(g => {
      const items = g.items.filter(i => i.exists).map(i => `<li><a class="ui-sidebar__item" href="${esc(href(i.href))}"${cur(i.key)}><span class="ui-sidebar__label">${esc(i.label)}</span></a></li>`);
      if (g.components) {
        D.componentGroups.forEach(cg => {
          const list = D.components.filter(c => c.group === cg.id);
          if (!list.length) return;
          const id = `${prefix}-cg-${cg.id}`;
          const open = !!(curComp && curComp.group === cg.id);
          items.push(`<li><button type="button" class="ui-sidebar__item" aria-expanded="${open}" aria-controls="${id}"><span class="ui-sidebar__label">${esc(cg.label)}</span><span class="ui-sidebar__count">${list.length}</span><span class="ui-sidebar__chevron" aria-hidden="true"><i class="ui-icon" data-icon="caret-right"></i></span></button><ul class="ui-sidebar__sub" id="${id}"${open ? "" : " hidden"}>${list.map(c => `<li><a class="ui-sidebar__sublink" href="${esc(componentHref(c.name))}"${cur(`component:${c.name}`)}>${esc(c.name)}</a></li>`).join("")}</ul></li>`);
        });
      }
      if (!items.length) return "";
      /* 원천에 묶음 이름이 없는 묶음(label 빈 값)은 제목 없이 목록만 둔다 */
      return `<div class="ui-sidebar__group">${g.label ? `<p class="ui-sidebar__group-title">${esc(g.label)}</p>` : ""}<ul class="ui-sidebar__list">${items.join("")}</ul></div>`;
    }).join("");
  }

  /* ── 위 막대·휴대폰 메뉴·검색 대화상자 ── */
  function renderTop(slot) {
    const themeSwitch = `<div class="ui-segmented ui-segmented--sm" data-ui="segmented" role="radiogroup" aria-label="테마" data-theme-switch><span class="ui-segmented__thumb" aria-hidden="true"></span>${THEMES.map(t => `<label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="site-theme" value="${t.v}"${t.v === themeChoice ? " checked" : ""}><span>${t.label}</span></label>`).join("")}</div>`;
    const searchBtn = `<button type="button" class="ui-btn ui-btn--secondary ui-btn--sm app-search-open" data-ui-open="docs-search" aria-haspopup="dialog" aria-label="검색 (⌘K)"><i class="ui-icon" data-icon="magnifying-glass"></i><span class="app-search-open__label">검색</span><span class="ui-kbd-combo app-search-open__keys" aria-hidden="true"><kbd class="ui-kbd ui-kbd--sm">⌘</kbd><kbd class="ui-kbd ui-kbd--sm">K</kbd></span></button>`;
    slot.outerHTML =
      `<header class="ui-top-nav ui-top-nav--full" data-ui="top-nav"><div class="ui-top-nav__inner"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="ui-icon" data-icon="list"></i></button><a class="ui-top-nav__brand" href="${esc(href("index.html"))}">Armatura</a><div class="ui-top-nav__actions">${searchBtn}<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon app-search-icon" data-ui-open="docs-search" aria-haspopup="dialog" aria-label="검색"><i class="ui-icon" data-icon="magnifying-glass"></i></button>${themeSwitch}<a class="ui-btn ui-btn--text ui-btn--sm app-top-samples" href="../index.html">샘플 모음</a></div></div></header>` +
      `<dialog class="ui-mobile-menu" id="site-menu" data-ui="mobile-menu" aria-label="메뉴"><div class="ui-mobile-menu__panel"><div class="ui-mobile-menu__head"><p class="ui-mobile-menu__title">Armatura</p><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button></div><div class="ui-mobile-menu__body"><nav class="ui-sidebar" data-ui="sidebar" aria-label="전체 메뉴">${tree("m")}</nav></div><div class="ui-mobile-menu__foot"><a class="ui-btn ui-btn--secondary" href="../index.html">샘플 모음</a></div></div></dialog>` +
      `<dialog class="ui-command-palette" id="docs-search" data-ui="command-palette" aria-label="문서 검색" data-empty-text="검색어를 바꿔 보세요."><div class="ui-command-palette__panel"><div class="ui-command-palette__search"><i class="ui-icon" data-icon="magnifying-glass"></i><span class="ui-command-palette__crumb" hidden></span><input class="ui-command-palette__input" type="text" placeholder="부품·토큰·클래스·쪽 검색" aria-label="부품·토큰·클래스·쪽 검색"></div><div class="ui-command-palette__list"></div><div class="ui-command-palette__empty" hidden><div class="ui-command-palette__empty-actions ui-empty__actions"><button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-search-clear>검색어 지우기</button><a class="ui-btn ui-btn--text ui-btn--sm" href="${esc(href("components.html"))}">컴포넌트 목록</a></div></div><div class="ui-command-palette__foot"><span><kbd class="ui-kbd">↑</kbd><kbd class="ui-kbd">↓</kbd> 이동</span><span><kbd class="ui-kbd">↵</kbd> 열기</span><span><kbd class="ui-kbd">esc</kbd> 닫기</span></div></div></dialog>`;
  }

  /* 왼쪽 탐색 + 본문(목차·#view·이전/다음) */
  function renderFrame(frame) {
    const main = frame.querySelector("main");
    const view = document.getElementById("view");
    if (!main || !view) return;
    const side = document.createElement("aside");
    side.className = "app-frame__side";
    side.innerHTML = `<nav class="ui-sidebar" data-ui="sidebar" aria-label="문서 탐색">${tree("s")}</nav>`;
    frame.insertBefore(side, main);
    main.classList.add("app-main");
    const content = document.createElement("div");
    content.className = "app-main__content";
    main.insertBefore(content, view);
    content.appendChild(view);
    const pager = pagerHtml();
    if (pager) {
      const nav = document.createElement("nav");
      nav.className = "app-pager";
      nav.setAttribute("aria-label", "이전·다음 쪽");
      nav.innerHTML = pager;
      content.appendChild(nav);
    }
    const toc = document.createElement("nav");
    toc.className = "ui-toc ui-toc--sticky app-main__toc";
    toc.id = "page-toc";
    toc.setAttribute("data-ui", "toc");
    toc.setAttribute("data-fold", "1200");
    toc.setAttribute("aria-label", "이 쪽 목차");
    toc.hidden = true;
    toc.innerHTML = '<p class="ui-toc__title">이 쪽 목차</p><ol class="ui-toc__list"></ol>';
    main.appendChild(toc);
  }

  /* 목차를 폭에 맞는 자리로 옮긴다: 넓으면 본문 뒤(격자 오른쪽 칸), 좁으면 쪽 머리 바로 뒤 */
  const WIDE = window.matchMedia ? matchMedia("(min-width: 1200px)") : null;
  function tocSlot(view) {
    const slot = view.querySelector("[data-toc-slot]");
    if (slot) return { parent: slot, before: null };
    const h1 = view.querySelector("h1");
    if (!h1) return null;
    const head = h1.closest(".ui-heading-group") || h1;
    return { parent: head.parentNode, before: head.nextSibling };
  }
  function placeToc() {
    const toc = document.getElementById("page-toc");
    const main = document.getElementById("main");
    const view = document.getElementById("view");
    if (!toc || !main || !view) return;
    const at = WIDE && WIDE.matches ? null : tocSlot(view);
    if (at) { if (toc.parentNode !== at.parent || toc.nextSibling !== at.before) at.parent.insertBefore(toc, at.before); }
    else if (toc.parentNode !== main || toc.nextSibling) main.appendChild(toc);
  }
  /* 본문을 다시 그리기 전에 목차를 본문 밖으로 빼 둔다(본문 innerHTML 과 함께 지워지지 않게) */
  function parkToc() {
    const toc = document.getElementById("page-toc");
    const main = document.getElementById("main");
    if (toc && main && toc.parentNode !== main) main.appendChild(toc);
  }
  if (WIDE && WIDE.addEventListener) WIDE.addEventListener("change", placeToc);

  /* 쪽 끝 이전·다음: 묶음 이름(왼쪽 탐색의 묶음, 컴포넌트는 그 분류까지)을 위에 적는다 */
  function pagerHtml() {
    const i = ORDER.findIndex(o => o.key === currentKey);
    if (i < 0) return "";
    const prev = ORDER[i - 1], next = ORDER[i + 1];
    function card(o, dir) {
      if (!o) return '<span aria-hidden="true"></span>';
      const word = dir === "prev" ? "이전" : "다음";
      const where = o.group ? `${o.group} · ${o.label}` : o.label;
      return `<a class="ui-card ui-card--interactive ui-card--compact app-pager__link app-pager__link--${dir}" href="${esc(o.href)}" aria-label="${word}: ${esc(where)}"><span class="ui-card__meta">${word}${o.group ? ` · ${esc(o.group)}` : ""}</span><span class="ui-card__title app-pager__title">${dir === "prev" ? '<i class="ui-icon" data-icon="caret-left"></i>' : ""}<span>${esc(o.label)}</span>${dir === "next" ? '<i class="ui-icon" data-icon="caret-right"></i>' : ""}</span></a>`;
    }
    return card(prev, "prev") + card(next, "next");
  }

  /* 왼쪽 탐색: 지금 항목이 보이게 탐색 상자만 스크롤한다(창은 움직이지 않는다) */
  function revealCurrent() {
    const side = document.querySelector(".app-frame__side");
    const item = side && side.querySelector('[aria-current="page"]');
    if (!item) return;
    const s = side.getBoundingClientRect(), r = item.getBoundingClientRect();
    if (r.top < s.top || r.bottom > s.bottom) side.scrollTop += r.top - s.top - s.height / 3;
  }

  /* ── ⌘K 검색: 빈 검색어면 쪽 목록, 글자를 치면 쪽·컴포넌트·토큰·클래스에서 찾는다 ── */
  const GROUPS = ["쪽", "컴포넌트", "토큰", "클래스"];
  const LIMIT = { "쪽": 20, "컴포넌트": 20, "토큰": 30, "클래스": 30 };
  const targets = {};
  function pageItems() {
    return ORDER.filter(o => o.key.indexOf("component:") !== 0).map(o => ({ id: `p:${o.key}`, group: "쪽", name: o.label, hint: o.group, icon: "file-text", href: o.href }));
  }
  function allItems() {
    if (!D || !D.search) return pageItems();
    const s = D.search;
    return pageItems()
      .concat(s.components.map(c => ({ id: `c:${c.name}`, group: "컴포넌트", name: c.name, hint: `${c.group} · ${c.hint}`, icon: "squares-four", href: componentHref(c.name) })))
      .concat(s.tokens.map(t => ({ id: `t:${t.name}`, group: "토큰", name: t.name, hint: `${t.kind}${t.hint ? ` · ${t.hint}` : ""}`, icon: "palette", href: href(t.href) })))
      .concat(s.classes.map(c => ({ id: `k:${c.name}`, group: "클래스", name: c.name, hint: c.component, icon: "link-simple", href: componentHref(c.component) })));
  }
  function setupSearch() {
    const dlg = document.getElementById("docs-search");
    if (!dlg || !window.Armatura || !Armatura.commandPalette) return;
    const input = dlg.querySelector(".ui-command-palette__input");
    const ALL = allItems();
    ALL.forEach(it => { targets[it.id] = it.href; });
    const PAGES = ALL.filter(it => it.group === "쪽");
    /* 이름이 검색어와 같거나 검색어로 시작하는 것을 앞에, 묶음마다 LIMIT 개까지만 그린다 */
    function subset(q) {
      q = q.trim().toLowerCase();
      if (!q) return PAGES;
      const by = {};
      ALL.forEach(it => {
        const name = it.name.toLowerCase();
        const at = name.indexOf(q);
        if (at < 0 && !(it.hint && it.hint.toLowerCase().indexOf(q) >= 0)) return;
        (by[it.group] = by[it.group] || []).push({ it, rank: name === q ? 0 : at === 0 ? 1 : at > 0 ? 2 : 3 });
      });
      return GROUPS.reduce((a, g) => a.concat((by[g] || []).sort((x, y) => x.rank - y.rank || x.it.name.length - y.it.name.length).slice(0, LIMIT[g]).map(x => x.it)), []);
    }
    Armatura.commandPalette.setItems(dlg, PAGES);
    /* 팔레트가 입력을 그리기 전에(캡처 단계) 항목을 검색어에 맞는 부분으로 바꿔 둔다 */
    dlg.addEventListener("input", e => { if (e.target === input) Armatura.commandPalette.setItems(dlg, subset(input.value)); }, true);
    dlg.addEventListener("ui-command:open", () => { Armatura.commandPalette.setItems(dlg, subset(input.value)); });
    dlg.addEventListener("ui-command:run", e => { const h = targets[e.detail.id]; if (h) location.href = h; });
    /* 주소의 ?search=<검색어> 로 열린 채 시작한다(점검·캡처용 상태) */
    if (params.has("search")) {
      Armatura.commandPalette.open(dlg);
      input.value = params.get("search");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    dlg.addEventListener("click", e => {
      if (!e.target.closest("[data-search-clear]")) return;
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    });
  }

  /* ── 목차: 본문 제목으로 다시 만든다. 셋 미만이면 숨긴다 ── */
  let jumped = false;
  function refreshToc() {
    const toc = document.getElementById("page-toc");
    const view = document.getElementById("view");
    if (!toc || !view || !window.Armatura || !Armatura.toc) return;
    /* 기본은 h2 절만. 하위 절까지 넣으려면 쪽의 body 에 data-toc-levels="3" 을 단다 */
    const deep = document.body.getAttribute("data-toc-levels") === "3";
    parkToc();
    const n = Armatura.toc.fromHeadings(toc, view, deep ? "h2[id], h3[id]" : "h2[id]");
    toc.hidden = n < 3;
    document.body.toggleAttribute("data-toc", !toc.hidden);
    placeToc();
    /* 주소의 #절로 왔으면 본문이 그려진 뒤 한 번 그 절로 간다 */
    if (location.hash && !jumped) {
      let el = null;
      try { el = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { /* 잘못된 # */ }
      if (el) { jumped = true; el.scrollIntoView(); }
    }
    Armatura.toc.refresh(toc);
  }

  /* 틀은 이 파일이 실행될 때 바로 그린다(bundle.js 보다 먼저) */
  const topSlot = document.querySelector('[data-shell="top"]');
  if (topSlot) renderTop(topSlot);
  const frameSlot = document.querySelector('[data-shell="frame"]');
  if (frameSlot) renderFrame(frameSlot);

  document.addEventListener("change", e => {
    if (!e.target.matches || !e.target.matches("[data-theme-switch] input")) return;
    applyTheme(e.target.value);
    try { localStorage.setItem("armatura-docs-theme", themeChoice); } catch (err) { /* 저장 못 해도 이 쪽에서는 바뀐다 */ }
    document.dispatchEvent(new CustomEvent("docs:theme", { detail: { theme: themeChoice } }));
  });
  /* 자동일 때 운영체제 테마가 바뀌면 미리보기도 다시 열도록 같은 알림을 보낸다 */
  if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (themeChoice === "system") document.dispatchEvent(new CustomEvent("docs:theme", { detail: { theme: themeChoice } }));
  });

  function whenReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn();
  }
  whenReady(() => { setupSearch(); revealCurrent(); });

  /* data.js 는 스크립트 태그로 이미 들어와 있다. 실제 제품의 요청처럼 잠깐 기다렸다 돌려준다. */
  function load() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (scenario === "error") return reject(new Error("assets/data.js 를 읽지 못했습니다."));
        if (!window.SystemData) return reject(new Error("assets/data.js 가 없습니다. python3 examples/sample-site/system/build.py 를 실행해 주세요."));
        resolve(forScenario(window.SystemData));
      }, 300);
    });
  }

  /* 뼈대(불러오는 중) → 데이터 → render → 목차. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render) {
    function start() {
      const slot = document.getElementById("view");
      const loading = slot.innerHTML;
      function attempt() {
        parkToc();
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        load().then(data => {
          slot.removeAttribute("aria-busy");
          render(data, slot);
          refreshToc();
        }, err => {
          slot.removeAttribute("aria-busy");
          slot.innerHTML = emptyState({ tone: "danger", icon: "warning-circle", title: "디자인 시스템 값을 불러오지 못했습니다",
            text: `${err.message} 다시 시도해도 같으면 build.py 를 다시 실행합니다.`,
            action: '<button type="button" class="ui-btn ui-btn--secondary" data-retry>다시 시도</button>' });
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
          refreshToc();
        });
      }
      attempt();
    }
    whenReady(start);
  }

  function byName(list) {
    const m = {};
    list.forEach(t => { m[t.name] = t; });
    return m;
  }

  /* 컴포넌트가 샘플 사이트에서 쓰인 곳을 한 줄로 */
  function usageLine(c) {
    if (c.usedIn === null) return "셀 수 있는 클래스·행동이 없습니다";
    if (!c.usedIn.length) return "아직 샘플에서 쓰지 않음";
    const pages = c.usedIn.reduce((n, s) => n + s.pages.length, 0);
    return `샘플 사이트 ${c.usedIn.length}곳 · ${pages}쪽에서 씀`;
  }

  /* 컴포넌트 썸네일(components/Catalog/thumbs). 위 막대에서 고른 테마의 판을 쓰고, 테마가 바뀌면 같은 자리의 그림을 바꾼다 */
  const THUMBS = "../../../components/Catalog/thumbs/";
  function thumb(c) {
    if (!c.thumb) return '<span class="ui-aspect__placeholder"><i class="ui-icon" data-icon="image"></i><span>미리보기 그림이 없습니다</span></span>';
    return `<img src="${THUMBS}${esc(c.name)}-${theme()}.jpg" data-thumb="${esc(c.name)}" alt="" loading="lazy" width="440" height="275">`;
  }
  document.addEventListener("docs:theme", () => {
    document.querySelectorAll("img[data-thumb]").forEach(img => { img.src = `${THUMBS}${img.getAttribute("data-thumb")}-${theme()}.jpg`; });
  });

  window.SystemApp = {
    theme, usageLine, thumb, scenario, params, esc, inline, code, emptyState, boot, byName,
    frame: { refresh: refreshToc, order: () => ORDER.slice(), href, componentHref }
  };
})();
