/* 세 쪽이 같이 쓰는 위 막대(TopNav)와 좁은 폭 전체 화면 메뉴(MobileNav)를 채운다.
   bundle.js 보다 먼저 실행돼, Armatura 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", label: "개요" },
    { href: "principles.html", page: "principles", label: "원칙" },
    { href: "tokens.html", page: "tokens", label: "토큰" },
    { href: "components.html", page: "components", label: "컴포넌트" }
  ];
  const page = document.body.getAttribute("data-page");
  const scenario = new URLSearchParams(location.search).get("scenario");
  function href(h) { return scenario ? `${h}?scenario=${encodeURIComponent(scenario)}` : h; }
  /* 컴포넌트 상세 쪽은 「컴포넌트」를 현재 위치로 표시한다 */
  function cur(n) { return n.page === page || (page === "component" && n.page === "components") ? ' aria-current="page"' : ""; }

  document.querySelector('[data-shell="top"]').outerHTML =
    `<header class="ui-top-nav" data-ui="top-nav"><div class="ui-top-nav__inner"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="ui-icon" data-icon="list"></i></button><a class="ui-top-nav__brand" href="${href("index.html")}">Armatura</a><nav class="ui-top-nav__links" aria-label="주요 메뉴">${NAV.map(n => `<a class="ui-top-nav__link" href="${href(n.href)}"${cur(n)}>${n.label}</a>`).join("")}</nav><div class="ui-top-nav__actions"><a class="ui-btn ui-btn--ghost ui-btn--sm" href="../index.html">샘플 모음</a></div></div></header><div class="ui-mobile-menu" id="site-menu" data-ui="mobile-menu" hidden><div class="ui-mobile-menu__panel" aria-label="메뉴"><div class="ui-mobile-menu__head"><p class="ui-mobile-menu__title">Armatura</p><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button></div><nav class="ui-mobile-menu__body" aria-label="전체 메뉴"><ul class="ui-mobile-menu__list">${NAV.map(n => `<li><a class="ui-mobile-menu__link" href="${href(n.href)}"${cur(n)}>${n.label}<i class="ui-icon" data-icon="caret-right"></i></a></li>`).join("")}<li><a class="ui-mobile-menu__link" href="../index.html">샘플 모음<i class="ui-icon" data-icon="caret-right"></i></a></li></ul></nav></div></div>`;
})();
