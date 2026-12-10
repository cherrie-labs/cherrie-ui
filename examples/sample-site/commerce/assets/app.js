/* 네 화면이 함께 쓰는 조각: 시나리오, 데이터 불러오기(불러오는 중·오류), 상점 닫힘 띠, 사이드바 개수, 글자 꼴.
   값은 SampleData, 날짜·숫자 꼴은 Cherrie.format 에서만 만든다. */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";

  function F() { return window.Cherrie.format; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  function won(n) { return F().currency(n); }
  function badge(status) {
    const meta = window.SampleCatalog.STATUS[status] || { tone: "" };
    return `<span class="cherrie-badge${meta.tone ? ` cherrie-badge--${meta.tone}` : ""}"><span class="cherrie-badge__dot"></span>${esc(status)}</span>`;
  }
  /* 지난 시간. Cherrie.format.relative 는 하루가 넘으면 날짜(「11월 20일」)를 돌려줘, 날짜 줄 아래에 두면 같은 날짜가 두 번 찍힌다.
     그래서 하루가 넘으면 「N일 전」으로 센다. */
  function ago(ts, now) {
    const days = Math.floor((now - ts) / 86400000);
    return days >= 1 ? `${days}일 전` : F().relative(ts, now);
  }
  function metaItem(k, v) { return `<div class="cherrie-metadata__item"><dt>${esc(k)}</dt><dd>${v}</dd></div>`; }
  function emptyValue() { return '<span class="cherrie-metadata__empty" aria-label="없음">—</span>'; }
  function maskPhone(p) { return p.replace(/^(\d{3})-(\d{4})-(\d{4})$/, "$1-****-$3"); }
  function address(c) { return esc(c.address) + (c.detail ? `, ${esc(c.detail)}` : ""); }

  /* 화면 안 링크가 시나리오를 잃지 않게 한다 */
  function withScenario(href) {
    if (scenario === "default" || !/\.html(\?|$)/.test(href) || /^https?:/.test(href)) return href;
    return `${href + (!href.includes("?") ? "?" : "&")}scenario=${encodeURIComponent(scenario)}`;
  }
  function keepScenario(root) {
    (root || document).querySelectorAll("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (h && !h.includes("scenario=")) a.setAttribute("href", withScenario(h));
    });
  }

  function emptyState(o) {
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}${o.compact ? " cherrie-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}"></i></div><h3 class="cherrie-empty__title">${esc(o.title)}</h3>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  function closedBanner(data) {
    if (!data.store.closed) return "";
    return '<div class="cherrie-banner-stack"><div class="cherrie-banner cherrie-banner--warning" role="status">' +
      '<i class="cherrie-icon cherrie-banner__icon" data-icon="warning"></i>' +
      '<p class="cherrie-banner__text"><span class="cherrie-banner__title">상점을 닫아 두었습니다.</span> 새 주문을 받지 않고, 들어온 주문은 그대로 출고합니다.</p>' +
      '<div class="cherrie-banner__actions"><a class="cherrie-btn cherrie-btn--secondary" href="settings.html">상점 열기</a></div></div></div>';
  }

  /* 띠 자리(#banner): 비어 있으면 hidden 으로 접어, 쌓기 간격이 제목 위에 한 칸 더 생기지 않게 한다.
     제목 위 여백은 앱 틀(본문 위 여백 32, 좁은 폭 24)이 정한다. 띠를 넣고 빼는 곳은 모두 이 함수를 쓴다 */
  function setBanner(html) {
    const banner = document.getElementById("banner");
    if (!banner) return;
    banner.innerHTML = html;
    banner.hidden = !html;
  }

  /* 처리가 필요한 주문. 사이드바 개수, 오늘 현황 「확인이 필요한 주문」, 주문 목록 「처리 필요」가 모두 이 함수로 센다 */
  function needsAction(orders) { return orders.filter(o => o.group === "action"); }

  function sidebarCounts(data) {
    const action = needsAction(data.orders).length;
    document.querySelectorAll('[data-count="action"]').forEach(el => {
      el.textContent = action ? F().number(action) : "";
      el.setAttribute("aria-label", `처리 필요 ${action}건`);
    });
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → render. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render, opts = {}) {
    function ready(fn) {
      if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
    }
    ready(() => {
      const main = document.getElementById("main");
      /* #view 가 없는 쪽(설정)은 불러오는 동안 그대로 두고, 실패하면 띠 자리에 오류를 보인다 */
      const slot = document.getElementById("view");
      const loading = slot ? slot.innerHTML : "";
      keepScenario();
      function attempt() {
        if (slot) { slot.setAttribute("aria-busy", "true"); slot.innerHTML = loading; }
        window.SampleData.load(scenario).then(data => {
          if (slot) slot.removeAttribute("aria-busy");
          setBanner(closedBanner(data));
          sidebarCounts(data);
          render(data, slot);
          keepScenario();
        }, err => {
          const target = slot || document.getElementById("banner");
          if (slot) slot.removeAttribute("aria-busy");
          target.hidden = false;
          const error = emptyState({ tone: "danger", icon: "warning-circle", title: opts.errorTitle || "주문을 불러오지 못했습니다",
            text: `${err.message} 잠시 뒤 다시 시도해 주세요. 계속되면 상태 페이지를 확인합니다.`,
            action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' });
          /* 상태 화면 규칙: 쪽 머리는 정상 화면과 같게 둔다. 쪽 머리가 #view 안에서 그려지는 쪽(오늘 현황)은 앱 틀의 화면 이름(data-title)을 쪽 제목으로 두고, 오류는 본문 자리에만 넣는다 */
          const name = document.querySelector(".cherrie-app-shell").getAttribute("data-title");
          target.innerHTML = slot && !document.querySelector("#main .cherrie-page-header") ? `<div class="cherrie-stack cherrie-stack--section"><div class="cherrie-heading-group"><h2 class="cherrie-heading cherrie-heading--1">${esc(name)}</h2></div>${error}</div>` : error;
          target.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
      if (main) main.setAttribute("data-scenario", scenario);
    });
  }

  /* 주문 상세 등에서 쓰는 처리 기록 */
  function timeline(events) {
    if (!events.length) return "";
    return `<ol class="cherrie-timeline">${events.map((s, i) => `<li class="cherrie-timeline__item${s.tone ? ` cherrie-timeline__item--${s.tone}` : ""}"${i === 0 ? ' aria-current="step"' : ""}><span class="cherrie-timeline__dot"></span><div class="cherrie-timeline__body"><time class="cherrie-timeline__time" datetime="${new Date(s.at).toISOString()}">${F().date(s.at)}</time><p class="cherrie-timeline__title">${esc(s.title)}</p>${s.desc ? `<p class="cherrie-timeline__desc">${esc(s.desc)}</p>` : ""}</div></li>`).join("")}</ol>`;
  }

  /* 사진 자리. shared/images.js 가 있으면 상품 사진을, 없으면 빈 자리를 그린다. 이름 옆 장식이라 alt 는 비운다. 이름이 없는 자리에서는 opt.named 로 「이름 사진」을 쓴다.
     서랍처럼 열 때 바로 보이는 몇 장은 opt.eager 로 지연 로딩을 끈다(숨은 채 그려진 서랍 안 사진은 열린 뒤에야 받기 시작해 잠깐 빈칸으로 보인다). */
  function productPhoto(id) {
    const v = window.SampleImages?.products?.[id];
    return v && typeof v === "object" && v.src ? v : null;
  }
  function thumb(product, opt = {}) {
    const v = productPhoto(product.id);
    const label = opt.named ? ` role="img" aria-label="${esc(product.name)} 사진"` : ' aria-hidden="true"';
    if (v) return `<span class="cherrie-aspect cherrie-aspect--1-1 app-thumb"><img src="${esc(v.src)}" alt="${opt.named ? esc(`${product.name} 사진`) : ""}" loading="${opt.eager ? "eager" : "lazy"}" width="96" height="96"></span>`;
    return `<span class="cherrie-aspect cherrie-aspect--1-1 app-thumb"${label}><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></span>`;
  }

  window.App = {
    scenario, params, esc, won, badge, ago, metaItem, emptyValue,
    maskPhone, address, emptyState, timeline, boot, setBanner,
    withScenario, keepScenario, thumb, needsAction, sidebarCounts
  };
})();
