/* 네 쪽이 같이 쓰는 앱 틀(사이드바·상단 막대·휴대폰 메뉴 서랍)을 채운다.
   bundle.js 보다 먼저 실행돼, Cherrie 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", icon: "house", label: "오늘 현황" },
    { href: "orders.html", page: "orders", icon: "tray", label: "주문", count: "action" },
    { href: "products.html", page: "products", icon: "archive", label: "상품" },
    { href: "settings.html", page: "settings", icon: "gear", label: "설정" }
  ];
  const shell = document.querySelector(".cherrie-app-shell");
  const page = shell.getAttribute("data-page");
  /* 상단 막대 제목은 쪽 제목(h2)과 같은 말을 쓰지 않고 상위 맥락을 둔다. 넓은 화면(1024px 이상)은 사이드가 상표를 보이므로 화면에서만 숨긴다(app.css) */
  const CONTEXT = "소담 공방";

  function list() {
    return `<div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">${NAV.map(n => {
  const on = n.page === page;
  return `<li><a class="cherrie-sidebar__item" href="${n.href}"${on ? ' aria-current="page"' : ""}><i class="cherrie-icon" data-icon="${n.icon}"${on ? ' data-weight="fill"' : ""}></i><span class="cherrie-sidebar__label">${n.label}</span>${n.count ? `<span class="cherrie-sidebar__count" data-count="${n.count}"></span>` : ""}</a></li>`;
}).join("")}</ul></div>`;
  }

  document.querySelector('[data-shell="side"]').innerHTML =
    `<nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴"><p class="cherrie-sidebar__brand">소담 공방</p>${list()}</nav>`;

  document.querySelector('[data-shell="top"]').innerHTML =
    `<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button><h1 class="cherrie-app-shell__title app-context">${CONTEXT}</h1><div class="cherrie-app-shell__spacer"></div><div class="cherrie-app-shell__actions">${SampleLink.top()}<span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="운영자 김하늘">김</span></div>`;

  const drawer = document.createElement("dialog");
  drawer.className = "cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer";
  drawer.id = "nav";
  drawer.setAttribute("data-cherrie", "drawer");
  drawer.setAttribute("aria-label", "주 메뉴");
  drawer.innerHTML = `<section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel"><div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">소담 공방</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div><div class="cherrie-drawer__body" data-cherrie-part="body"><nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">${list()}${SampleLink.sidebarGroup()}</nav></div></section>`;
  shell.appendChild(drawer);

  /* 767px 이하: 메뉴 단추 대신 아래 탭 막대로 네 화면을 오간다 */
  SampleTabBar.mount(NAV, page);
})();
