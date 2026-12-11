/* 네 쪽이 같이 쓰는 틀(위쪽 막대·휴대폰 메뉴·바닥글)을 채운다.
   bundle.js 보다 먼저 실행돼, Cherrie 가 처음 훑을 때 완성된 마크업을 본다. */
(() => {
  const NAV = [
    { href: "index.html", page: "index", label: "게시판" },
    { href: "write.html", page: "write", label: "글쓰기" },
    { href: "profile.html?u=me", page: "me", label: "내 활동" }
  ];
  let page = document.body.getAttribute("data-page");
  /* 내 프로필을 볼 때만 「내 활동」이 현재 쪽이다 */
  if (page === "profile" && (new URLSearchParams(location.search).get("u") || "me") === "me") page = "me";
  if (page === "thread") page = "index";

  function cur(n) { return n.page === page ? ' aria-current="page"' : ""; }

  document.querySelector('[data-shell="top"]').outerHTML =
    `<header class="cherrie-top-nav" data-cherrie="top-nav"><div class="cherrie-top-nav__inner"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button><a class="cherrie-top-nav__brand" href="index.html">마실</a><nav class="cherrie-top-nav__links" aria-label="주요 메뉴">${NAV.map(n => `<a class="cherrie-top-nav__link" href="${n.href}"${cur(n)}>${n.label}</a>`).join("")}</nav><div class="cherrie-top-nav__actions">${SampleLink.top()}<a class="cherrie-top-nav__avatar" href="profile.html?u=me" aria-label="내 프로필(보리차)" data-shell="me"><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true">보</span></a></div></div></header><dialog class="cherrie-mobile-menu" id="site-menu" data-cherrie="mobile-menu" aria-label="메뉴"><div class="cherrie-mobile-menu__panel"><div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">마실</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div><nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴"><ul class="cherrie-mobile-menu__list">${NAV.map(n => `<li><a class="cherrie-mobile-menu__link" href="${n.href}"${cur(n)}>${n.label}<i class="cherrie-icon" data-icon="caret-right"></i></a></li>`).join("")}${SampleLink.menuItem()}</ul></nav></div></dialog>`;

  const foot = document.querySelector('[data-shell="foot"]');
  if (foot) foot.innerHTML =
    `<div class="cherrie-container"><div class="cherrie-cluster cherrie-cluster--block cherrie-cluster--between"><p class="cherrie-text cherrie-text--sm cherrie-text--muted">마실 · 자전거·사진·텃밭·걷기 모임이 함께 쓰는 동네 게시판(예시)</p><p class="cherrie-text cherrie-text--sm cherrie-cluster cherrie-cluster--16">${NAV.map(n => `<a class="cherrie-link cherrie-link--subtle" href="${n.href}">${n.label}</a>`).join("")}<a class="cherrie-link cherrie-link--subtle" href="../system/samples.html">샘플 모음</a></p></div></div>`;
})();

/* 알림 영역. 쪽마다 하나만 둔다(Cherrie.get("toast-region").show). */
document.body.insertAdjacentHTML("beforeend", '<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>');
