/* 네 쪽이 함께 쓰는 조각: 시나리오, 데이터 불러오기(불러오는 중·오류), 날짜·금액 글자 꼴, 사진·아바타, 빈 상태.
   날짜는 한 함수(when·span)에서만 만든다. 꼴은 「12-06(토) 13:30」이다. */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";

  function F() { return window.Cherrie.format; }
  function H() { return window.BookingData.helpers; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;"
    })[c]);
  }
  function won(n) { return F().currency(n); }

  /* 「12-06(토)」 */
  function day(date) { return `${date.slice(5)}(${H().WEEK[H().dow(date)]})`; }
  /* 「12-06(토) 13:30」 */
  function when(date, time) { return `${day(date)} ${time}`; }
  /* 시간대: 「13:30~15:00」, 자정을 넘으면 「22:00~다음 날 02:00」 */
  function hours(slot) { return `${slot.time}~${slot.nextDay ? "다음 날 " : ""}${slot.end}`; }
  function span(slot) { return `${day(slot.date)} ${hours(slot)}`; }
  function minutes(m) { const h = Math.floor(m / 60), r = m % 60; return (h ? `${h}시간` : "") + (h && r ? " " : "") + (r ? `${r}분` : ""); }
  function dayWord(date, today) {
    const d = H().diffDays(today, date);
    return d === 0 ? "오늘" : d === 1 ? "내일" : d === 2 ? "모레" : `${d}일 뒤`;
  }

  /* 사진. shared/images.js(전역 SampleImages)가 있으면 쓰고, 없으면 AspectRatio 빈 자리다.
     SampleImages 의 모양을 모르는 채로 짜 두어, 배열이든 키 사전이든 { src, alt }·문자열이든 받는다. */
  function imageOf(spec) {
    const S = window.SampleImages;
    if (!S || !spec || !S[spec.set]) return null;
    const v = S[spec.set];
    let item = null;
    if (Array.isArray(v)) item = v[(spec.idx || 0) % v.length];
    else if (spec.key && v[spec.key]) item = v[spec.key];
    else { const keys = Object.keys(v); if (keys.length) item = v[keys[(spec.idx || 0) % keys.length]]; }
    if (!item) return null;
    return typeof item === "string" ? { src: item } : item;
  }
  function photo(spec, alt, ratio) {
    const img = imageOf(spec);
    const cls = `cherrie-aspect cherrie-aspect--${ratio || "4-3"}`;
    if (img) return `<div class="${cls}"><img src="${esc(img.src)}" alt="${esc(alt || img.alt || "")}" loading="lazy"></div>`;
    return `<div class="${cls}" role="img" aria-label="${esc(alt ? `${alt} 사진 자리` : "사진 자리")}"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></div>`;
  }
  /* 진행자 아바타. 사진이 있으면 장식(alt="")이고 이름은 옆 글자가 말한다. */
  function avatar(host, size) {
    const img = host.photo == null ? null : imageOf({ set: "people", idx: host.photo });
    const cls = `cherrie-avatar${size ? ` cherrie-avatar--${size}` : ""}`;
    if (img) return `<span class="${cls}" aria-hidden="true"><img src="${esc(img.src)}" alt=""></span>`;
    return `<span class="${cls}" aria-hidden="true">${esc(host.name.charAt(0))}</span>`;
  }

  function badge(tone, text, dot) {
    return `<span class="cherrie-badge${tone ? ` cherrie-badge--${tone}` : ""}">${dot !== false && tone ? '<span class="cherrie-badge__dot"></span>' : ""}${esc(text)}</span>`;
  }
  /* 남은 자리 낱말과 상태 색. 0 마감(중립), 1~2 마감 임박(warning), 그 밖 남음 */
  function seats(left) {
    if (left <= 0) return badge("", "마감");
    if (left <= 2) return badge("warning", `${left}자리 남음`);
    return badge("success", `${left}자리 남음`);
  }

  function emptyState(o) {
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}${o.compact ? " cherrie-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}" aria-hidden="true"></i></div><h3 class="cherrie-empty__title">${esc(o.title)}</h3>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }
  function metaItem(k, v) { return `<div class="cherrie-metadata__item"><dt>${esc(k)}</dt><dd>${v}</dd></div>`; }

  /* 화면 안 링크가 시나리오를 잃지 않게 한다 */
  function withScenario(href) {
    if (scenario === "default" || !/\.html(\?|#|$)/.test(href) || /^https?:/.test(href) || /^\.\.\//.test(href)) return href;
    return `${href + (!href.includes("?") ? "?" : "&")}scenario=${encodeURIComponent(scenario)}`;
  }
  function keepScenario(root) {
    (root || document).querySelectorAll("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (h && !h.includes("scenario=")) a.setAttribute("href", withScenario(h));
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
        window.BookingData.load(scenario).then(data => {
          slot.removeAttribute("aria-busy");
          render(data, slot);
          keepScenario(slot);
        }, err => {
          slot.removeAttribute("aria-busy");
          /* 상태 화면 규칙: 쪽 제목은 정상 화면과 같게 두고, 불러오지 못한 내용 자리에만 오류를 둔다 */
          slot.innerHTML = `<div class="cherrie-stack cherrie-stack--section">${opts.errorHeader || ""}${emptyState({ tone: "danger", icon: "warning-circle", title: opts.errorTitle || "예약 정보를 불러오지 못했습니다",
  text: `${err.message} 잠시 뒤 다시 시도해 주세요.`,
  action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry>다시 시도</button>' })}</div>`;
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
      document.body.setAttribute("data-scenario", scenario);
    });
  }

  window.App = {
    scenario, params, esc, won, day, when, hours, span, minutes, dayWord,
    photo, avatar, imageOf, badge, seats, emptyState, metaItem,
    boot, withScenario, keepScenario
  };
})();
