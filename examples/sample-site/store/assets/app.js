/* 네 쪽이 함께 쓰는 조각: 시나리오, 데이터 불러오기(불러오는 중·오류와 다시 시도), 장바구니 저장,
   금액 계산(할인·쿠폰·배송비), 사진 자리, 날짜 꼴. 숫자·금액 꼴은 Cherrie.format 에서만 만든다. */
(() => {
  const params = new URLSearchParams(location.search);
  const scenario = params.get("scenario") || "default";
  const KEY = "armatura-sample-store-cart";
  const WEEK = ["일", "월", "화", "수", "목", "금", "토"];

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

  /* ── 장바구니: localStorage 에 둔다. empty 시나리오는 늘 비어 있다. ── */
  /* seeded: 주소에 ?cart= 예시가 있어 이 쪽이 장바구니를 새로 채웠다. 그때는 이 쪽 안의 값(memory)만 믿는다.
     같은 사이트를 연 다른 탭(캡처 도구가 한꺼번에 여는 쪽 포함)이 localStorage 를 바꿔도 주문 완료 같은 예시 상태가 흔들리지 않는다 */
  let memory = null, seeded = false;
  function readCart() {
    if (scenario === "empty" || seeded) return memory || [];
    try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { return memory || []; }
  }
  function writeCart(lines) {
    memory = lines;
    if (scenario !== "empty") { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) { /* 저장 못 하면 이 쪽 안에서만 유지한다 */ } }
    updateCount();
    return lines;
  }
  /* ?cart=demo|small 은 예시 장바구니로 바꿔 넣고, 주소에서 질의를 지워 새로 고쳐도 다시 덮지 않게 한다 */
  (function seed() {
    const name = params.get("cart");
    if (!name || !window.SampleStore || !window.SampleStore.DEMO_CARTS[name]) return;
    const lines = window.SampleStore.DEMO_CARTS[name].map((l, i) => Object.assign({ key: `L${i + 1}` }, l));
    memory = lines; seeded = true;
    if (scenario !== "empty") { try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) { /* 위와 같음 */ } }
    params.delete("cart");
    const q = params.toString();
    try { history.replaceState(null, "", location.pathname + (q ? `?${q}` : "") + location.hash); } catch (e) { /* file:// 에서 막히면 그대로 둔다 */ }
  })();
  function cartQty(lines) { return (lines || readCart()).reduce((s, l) => s + l.qty, 0); }
  /* 개수 배지는 0개면 아예 그리지 않는다. hidden 을 달아도 .cherrie-badge 의 display 가 이겨 「0」이 보인다(README 결함 표). */
  function updateCount(pop) {
    const n = cartQty();
    document.querySelectorAll("[data-cart-slot]").forEach(slot => {
      slot.innerHTML = n ? `<span class="cherrie-badge cherrie-badge--count" aria-hidden="true">${n}</span>` : "";
      const el = slot.firstChild;
      if (pop && el) window.Cherrie.motion.replay(el, "is-popping");
    });
    document.querySelectorAll("[data-cart-link]").forEach(a => {
      a.setAttribute("aria-label", n ? `장바구니, 상품 ${n}개` : "장바구니, 비어 있음");
    });
  }
  function addLine(line) {
    const lines = readCart();
    const same = lines.filter(l => l.sku === line.sku && l.wrap === line.wrap && (l.engraving || "") === (line.engraving || ""))[0];
    if (same) same.qty += line.qty;
    else lines.push(Object.assign({ key: `L${Date.now().toString(36)}` }, line));
    writeCart(lines);
    updateCount(true);
  }

  /* ── 금액 ── */
  function find(data, id) { return data.allProducts.filter(p => p.id === id)[0]; }
  function lineInfo(data, line) {
    const p = find(data, line.id);
    const o = p && p.options.filter(x => x.sku === line.sku)[0];
    if (!p || !o) return null;
    const wrap = data.wraps.filter(w => w.key === line.wrap)[0] || data.wraps[0];
    const unit = o.sale + wrap.price, unitOrig = o.price + wrap.price;
    const soldOut = o.stock === 0 || p.hidden;
    return {
      line, product: p, option: o, wrap, unit, unitOrig,
      total: unit * line.qty, totalOrig: unitOrig * line.qty, soldOut,
      maxQty: o.stock === null ? 5 : Math.max(1, Math.min(o.stock, 10)),
      over: o.stock !== null && o.stock > 0 && line.qty > o.stock
    };
  }
  /* 무료 배송 기준은 상점 할인 뒤 상품 금액이다. 쿠폰은 그 뒤에 빼고, 제주·도서산간 배송비는 무료 배송이어도 붙는다. */
  function totals(data, lines, opt = {}) {
    const infos = lines.map(l => lineInfo(data, l)).filter(Boolean);
    const live = infos.filter(i => !i.soldOut);
    const orig = live.reduce((s, i) => s + i.totalOrig, 0);
    const items = live.reduce((s, i) => s + i.total, 0);
    const free = items >= data.shipping.freeFrom;
    const shipping = !live.length ? 0 : free ? 0 : data.shipping.fee;
    const extra = live.length ? (opt.extra || 0) : 0;
    const coupon = opt.coupon ? checkCoupon(data, opt.coupon, items) : null;
    const couponOff = coupon && coupon.ok ? coupon.off : 0;
    return {
      infos, live, orig, sale: orig - items, items, free,
      freeLeft: Math.max(0, data.shipping.freeFrom - items), shipping, extra,
      coupon, couponOff, total: items + shipping + extra - couponOff,
      qty: live.reduce((s, i) => s + i.line.qty, 0)
    };
  }
  function checkCoupon(data, code, items) {
    const c = data.coupons[String(code || "").trim().toUpperCase()];
    if (!c) return { ok: false, error: "없는 쿠폰 번호입니다. 대문자와 숫자를 다시 확인해 주세요." };
    if (c.expired) return { ok: false, coupon: c, error: `${dateLabel(new Date(`${c.expired}T12:00:00+09:00`).getTime())}에 끝난 쿠폰입니다.` };
    if (items < c.min) return { ok: false, coupon: c, error: `상품 금액이 ${won(c.min)} 이상일 때 쓸 수 있습니다. ${won(c.min - items)} 더 담아 주세요.` };
    const off = c.amount || Math.min(c.max, Math.floor(items * c.rate / 10) * 10);
    return { ok: true, coupon: c, off };
  }

  /* ── 날짜(한국 시각) ── */
  function kst(t) { return new Date(t + 9 * 3600000); }
  function dateLabel(t) { const d = kst(t); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일(${WEEK[d.getUTCDay()]})`; }
  function timeLabel(t) { const d = kst(t); return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`; }

  /* 출고 안내 한 줄: 주문 제작은 제작 기간 뒤, 아니면 마감 전·후 */
  function shipNote(data, product) {
    const H = window.SampleStore.helpers, s = data.shipping;
    if (product && product.made) return `주문을 받은 뒤 만들기 시작해 ${dateLabel(H.addBusinessDays(data.NOW, Math.round(product.made * 5 / 7)))}쯤 출고합니다.`;
    const today = H.dayStart(data.NOW);
    if (s.nextShip === today) {
      const left = today + s.cutoffHour * H.HOUR - data.NOW;
      return `오늘 ${s.cutoffHour}시까지 결제하면 오늘 출고합니다. ${F().duration(left).replace(/ \d+초$/, "")} 남았습니다.`;
    }
    return `오늘 출고 마감(${s.cutoffHour}시)이 지났습니다. 지금 결제하면 ${dateLabel(s.nextShip)}에 출고합니다.`;
  }

  /* ── 사진 자리. shared/images.js 가 있으면 사진을, 없으면 빈 자리를 그린다. ── */
  function photo(product, opt = {}) {
    const lib = window.SampleImages && window.SampleImages.products;
    let v = lib && lib[product.id];
    if (Array.isArray(v)) v = v[0];
    const src = typeof v === "string" ? v : v && (v.src || v.url);
    const alt = opt.decorative ? "" : (v && v.alt) || (`${product.name} 사진`);
    const cls = `cherrie-aspect cherrie-aspect--${opt.ratio || "1-1"}${opt.cls ? ` ${opt.cls}` : ""}`;
    /* opt.overlay: 사진 위에 얹을 마크업(목록 카드의 상태 배지) */
    const over = opt.overlay || "";
    if (src) return `<div class="${cls}"${opt.view ? ` data-view="${opt.view}"` : ""}><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">${over}</div>`;
    return `<div class="${cls}"${opt.decorative ? ' aria-hidden="true"' : ` role="img" aria-label="${esc(product.name)} 사진 자리"`}><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i>${opt.small ? "" : "<span>사진 준비 중</span>"}</span>${over}</div>`;
  }

  /* 상품 상태 → 배지. 품절은 살 수 없음(danger), 일부 품절은 곧 문제(warning), 주문 제작은 알아 둘 것(info) */
  const TONE = { "품절": "danger", "일부 품절": "warning", "주문 제작": "info" };
  function stateBadge(state) {
    if (!TONE[state]) return "";
    return `<span class="cherrie-badge cherrie-badge--${TONE[state]}"><span class="cherrie-badge__dot"></span>${esc(state)}</span>`;
  }
  /* 사진 위 배지: 하나만, surface 바탕·text 글자 한 모양이다. 품절·일부 품절만 상태색 점을 남겨 글자를 읽기 전에 갈린다.
     품절 > 일부 품절 > 할인 > 주문 제작 순으로 하나를 고른다 */
  function photoBadge(p) {
    const DOT = { "품절": "danger", "일부 품절": "warning" };
    if (DOT[p.state]) return `<span class="cherrie-badge cherrie-badge--${DOT[p.state]} app-photo-badge"><span class="cherrie-badge__dot"></span>${esc(p.state)}</span>`;
    if (p.saleRate) return `<span class="cherrie-badge app-photo-badge">겨울 할인 ${F().percent(p.saleRate)}</span>`;
    if (p.state === "주문 제작") return `<span class="cherrie-badge app-photo-badge">주문 제작</span>`;
    return "";
  }
  function priceHtml(o, cls) {
    return `<span class="${cls || "app-price"}">${o.sale < o.price ? `<del class="app-price__was">${won(o.price)}</del> ` : ""}<span class="app-price__now">${won(o.sale)}</span></span>`;
  }

  /* ── 화면 안 링크가 시나리오를 잃지 않게 한다 ── */
  function withScenario(href) {
    if (scenario === "default" || !/\.html(\?|#|$)/.test(href) || /^https?:/.test(href) || /^\.\.\//.test(href)) return href;
    return href.replace(/(#.*)?$/, hash => `${!href.includes("?") ? "?" : "&"}scenario=${encodeURIComponent(scenario)}${hash || ""}`);
  }
  function keepScenario(root) {
    (root || document).querySelectorAll("a[href]").forEach(a => {
      const h = a.getAttribute("href");
      if (h && !h.includes("scenario=")) a.setAttribute("href", withScenario(h));
    });
  }
  function go(href) { location.href = withScenario(href); }

  function emptyState(o) {
    return `<section class="cherrie-empty${o.tone ? ` cherrie-empty--${o.tone}` : ""}${o.compact ? " cherrie-empty--compact" : ""}"${o.tone === "danger" ? ' role="alert"' : ""}><div class="cherrie-empty__mark"><i class="cherrie-icon" data-icon="${o.icon}"></i></div><h2 class="cherrie-empty__title">${esc(o.title)}</h2>${o.text ? `<p class="cherrie-empty__text">${esc(o.text)}</p>` : ""}${o.action ? `<div class="cherrie-empty__actions">${o.action}</div>` : ""}</section>`;
  }

  /* 화면을 띄우는 순서: 뼈대(불러오는 중) → 데이터 → render. 실패하면 오류 상자와 다시 시도 단추. */
  /* opts.errorHeader: 불러오기에 실패해도 둘 쪽 머리(HTML). 상태 화면 규칙 — 쪽 제목은 정상 화면과 같게, 오류는 내용 자리에만 */
  function boot(render, opts) {
    opts = opts || {};
    function ready(fn) {
      if (window.Cherrie && document.readyState !== "loading") fn(); else window.addEventListener("DOMContentLoaded", fn);
    }
    ready(() => {
      const slot = document.getElementById("view");
      const loading = slot.innerHTML;
      updateCount();
      keepScenario();
      function attempt() {
        slot.setAttribute("aria-busy", "true");
        slot.innerHTML = loading;
        window.SampleStore.load(scenario).then(data => {
          slot.removeAttribute("aria-busy");
          render(data, slot);
          keepScenario(slot);
          updateCount();
        }, err => {
          slot.removeAttribute("aria-busy");
          const box = emptyState({ tone: "danger", icon: "warning-circle", title: "상품을 불러오지 못했습니다",
            text: `${err.message} 장바구니에 담은 상품은 그대로 있습니다. 잠시 뒤 다시 시도해 주세요.`,
            action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" data-retry><i class="cherrie-icon" data-icon="arrow-clockwise"></i>다시 시도</button>' });
          slot.innerHTML = opts.errorHeader ? `<div class="cherrie-stack cherrie-stack--section">${opts.errorHeader}${box}</div>` : box;
          slot.querySelector("[data-retry]").addEventListener("click", attempt);
        });
      }
      attempt();
    });
  }

  window.App = {
    scenario, params, esc, won, boot, emptyState,
    readCart, writeCart, addLine, cartQty, updateCount,
    find, lineInfo, totals, checkCoupon,
    dateLabel, timeLabel, shipNote, photo, stateBadge, photoBadge, priceHtml,
    withScenario, keepScenario, go
  };
})();
