/* 테마 견본 화면(theme-preview.html). 같은 화면을 견본 테마마다 그대로 보여, 테마가 바꾸는 값(브랜드 색·글꼴·모서리·그림자)만 달라 보이게 한다.
   내용은 샘플 상점 「소담 공방」의 데이터(../commerce/assets/data/catalog.js · ../store/assets/data/store-data.js, 기준 시각 2026-12-04 14:00)에서 읽는다.
   손님 화면(상품 카드 · 주문 폼 · 상담 대화)은 상점처럼 consumer 프리셋 안에 두어 주 단추가 키 컬러 면이고,
   관리 화면(재고 표)은 프리셋 없이 기본 검정 주 단추다(docs/foundations/color.md 「소비자 화면 프리셋」).
   부모 쪽과 주고받는 메시지:
     받음 { type: "armatura:sample-theme", id, theme }  → 견본 테마 CSS 와 밝음·어두움을 바꾼다(다시 열지 않는다)
     보냄 { type: "armatura:preview-height", height }    → 부모가 iframe 높이를 내용에 맞춘다 */
(() => {
  const F = Armatura.format;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const won = n => `${F.number(n)}원`;
  const S = window.SampleStore.build("default");
  const IMG = (window.SampleImages && window.SampleImages.products) || {};
  const byId = {};
  S.allProducts.forEach(p => { byId[p.id] = p; });
  const MARK = '<span class="ui-selectable-card__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';
  const TICK = '<svg class="ui-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="ui-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>';
  const STATE_TONE = { "품절": "danger", "일부 품절": "warning", "주문 제작": "info" };
  const firstSentence = s => { const m = /^(.+?다\.)(\s|$)/.exec(s || ""); return m ? m[1] : (s || ""); };
  const priceText = p => `${won(p.minPrice)}${p.multi && p.maxPrice > p.minPrice ? "부터" : ""}`;

  /* ── 손님 화면 1: 상품 카드 넷(상점 목록과 같은 카드, 아래에 담기 단추) ── */
  const SHOWN = ["P01", "P02", "P03", "P04"];
  function badge(p) {
    if (STATE_TONE[p.state]) return `<span class="ui-badge ui-badge--${STATE_TONE[p.state]}"><span class="ui-badge__dot"></span>${esc(p.state)}</span>`;
    if (p.saleRate) return `<span class="ui-badge">겨울 할인 ${F.percent(p.saleRate)}</span>`;
    return "";
  }
  function photo(p) {
    const v = IMG[p.id];
    if (v && v.src) return `<div class="ui-aspect ui-aspect--1-1"><img src="${esc(v.src)}" alt="" loading="eager"></div>`;
    return `<div class="ui-aspect ui-aspect--1-1" aria-hidden="true"><span class="ui-aspect__placeholder"><i class="ui-icon" data-icon="image"></i></span></div>`;
  }
  function productCard(p) {
    const b = badge(p);
    return `<article class="ui-card ui-card--product tp-product" aria-labelledby="tp-p-${p.id}">${photo(p)}`
      + `<h3 class="ui-card__title" id="tp-p-${p.id}">${esc(p.name)}</h3>`
      + `<p class="ui-card__body">${esc(firstSentence(p.desc))}</p><div class="tp-product__price"><span class="ui-card__price">${priceText(p)}</span>${b}</div>`
      + `<button type="button" class="ui-btn ui-btn--primary ui-btn--sm tp-product__add" aria-label="${esc(p.name)} 장바구니에 담기">담기</button></article>`;
  }
  /* 상점 머리 막대(TopNav): 상표 · 분류 링크 · 검색과 장바구니. 768px 미만은 링크를 메뉴 단추가 여는 서랍으로 옮긴다 */
  const links = [{ label: "전체 상품", current: true }].concat(S.categories.map(c => ({ label: c.label })));
  const nav = `<header class="ui-top-nav" data-ui="top-nav" data-preset="consumer"><div class="ui-top-nav__inner">`
    + `<button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-top-nav__toggle" data-ui-open="tp-menu" aria-haspopup="dialog" aria-label="메뉴 열기"><i class="ui-icon" data-icon="list"></i></button>`
    + `<a class="ui-top-nav__brand" href="#tp-shop">소담 공방</a>`
    + `<nav class="ui-top-nav__links" aria-label="상품 분류">${links.map(l => `<a class="ui-top-nav__link" href="#tp-shop"${l.current ? ' aria-current="page"' : ""}>${esc(l.label)}</a>`).join("")}</nav>`
    + `<div class="ui-top-nav__actions"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" aria-label="상품 검색"><i class="ui-icon" data-icon="magnifying-glass"></i></button><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon" aria-label="장바구니"><i class="ui-icon" data-icon="shopping-bag"></i></button></div>`
    + `</div></header>`
    + `<dialog class="ui-overlay ui-overlay--drawer" id="tp-menu" data-ui="drawer" aria-labelledby="tp-menu-t"><section class="ui-drawer ui-drawer--left"><div class="ui-drawer__head"><h2 class="ui-drawer__title" id="tp-menu-t">소담 공방</h2><button type="button" class="ui-drawer__close" data-ui-close aria-label="메뉴 닫기"><i class="ui-icon" data-icon="x"></i></button></div>`
    + `<div class="ui-drawer__body"><nav class="ui-sidebar" data-ui="sidebar" aria-label="상품 분류"><ul class="ui-sidebar__list">${links.map(l => `<li><a class="ui-sidebar__item" href="#tp-shop" data-ui-close${l.current ? ' aria-current="page"' : ""}><span class="ui-sidebar__label">${esc(l.label)}</span></a></li>`).join("")}</ul></nav></div></section></dialog>`;
  const shop = `<section class="ui-stack ui-stack--block" data-preset="consumer" aria-labelledby="tp-shop">`
    + `<div class="ui-heading-group"><h1 class="ui-heading ui-heading--1" id="tp-shop">손으로 빚은 그릇과 잔</h1>`
    + `<p class="ui-heading__desc">오늘 ${S.shipping.cutoffHour}시까지 결제하면 오늘 출고합니다. 상품 금액이 ${won(S.shipping.freeFrom)} 이상이면 배송비가 없습니다.</p></div>`
    + `<div class="ui-grid tp-products">${SHOWN.map(id => productCard(byId[id])).join("")}</div></section>`;

  /* ── 손님 화면 2: 주문 폼(받는 분 · 결제 수단 · 무료 배송까지 · 동의) ── */
  const cartItem = byId.P01, cartOpt = cartItem.options[0];
  const items = cartOpt.sale, fee = items >= S.shipping.freeFrom ? 0 : S.shipping.fee, left = Math.max(0, S.shipping.freeFrom - items);
  const pct = Math.min(1, items / S.shipping.freeFrom);
  const checkout = `<form class="ui-card tp-checkout" data-preset="consumer" aria-labelledby="tp-co" novalidate onsubmit="return false">`
    + `<div class="ui-card__head"><h2 class="ui-card__title" id="tp-co">주문하기</h2><span class="ui-card__meta">${esc(cartItem.name)} ${esc(cartOpt.label)} 1개</span></div>`
    + `<div class="ui-card__body ui-stack ui-stack--group">`
    + `<div class="ui-field"><label class="ui-field__label" for="tp-name">받는 분</label><input class="ui-input" id="tp-name" type="text" autocomplete="name"></div>`
    + `<div class="ui-field ui-field--medium"><label class="ui-field__label" for="tp-phone">연락처</label><input class="ui-input" id="tp-phone" type="tel" inputmode="tel" placeholder="010-1234-5678" aria-describedby="tp-phone-h"><div class="ui-field__help" id="tp-phone-h">배송 기사가 이 번호로 연락합니다.</div></div>`
    + `<fieldset class="ui-selectable-card-group tp-pay"><legend>결제 수단</legend>${S.payments.map((p, i) => `<label class="ui-selectable-card"><input class="ui-selectable-card__input" type="radio" name="tp-pay" value="${p.key}"${i === 0 ? " checked" : ""}><span class="ui-selectable-card__body"><span class="ui-selectable-card__head">${esc(p.label)}</span><span class="ui-selectable-card__desc">${esc(p.desc)}</span></span>${MARK}</label>`).join("")}</fieldset>`
    + `<div class="ui-progress-field"><div class="ui-progress-field__head"><span class="ui-progress-field__label" id="tp-free">무료 배송까지 ${won(left)} 남았습니다</span><span class="ui-progress-field__value">${won(items)} / ${won(S.shipping.freeFrom)}</span></div>`
    + `<div class="ui-progress" role="progressbar" aria-labelledby="tp-free" aria-valuemin="0" aria-valuemax="${S.shipping.freeFrom}" aria-valuenow="${items}" aria-valuetext="${won(items)}" style="--_v:${pct.toFixed(3)}"><div class="ui-progress__bar"></div></div></div>`
    + `<dl class="ui-metadata ui-metadata--horizontal"><div class="ui-metadata__item"><dt>상품 금액</dt><dd>${won(items)}</dd></div><div class="ui-metadata__item"><dt>배송비</dt><dd>${fee ? won(fee) : "무료"}</dd></div><div class="ui-metadata__item"><dt>결제할 금액</dt><dd><strong>${won(items + fee)}</strong></dd></div></dl>`
    + `<label class="ui-check"><input type="checkbox" id="tp-agree"><span class="ui-check__box">${TICK}</span><span>주문 내용을 확인했고 결제에 동의합니다</span></label>`
    + `</div><div class="ui-card__foot"><button type="submit" class="ui-btn ui-btn--primary ui-btn--block">${won(items + fee)} 결제하기</button></div></form>`;

  /* ── 손님 화면 3: 상담 대화(대화창). 답은 상점 데이터(출고 마감 · 택배사 · 옵션 재고)에서 만든다 ── */
  const plate = byId.P02;
  const soldOut = plate.options.filter(o => o.stock === 0), open = plate.options.filter(o => o.stock !== 0);
  const bot = (text, time) => `<div class="ui-chat__msg"><div class="ui-chat__avatar"><span class="ui-avatar ui-avatar--sm" aria-hidden="true"><i class="ui-icon" data-icon="storefront"></i></span></div><div class="ui-chat__head"><span class="ui-chat__author">상담 도우미</span><time class="ui-chat__time">${time}</time></div><div class="ui-chat__text">${esc(text)}</div><div class="ui-chat__foot"></div></div>`;
  const mine = (text, time) => `<div class="ui-chat__msg ui-chat__msg--mine"><div class="ui-chat__text">${esc(text)}</div><div class="ui-chat__foot"><time class="ui-chat__time">${time}</time></div></div>`;
  const chat = `<section class="ui-chat-panel tp-chat" data-preset="consumer" aria-labelledby="tp-chat-t">`
    + `<header class="ui-chat-panel__head"><span class="ui-avatar ui-avatar--sm" aria-hidden="true"><i class="ui-icon" data-icon="storefront"></i></span><h2 class="ui-chat-panel__title" id="tp-chat-t">소담 공방 상담<span class="ui-chat-panel__sub">상품과 배송만 안내합니다</span></h2></header>`
    + `<div class="ui-chat" data-ui="chat" role="log" aria-live="polite" aria-label="상담 대화" id="tp-log"><div class="ui-chat__day">12-04 금요일</div>`
    + mine("오늘 주문하면 언제 출고돼요?", "13:52")
    + bot(`오늘 ${S.shipping.cutoffHour}시까지 결제하면 오늘 출고합니다. 택배는 ${S.shipping.carrier}로 보냅니다.`, "13:52")
    + mine(`${plate.name} ${soldOut.map(o => o.label).join("·")}도 있나요?`, "13:55")
    + bot(`${plate.name} ${soldOut.map(o => o.label).join("·")}는 지금 품절입니다. ${open.map(o => o.label).join("·")}는 바로 출고합니다.`, "13:55")
    + `</div><div class="ui-chat-panel__foot"><form class="ui-composer" data-ui="composer"><textarea class="ui-composer__input" rows="1" placeholder="궁금한 점을 적어 주세요" aria-label="질문"></textarea><div class="ui-composer__bar"><div class="ui-composer__tools"></div><button type="submit" class="ui-btn ui-btn--primary ui-btn--sm ui-btn--icon ui-composer__send" aria-label="보내기"><i class="ui-icon" data-icon="arrow-up"></i></button><button type="button" class="ui-btn ui-btn--secondary ui-btn--sm ui-composer__stop">멈추기</button></div></form></div></section>`;

  /* ── 관리 화면: 재고 표(상태 탭으로 거르기). 프리셋 없이 기본 주 단추 ── */
  const list = S.products;
  const TABS = [{ id: "all", label: "전체" }, { id: "판매 중", label: "판매 중" }, { id: "일부 품절", label: "일부 품절" }, { id: "품절", label: "품절" }]
    .map(t => ({ ...t, count: t.id === "all" ? list.length : list.filter(p => p.state === t.id).length }))
    .filter(t => t.count);
  const stock = p => p.options.every(o => o.stock === null) ? "주문 제작" : `${F.number(p.options.reduce((n, o) => n + (o.stock || 0), 0))}개`;
  const row = p => `<tr data-state="${esc(p.state)}"><td data-narrow="title"><span class="ui-table__primary">${esc(p.name)}</span><span class="ui-table__sub"><span class="ui-text--meta">${p.options.map(o => `<span>${esc(o.sku)}</span>`).join("")}</span></span></td><td class="ui-table__num">${priceText(p)}</td><td class="ui-table__num">${stock(p)}</td><td data-narrow="end">${STATE_TONE[p.state] ? `<span class="ui-badge ui-badge--${STATE_TONE[p.state]}"><span class="ui-badge__dot"></span>${esc(p.state)}</span>` : `<span class="ui-badge">${esc(p.state)}</span>`}</td></tr>`;
  const table = `<section class="ui-card tp-stock" aria-labelledby="tp-stock-t"><div class="ui-card__head"><div><h2 class="ui-card__title" id="tp-stock-t">재고</h2><div class="ui-card__meta">관리 화면 · 판매 중인 상품 ${F.number(list.length)}개</div></div><button type="button" class="ui-btn ui-btn--primary ui-btn--sm"><i class="ui-icon" data-icon="plus"></i>상품 더하기</button></div>`
    + `<div class="ui-tabs" data-ui="tabs"><div class="ui-tabs__list" role="tablist" aria-label="재고 상태">${TABS.map((t, i) => `<button type="button" class="ui-tabs__tab" role="tab" id="tp-tab-${i}" data-state="${esc(t.id)}" aria-selected="${i === 0}" aria-controls="tp-stock-p"${i ? ' tabindex="-1"' : ""}>${esc(t.label)} <span class="ui-badge ui-badge--count">${t.count}</span></button>`).join("")}</div>`
    + `<div class="ui-tabs__panel" role="tabpanel" id="tp-stock-p" aria-labelledby="tp-tab-0"><div class="ui-table-wrap ui-table-wrap--stack"><table class="ui-table ui-table--stack"><caption class="ui-sr-only">상품별 재고</caption><thead><tr><th scope="col">상품</th><th scope="col" class="ui-table__num">가격</th><th scope="col" class="ui-table__num">재고</th><th scope="col">상태</th></tr></thead><tbody>${list.map(row).join("")}</tbody></table></div></div></div></section>`;

  const root = document.getElementById("tp");
  root.insertAdjacentHTML("beforebegin", nav);
  root.querySelector(".ui-page__body").innerHTML = `${shop}<div class="tp-row">${checkout}${chat}</div>${table}`;
  root.removeAttribute("aria-busy");

  /* 재고 탭: 고른 상태의 행만 남긴다(탭 행동은 Tabs 가 맡는다) */
  root.addEventListener("ui-tabs:change", e => {
    const want = e.detail.tab.getAttribute("data-state");
    root.querySelectorAll(".tp-stock tbody tr").forEach(tr => { tr.hidden = want !== "all" && tr.getAttribute("data-state") !== want; });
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
