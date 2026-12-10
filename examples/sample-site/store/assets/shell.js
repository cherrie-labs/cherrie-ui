/* 네 쪽이 같이 쓰는 위쪽 내비게이션, 휴대폰 메뉴, 아래 안내 줄을 채운다.
   bundle.js 보다 먼저 실행돼, Armatura 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const root = document.querySelector("[data-page]");
  const page = root.getAttribute("data-page");
  const cat = new URLSearchParams(location.search).get("cat") || "";
  const LINKS = [
    { href: "index.html", label: "전체 상품", on: page === "index" && !cat },
    { href: "index.html?cat=dish", label: "식기", on: page === "index" && cat === "dish" },
    { href: "index.html?cat=cup", label: "잔과 다기", on: page === "index" && cat === "cup" },
    { href: "index.html?cat=deco", label: "화병과 소품", on: page === "index" && cat === "deco" }
  ];
  function cartLink(extra) {
    /* 장바구니: 아이콘 단추(cherrie-btn--icon)에 개수 배지(cherrie-badge--count)를 오른쪽 위에 겹친다(app.css 의 store-cart).
       아이콘 단추라야 TopNav 가 아이콘을 쪽 여백선에 맞춘다. 이름은 aria-label 이 말하고, app.js 가 개수를 넣으며 「장바구니, 상품 N개」로 바꾼다 */
    return `<a class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon store-cart${extra || ""}" href="cart.html" data-cart-link aria-label="장바구니"${page === "cart" ? ' aria-current="page"' : ""}><i class="cherrie-icon" data-icon="shopping-bag"${page === "cart" ? ' data-weight="fill"' : ""}></i><span data-cart-slot></span></a>`;
  }

  /* 상품 목록 쪽은 767px 이하에서 상단 막대 아래에 분류 줄(app-cat-row)을 둔다. 분류 줄이 메뉴의 항목을 모두 보이므로
     이 쪽은 햄버거와 메뉴를 두지 않고 가게 이름이 쪽 여백선(16)에서 시작한다. 다른 쪽은 햄버거 메뉴로 분류를 고른다 */
  const catRow = page === "index";
  const toggle = catRow ? "" : '<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="store-menu" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button>';
  const menu = catRow ? "" : `<dialog class="cherrie-mobile-menu" id="store-menu" data-cherrie="mobile-menu" aria-label="메뉴"><div class="cherrie-mobile-menu__panel"><div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">소담 공방</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div><nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴"><ul class="cherrie-mobile-menu__list">${LINKS.concat([{ href: "cart.html", label: "장바구니", on: page === "cart" }]).map(l => `<li><a class="cherrie-mobile-menu__link" href="${l.href}"${l.on ? ' aria-current="page"' : ""}>${l.label}<i class="cherrie-icon" data-icon="caret-right"></i></a></li>`).join("")}${SampleLink.menuItem()}</ul></nav></div></dialog>`;
  const row = catRow ? `<nav class="app-cat-row" aria-label="상품 분류">${LINKS.map(l => `<a class="app-cat-row__link" href="${l.href}"${l.on ? ' aria-current="page"' : ""}>${l.label}</a>`).join("")}</nav>` : "";
  document.querySelector('[data-shell="top"]').innerHTML =
    `<header class="cherrie-top-nav" data-cherrie="top-nav"><div class="cherrie-top-nav__inner">${toggle}<a class="cherrie-top-nav__brand" href="index.html">소담 공방</a><nav class="cherrie-top-nav__links" aria-label="상품 분류">${LINKS.map(l => `<a class="cherrie-top-nav__link" href="${l.href}"${l.on ? ' aria-current="page"' : ""}>${l.label}</a>`).join("")}</nav><div class="cherrie-top-nav__actions">${SampleLink.top()}${cartLink()}</div></div></header>${row}${menu}`;

  const foot = document.querySelector('[data-shell="foot"]');
  if (foot) foot.innerHTML =
    '<footer class="app-foot"><div class="cherrie-container"><div class="app-foot__inner">' +
      '<div class="cherrie-stack cherrie-stack--tight"><p class="cherrie-text cherrie-text--strong">소담 공방</p>' +
      '<p class="cherrie-text cherrie-text--sm cherrie-text--muted">손으로 빚는 작은 도자기 공방의 예시 상점입니다. 상품·가격·주문은 모두 지어낸 데이터이고, 실제로 결제되지 않습니다.</p></div>' +
      '<a class="cherrie-link" href="../system/samples.html">샘플 모음</a>' +
    "</div></div></footer>";
})();
