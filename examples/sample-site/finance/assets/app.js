/* 네 화면이 함께 쓰는 조각: 시나리오, 데이터 불러오기(불러오는 중·오류), 이번 달 계산, 금액 글자, 가구원 아바타, 사이드바 개수.
   금액·날짜 글자는 Cherrie.format 에서만 만든다. */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";

  function F() { return window.Cherrie.format; }
  function H() { return window.FinanceData.helpers; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  function won(n) { return F().currency(n); }
  /* 부호 붙은 금액. 들어온 돈은 +, 나간 돈은 -, 0 은 그대로 */
  function signed(flow) { return flow > 0 ? `+${F().currency(flow)}` : F().currency(flow); }
  /* 금액 옆 낱말: 색이 아니라 글자로 수입·지출을 가른다 */
  function flowWord(t) {
    if (t.kind === "income") return "수입";
    if (t.kind === "saving") return "저축";
    if (t.kind === "transfer") return t.flow > 0 ? "들어온 이체" : "나간 이체";
    if (t.flow > 0) return "환불";
    return "지출";
  }
  function tag(name) { return `<span class="cherrie-tag">${esc(name)}</span>`; }
  function dayLabel(t) { const p = H().ymd(t); return `${p.m}월 ${p.d}일`; }

  /* 이번 달·지난달 같은 기간 계산 */
  function month(data) {
    const h = H(), NOW = data.NOW, p = h.ymd(NOW);
    const start = h.at(p.y, p.m, 1), prevStart = h.at(p.m === 1 ? p.y - 1 : p.y, p.m === 1 ? 12 : p.m - 1, 1);
    const elapsed = NOW - start;
    const cur = h.between(data.transactions, start, NOW + 1);
    const prevSame = h.between(data.transactions, prevStart, prevStart + elapsed + 1);
    const prevAll = h.between(data.transactions, prevStart, start);
    const T = h.totals(cur);
    let budgetTotal = 0;
    const over = [];
    Object.keys(data.budgets).forEach(c => {
      const b = data.budgets[c] || 0, spent = T.byCat[c] || 0;
      budgetTotal += b;
      if (spent > b) over.push({ cat: c, budget: b, spent, over: spent - b });
    });
    over.sort((a, b) => b.over - a.over);
    const days = h.daysIn(p.y, p.m);
    return {
      y: p.y, m: p.m, d: p.d, days, left: days - p.d + 1, start, prevStart,
      cur, totals: T, prev: h.totals(prevSame), prevAll: h.totals(prevAll),
      budgetTotal, budgetSet: Object.keys(data.budgets).some(c => data.budgets[c] != null), over
    };
  }

  /* 화면 안 링크가 시나리오를 잃지 않게 한다 */
  function withScenario(href) {
    if (scenario === "default" || !/\.html(\?|$|#)/.test(href) || /^https?:/.test(href) || /^\.\.\//.test(href)) return href;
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

  /* 공용 사진(../shared/images.js 의 전역 SampleImages). 있으면 첫 가구원만 사진을 쓰고, 둘째는 글자 아바타로 둔다(둘 다 시험) */
  function photo(i) {
    const I = window.SampleImages, list = I && I.people;
    if (!list || !list.length || i !== 0) return null;
    const it = list[3 % list.length];
    let src = typeof it === "string" ? it : it && (it.src || it.url);
    if (!src) return null;
    if (/^shared\//.test(src)) src = `../${src}`;
    else if (!/^(https?:|data:|\.\.\/|\/|file:)/.test(src)) src = `../shared/${src.replace(/^\.\//, "")}`;
    return src;
  }
  function members(data) {
    const slot = document.querySelector('[data-shell="members"]');
    if (!slot) return;
    const names = data.household.members;
    /* 상단 막대에는 지금 쓰는 사람(첫 가구원) 아바타 하나만 둔다. 사진 아바타와 글자 아바타를 겹쳐 두면 두 사람이 아니라 깨진 아바타처럼 읽힌다. */
    const src = photo(0);
    slot.innerHTML = `<span class="cherrie-avatar cherrie-avatar--sm" role="img" aria-label="${esc(names[0])}, 가구원 ${names.length}명: ${esc(names.join(", "))}">${src ? `<img src="${esc(src)}" alt="">` : esc(names[0].charAt(0))}</span>`;
  }

  function sidebarCounts(m) {
    document.querySelectorAll('[data-count="over"]').forEach(el => {
      el.textContent = m.over.length ? F().number(m.over.length) : "";
      el.setAttribute("aria-label", `예산 넘은 분류 ${m.over.length}개`);
    });
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → render. 실패하면 오류 상자와 다시 시도 단추. */
  function boot(render, opts = {}) {
    function ready(fn) {
      if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
    }
    ready(() => {
      const slot = document.getElementById("view");
      const loading = slot.innerHTML;
      keepScenario();
      function attempt() {
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        window.FinanceData.load(scenario).then(data => {
          slot.removeAttribute("aria-busy");
          const m = month(data);
          members(data);
          sidebarCounts(m);
          render(data, slot, m);
          keepScenario();
        }, err => {
          slot.removeAttribute("aria-busy");
          const error = emptyState({ tone: "danger", icon: "warning-circle", title: opts.errorTitle || "가계부를 불러오지 못했습니다",
            text: `${err.message} 잠시 뒤 다시 시도해 주세요. 입력해 둔 거래는 지워지지 않습니다.`,
            action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' });
          /* 상태 화면 규칙: 쪽 머리는 정상 화면과 같게 둔다. 쪽 머리가 #view 안에서 그려지는 쪽은 앱 틀의 화면 이름(data-title)을 쪽 제목으로 두고, 오류는 본문 자리에만 넣는다 */
          const name = document.querySelector(".cherrie-app-shell").getAttribute("data-title");
          slot.innerHTML = document.querySelector("#main .cherrie-page-header") ? error : `<div class="cherrie-stack cherrie-stack--section"><div class="cherrie-heading-group"><h2 class="cherrie-heading cherrie-heading--1">${esc(name)}</h2></div>${error}</div>`;
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
      document.getElementById("main").setAttribute("data-scenario", scenario);
    });
  }

  /* 같은 모양의 체크박스(데이터 표 선택 칸) */
  function check(label) {
    return `<label class="cherrie-check"><input type="checkbox" aria-label="${esc(label)}"><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span></label>`;
  }

  window.App = {
    scenario, params, esc, won, signed, flowWord, tag, dayLabel,
    month, emptyState, boot, check, withScenario, keepScenario, sidebarCounts
  };
})();
