/* 「샘플 모음」(../system/samples.html, 문서 사이트의 샘플 사이트 목록)으로 돌아가는 링크. 모든 샘플 사이트가 이 파일 하나로 같은 모양·같은 자리에 둔다.
   - 위 막대(cherrie-top-nav, cherrie-app-shell__top): 오른쪽 동작 묶음의 맨 앞. ghost sm 단추, 화살표 없음
     (docs/principles.md 「단추와 링크 끝에 →·↗를 붙이지 않는다」. 앞에 ← 를 붙이는 것도 같은 장식이다).
   - 휴대폰 메뉴(cherrie-mobile-menu): 목록의 맨 끝 항목. 다른 항목과 같은 꺾쇠(caret-right)를 쓴다. 메뉴 바닥 단추로 두지 않는다.
   - 앱 틀 서랍(cherrie-sidebar): 마지막 묶음의 한 항목.
   각 사이트의 shell.js 보다 먼저 불러온다: <script src="../shared/sample-link.js"></script> */
(() => {
  const HREF = "../system/samples.html";
  const LABEL = "샘플 모음";
  window.SampleLink = {
    href: HREF,
    label: LABEL,
    top() { return `<a class="cherrie-btn cherrie-btn--text cherrie-btn--sm" href="${HREF}">${LABEL}</a>`; },
    menuItem() { return `<li><a class="cherrie-mobile-menu__link" href="${HREF}">${LABEL}<i class="cherrie-icon" data-icon="caret-right"></i></a></li>`; },
    sidebarGroup() { return `<div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list"><li><a class="cherrie-sidebar__item" href="${HREF}"><i class="cherrie-icon" data-icon="squares-four"></i><span class="cherrie-sidebar__label">${LABEL}</span></a></li></ul></div>`; }
  };
})();
