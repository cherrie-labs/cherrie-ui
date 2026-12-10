/* 네 쪽이 같이 쓰는 틀(위쪽 막대·휴대폰 메뉴·바닥글)을 채운다.
   bundle.js 보다 먼저 실행돼, Armatura 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", label: "글" },
    { href: "archive.html", page: "archive", label: "보관함" },
    { href: "about.html", page: "about", label: "소개" }
  ];
  /* 글 쪽(post)은 「글」 목록 아래에 있어 그 메뉴를 지금 자리로 둔다 */
  const page = document.body.getAttribute("data-page") === "post" ? "index" : document.body.getAttribute("data-page");

  function cur(n) { return n.page === page ? ' aria-current="page"' : ""; }

  /* 자리표시 div 를 막대와 메뉴로 바꿔 끼운다. 감싸는 div 가 남으면 막대의 sticky 가 그 div 안에 갇힌다. */
  document.querySelector('[data-shell="top"]').outerHTML =
    `<header class="cherrie-top-nav" data-cherrie="top-nav"><div class="cherrie-top-nav__inner"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button><a class="cherrie-top-nav__brand" href="index.html">느린 기록</a><nav class="cherrie-top-nav__links" aria-label="주요 메뉴">${NAV.map(n => `<a class="cherrie-top-nav__link" href="${n.href}"${cur(n)}>${n.label}</a>`).join("")}</nav><div class="cherrie-top-nav__actions">${SampleLink.top()}</div></div></header><dialog class="cherrie-mobile-menu" id="site-menu" data-cherrie="mobile-menu" aria-label="메뉴"><div class="cherrie-mobile-menu__panel"><div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">느린 기록</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div><nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴"><ul class="cherrie-mobile-menu__list">${NAV.map(n => `<li><a class="cherrie-mobile-menu__link" href="${n.href}"${cur(n)}>${n.label}<i class="cherrie-icon" data-icon="caret-right"></i></a></li>`).join("")}${SampleLink.menuItem()}</ul></nav></div></dialog>`;

  const foot = document.querySelector('[data-shell="foot"]');
  if (foot) foot.innerHTML =
    `<div class="cherrie-container"><div class="cherrie-cluster cherrie-cluster--group cherrie-cluster--between app-foot"><p class="cherrie-text cherrie-text--sm cherrie-text--muted">느린 기록 · 한 달에 한 편씩 씁니다</p><p class="cherrie-text cherrie-text--sm cherrie-cluster cherrie-cluster--16">${NAV.map(n => `<a class="cherrie-link cherrie-link--subtle" href="${n.href}">${n.label}</a>`).join("")}<a class="cherrie-link cherrie-link--subtle" href="../system/samples.html">샘플 모음</a></p></div></div>`;
})();
