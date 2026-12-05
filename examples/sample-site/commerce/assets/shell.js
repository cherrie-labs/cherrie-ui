/* 네 쪽이 같이 쓰는 앱 틀(사이드바·상단 막대·휴대폰 메뉴 서랍)을 채운다.
   bundle.js 보다 먼저 실행돼, Armatura 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", icon: "house", label: "오늘 현황" },
    { href: "orders.html", page: "orders", icon: "tray", label: "주문", count: "action" },
    { href: "products.html", page: "products", icon: "archive", label: "상품" },
    { href: "settings.html", page: "settings", icon: "gear", label: "설정" }
  ];
  const shell = document.querySelector(".ui-app-shell");
  const page = shell.getAttribute("data-page");
  const title = shell.getAttribute("data-title");

  function list() {
    return `<div class="ui-sidebar__group"><ul class="ui-sidebar__list">${NAV.map(n => {
  const on = n.page === page;
  return `<li><a class="ui-sidebar__item" href="${n.href}"${on ? ' aria-current="page"' : ""}><i class="ui-icon" data-icon="${n.icon}"${on ? ' data-weight="fill"' : ""}></i><span class="ui-sidebar__label">${n.label}</span>${n.count ? `<span class="ui-sidebar__count" data-count="${n.count}"></span>` : ""}</a></li>`;
}).join("")}</ul></div>`;
  }

  document.querySelector('[data-shell="side"]').innerHTML =
    `<nav class="ui-sidebar" data-ui="sidebar" aria-label="주 메뉴"><p class="ui-sidebar__brand">소담 공방</p>${list()}</nav>`;

  document.querySelector('[data-shell="top"]').innerHTML =
    `<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-app-shell__menu" data-ui-open="nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="ui-icon" data-icon="list"></i></button><h1 class="ui-app-shell__title">${title}</h1><div class="ui-app-shell__spacer"></div><div class="ui-app-shell__actions"><a class="ui-btn ui-btn--ghost ui-btn--sm" href="../index.html">샘플 모음</a><span class="ui-avatar ui-avatar--sm" role="img" aria-label="운영자 김하늘">김</span></div>`;

  const drawer = document.createElement("div");
  drawer.className = "ui-overlay ui-overlay--drawer ui-app-shell__drawer";
  drawer.id = "nav";
  drawer.setAttribute("data-ui", "drawer");
  drawer.hidden = true;
  drawer.innerHTML = `<section class="ui-drawer ui-drawer--left" aria-label="주 메뉴"><div class="ui-drawer__head"><h2 class="ui-drawer__title">소담 공방</h2><button type="button" class="ui-drawer__close" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button></div><div class="ui-drawer__body"><nav class="ui-sidebar" data-ui="sidebar" aria-label="주 메뉴">${list()}</nav></div></section>`;
  shell.appendChild(drawer);
})();

/* 운영자 사진. shared/images.js 는 이 파일보다 뒤에 불리므로 문서가 다 읽힌 뒤에 붙인다.
   사진이 없거나 못 받으면 글자 아바타(김) 그대로 둔다. */
window.addEventListener("DOMContentLoaded", () => {
  const src = window.SampleImages?.people?.[0]?.src;
  const avatar = document.querySelector(".ui-app-shell__actions .ui-avatar");
  if (!src || !avatar) return;
  const letter = avatar.textContent;
  const img = new Image();
  img.alt = "";
  img.addEventListener("load", () => { avatar.replaceChildren(img); });
  img.addEventListener("error", () => { avatar.textContent = letter; });
  img.src = src;
});
