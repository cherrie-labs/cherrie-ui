/* 테마 견본 화면(theme-preview.html). 같은 화면을 견본 테마마다 그대로 보여, 테마가 바꾸는 값(브랜드 색·글꼴·모서리·그림자)만 달라 보이게 한다.
   내용은 샘플 상점 「소담 공방」의 데이터(../commerce/assets/data/catalog.js · ../store/assets/data/store-data.js, 기준 시각 2026-12-04 14:00)에서 읽는다.
   손님 화면(상품 카드 · 주문 폼 · 상담 대화)은 상점처럼 consumer 프리셋 안에 두어 주 단추가 키 컬러 면이고,
   관리 화면(재고 표)은 프리셋 없이 기본 검정 주 단추다(docs/foundations/color.md 「소비자 화면 프리셋」).
   부모 쪽과 주고받는 메시지:
     받음 { type: "armatura:sample-theme", id, theme }  → 견본 테마 CSS 와 밝음·어두움을 바꾼다(다시 열지 않는다)
     보냄 { type: "armatura:preview-height", height }    → 부모가 iframe 높이를 내용에 맞춘다 */
(() => {
  const F = Cherrie.format;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const won = n => `${F.number(n)}원`;
  const S = window.SampleStore.build("default");
  const IMG = (window.SampleImages && window.SampleImages.products) || {};
  const byId = {};
  S.allProducts.forEach(p => { byId[p.id] = p; });
  const MARK = '<span class="cherrie-selectable-card__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
  const TICK = '<svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  const STATE_TONE = { "품절": "danger", "일부 품절": "warning", "주문 제작": "info" };
  const firstSentence = s => { const m = /^(.+?다\.)(\s|$)/.exec(s || ""); return m ? m[1] : (s || ""); };
  const priceText = p => `${won(p.minPrice)}${p.multi && p.maxPrice > p.minPrice ? "부터" : ""}`;

  /* ── 손님 화면 1: 상품 카드 넷(상점 목록과 같은 카드, 아래에 담기 단추) ── */
  const SHOWN = ["P01", "P02", "P03", "P04"];
  function badge(p) {
    if (STATE_TONE[p.state]) return `<span class="cherrie-badge cherrie-badge--${STATE_TONE[p.state]}"><span class="cherrie-badge__dot"></span>${esc(p.state)}</span>`;
    if (p.saleRate) return `<span class="cherrie-badge">겨울 할인 ${F.percent(p.saleRate)}</span>`;
    return "";
  }
  function photo(p) {
    const v = IMG[p.id];
    if (v && v.src) return `<div class="cherrie-aspect cherrie-aspect--1-1"><img src="${esc(v.src)}" alt="" loading="eager"></div>`;
    return `<div class="cherrie-aspect cherrie-aspect--1-1" aria-hidden="true"><span class="cherrie-aspect__placeholder"><i class="cherrie-icon" data-icon="image"></i></span></div>`;
  }
  function productCard(p) {
    const b = badge(p);
    return `<article class="cherrie-card cherrie-card--product tp-product" aria-labelledby="tp-p-${p.id}">${photo(p)}`
      + `<h3 class="cherrie-card__title" id="tp-p-${p.id}">${esc(p.name)}</h3>`
      + `<p class="cherrie-card__body">${esc(firstSentence(p.desc))}</p><div class="tp-product__price"><span class="cherrie-card__price">${priceText(p)}</span>${b}</div>`
      + `<button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm tp-product__add" aria-label="${esc(p.name)} 장바구니에 담기">담기</button></article>`;
  }
  /* 상점 머리 막대(TopNav): 상표 · 분류 링크 · 검색과 장바구니. 768px 미만은 링크를 메뉴 단추가 여는 서랍으로 옮긴다 */
  const links = [{ label: "전체 상품", current: true }].concat(S.categories.map(c => ({ label: c.label })));
  const nav = `<header class="cherrie-top-nav" data-cherrie="top-nav" data-preset="consumer"><div class="cherrie-top-nav__inner">`
    + `<button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon cherrie-top-nav__toggle" data-cherrie-open="tp-menu" aria-haspopup="dialog" aria-label="메뉴 열기"><i class="cherrie-icon" data-icon="list"></i></button>`
    + `<a class="cherrie-top-nav__brand" href="#tp-shop">소담 공방</a>`
    + `<nav class="cherrie-top-nav__links" aria-label="상품 분류">${links.map(l => `<a class="cherrie-top-nav__link" href="#tp-shop"${l.current ? ' aria-current="page"' : ""}>${esc(l.label)}</a>`).join("")}</nav>`
    + `<div class="cherrie-top-nav__actions"><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="상품 검색"><i class="cherrie-icon" data-icon="magnifying-glass"></i></button><button type="button" class="cherrie-btn cherrie-btn--ghost cherrie-btn--icon" aria-label="장바구니"><i class="cherrie-icon" data-icon="shopping-bag"></i></button></div>`
    + `</div></header>`
    + `<dialog class="cherrie-overlay cherrie-overlay--drawer" id="tp-menu" data-cherrie="drawer" aria-labelledby="tp-menu-t"><section class="cherrie-drawer cherrie-drawer--left" data-cherrie-part="panel"><div class="cherrie-drawer__head"><h2 class="cherrie-drawer__title" id="tp-menu-t">소담 공방</h2><button type="button" class="cherrie-drawer__close" data-cherrie-close aria-label="메뉴 닫기"><i class="cherrie-icon" data-icon="x"></i></button></div>`
    + `<div class="cherrie-drawer__body" data-cherrie-part="body"><nav class="cherrie-sidebar" data-cherrie="sidebar" aria-label="상품 분류"><ul class="cherrie-sidebar__list">${links.map(l => `<li><a class="cherrie-sidebar__item" href="#tp-shop" data-cherrie-close${l.current ? ' aria-current="page"' : ""}><span class="cherrie-sidebar__label">${esc(l.label)}</span></a></li>`).join("")}</ul></nav></div></section></dialog>`;
  const shop = `<section class="cherrie-stack cherrie-stack--block" data-preset="consumer" aria-labelledby="tp-shop">`
    + `<div class="cherrie-heading-group"><h1 class="cherrie-heading cherrie-heading--1" id="tp-shop">손으로 빚은 그릇과 잔</h1>`
    + `<p class="cherrie-heading__desc">오늘 ${S.shipping.cutoffHour}시까지 결제하면 오늘 출고합니다. 상품 금액이 ${won(S.shipping.freeFrom)} 이상이면 배송비가 없습니다.</p></div>`
    + `<div class="cherrie-grid tp-products">${SHOWN.map(id => productCard(byId[id])).join("")}</div></section>`;

  /* ── 손님 화면 2: 주문 폼(받는 분 · 결제 수단 · 무료 배송까지 · 동의) ── */
  const cartItem = byId.P01, cartOpt = cartItem.options[0];
  const items = cartOpt.sale, fee = items >= S.shipping.freeFrom ? 0 : S.shipping.fee, left = Math.max(0, S.shipping.freeFrom - items);
  const pct = Math.min(1, items / S.shipping.freeFrom);
  const checkout = `<form class="cherrie-card tp-checkout" data-preset="consumer" aria-labelledby="tp-co" novalidate onsubmit="return false">`
    + `<div class="cherrie-card__head"><h2 class="cherrie-card__title" id="tp-co">주문하기</h2><span class="cherrie-card__meta">${esc(cartItem.name)} ${esc(cartOpt.label)} 1개</span></div>`
    + `<div class="cherrie-card__body cherrie-stack cherrie-stack--group">`
    + `<div class="cherrie-field"><label class="cherrie-field__label" for="tp-name">받는 분</label><input class="cherrie-input" id="tp-name" type="text" autocomplete="name"></div>`
    + `<div class="cherrie-field cherrie-field--medium"><label class="cherrie-field__label" for="tp-phone">연락처</label><input class="cherrie-input" id="tp-phone" type="tel" inputmode="tel" placeholder="010-1234-5678" aria-describedby="tp-phone-h"><div class="cherrie-field__help" id="tp-phone-h">배송 기사가 이 번호로 연락합니다.</div></div>`
    + `<fieldset class="cherrie-selectable-card-group tp-pay"><legend>결제 수단</legend>${S.payments.map((p, i) => `<label class="cherrie-selectable-card"><input class="cherrie-selectable-card__input" type="radio" name="tp-pay" value="${p.key}"${i === 0 ? " checked" : ""}><span class="cherrie-selectable-card__body"><span class="cherrie-selectable-card__head">${esc(p.label)}</span><span class="cherrie-selectable-card__desc">${esc(p.desc)}</span></span>${MARK}</label>`).join("")}</fieldset>`
    + `<div class="cherrie-progress-field"><div class="cherrie-progress-field__head"><span class="cherrie-progress-field__label" id="tp-free">무료 배송까지 ${won(left)} 남았습니다</span><span class="cherrie-progress-field__value">${won(items)} / ${won(S.shipping.freeFrom)}</span></div>`
    + `<div class="cherrie-progress" role="progressbar" aria-labelledby="tp-free" aria-valuemin="0" aria-valuemax="${S.shipping.freeFrom}" aria-valuenow="${items}" aria-valuetext="${won(items)}" style="--_v:${pct.toFixed(3)}"><div class="cherrie-progress__bar"></div></div></div>`
    + `<dl class="cherrie-metadata cherrie-metadata--horizontal"><div class="cherrie-metadata__item"><dt>상품 금액</dt><dd>${won(items)}</dd></div><div class="cherrie-metadata__item"><dt>배송비</dt><dd>${fee ? won(fee) : "무료"}</dd></div><div class="cherrie-metadata__item"><dt>결제할 금액</dt><dd><strong>${won(items + fee)}</strong></dd></div></dl>`
    + `<label class="cherrie-check"><input type="checkbox" id="tp-agree"><span class="cherrie-check__box">${TICK}</span><span>주문 내용을 확인했고 결제에 동의합니다</span></label>`
    + `</div><div class="cherrie-card__foot"><button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--block">${won(items + fee)} 결제하기</button></div></form>`;

  /* ── 손님 화면 3: 상담 대화(대화창). 답은 상점 데이터(출고 마감 · 택배사 · 옵션 재고)에서 만든다 ── */
  const plate = byId.P02;
  const soldOut = plate.options.filter(o => o.stock === 0), open = plate.options.filter(o => o.stock !== 0);
  const bot = (text, time) => `<div data-cherrie-part="message" class="cherrie-chat__msg"><div class="cherrie-chat__avatar"><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true"><i class="cherrie-icon" data-icon="storefront"></i></span></div><div class="cherrie-chat__head"><span class="cherrie-chat__author">상담 도우미</span><time class="cherrie-chat__time">${time}</time></div><div data-cherrie-part="text" class="cherrie-chat__text">${esc(text)}</div><div class="cherrie-chat__foot"></div></div>`;
  const mine = (text, time) => `<div data-cherrie-part="message" class="cherrie-chat__msg cherrie-chat__msg--mine"><div data-cherrie-part="text" class="cherrie-chat__text">${esc(text)}</div><div class="cherrie-chat__foot"><time class="cherrie-chat__time">${time}</time></div></div>`;
  const chat = `<section class="cherrie-chat-panel tp-chat" data-preset="consumer" aria-labelledby="tp-chat-t">`
    + `<header class="cherrie-chat-panel__head"><span class="cherrie-avatar cherrie-avatar--sm" aria-hidden="true"><i class="cherrie-icon" data-icon="storefront"></i></span><h2 class="cherrie-chat-panel__title" id="tp-chat-t">소담 공방 상담<span class="cherrie-chat-panel__sub">상품과 배송만 안내합니다</span></h2></header>`
    + `<div class="cherrie-chat" data-cherrie="chat" role="log" aria-live="polite" aria-label="상담 대화" id="tp-log"><div class="cherrie-chat__day">12-04 금요일</div>`
    + mine("오늘 주문하면 언제 출고돼요?", "13:52")
    + bot(`오늘 ${S.shipping.cutoffHour}시까지 결제하면 오늘 출고합니다. 택배는 ${S.shipping.carrier}로 보냅니다.`, "13:52")
    + mine(`${plate.name} ${soldOut.map(o => o.label).join("·")}도 있나요?`, "13:55")
    + bot(`${plate.name} ${soldOut.map(o => o.label).join("·")}는 지금 품절입니다. ${open.map(o => o.label).join("·")}는 바로 출고합니다.`, "13:55")
    + `</div><div class="cherrie-chat-panel__foot"><form class="cherrie-composer" data-cherrie="composer"><textarea class="cherrie-composer__input" rows="1" placeholder="궁금한 점을 적어 주세요" aria-label="질문"></textarea><div class="cherrie-composer__bar"><div class="cherrie-composer__tools"></div><button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm cherrie-btn--icon cherrie-composer__send" aria-label="보내기"><i class="cherrie-icon" data-icon="arrow-up"></i></button><button type="button" data-cherrie-part="stop" class="cherrie-btn cherrie-btn--secondary cherrie-btn--sm cherrie-composer__stop">멈추기</button></div></form></div></section>`;

  /* ── 관리 화면: 재고 표(상태 탭으로 거르기). 프리셋 없이 기본 주 단추 ── */
  const list = S.products;
  const TABS = [{ id: "all", label: "전체" }, { id: "판매 중", label: "판매 중" }, { id: "일부 품절", label: "일부 품절" }, { id: "품절", label: "품절" }]
    .map(t => ({ ...t, count: t.id === "all" ? list.length : list.filter(p => p.state === t.id).length }))
    .filter(t => t.count);
  const stock = p => p.options.every(o => o.stock === null) ? "주문 제작" : `${F.number(p.options.reduce((n, o) => n + (o.stock || 0), 0))}개`;
  const row = p => `<tr data-stock="${esc(p.state)}"><td data-narrow="title"><span class="cherrie-table__primary">${esc(p.name)}</span><span class="cherrie-table__sub"><span class="cherrie-text--meta">${p.options.map(o => `<span>${esc(o.sku)}</span>`).join("")}</span></span></td><td class="cherrie-table__num">${priceText(p)}</td><td class="cherrie-table__num">${stock(p)}</td><td data-narrow="end">${STATE_TONE[p.state] ? `<span class="cherrie-badge cherrie-badge--${STATE_TONE[p.state]}"><span class="cherrie-badge__dot"></span>${esc(p.state)}</span>` : `<span class="cherrie-badge">${esc(p.state)}</span>`}</td></tr>`;
  const table = `<section class="cherrie-card tp-stock" aria-labelledby="tp-stock-t"><div class="cherrie-card__head"><div><h2 class="cherrie-card__title" id="tp-stock-t">재고</h2><div class="cherrie-card__meta">관리 화면 · 판매 중인 상품 ${F.number(list.length)}개</div></div><button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--sm"><i class="cherrie-icon" data-icon="plus"></i>상품 더하기</button></div>`
    + `<div class="cherrie-tabs" data-cherrie="tabs"><div class="cherrie-tabs__list" role="tablist" aria-label="재고 상태">${TABS.map((t, i) => `<button type="button" class="cherrie-tabs__tab" role="tab" id="tp-tab-${i}" data-stock="${esc(t.id)}" aria-selected="${i === 0}" aria-controls="tp-stock-p"${i ? ' tabindex="-1"' : ""}>${esc(t.label)} <span class="cherrie-badge cherrie-badge--count">${t.count}</span></button>`).join("")}</div>`
    + `<div class="cherrie-tabs__panel" role="tabpanel" id="tp-stock-p" aria-labelledby="tp-tab-0"><div class="cherrie-table-wrap cherrie-table-wrap--stack"><table class="cherrie-table cherrie-table--stack"><caption class="cherrie-sr-only">상품별 재고</caption><thead><tr><th scope="col">상품</th><th scope="col" class="cherrie-table__num">가격</th><th scope="col" class="cherrie-table__num">재고</th><th scope="col">상태</th></tr></thead><tbody>${list.map(row).join("")}</tbody></table></div></div></div></section>`;

  const root = document.getElementById("tp");
  root.insertAdjacentHTML("beforebegin", nav);
  root.querySelector(".cherrie-page__body").innerHTML = `${shop}<div class="tp-row">${checkout}${chat}</div>${table}`;
  root.removeAttribute("aria-busy");

  /* 재고 탭: 고른 상태의 행만 남긴다(탭 행동은 Tabs 가 맡는다) */
  root.addEventListener("cherrie-tabs:change", e => {
    const want = e.detail.tab.getAttribute("data-stock");
    root.querySelectorAll(".tp-stock tbody tr").forEach(tr => { tr.hidden = want !== "all" && tr.getAttribute("data-stock") !== want; });
  });

  /* ── 부모 쪽과 주고받기 ── */
  function setSample(id) {
    let link = document.getElementById("sample-theme");
    if (!id || id === "base" || !/^[a-z][a-z0-9-]*$/.test(id)) { if (link) link.remove(); return; }
    const href = `../../../themes/${id}.css`;
    if (link && link.getAttribute("href") === href) return;
    if (!link) {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.id = "sample-theme";
      /* tokens.css 바로 뒤(같은 자리의 값을 이기는 자리) */
      document.querySelector('link[href$="tokens.css"]').after(link);
    }
    link.setAttribute("href", href);
  }
  window.addEventListener("message", e => {
    const d = e.data;
    if (!d || d.type !== "armatura:sample-theme") return;
    if (d.theme === "light" || d.theme === "dark") document.documentElement.setAttribute("data-theme", d.theme);
    if ("id" in d) setSample(d.id);
  });
  let last = 0;
  function report() {
    /* 문서 높이(scrollHeight)는 iframe 높이 밑으로 줄지 않으므로 쪽 틀의 아래 끝을 잰다 */
    const h = Math.ceil(root.getBoundingClientRect().bottom + window.scrollY);  /* 머리 막대는 쪽 틀 위에 있어 함께 들어간다 */
    if (h === last || window.parent === window) return;
    last = h;
    window.parent.postMessage({ type: "armatura:preview-height", height: h }, "*");
  }
  if (window.ResizeObserver) new ResizeObserver(report).observe(document.body);
  window.addEventListener("load", report);
  if (document.fonts) document.fonts.addEventListener("loadingdone", report);
  report();
})();
