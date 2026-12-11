/* 네 쪽이 같이 쓰는 앱 틀: 사이드바(팀 전환·쪽·프로젝트와 열린 이슈 수), 상단 막대, 휴대폰 메뉴 서랍.
   bundle.js 보다 먼저 실행돼, Cherrie 가 처음 훑을 때 완성된 마크업을 본다.
   개수는 데이터를 받은 뒤 app.js 가 [data-count] 칸에 채운다. */
(() => {
  const C = window.SampleCatalog;
  const params = new URLSearchParams(location.search);
  const team = C.TEAMS.filter(t => t.id === params.get("team"))[0] || C.TEAMS[0];
  const NAV = [
    { href: "index.html", page: "index", icon: "house", label: "내 할 일", count: "mine" },
    { href: "issues.html", page: "issues", icon: "list-bullets", label: "이슈", count: "open" },
    { href: "calendar.html", page: "calendar", icon: "calendar-blank", label: "일정" },
    { href: "team.html", page: "team", icon: "users", label: "팀원" }
  ];
  const shell = document.querySelector(".cherrie-app-shell");
  const page = shell.getAttribute("data-page");
  /* 상단 막대 제목은 쪽 제목(h2)과 같은 말을 쓰지 않고 상위 맥락을 둔다. 넓은 화면(1024px 이상)은 사이드가 상표를 보이므로 화면에서만 숨긴다(app.css) */
  const CONTEXT = team.name;
  const project = params.get("project");

  function item(n, on) {
    return `<li><a class="cherrie-sidebar__item" href="${n.href}"${on ? ' aria-current="page"' : ""}><i class="cherrie-icon" data-icon="${n.icon}"${on ? ' data-weight="fill"' : ""}></i><span class="cherrie-sidebar__label">${n.label}</span>${n.count ? `<span class="cherrie-sidebar__count" data-count="${n.count}"></span>` : ""}</a></li>`;
  }

  function teamMenu(suffix) {
    return `<div class="cherrie-menu-anchor app-team"><button type="button" class="cherrie-sidebar__item" data-cherrie="menu" aria-controls="team-menu${suffix}" aria-label="팀 바꾸기, 지금 ${team.name}"><i class="cherrie-icon" data-icon="users"></i><span class="cherrie-sidebar__label">${team.name}</span><i class="cherrie-icon" data-icon="caret-down"></i></button><div class="cherrie-menu" id="team-menu${suffix}" popover><div class="cherrie-menu__label" role="presentation">팀 바꾸기</div>${C.TEAMS.map(t => `<button type="button" class="cherrie-menu__item" role="menuitemradio" name="team${suffix}" aria-checked="${t.id === team.id}" data-value="${t.id}"><span class="cherrie-menu__check"><i class="cherrie-icon" data-icon="check"></i></span><span class="cherrie-menu__text">${t.name}</span></button>`).join("")}</div></div>`;
  }

  /* 휴대폰 메뉴 서랍은 서랍 머리가 이미 「한마당」이라 사이드바 이름 줄을 빼고 그린다 */
  function nav(suffix) {
    return `${suffix ? "" : '<p class="cherrie-sidebar__brand">한마당</p>'}${teamMenu(suffix)}<div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">${NAV.map(n => item(n, n.page === page && !(page === "issues" && project))).join("")}</ul></div><div class="cherrie-sidebar__group"><p class="cherrie-sidebar__group-title">프로젝트</p><ul class="cherrie-sidebar__list">${team.projects.map(p => item({ href: `issues.html?project=${p.id}`, icon: "folder", label: p.name, count: `project:${p.id}` }, page === "issues" && project === p.id)).join("")}</ul></div><div class="cherrie-sidebar__group"><ul class="cherrie-sidebar__list">${item({ href: "../system/samples.html", icon: "arrow-left", label: "샘플 모음" }, false)}</ul></div>`;
  }

  document.querySelector('[data-shell="side"]').innerHTML =
    `<nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">${nav("")}</nav>`;

  document.querySelector('[data-shell="top"]').innerHTML =
    `<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-app-shell__menu" data-cherrie-open="nav" aria-label="메뉴 열기" aria-haspopup="dialog"><i class="cherrie-icon" data-icon="list"></i></button><h1 class="cherrie-app-shell__title app-context">${CONTEXT}</h1><div class="cherrie-app-shell__spacer"></div><div class="cherrie-app-shell__actions"><div class="cherrie-popover-anchor"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" data-cherrie="popover" data-noti-btn aria-controls="noti-pop" aria-label="알림"><i class="cherrie-icon" data-icon="bell"></i></button><div class="cherrie-popover cherrie-popover--end" id="noti-pop" aria-labelledby="noti-pop-t" popover><h2 class="cherrie-popover__title" id="noti-pop-t">알림 <span class="cherrie-text cherrie-text--sm cherrie-text--muted" id="noti-pop-count"></span></h2><div class="cherrie-popover__body" id="noti-pop-body"><p class="cherrie-text cherrie-text--muted">불러오는 중</p></div><div class="cherrie-popover__foot"><a class="cherrie-btn cherrie-btn--text" href="index.html#t-noti" data-noti-link>모두 보기</a><button type="button" class="cherrie-btn cherrie-btn--secondary" id="noti-read-all" disabled>모두 읽음</button></div></div></div><span class="cherrie-avatar cherrie-avatar--sm" role="img" data-me-avatar aria-label="나"><i class="cherrie-icon" data-icon="user"></i></span></div>`;

  const drawer = document.createElement("dialog");
  drawer.className = "cherrie-overlay cherrie-overlay--drawer cherrie-app-shell__drawer";
  drawer.id = "nav";
  drawer.setAttribute("data-cherrie", "drawer");
  drawer.setAttribute("aria-label", "주 메뉴");
  drawer.innerHTML = `<section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel"><div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title">한마당</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div><div class="cherrie-drawer__body" data-cherrie-part="body"><nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="주 메뉴">${nav("-m")}</nav></div></section>`;
  shell.appendChild(drawer);

  /* 767px 이하: 메뉴 단추 대신 아래 탭 막대. 네 화면 뒤 「더 보기」가 팀 전환·프로젝트가 있는 서랍을 연다 */
  SampleTabBar.mount(NAV.concat([{ open: "nav", icon: "dots-three", label: "더 보기" }]), project ? "" : page);

  /* 팀을 고르면 같은 쪽을 그 팀으로 다시 연다 */
  document.addEventListener("cherrie-menu:select", e => {
    const item = e.detail && e.detail.item;
    if (!item || !item.closest(".app-team")) return;
    const p = new URLSearchParams(location.search);
    p.set("team", item.getAttribute("data-value"));
    p.delete("project"); p.delete("open");
    location.search = p.toString();
  });
})();

/* 알림 영역. 쪽마다 하나만 둔다(Cherrie.get("toast-region").show). */
document.body.insertAdjacentHTML("beforeend", '<div class="cherrie-toast-region" data-cherrie="toast" id="toast-region"></div>');
