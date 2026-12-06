/* 앱 틀 샘플(commerce·finance·workspace)의 휴대폰 아래 탭 막대(MobileNav).
   767px 이하에서 상단 막대의 메뉴 단추(햄버거) 대신 주요 화면 4~5개를 탭으로 보인다. 768px 이상에서는 사이드바가 같은 일을 해 숨긴다.
   막대는 고정(--fixed)하지 않고 앱 틀 아래 흐름에 둔다. 앱 틀 높이를 막대만큼 줄여(tab-bar.css) 본문 끝과 ActionBar 가 막대에 가리지 않는다.
   SampleTabBar.mount(items, page): items 는 { href, page, icon, label } 또는 서랍을 여는 { open: "서랍 id", icon, label }.
   각 사이트의 shell.js 가 bundle.js 보다 먼저 부른다. */
(() => {
  function icon(name) {
    return `<span class="ui-mobile-nav__icon"><i class="ui-icon" data-icon="${name}"></i><i class="ui-icon" data-icon="${name}" data-weight="fill"></i></span>`;
  }
  function item(n, page) {
    const label = `<span class="ui-mobile-nav__label">${n.label}</span>`;
    if (n.open) return `<button type="button" class="ui-mobile-nav__item" data-ui-open="${n.open}" aria-haspopup="dialog">${icon(n.icon)}${label}</button>`;
    return `<a class="ui-mobile-nav__item" href="${n.href}"${n.page === page ? ' aria-current="page"' : ""}>${icon(n.icon)}${label}</a>`;
  }
  function mount(items, page) {
    const nav = document.createElement("nav");
    nav.className = "ui-mobile-nav app-tab-bar";
    nav.setAttribute("data-ui", "mobile-nav");
    nav.setAttribute("aria-label", "하단 메뉴");
    nav.innerHTML = items.map(n => item(n, page)).join("");
    document.body.appendChild(nav);
    return nav;
  }
  window.SampleTabBar = { mount };
})();
