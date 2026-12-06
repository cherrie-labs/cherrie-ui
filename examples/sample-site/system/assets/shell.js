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

  /* 테마: 밝음·어두움·자동(시스템). 고른 값은 localStorage 에 두고 html[data-theme] 에 건다.
     미리보기 iframe 은 주소의 ?theme= 로 같은 값을 받는다(components/standalone.js). */
  const THEMES = [{ v: "light", label: "밝음" }, { v: "dark", label: "어두움" }, { v: "system", label: "자동" }];
  let theme = "system";
  try { theme = localStorage.getItem("armatura-docs-theme") || "system"; } catch (e) { /* 저장소를 못 쓰면 시스템 설정 */ }
  function applyTheme(t) {
    theme = t;
    if (t === "system") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
  }
  applyTheme(theme);
  const themeSwitch = `<div class="ui-segmented ui-segmented--sm" data-ui="segmented" role="radiogroup" aria-label="테마" data-theme-switch><span class="ui-segmented__thumb" aria-hidden="true"></span>${THEMES.map(t => `<label class="ui-segmented__item"><input class="ui-segmented__input" type="radio" name="site-theme" value="${t.v}"${t.v === theme ? " checked" : ""}><span>${t.label}</span></label>`).join("")}</div>`;

  document.querySelector('[data-shell="top"]').outerHTML =
    `<header class="ui-top-nav" data-ui="top-nav"><div class="ui-top-nav__inner"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="site-menu" aria-label="메뉴 열기" aria-haspopup="dialog" aria-expanded="false"><i class="ui-icon" data-icon="list"></i></button><a class="ui-top-nav__brand" href="${href("index.html")}">Armatura</a><nav class="ui-top-nav__links" aria-label="주요 메뉴">${NAV.map(n => `<a class="ui-top-nav__link" href="${href(n.href)}"${cur(n)}>${n.label}</a>`).join("")}</nav><div class="ui-top-nav__actions">${themeSwitch}<a class="ui-btn ui-btn--ghost ui-btn--sm app-top-samples" href="../index.html">샘플 모음</a></div></div></header><dialog class="ui-mobile-menu" id="site-menu" data-ui="mobile-menu" aria-label="메뉴"><div class="ui-mobile-menu__panel"><div class="ui-mobile-menu__head"><p class="ui-mobile-menu__title">Armatura</p><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button></div><nav class="ui-mobile-menu__body" aria-label="전체 메뉴"><ul class="ui-mobile-menu__list">${NAV.map(n => `<li><a class="ui-mobile-menu__link" href="${href(n.href)}"${cur(n)}>${n.label}<i class="ui-icon" data-icon="caret-right"></i></a></li>`).join("")}<li><a class="ui-mobile-menu__link" href="../index.html">샘플 모음<i class="ui-icon" data-icon="caret-right"></i></a></li></ul></nav></div></dialog>`;

  document.addEventListener("change", e => {
    if (!e.target.matches('[data-theme-switch] input')) return;
    applyTheme(e.target.value);
    try { localStorage.setItem("armatura-docs-theme", theme); } catch (err) { /* 저장 못 해도 이 쪽에서는 바뀐다 */ }
    document.dispatchEvent(new CustomEvent("docs:theme", { detail: { theme } }));
  });
  /* 미리보기에 넘길 테마: 자동이면 지금 시스템 설정을 읽는다 */
  window.SystemTheme = () => theme !== "system" ? theme
    : (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  /* 자동일 때 운영체제 테마가 바뀌면 미리보기도 다시 열도록 같은 알림을 보낸다 */
  if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (theme === "system") document.dispatchEvent(new CustomEvent("docs:theme", { detail: { theme } }));
  });
})();
