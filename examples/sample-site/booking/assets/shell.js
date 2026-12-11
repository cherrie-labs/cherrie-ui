/* 네 쪽이 같이 쓰는 위쪽 내비게이션·휴대폰 메뉴·바닥 글을 채운다.
   bundle.js 보다 먼저 실행돼, Cherrie 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", label: "찾기" },
    { href: "mine.html", page: "mine", label: "내 예약" }
  ];
  /* 상세·예약 쪽은 「찾기」 아래에 있어 그 메뉴를 지금 자리로 둔다 */
  const page = { detail: "index", reserve: "index" }[document.body.getAttribute("data-page")] || document.body.getAttribute("data-page");

  const top = document.querySelector('[data-shell="top"]');
  top.outerHTML =
    `<header class="cherrie-top-nav" data-cherrie="top-nav"><div class="cherrie-top-nav__inner"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button><a class="cherrie-top-nav__brand" href="index.html">자리</a><nav class="cherrie-top-nav__links" aria-label="주요 메뉴">${NAV.map(n => `<a class="cherrie-top-nav__link" href="${n.href}"${n.page === page ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}</nav><div class="cherrie-top-nav__actions">${SampleLink.top()}</div></div></header><dialog class="cherrie-mobile-menu" id="site-menu" data-cherrie="mobile-menu" aria-label="메뉴"><div class="cherrie-mobile-menu__panel"><div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">자리</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div><nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴"><ul class="cherrie-mobile-menu__list">${NAV.map(n => `<li><a class="cherrie-mobile-menu__link" href="${n.href}"${n.page === page ? ' aria-current="page"' : ""}>${n.label}<i class="cherrie-icon" data-icon="caret-right"></i></a></li>`).join("")}${SampleLink.menuItem()}</ul></nav></div></dialog>`;

  const foot = document.querySelector('[data-shell="foot"]');
  if (foot) {
    foot.outerHTML = '<footer class="app-foot"><div class="cherrie-container"><p class="cherrie-text cherrie-text--sm cherrie-text--subtle">자리는 Cherrie 샘플을 위해 지어낸 예약 서비스입니다. 공방·진행자·예약은 모두 예시 데이터이고, 결제는 일어나지 않습니다.</p></div></footer>';
  }
})();

/* 알림 영역. 쪽마다 하나만 둔다(Cherrie.get("toast-region").show). */
document.body.insertAdjacentHTML("beforeend", '<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>');
