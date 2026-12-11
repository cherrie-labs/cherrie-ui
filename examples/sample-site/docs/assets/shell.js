/* 네 쪽이 같이 쓰는 틀(위 막대·왼쪽 탐색 틀의 문서 트리·좁은 폭 서랍·검색 팔레트·경로)을 채운다.
   겉 틀은 TopNav --full + cherrie-page-shell(왼쪽 탐색 240, 바탕 bg-side)이다. 탐색의 지금 쪽·절은 사이드바의 흰 알약으로 보인다.
   bundle.js 보다 먼저 실행돼, Cherrie 가 처음 훑을 때 완성된 마크업을 본다.
   주소의 ?scenario= 와 ?v= 는 화면 안 링크가 이어 붙인다(app.js keepParams). */
(() => {
  const S = window.DocsSite;
  const root = document.body;
  const page = root.getAttribute("data-page");
  const params = new URLSearchParams(location.search);
  const version = params.get("v") || S.LATEST;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  function icon(name, fill) { return `<i class="cherrie-icon" data-icon="${name}"${fill ? ' data-weight="fill"' : ""}></i>`; }

  /* 위 막대 링크. 「문서」는 시작하기·안내서 두 쪽을 묶는다. */
  const LINKS = [
    { label: "문서", href: "index.html", on: page === "index" || page === "guide" },
    { label: "API", href: "api.html", on: page === "api" },
    { label: "변경 기록", href: "changelog.html", on: page === "changelog" }
  ];

  /* 문서 트리(TreeList). 묶음 > 쪽 > 쪽 안의 절 세 단계다. 지금 쪽이 든 묶음과 지금 쪽만 펼치고, 지금 보는 곳은 aria-selected 로 표시한다.
     쪽 주소(#절 없는)가 같은 쪽의 절 항목들을 자식으로 거느린다. 주소가 #절 로 끝나 있으면 그 절 항목이 선택돼 있다. */
  const hash = location.hash.slice(1);
  function treeItem(it, kids, open, selected) {
    const hasKids = kids.length > 0;
    return `<li role="treeitem" data-value="${esc(it.href)}"${hasKids ? ` aria-expanded="${open}"` : ""} aria-selected="${selected}"><div class="cherrie-tree__row">${hasKids ? icon("caret-right").replace('class="cherrie-icon"', 'class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret"') : ""}${icon(it.anchor ? "link-simple" : "file-text").replace('class="cherrie-icon"', 'class="cherrie-icon cherrie-tree__file"')}<span class="cherrie-tree__label" data-cherrie-part="label">${esc(it.label)}</span></div>${hasKids ? `<ul role="group"${open ? "" : " hidden"}>${kids.join("")}</ul>` : ""}</li>`;
  }
  function tree(prefix) {
    const label = `${prefix}-tree-label`;
    return `<div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title" id="${label}">문서 목차</p><ul class="cherrie-tree" data-cherrie="tree-list" role="tree" aria-labelledby="${label}" data-docs-tree>${S.TREE.map(g => {
    const onPage = g.items.some(it => it.page === page);
    const pages = g.items.filter(it => !it.anchor);
    const rows = pages.map(pg => {
      const anchors = g.items.filter(it => it.anchor && it.page === pg.page);
      const here = pg.page === page;
      const anchorOn = here && anchors.some(a => a.anchor === hash);
      return treeItem(pg, anchors.map(a => treeItem(a, [], false, here && a.anchor === hash)), here, here && !anchorOn);
    });
    return `<li role="treeitem" aria-expanded="${onPage}" aria-selected="false"><div class="cherrie-tree__row">${icon("caret-right").replace('class="cherrie-icon"', 'class="cherrie-icon cherrie-tree__caret" data-cherrie-part="caret"')}${icon("folder", true).replace('class="cherrie-icon"', 'class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--closed"')}${icon("folder-open", true).replace('class="cherrie-icon"', 'class="cherrie-icon cherrie-tree__folder cherrie-tree__folder--open"')}<span class="cherrie-tree__label" data-cherrie-part="label">${esc(g.label)}</span></div><ul role="group"${onPage ? "" : " hidden"}>${rows.join("")}</ul></li>`;
  }).join("")}</ul></div><div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="../system/samples.html">${icon("arrow-left")}<span class="cherrie-sidebar__label">샘플 모음</span></a></li></ul></div>`;
  }

  /* 항목을 고르면(클릭·Enter·Space) 그 쪽이나 절로 간다. 같은 쪽이면 주소의 #절 만 바꾼다. 서랍 안이면 닫는다. */
  let syncing = false;
  document.addEventListener("cherrie-tree-list:select", e => {
    const tr = e.target.closest("[data-docs-tree]");
    if (!tr || syncing) return;
    const href = e.detail.value;
    // 폴더 줄은 값이 없다(펼치기만 한다)
    if (!href) return;
    const file = href.split(/[?#]/)[0], h = href.includes("#") ? href.slice(href.indexOf("#")) : "";
    if (e.target.closest("#nav") && window.Cherrie) Cherrie.get("nav")?.close();
    if (file === `${page}.html`) {
      if (h) {
        const item = e.detail.item;
        location.hash = h;
        /* 주소의 #절 로 옮기면 브라우저가 포커스를 문서로 돌려, 방향키로 이어서 옮기려면 항목에 다시 돌려 놓는다 */
        setTimeout(() => { if (document.activeElement === document.body) item.focus({ preventScroll: true }); }, 0);
      } else { history.replaceState(null, "", location.pathname + location.search); window.scrollTo(0, 0); }
    } else location.href = window.Docs ? Docs.withParams(href) : href;
  });
  /* 주소의 #절 이 바뀌면(목차 링크, 뒤로 가기) 그 절 항목을 고른 상태로 맞춘다. 맞는 항목이 없으면 그대로 둔다. */
  window.addEventListener("hashchange", () => {
    const h = location.hash;
    document.querySelectorAll("[data-docs-tree]").forEach(tr => {
      const item = tr.querySelector(`[role="treeitem"][data-value="${page}.html${h}"]`);
      if (!item || !h || item.getAttribute("aria-selected") === "true") return;
      syncing = true; Cherrie.get(tr).select(item.getAttribute("data-value")); syncing = false;
    });
  });

  function versionSelect(id) {
    return `<div class="app-version"><label class="cherrie-text cherrie-text--sm cherrie-text--muted" for="${id}">버전</label><div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select" id="${id}" data-version-select>${S.VERSIONS.map(v => `<option value="${v.id}"${v.id === version ? " selected" : ""}>${esc(v.label)}</option>`).join("")}</select><i class="cherrie-icon" data-icon="caret-down" aria-hidden="true"></i></div></div>`;
  }

  const combo = `<span class="cherrie-kbd-combo app-search__keys"><kbd class="cherrie-kbd cherrie-kbd--sm">${isMac ? "⌘" : "Ctrl"}</kbd><span class="cherrie-kbd-combo__sep" aria-hidden="true">+</span><kbd class="cherrie-kbd cherrie-kbd--sm">K</kbd></span>`;

  /* 자리표시 div 를 막대로 바꿔 끼운다. 감싼 채 두면 sticky 가 그 div 높이 안에 갇혀 스크롤과 함께 사라진다. */
  document.querySelector('[data-shell="top"]').outerHTML =
    `<header class="cherrie-top-nav cherrie-top-nav--full" data-cherrie="top-nav"><div class="cherrie-top-nav__inner"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="nav" aria-label="문서 목차 열기" aria-haspopup="dialog">${icon("list")}</button><a class="cherrie-top-nav__brand" href="index.html">잇다</a><nav class="cherrie-top-nav__links" aria-label="주요 메뉴">${LINKS.map(l => `<a class="cherrie-top-nav__link" href="${l.href}"${l.on ? ' aria-current="page"' : ""}>${l.label}</a>`).join("")}</nav><div class="cherrie-top-nav__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary app-search" data-cherrie-open="search" aria-label="문서 검색 (${isMac ? "⌘K" : "Ctrl+K"})">${icon("magnifying-glass")}<span class="app-search__text">문서 검색</span>${combo}</button>${versionSelect("version")}</div></div></header>`;

  /* 좁은 폭(767px 아래)에서는 검색 단추가 글자 없이 아이콘만 남아, 정사각형 아이콘 단추(cherrie-btn--icon)로 바꾼다 */
  const narrowTop = window.matchMedia("(max-width: 767.98px)");
  function fitSearch() { document.querySelectorAll(".app-search").forEach(b => { b.classList.toggle("cherrie-btn--icon", narrowTop.matches); }); }
  narrowTop.addEventListener("change", fitSearch);
  fitSearch();

  document.querySelector('[data-shell="side"]').innerHTML =
    `<nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="문서 목차">${tree("tree")}</nav>`;

  /* 좁은 폭: 위 막대 메뉴 단추가 문서 트리를 왼쪽 서랍으로 연다 */
  const drawer = document.createElement("dialog");
  drawer.className = "cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer";
  drawer.id = "nav";
  drawer.setAttribute("data-cherrie", "drawer");
  drawer.setAttribute("aria-labelledby", "nav-t");
  drawer.innerHTML = `<section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel"><div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title" id="nav-t">잇다 문서</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="목차 닫기">${icon("x")}</button></div><div class="cherrie-drawer__body" data-cherrie-part="body"><nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="문서 목차(서랍)"><div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">${LINKS.map(l => `<li><a class="cherrie-sidebar__item" href="${l.href}"${l.on ? ' aria-current="page"' : ""}><span class="cherrie-sidebar__label">${l.label}</span></a></li>`).join("")}</ul></div>${tree("drawer")}</nav></div></section>`;
  root.appendChild(drawer);

  /* 검색 팔레트. 항목은 app.js 가 DocsSite.SEARCH 로 채운다. */
  const palette = document.createElement("dialog");
  palette.className = "cherrie-command-palette";
  palette.id = "search";
  palette.setAttribute("data-cherrie", "command-palette");
  palette.setAttribute("aria-label", "문서 검색");
  palette.innerHTML = `<div class="cherrie-command-palette__panel" data-cherrie-part="panel"><div class="cherrie-command-palette__search">${icon("magnifying-glass")}<span class="cherrie-command-palette__crumb" data-cherrie-part="crumb" hidden></span><input class="cherrie-command-palette__input" type="text" placeholder="쪽, 절, 함수 이름 검색" aria-label="쪽, 절, 함수 이름 검색"></div><div class="cherrie-command-palette__list" data-cherrie-part="list"></div><div class="cherrie-command-palette__empty" data-cherrie-part="empty" hidden></div><div class="cherrie-command-palette__foot"><span><kbd class="cherrie-kbd">↑</kbd><kbd class="cherrie-kbd">↓</kbd> 이동</span><span><kbd class="cherrie-kbd">↵</kbd> 열기</span><span><kbd class="cherrie-kbd">esc</kbd> 닫기</span></div></div>`;
  root.appendChild(palette);

  /* 경로: 샘플 모음 › 잇다 문서 › 지금 쪽. 쪽 머리(cherrie-page-header) 1번 자리에 경로 하나만 둔다(분류 라벨은 두지 않는다).
     쪽 머리는 본문을 불러온 뒤 생기므로, app.js 가 쪽 머리 맨 앞에 끼운다 */
  const me = S.PAGES.filter(p => p.page === page)[0];
  const sep = `<span class="cherrie-breadcrumb__sep" aria-hidden="true">${icon("caret-right")}</span>`;
  const crumb = `<nav class="cherrie-breadcrumb" aria-label="경로"><ol class="cherrie-breadcrumb__list"><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="../system/samples.html">샘플 모음</a>${sep}</li><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="index.html">잇다 문서</a>${sep}</li><li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">${esc(me.title)}</span></li></ol></nav>`;

  window.DocsShell = { page, version, params, esc, icon, crumb };
})();
