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
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}"></i></div><h2 class="cherrie-empty__title">${esc(o.title)}</h2>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* 버전: 최신이 아니면 위에 띠를 올린다. 2.x 처럼 지원이 끝난 버전은 그 날짜도 쓴다. */
  function renderBanner() {
    const slot = document.getElementById("banner");
    const v = S.VERSIONS.filter(x => x.id === SH.version)[0];
    if (!v || v.id === S.LATEST) { slot.innerHTML = ""; return; }
    const text = v.endOfSupport
      ? `${v.id} 지원은 ${v.endOfSupport}에 끝났고, 보안 수정도 나오지 않습니다. 최신 ${S.LATEST}로 옮기는 법은 변경 기록의 「2.x에서 3.0으로 옮기기」에 있습니다.`
      : `최신은 ${S.LATEST}입니다. 이 버전에 없는 함수는 각 절에 따로 표시했습니다.`;
    slot.innerHTML = `<div class="cherrie-banner-stack"><div class="cherrie-banner cherrie-banner--warning" data-cherrie="banner" role="status"><i class="cherrie-icon cherrie-banner__icon" data-icon="warning"></i><p class="cherrie-banner__text"><span class="cherrie-banner__title">옛 버전(${esc(v.id)}) 문서입니다.</span> ${esc(text)}</p><div class="cherrie-banner__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm" data-latest>최신 문서 보기</button></div></div></div>`;
    slot.querySelector("[data-latest]").addEventListener("click", () => { setVersion(S.LATEST); });
  }

  /* 고른 버전에 없는 절(data-since 가 더 큰 것)은 제목 아래 배지 줄을 「2.4에 없음 · 3.0부터」 배지 하나로 바꾼다.
     함수마다 같은 알림 상자를 되풀이하지 않는다. 몇 개가 없는지는 쪽 머리 설명(#api-desc) 한 곳에서 말한다 */
  function markSince(view) {
    const old = vnum(SH.version) < vnum(S.LATEST);
    let missing = 0, total = 0;
    view.querySelectorAll(".cherrie-prose > h2[id]").forEach(sec => {
      const sig = sec.nextElementSibling && sec.nextElementSibling.classList.contains("app-sig") ? sec.nextElementSibling : null;
      if (!sig) return;
      total++;
      if (!sig.hasAttribute("data-sig")) sig.setAttribute("data-sig", sig.innerHTML);
      const since = sec.getAttribute("data-since");
      if (since && vnum(SH.version) < vnum(since)) {
        missing++;
        sig.innerHTML = `<span class="cherrie-badge cherrie-badge--warning"><span class="cherrie-badge__dot"></span>${esc(SH.version)}에 없음 · ${esc(since)}부터</span>`;
      } else sig.innerHTML = sig.getAttribute("data-sig");
    });
    const desc = view.querySelector("#api-desc");
    if (!desc) return;
    if (!desc.hasAttribute("data-latest")) desc.setAttribute("data-latest", desc.innerHTML);
    desc.innerHTML = old
      ? `잇다 ${esc(SH.version)}에서는 이 쪽 함수 ${total}개 가운데 ${total - missing}개를 쓸 수 있습니다. 나머지 ${missing}개는 제목 아래에 「${esc(SH.version)}에 없음」으로 표시했습니다.`
      : desc.getAttribute("data-latest");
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

  /* 이 쪽의 목차(TableOfContents): 본문 h2 로 만든다. 지금 읽는 절 표시와 좁은 폭 접힘은 부품이 한다.
     목차는 읽는 쪽 틀의 옆 칸(cherrie-page__aside)에 있다. 쪽 안쪽 폭 896px 이상이면 본문 오른쪽, 그보다 좁으면 쪽 머리 아래 접힌 한 줄이다.
     긴 함수 이름은 목차가 낙타 표기 경계에서 꺾는다. 제목의 data-toc-label 이 있으면 그 글을 목차 이름으로 쓴다 */
  const HEADS = ".cherrie-prose > h2[id], .cherrie-prose section > h2[id]";
  function renderToc(view) {
    const toc = document.getElementById("toc");
    const heads = Array.prototype.slice.call(view.querySelectorAll(HEADS));
    heads.forEach(h => {
      if (h.querySelector(".cherrie-prose__anchor")) return;
      const a = document.createElement("a");
      a.className = "cherrie-prose__anchor"; a.href = `#${h.id}`; a.textContent = "#";
      a.setAttribute("aria-label", `${h.getAttribute("data-toc-label") || h.textContent} 절 링크`);
      h.appendChild(a);
    });
    const n = Cherrie.toc.fromHeadings(toc, view, HEADS);
    toc.parentNode.hidden = n === 0;
    Cherrie.toc.refresh(toc);
  }

  /* 본문을 불러온 뒤 쪽 머리를 쪽 틀의 첫 자식으로 옮기고 1번 자리에 경로를 끼운다(읽는 쪽 틀이 쪽 머리 · 본문 · 옆 칸을 놓는다).
     다시 그릴 때 옮겨 둔 옛 쪽 머리는 지운다 */
  function placeHead(view) {
    const page = view.closest(".cherrie-page");
    page.querySelectorAll(":scope > .cherrie-page-header").forEach(h => { h.remove(); });
    const head = view.querySelector(":scope > .cherrie-page-header");
    if (!head) return;
    head.insertAdjacentHTML("afterbegin", SH.crumb);
    page.insertBefore(head, page.firstChild);
  }

  /* 이전·다음 쪽 */
  function renderPager(view) {
    const i = S.PAGES.map(p => p.page).indexOf(SH.page);
    const prev = S.PAGES[i - 1], next = S.PAGES[i + 1];
    /* 없는 쪽은 빈 칸을 그리지 않는다. 표기는 블로그와 같다: 「← 이전 쪽」, 「다음 쪽 →」(오른쪽 정렬) */
    function card(p, dir) {
      if (!p) return "";
      const label = dir === "prev" ? `<i class="cherrie-icon" data-icon="arrow-left" aria-hidden="true"></i> 이전 쪽` : `다음 쪽 <i class="cherrie-icon" data-icon="arrow-right" aria-hidden="true"></i>`;
      return `<a class="cherrie-card cherrie-card--interactive app-pager__${dir}" href="${p.href}"><div class="cherrie-card__head"><div><div class="cherrie-card__meta">${label}</div><h2 class="cherrie-card__title">${esc(p.title)}</h2></div></div></a>`;
    }
    if (!prev && !next) return;
    view.insertAdjacentHTML("beforeend", `<nav class="cherrie-grid cherrie-grid--2 app-pager" aria-label="이전 쪽과 다음 쪽">${card(prev, "prev")}${card(next, "next")}</nav>`);
  }

  function setupSearch() {
    const el = document.getElementById("search");
    Cherrie.commandPalette.setItems(el, S.SEARCH);
    el.addEventListener("cherrie-command-palette:run", e => {
      const href = withParams(e.detail.item.href);
      const here = location.pathname.split("/").pop() || "index.html";
      if (href.split(/[?#]/)[0] === here && href.includes("#")) location.hash = href.slice(href.indexOf("#"));
      else location.href = href;
    });
    /* ?q= 로 열면 검색어를 넣은 채 팔레트를 연다(검색 결과 없음 상태를 주소로 보이려고) */
    const q = params.get("q");
    if (q) {
      Cherrie.commandPalette.open(el);
      const input = el.querySelector(".cherrie-command-palette__input");
      input.value = q;
      input.dispatchEvent(new Event("input"));
    }
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → 본문. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render) {
    function ready(fn) {
      if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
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
        document.querySelectorAll(".cherrie-page > .cherrie-page-header").forEach(h => { h.remove(); });
        document.getElementById("toc").parentNode.hidden = true;
        window.DocsData.load(scenario).then(data => {
          view.removeAttribute("aria-busy");
          view.innerHTML = "";
          view.appendChild(document.getElementById("doc").content.cloneNode(true));
          if (render) render(data, view);
          markSince(view);
          placeHead(view);
          renderPager(view);
          renderToc(view);
          keepParams();
          if (location.hash) {
            const t = document.getElementById(location.hash.slice(1));
            if (t) t.scrollIntoView();
          }
        }, err => {
          view.removeAttribute("aria-busy");
          view.innerHTML = emptyState({ tone: "danger", icon: "warning-circle", title: "문서를 불러오지 못했습니다",
            text: `${err.message} 잠시 뒤 다시 시도해 주세요. 문서 목차로 다른 쪽을 열 수는 있습니다.`,
            action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' });
          view.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
      /* ?nav=open 은 문서 트리 서랍을 연 채로 시작한다(좁은 폭 점검용) */
      if (params.get("nav") === "open") Cherrie.drawer.open("nav");
    });
  }

  window.Docs = { boot, esc, scenario, withParams, keepParams, setVersion };
})();
