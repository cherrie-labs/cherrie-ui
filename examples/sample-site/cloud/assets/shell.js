/* 세 쪽이 함께 쓰는 겉: 예시 안내 띠, 공지 띠, 상단 막대(TopNav --center), 휴대폰 메뉴, 어두운 바닥글.
   bundle.js 보다 먼저 불러와 자리표시(#shell-top·#shell-foot)를 바꿔 둔다. 그래야 bundle.js 가 부품을 붙일 때 요소가 있다.
   지금 쪽은 <body data-page="home|service|pricing"> 로 정한다. */
(() => {
  const page = document.body.getAttribute("data-page") || "home";
  const SAMPLES = "../system/samples.html";
  /* 메뉴: [글자, 주소, 지금 쪽이면 aria-current 값을 줄 쪽 이름] */
  const LINKS = [
    ["제품 소개", "service.html", "service"],
    ["문서", "service.html#api", ""],
    ["요금제", "pricing.html", "pricing"],
    ["고객지원", "pricing.html#faq", ""],
    ["이용사례", "index.html#cases", ""]
  ];
  const cur = p => (p && p === page ? ' aria-current="page"' : "");

  const top = `
<a class="cherrie-app-shell__skip" href="#main">본문으로 건너뛰기</a>
<div class="cherrie-banner app-note-band" role="status">
  <p class="cherrie-banner__text"><span class="cherrie-banner__title">예시 화면입니다</span><span class="app-band-more">. 띄움은 Armatura 샘플을 위해 지어낸 서비스이고, 회사·팀·요금·전화번호는 모두 예시 데이터입니다. </span><span class="app-band-sep" aria-hidden="true"> · </span><a class="cherrie-banner__link" href="${SAMPLES}">샘플 모음</a></p>
</div>
<div class="cherrie-banner cherrie-banner--brand app-notice" data-cherrie="banner" role="status" id="notice">
  <i class="cherrie-icon cherrie-banner__icon" data-icon="bell"></i>
  <p class="cherrie-banner__text"><span class="cherrie-banner__title">12월 6일(일) 02:00~04:00 서울 리전 빌드 서버를 점검합니다.</span> <a class="cherrie-banner__link" href="index.html#news">공지 보기</a></p>
  <button type="button" class="cherrie-banner__close" data-cherrie-close aria-label="공지 닫기"><i class="cherrie-icon" data-icon="x"></i></button>
</div>
<header class="cherrie-top-nav cherrie-top-nav--center" data-cherrie="top-nav">
  <div class="cherrie-top-nav__inner">
    <button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="cherrie-icon" data-icon="list"></i></button>
    <a class="cherrie-top-nav__brand" href="index.html">띄움</a>
    <nav class="cherrie-top-nav__links" aria-label="주요 메뉴">
      ${LINKS.map(([t, h, p]) => `<a class="cherrie-top-nav__link" href="${h}"${cur(p)}>${t}</a>`).join("\n      ")}
    </nav>
    <div class="cherrie-top-nav__actions">
      <!-- 「샘플 모음」 링크는 모든 샘플이 같은 모양·자리다(../shared/sample-link.js 머리 주석) -->
      <a class="cherrie-btn cherrie-btn--text app-hide-narrow" href="${SAMPLES}">샘플 모음</a>
      <a class="cherrie-btn cherrie-btn--primary" href="index.html#start">로그인</a>
      <a class="cherrie-btn cherrie-btn--secondary app-hide-narrow" href="index.html#start">회원가입</a>
    </div>
  </div>
</header>
<dialog class="cherrie-mobile-menu" id="site-menu" data-cherrie="mobile-menu" aria-label="메뉴">
  <div class="cherrie-mobile-menu__panel">
    <div class="cherrie-mobile-menu__head"><p class="cherrie-mobile-menu__title">띄움</p><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>
    <nav class="cherrie-mobile-menu__body" aria-label="전체 메뉴">
      <ul class="cherrie-mobile-menu__list">
        ${LINKS.map(([t, h, p]) => `<li><a class="cherrie-mobile-menu__link" href="${h}"${cur(p)}>${t}<i class="cherrie-icon" data-icon="caret-right"></i></a></li>`).join("\n        ")}
        <li><a class="cherrie-mobile-menu__link" href="${SAMPLES}">샘플 모음<i class="cherrie-icon" data-icon="caret-right"></i></a></li>
      </ul>
    </nav>
    <div class="cherrie-mobile-menu__foot cherrie-stack cherrie-stack--tight"><a class="cherrie-btn cherrie-btn--primary cherrie-btn--lg" href="index.html#start">로그인</a><a class="cherrie-btn cherrie-btn--secondary cherrie-btn--lg" href="index.html#start">회원가입</a></div>
  </div>
</dialog>`;

  /* 바닥글은 어두운 테마 섬(data-theme="dark")이다. 밝은 쪽에서도 어두운 면과 그 면에 맞는 글자색을 토큰이 준다 */
  const foot = `
<footer class="app-footer" data-theme="dark">
  <div class="cherrie-container cherrie-stack cherrie-stack--block">
    <div class="cherrie-grid cherrie-grid--12">
      <div class="cherrie-grid__span-4 cherrie-stack cherrie-stack--tight">
        <p class="cherrie-heading cherrie-heading--4">고객센터</p>
        <p class="app-footer__tel">0000-0000</p>
        <p class="cherrie-text cherrie-text--sm cherrie-text--muted">평일 10:00~17:00(토·일·공휴일 쉼). 예시 번호라 걸리지 않습니다.</p>
      </div>
      <div class="cherrie-grid__span-4 cherrie-stack cherrie-stack--tight">
        <p class="cherrie-heading cherrie-heading--4">문의</p>
        <ul class="app-footer__links">
          <li><a href="index.html#start"><span>영업 문의</span><span class="cherrie-text cherrie-text--sm cherrie-text--subtle">요금 견적, 연 단위 계약, 제휴</span></a></li>
          <li><a href="service.html#api"><span>기술 문의</span><span class="cherrie-text cherrie-text--sm cherrie-text--subtle">배포 오류, CLI, 장애 신고</span></a></li>
        </ul>
      </div>
      <nav class="cherrie-grid__span-4 cherrie-stack cherrie-stack--tight" aria-label="바닥글 메뉴">
        <p class="cherrie-heading cherrie-heading--4">안내</p>
        <ul class="app-footer__links">
          <li><a href="index.html">회사 소개</a></li>
          <li><a href="pricing.html#faq">이용약관</a></li>
          <li><a href="pricing.html#faq"><strong>개인정보처리방침</strong></a></li>
          <li><a href="${SAMPLES}">샘플 모음</a></li>
        </ul>
      </nav>
    </div>
    <hr class="cherrie-divider">
    <div class="cherrie-stack cherrie-stack--tight">
      <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">(주)띄움(예시 회사) · 사업자등록번호 000-00-00000 · 통신판매업 신고 제0000-예시-0000호 · 서울특별시 예시구 예시로 00</p>
      <p class="cherrie-text cherrie-text--sm cherrie-text--subtle">띄움은 Armatura 디자인 시스템의 샘플 화면입니다. 회사·상품·요금·번호는 지어낸 것이고, 이 화면에서 누른 것은 어디에도 저장되지 않습니다.</p>
    </div>
  </div>
</footer>`;

  const t = document.getElementById("shell-top");
  if (t) t.outerHTML = top;
  const f = document.getElementById("shell-foot");
  if (f) f.outerHTML = foot;
})();
