/* 네 쪽이 같이 쓰는 위쪽 내비게이션·휴대폰 메뉴·바닥 글을 채운다.
   bundle.js 보다 먼저 실행돼, Armatura 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", label: "찾기" },
    { href: "mine.html", page: "mine", label: "내 예약" }
  ];
  /* 상세·예약 쪽은 「찾기」 아래에 있어 그 메뉴를 지금 자리로 둔다 */
  const page = { detail: "index", reserve: "index" }[document.body.getAttribute("data-page")] || document.body.getAttribute("data-page");

  const top = document.querySelector('[data-shell="top"]');
  top.outerHTML =
    `<header class="ui-top-nav" data-ui="top-nav"><div class="ui-top-nav__inner"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="ui-icon" data-icon="list"></i></button><a class="ui-top-nav__brand" href="index.html">자리</a><nav class="ui-top-nav__links" aria-label="주요 메뉴">${NAV.map(n => `<a class="ui-top-nav__link" href="${n.href}"${n.page === page ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}</nav><div class="ui-top-nav__actions">${SampleLink.top()}</div></div></header><div class="ui-mobile-menu" id="site-menu" data-ui="mobile-menu" hidden><div class="ui-mobile-menu__panel" aria-label="메뉴"><div class="ui-mobile-menu__head"><p class="ui-mobile-menu__title">자리</p><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button></div><nav class="ui-mobile-menu__body" aria-label="전체 메뉴"><ul class="ui-mobile-menu__list">${NAV.map(n => `<li><a class="ui-mobile-menu__link" href="${n.href}"${n.page === page ? ' aria-current="page"' : ""}>${n.label}<i class="ui-icon" data-icon="caret-right"></i></a></li>`).join("")}${SampleLink.menuItem()}</ul></nav></div></div>`;

  const foot = document.querySelector('[data-shell="foot"]');
  if (foot) {
    foot.outerHTML = '<footer class="app-foot"><div class="ui-container"><p class="ui-text ui-text--sm ui-text--subtle">자리는 Armatura 샘플을 위해 지어낸 예약 서비스입니다. 공방·진행자·예약은 모두 예시 데이터이고, 결제는 일어나지 않습니다.</p></div></footer>';
  }
})();
