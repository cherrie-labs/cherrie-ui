/* 네 쪽이 같이 쓰는 틀(위쪽 막대·휴대폰 메뉴·바닥글)을 채운다.
   bundle.js 보다 먼저 실행돼, Armatura 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", label: "글" },
    { href: "archive.html", page: "archive", label: "보관함" },
    { href: "about.html", page: "about", label: "소개" }
  ];
  const page = document.body.getAttribute("data-page");

  function cur(n) { return n.page === page ? ' aria-current="page"' : ""; }

  /* 자리표시 div 를 막대와 메뉴로 바꿔 끼운다. 감싸는 div 가 남으면 막대의 sticky 가 그 div 안에 갇힌다. */
  document.querySelector('[data-shell="top"]').outerHTML =
    `<header class="ui-top-nav" data-ui="top-nav"><div class="ui-top-nav__inner"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="ui-icon" data-icon="list"></i></button><a class="ui-top-nav__brand" href="index.html">느린 기록</a><nav class="ui-top-nav__links" aria-label="주요 메뉴">${NAV.map(n => `<a class="ui-top-nav__link" href="${n.href}"${cur(n)}>${n.label}</a>`).join("")}</nav><div class="ui-top-nav__actions"><a class="ui-btn ui-btn--ghost ui-btn--sm" href="../index.html"><i class="ui-icon" data-icon="arrow-left"></i>샘플 모음</a></div></div></header><div class="ui-mobile-menu" id="site-menu" data-ui="mobile-menu" hidden><div class="ui-mobile-menu__panel" aria-label="메뉴"><div class="ui-mobile-menu__head"><p class="ui-mobile-menu__title">느린 기록</p><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button></div><nav class="ui-mobile-menu__body" aria-label="전체 메뉴"><ul class="ui-mobile-menu__list">${NAV.map(n => `<li><a class="ui-mobile-menu__link" href="${n.href}"${cur(n)}>${n.label}<i class="ui-icon" data-icon="caret-right"></i></a></li>`).join("")}</ul></nav><div class="ui-mobile-menu__foot"><a class="ui-btn ui-btn--secondary ui-btn--lg" href="../index.html">샘플 모음으로</a></div></div></div>`;

  const foot = document.querySelector('[data-shell="foot"]');
  if (foot) foot.innerHTML =
    `<div class="ui-container"><div class="ui-cluster ui-cluster--16 ui-cluster--between app-foot"><p class="ui-text ui-text--sm ui-text--muted">느린 기록 · 한 달에 한 편씩 씁니다</p><p class="ui-text ui-text--sm ui-cluster ui-cluster--16">${NAV.map(n => `<a class="ui-link ui-link--subtle" href="${n.href}">${n.label}</a>`).join("")}<a class="ui-link ui-link--subtle" href="../index.html">샘플 모음</a></p></div></div>`;
})();
