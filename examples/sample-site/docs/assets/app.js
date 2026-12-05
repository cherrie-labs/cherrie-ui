/* 네 쪽이 함께 쓰는 동작: 불러오기(불러오는 중·오류·다시 시도), 버전 고르기와 옛 버전 띠,
   검색 팔레트, 이 쪽의 목차와 지금 읽는 절 표시, 이전·다음 쪽.
   쪽 본문은 각 HTML 의 <template id="doc"> 에 손으로 적어 두고, 불러오기가 끝나면 꺼내 붙인다. */
(() => {
  const S = window.DocsSite, SH = window.DocsShell;
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";
  const esc = SH.esc;

  function vnum(v) { const p = String(v).split("."); return Number(p[0]) * 100 + Number(p[1] || 0); }

  /* 화면 안 링크가 시나리오와 버전을 잃지 않게 한다 */
  function withParams(href) {
    if (!/\.html(\?|#|$)/.test(href) || /^https?:|^\.\.\//.test(href)) return href;
    let hash = "";
    const i = href.indexOf("#");
    if (i >= 0) { hash = href.slice(i); href = href.slice(0, i); }
    const keep = [];
    if (scenario !== "default") keep.push(`scenario=${encodeURIComponent(scenario)}`);
    if (SH.version !== S.LATEST) keep.push(`v=${encodeURIComponent(SH.version)}`);
    if (!keep.length) return href + hash;
    return href + (!href.includes("?") ? "?" : "&") + keep.join("&") + hash;
  }
  function keepParams(root) {
    (root || document).querySelectorAll("a[href]").forEach(a => {
      if (!a.hasAttribute("data-href")) a.setAttribute("data-href", a.getAttribute("href"));
      const h = a.getAttribute("data-href");
      if (h && h.charAt(0) !== "#") a.setAttribute("href", withParams(h));
    });
  }

  function emptyState(o) {
    return `<section class="ui-empty${o.tone ? ` ui-empty--${o.tone}` : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="ui-empty__mark"><i class="ui-icon" data-icon="${o.icon}"></i></div><h2 class="ui-empty__title">${esc(o.title)}</h2>${o.text ? `<p class="ui-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="ui-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* 버전: 최신이 아니면 위에 띠를 올린다. 2.x 처럼 지원이 끝난 버전은 그 날짜도 쓴다. */
  function renderBanner() {
    const slot = document.getElementById("banner");
    const v = S.VERSIONS.filter(x => x.id === SH.version)[0];
    if (!v || v.id === S.LATEST) { slot.innerHTML = ""; return; }
    const text = v.endOfSupport
      ? `${v.id} 지원은 ${v.endOfSupport}에 끝났고, 보안 수정도 나오지 않습니다. 최신 ${S.LATEST}로 옮기는 법은 변경 기록의 「2.x에서 3.0으로 옮기기」에 있습니다.`
      : `최신은 ${S.LATEST}입니다. 이 버전에 없는 함수는 각 절에 따로 표시했습니다.`;
    slot.innerHTML = `<div class="ui-banner-stack"><div class="ui-banner ui-banner--warning" data-ui="banner" role="status"><i class="ui-icon ui-banner__icon" data-icon="warning"></i><p class="ui-banner__text"><span class="ui-banner__title">옛 버전(${esc(v.id)}) 문서입니다.</span> ${esc(text)}</p><div class="ui-banner__actions"><button type="button" class="ui-btn ui-btn--secondary ui-btn--sm" data-latest>최신 문서 보기</button></div></div></div>`;
    slot.querySelector("[data-latest]").addEventListener("click", () => { setVersion(S.LATEST); });
  }

  /* 고른 버전에 없는 절(data-since 가 더 큰 것)에 알림 상자를 붙인다 */
  function markSince(view) {
    view.querySelectorAll("[data-since-note]").forEach(n => { n.remove(); });
    view.querySelectorAll("[data-since]").forEach(sec => {
      const since = sec.getAttribute("data-since");
      if (vnum(SH.version) >= vnum(since)) return;
      const note = document.createElement("div");
      note.className = "ui-alert";
      note.setAttribute("role", "status");
      note.setAttribute("data-since-note", "");
      note.innerHTML = `<i class="ui-icon" data-icon="info"></i><div class="ui-alert__body"><div class="ui-alert__title">${esc(since)}에서 생긴 함수입니다</div><div class="ui-alert__text">고른 버전(${esc(SH.version)})에는 없습니다. 쓰려면 ${esc(since)} 이상으로 올립니다.</div></div>`;
      /* 함수 제목(h2) 바로 아래 배지 줄(.app-sig) 다음에 둔다 */
      const after = sec.nextElementSibling && sec.nextElementSibling.classList.contains("app-sig") ? sec.nextElementSibling : sec;
      after.insertAdjacentElement("afterend", note);
    });
  }

  function setVersion(id) {
    SH.version = id;
    const url = new URL(location.href);
    if (id === S.LATEST) url.searchParams.delete("v"); else url.searchParams.set("v", id);
    history.replaceState(null, "", url);
    document.querySelectorAll("[data-version-select]").forEach(s => { s.value = id; });
    keepParams();
    renderBanner();
    const view = document.getElementById("view");
    if (view) markSince(view);
  }

  /* 이 쪽의 목차: 본문 h2 를 모으고, 화면 위쪽에 걸린 절을 aria-current 로 표시한다 */
  let spy = null;
  function renderToc(view) {
    const toc = document.getElementById("toc");
    const heads = Array.prototype.slice.call(view.querySelectorAll(".ui-prose > h2[id], .ui-prose section > h2[id]"));
    heads.forEach(h => {
      if (h.querySelector(".ui-prose__anchor")) return;
      const a = document.createElement("a");
      a.className = "ui-prose__anchor"; a.href = `#${h.id}`; a.textContent = "#";
      a.setAttribute("aria-label", `${h.textContent} 절 링크`);
      h.appendChild(a);
    });
    if (!heads.length) { toc.innerHTML = ""; return; }
    toc.innerHTML = `<nav class="app-toc" aria-labelledby="toc-t"><p class="ui-text ui-text--sm ui-text--strong" id="toc-t">이 쪽의 목차</p><ul class="app-toc__list ui-text ui-text--sm">${heads.map(h => {
  const label = h.getAttribute("data-toc") || h.firstChild.textContent;
  return `<li><a class="ui-link ui-link--subtle app-toc__link" href="#${h.id}">${esc(label)}</a></li>`;
}).join("")}</ul></nav>`;
    const links = toc.querySelectorAll(".app-toc__link");
    function mark(id) { links.forEach(l => { if (l.getAttribute("href") === `#${id}`) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); }); }
    mark(heads[0].id);
    if (spy) spy.disconnect();
    const visible = {};
    spy = new IntersectionObserver(entries => {
      entries.forEach(e => { visible[e.target.id] = e.isIntersecting; });
      const first = heads.filter(h => visible[h.id])[0];
      if (first) mark(first.id);
    }, { rootMargin: "-56px 0px -60% 0px" });
    heads.forEach(h => { spy.observe(h); });
  }

  /* 이전·다음 쪽 */
  function renderPager() {
    const slot = document.getElementById("pager");
    const i = S.PAGES.map(p => p.page).indexOf(SH.page);
    const prev = S.PAGES[i - 1], next = S.PAGES[i + 1];
    /* 없는 쪽은 빈 칸을 그리지 않는다. 표기는 블로그와 같다: 「← 이전 쪽」, 「다음 쪽 →」(오른쪽 정렬) */
    function card(p, dir) {
      if (!p) return "";
      const label = dir === "prev" ? `<i class="ui-icon" data-icon="arrow-left" aria-hidden="true"></i> 이전 쪽` : `다음 쪽 <i class="ui-icon" data-icon="arrow-right" aria-hidden="true"></i>`;
      return `<a class="ui-card ui-card--interactive app-pager__${dir}" href="${p.href}"><div class="ui-card__head"><div><div class="ui-card__meta">${label}</div><h2 class="ui-card__title">${esc(p.title)}</h2></div></div></a>`;
    }
    if (!prev && !next) { slot.innerHTML = ""; return; }
    slot.innerHTML = `<nav class="ui-grid ui-grid--2 ui-grid--gap-16 app-pager" aria-label="이전 쪽과 다음 쪽">${card(prev, "prev")}${card(next, "next")}</nav>`;
  }

  function setupSearch() {
    const el = document.getElementById("search");
    Armatura.commandPalette.setItems(el, S.SEARCH);
    el.addEventListener("ui-command:run", e => {
      const href = withParams(e.detail.item.href);
      const here = location.pathname.split("/").pop() || "index.html";
      if (href.split(/[?#]/)[0] === here && href.includes("#")) location.hash = href.slice(href.indexOf("#"));
      else location.href = href;
    });
    /* ?q= 로 열면 검색어를 넣은 채 팔레트를 연다(검색 결과 없음 상태를 주소로 보이려고) */
    const q = params.get("q");
    if (q) {
      Armatura.commandPalette.open(el);
      const input = el.querySelector(".ui-command-palette__input");
      input.value = q;
      input.dispatchEvent(new Event("input"));
    }
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → 본문. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render) {
    function ready(fn) {
      if (window.Armatura && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
    }
    ready(() => {
      const view = document.getElementById("view");
      const loading = view.innerHTML;
      keepParams();
      renderBanner();
      setupSearch();
      document.querySelectorAll("[data-version-select]").forEach(s => {
        s.addEventListener("change", () => { setVersion(s.value); });
      });
      function attempt() {
        view.setAttribute("aria-busy", "true");
        view.innerHTML = loading;
        document.getElementById("pager").innerHTML = "";
        document.getElementById("toc").innerHTML = "";
        window.DocsData.load(scenario).then(data => {
          view.removeAttribute("aria-busy");
          view.innerHTML = "";
          view.appendChild(document.getElementById("doc").content.cloneNode(true));
          if (render) render(data, view);
          markSince(view);
          renderToc(view);
          renderPager();
          keepParams();
          if (location.hash) {
            const t = document.getElementById(location.hash.slice(1));
            if (t) t.scrollIntoView();
          }
        }, err => {
          view.removeAttribute("aria-busy");
          view.innerHTML = emptyState({ tone: "danger", icon: "warning-circle", title: "문서를 불러오지 못했습니다",
            text: `${err.message} 잠시 뒤 다시 시도해 주세요. 왼쪽 목차로 다른 쪽을 열 수는 있습니다.`,
            action: '<button type="button" class="ui-btn ui-btn--secondary" data-retry>다시 시도</button>' });
          view.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
      /* ?nav=open 은 문서 트리 서랍을 연 채로 시작한다(좁은 폭 점검용) */
      if (params.get("nav") === "open") Armatura.drawer.open("nav");
    });
  }

  window.Docs = { boot, esc, scenario, withParams, keepParams, setVersion };
})();
