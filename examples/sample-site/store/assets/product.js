/* 상품 상세(product.html?id=P02): 사진 여러 장, 옵션(품절 옵션은 못 고름), 각인 글자(P09), 포장, 수량,
   장바구니 담기와 바로 주문, 배송 안내와 상세 정보를 한 아코디언에 접기. */
App.boot((data, view) => {
  const esc = App.esc, won = App.won, F = Cherrie.format;
  const id = (App.params.get("id") || "P02").toUpperCase();
  const p = data.empty ? null : App.find(data, id);

  if (!p || p.hidden) {
    document.title = "판매하지 않는 상품 — 소담 공방";
    view.innerHTML = App.emptyState({ icon: "archive", title: p ? "지금은 판매하지 않는 상품입니다" : "상품을 찾지 못했습니다",
      text: p ? `${Cherrie.format.particle(p.name, "은/는")} 판매를 멈췄습니다. 다른 상품을 둘러봐 주세요.` : `주소의 상품 번호(${id})가 맞는지 확인해 주세요.`,
      action: '<a class="cherrie-btn cherrie-btn--primary" href="index.html">전체 상품 보기</a>' });
    return;
  }
  document.title = `${p.name} — 소담 공방`;
  const cat = data.categories.filter(c => c.key === p.cat)[0];
  const soldOut = p.state === "품절";
  const pick = p.options.filter(o => o.stock !== 0)[0] || p.options[0];
  const showOptions = p.multi;
  const VIEWS = [{ key: "all", label: "전체" }, { key: "near", label: "가까이" }, { key: "top", label: "위에서" }];
  const MARK = '<span class="cherrie-selectable-card__mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></span>';

  function stockText(o) {
    if (o.stock === null) return `주문 제작 · ${p.made}일 걸립니다`;
    if (o.stock === 0) return "품절 · 다시 굽는 날은 아직 정하지 않았습니다";
    if (o.stock <= 3) return `남은 수량 ${o.stock}개`;
    return "바로 출고";
  }

  const optionsHtml = showOptions ? `<fieldset class="cherrie-selectable-card-group app-options"><legend>옵션</legend>${p.options.map(o => `<label class="cherrie-selectable-card"><input class="cherrie-selectable-card__input" type="radio" name="sku" value="${o.sku}"${o === pick ? " checked" : ""}${o.stock === 0 ? " disabled" : ""}><span class="cherrie-selectable-card__body"><span class="cherrie-selectable-card__head">${esc(o.label)}</span><span class="cherrie-selectable-card__price">${won(o.sale)}</span><span class="cherrie-selectable-card__desc">${esc(stockText(o))}</span></span>${MARK}</label>`).join("")}</fieldset>` : "";

  const engraveHtml = p.engrave ? `<div class="cherrie-field"><label class="cherrie-field__label" for="engrave">새길 글자</label><input class="cherrie-input" id="engrave" type="text" maxlength="${p.engrave}" autocomplete="off" placeholder="예: 우리 집 첫 머그" aria-describedby="engrave-help engrave-count"><div class="cherrie-field__help" id="engrave-help">한글·영문·숫자와 띄어쓰기로 ${p.engrave}자까지 새깁니다. 받은 글자 그대로 새기니 맞춤법을 한 번 더 봐 주세요.</div><div class="cherrie-field__count" id="engrave-count">0 / ${p.engrave}</div></div>` : "";

  const wrapHtml = `<fieldset class="cherrie-choice-group"><legend>포장</legend>${data.wraps.map((w, i) => `<label class="cherrie-radio"><input type="radio" name="wrap" value="${w.key}"${i === 0 ? " checked" : ""}><span class="cherrie-radio__dot"></span><span class="cherrie-check__text"><span>${esc(w.label)}</span><span class="cherrie-check__desc">${esc(w.desc)}</span></span></label>`).join("")}</fieldset>`;

  const maxQty = o => o.stock === null ? 5 : Math.max(1, Math.min(o.stock, 10));

  const shipHtml = `<dl class="cherrie-metadata cherrie-metadata--horizontal">${meta("출고", esc(App.shipNote(data, p)))}${meta("배송비", `${won(data.shipping.fee)}. 상품 금액이 ${won(data.shipping.freeFrom)} 이상이면 무료입니다.`)}${meta("추가 배송비", `${data.regions.filter(r => r.extra).map(r => `${esc(r.sido === "제주특별자치도" ? "제주" : `도서산간(${r.sigungu.join("·")})`)} ${won(r.extra)}`).join(", ")}. 무료 배송이어도 붙습니다.`)}</dl>`;

  const micro = p.micro ? "전자레인지와 식기세척기에 써도 됩니다." : "전자레인지와 식기세척기에 넣지 마세요.";
  /* 배송 안내·상품 정보·쓰는 법과 관리·교환과 반품은 같은 이름–값 정보라 한 아코디언의 네 항목으로 둔다. 앞의 둘은 펼쳐 둔다 */
  const accordion = `<div class="cherrie-accordion app-details" data-cherrie="accordion">${acc("ship", "배송 안내", shipHtml, true)}${acc("info", "상품 정보", `<dl class="cherrie-metadata cherrie-metadata--horizontal">${meta("흙", esc(p.clay))}${meta("크기", esc(p.size))}${meta("무게", esc(p.weight))}${meta("만든 곳", "소담 공방(예시)에서 손으로 빚고 1,250℃에서 두 번 굽습니다")}</dl>`, true)}${acc("care", "쓰는 법과 관리", `<p>${micro} 처음 쓰기 전에 쌀뜨물에 한 번 끓이면 물이 덜 뱁니다. 손으로 빚어 크기와 무늬가 사진과 조금씩 다릅니다.</p>`)}${acc("return", "교환과 반품", `<p>받은 날부터 7일 안에 신청합니다. 깨지거나 이가 나간 채 도착하면 사진을 보내 주세요. 새 상품을 보내고 왕복 배송비는 공방이 냅니다. 마음이 바뀐 반품은 왕복 배송비 ${won(data.shipping.fee * 2)}을 빼고 환불합니다.${p.engrave ? " 글자를 새긴 상품은 마음이 바뀐 반품을 받지 않습니다." : ""}</p>`)}</div>`;

  /* 대표 가격: 가장 싼 옵션 값에 「부터」. 고른 옵션의 값은 합계 줄이 말한다 */
  const low = p.options.filter(o => o.sale === p.minPrice)[0] || pick;
  const leadPrice = `${low.sale < low.price ? `<del class="app-price__was">${won(low.price)}</del>` : ""}<span class="app-price__now">${won(low.sale)}</span>${p.minPrice !== p.maxPrice ? '<span class="app-price__from">부터</span>' : ""}`;
  /* 옵션 요약 줄(767px 이하): 옵션 칸이 시트로 옮겨 가므로 「크기 18·24·30cm · 30cm 품절」을 보이고, 누르면 시트가 열린다 */
  const labels = p.options.map(o => o.label);
  const cm = labels.every(l => /cm$/.test(l));
  const outs = p.options.filter(o => o.stock === 0).map(o => o.label);
  const optText = cm ? `크기 ${labels.map(l => l.replace(/cm$/, "")).join("·")}cm` : `옵션 ${labels.join("·")}`;
  /* 각인 상품도 「새길 글자」 칸이 시트로 옮겨 가므로 요약 줄을 둔다. 없으면 휴대폰에서 각인을 적을 곳이 쪽에 보이지 않는다 */
  const optPart = showOptions ? `${esc(optText)}${outs.length ? ` · <span class="app-opt-summary__out">${esc(outs.join("·"))} 품절</span>` : ""}` : "";
  const engravePart = p.engrave ? `${optPart ? " · " : ""}새길 글자 <span class="app-opt-summary__out" id="engrave-sum">아직 없음</span>` : "";
  const summary = (showOptions || p.engrave) && !soldOut ? `<button type="button" class="app-opt-summary" data-open-sheet aria-haspopup="dialog" aria-controls="buy-sheet"><span class="app-opt-summary__text">${optPart}${engravePart}</span><i class="cherrie-icon" data-icon="caret-right" aria-hidden="true"></i></button>` : "";

  view.innerHTML = `<div class="cherrie-stack cherrie-stack--block"><nav class="cherrie-breadcrumb" aria-label="경로"><ol class="cherrie-breadcrumb__list"><li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="index.html">전체 상품</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li>${cat ? `<li class="cherrie-breadcrumb__item"><a class="cherrie-breadcrumb__link" href="index.html?cat=${cat.key}">${esc(cat.label)}</a><span class="cherrie-breadcrumb__sep" aria-hidden="true"><i class="cherrie-icon" data-icon="caret-right"></i></span></li>` : ""}<li class="cherrie-breadcrumb__item"><span class="cherrie-breadcrumb__current" aria-current="page">${esc(p.name)}</span></li></ol></nav><div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top"><section class="cherrie-grid__span-7 app-gallery" aria-label="상품 사진"><div id="main-photo">${App.photo(p)}</div><div class="app-thumbs" role="group" aria-label="사진 고르기">${VIEWS.map((v, i) => `<button type="button" class="app-thumb" data-view="${v.key}" aria-pressed="${i === 0}" aria-label="사진 ${i + 1}: ${v.label}">${App.photo(p, { decorative: true, small: true, cls: `app-view-${v.key}` })}</button>`).join("")}</div></section><div class="cherrie-grid__span-5 app-buy"><div class="cherrie-stack cherrie-stack--group">${App.stateBadge(p.state) || p.saleRate ? `<div class="app-product__badges">${App.stateBadge(p.state)}${p.saleRate ? `<span class="cherrie-badge cherrie-badge--accent">겨울 할인 ${F.percent(p.saleRate)}</span>` : ""}</div>` : ""}<h1 class="cherrie-heading cherrie-heading--1" data-audit-skip="상표와 쪽 제목: 상품 쪽은 사진 열이 왼쪽에 먼저 서고 상품 이름은 오른쪽 구매 열의 머리다">${esc(p.name)}</h1><p class="app-price app-price-lead" id="price">${leadPrice}</p><p class="cherrie-text cherrie-text--lg cherrie-text--muted">${esc(p.desc)}</p>${summary}</div><form class="cherrie-stack cherrie-stack--block" id="buy" novalidate><div class="cherrie-stack cherrie-stack--block" id="buy-fields">${optionsHtml}${engraveHtml}${wrapHtml}${soldOut ? "" : `<div class="cherrie-field"><label class="cherrie-field__label" for="qty">수량</label><div class="cherrie-number-input" data-cherrie="number-input" data-min="1" data-max="${maxQty(pick)}" data-step="1" data-unit="개" id="qty-box"><input class="cherrie-number-input__input" id="qty" type="text" value="1" aria-describedby="qty-help"></div><div class="cherrie-field__help" id="qty-help"></div></div>`}<div class="app-total-line"><span class="cherrie-text cherrie-text--muted">합계</span><span class="app-price app-price-lead" id="sum" aria-live="polite"></span></div></div>${soldOut
          ? '<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">모든 옵션이 품절입니다</div><div class="cherrie-alert__text">다시 굽는 날을 정하면 이 쪽에 적습니다.</div></div></div>' +
            '<div class="cherrie-action-bar app-buy__actions" data-sticky-bottom><button type="button" class="cherrie-btn cherrie-btn--primary" disabled>품절</button></div>'
          : '<div class="cherrie-action-bar app-buy__actions" data-sticky-bottom><button type="submit" class="cherrie-btn cherrie-btn--secondary" data-act="cart">장바구니에 담기</button><button type="submit" class="cherrie-btn cherrie-btn--primary" data-act="buy">바로 주문하기</button></div>' +
            /* 휴대폰 폭에서는 옵션·수량 칸(#buy-fields)이 이 시트로 옮겨 온다 */
            '<dialog class="cherrie-bottom-sheet" id="buy-sheet" data-cherrie="bottom-sheet" data-snap="full" aria-labelledby="buy-sheet-t">' +
              '<section class="cherrie-bottom-sheet__panel" data-cherrie-part="panel">' +
                '<button type="button" class="cherrie-bottom-sheet__grabber" data-cherrie-part="grabber" aria-label="시트 높이 바꾸기"></button>' +
                '<div class="cherrie-bottom-sheet__head" data-cherrie-part="head"><h2 class="cherrie-bottom-sheet__title" id="buy-sheet-t">옵션과 수량 고르기</h2>' +
                  '<button type="button" class="cherrie-bottom-sheet__close" data-cherrie-part="close" aria-label="닫기" data-cherrie-close><i class="cherrie-icon" data-icon="x"></i></button></div>' +
                '<div class="cherrie-bottom-sheet__body cherrie-stack cherrie-stack--block" data-cherrie-part="body" id="buy-sheet-body"></div>' +
                /* 주 동작은 패널 바닥(__foot)에 둔다. 본문만 스크롤하고 단추는 늘 보인다 */
                '<div class="cherrie-bottom-sheet__foot"><button type="submit" class="cherrie-btn cherrie-btn--primary cherrie-btn--lg app-sheet-go" id="buy-sheet-go"></button></div>' +
              "</section></dialog>"}</form>${accordion}</div></div></div>`;

  /* 위 내비게이션·휴대폰 메뉴에서 이 상품의 분류(예: 식기)를 지금 자리로 표시한다. shell.js 는 데이터보다 먼저 돌아 분류를 모른다. */
  if (cat) document.querySelectorAll(".cherrie-top-nav__link, .cherrie-mobile-menu__link").forEach(a => {
    if ((a.getAttribute("href") || "").split("&")[0] === `index.html?cat=${cat.key}`) a.setAttribute("aria-current", "page");
  });

  function meta(k, v) { return `<div class="cherrie-metadata__item"><dt>${k}</dt><dd>${v}</dd></div>`; }
  function acc(key, title, body, open) {
    return `<details class="cherrie-accordion__item"${open ? " open" : ""}><summary class="cherrie-accordion__trigger"><span class="cherrie-accordion__title">${title}</span><i class="cherrie-icon cherrie-accordion__icon" data-icon="caret-down"></i></summary><div class="cherrie-accordion__inner"><div class="cherrie-accordion__content">${body}</div></div></details>`;
  }

  /* ── 사진 고르기 ── */
  view.querySelectorAll(".app-thumb").forEach(b => {
    b.addEventListener("click", () => {
      const v = b.getAttribute("data-view");
      view.querySelectorAll(".app-thumb").forEach(o => { o.setAttribute("aria-pressed", String(o === b)); });
      document.getElementById("main-photo").innerHTML = App.photo(p, { cls: v === "all" ? "" : `app-view-${v}` });
    });
  });

  /* ── 값과 합계 ── */
  const form = document.getElementById("buy");
  const qtyBox = document.getElementById("qty-box");
  function current() {
    const r = form.querySelector('input[name="sku"]:checked');
    return r ? p.options.filter(o => o.sku === r.value)[0] : pick;
  }
  function wrap() { const k = form.querySelector('input[name="wrap"]:checked').value; return data.wraps.filter(w => w.key === k)[0]; }
  function qty() { if (!qtyBox) return 1; const v = Cherrie.get(qtyBox).getValue(); return v && v > 0 ? v : 1; }
  function inCart(sku) { return App.readCart().filter(l => l.sku === sku).reduce((s, l) => s + l.qty, 0); }
  function refresh() {
    const o = current(), w = wrap();
    if (qtyBox) {
      const max = maxQty(o);
      qtyBox.setAttribute("data-max", max);
      if (qty() > max) Cherrie.get(qtyBox).setValue(max);
      const already = inCart(o.sku);
      document.getElementById("qty-help").textContent = (o.stock === null ? "주문 제작이라 한 번에 5개까지 주문합니다." : `한 번에 ${max}개까지 담을 수 있습니다.`) + (already ? ` 장바구니에 이미 ${already}개 있습니다.` : "");
    }
    const unit = o.sale + w.price, unitOrig = o.price + w.price, n = qty();
    document.getElementById("sum").innerHTML = `${unitOrig > unit ? `<del class="app-price__was">${won(unitOrig * n)}</del> ` : ""}<span class="app-price__now">${won(unit * n)}</span>`;
  }
  form.addEventListener("change", refresh);
  if (qtyBox) qtyBox.addEventListener("cherrie-number-input:change", refresh);

  const engrave = document.getElementById("engrave");
  function engraveError(msg) {
    const field = engrave.closest(".cherrie-field");
    let err = field.querySelector(".cherrie-field__error");
    if (!msg) { engrave.removeAttribute("aria-invalid"); if (err) err.remove(); engrave.setAttribute("aria-describedby", "engrave-help engrave-count"); return true; }
    if (!err) { err = document.createElement("div"); err.className = "cherrie-field__error"; err.id = "engrave-err"; engrave.insertAdjacentElement("afterend", err); }
    err.innerHTML = `<i class="cherrie-icon" data-icon="warning-circle"></i><span>${esc(msg)}</span>`;
    engrave.setAttribute("aria-invalid", "true");
    engrave.setAttribute("aria-describedby", "engrave-err engrave-help engrave-count");
    Cherrie.motion.replay(engrave, "cherrie-shake");
    engrave.focus();
    return false;
  }
  function checkEngrave() {
    if (!engrave) return true;
    const v = engrave.value.trim();
    if (!v) return engraveError("새길 글자를 입력해 주세요.");
    if (!/^[가-힣a-zA-Z0-9 ]+$/.test(v)) return engraveError("한글·영문·숫자와 띄어쓰기만 새길 수 있습니다. 문장 부호와 그림 글자를 빼 주세요.");
    return engraveError("");
  }
  if (engrave) engrave.addEventListener("input", () => {
    document.getElementById("engrave-count").textContent = `${engrave.value.length} / ${p.engrave}`;
    const es = document.getElementById("engrave-sum");
    if (es) es.textContent = engrave.value.trim() ? `「${engrave.value.trim()}」` : "아직 없음";
    if (engrave.getAttribute("aria-invalid")) checkEngrave();
  });

  let lastAct = "cart";
  const ACT_LABEL = { cart: "장바구니에 담기", buy: "바로 주문하기" };
  const sheet = document.getElementById("buy-sheet");
  const fields = document.getElementById("buy-fields");
  const narrow = window.matchMedia("(max-width: 767.98px)");
  const bar = form.querySelector(".app-buy__actions");
  const actBtns = bar.querySelectorAll("[data-act]");
  const main = document.getElementById("main");
  /* 단추 줄(ActionBar)은 767px 이하에서 화면 바닥에 sticky 로 붙는다. sticky 는 부모 상자 안에서만 붙으므로
     좁은 폭에서는 본문(쪽 틀 .cherrie-page, 바닥 안내 줄 바로 위까지 이어진다)의 마지막 자식으로 옮기고, 넓은 폭에서는 폼 끝으로 돌려놓는다.
     폼 밖으로 나간 동안 두 단추는 시트를 여는 type="button" 이라 폼과 떨어져도 된다.
     주 동작(바로 주문하기)이 오른쪽 끝, 보조 동작(장바구니에 담기)이 왼쪽이고 폭은 반씩 나눈다(ActionBar README) */
  function placeBar() {
    if (narrow.matches) main.appendChild(bar);
    else form.insertBefore(bar, sheet || null);
  }
  /* 휴대폰 폭: 옵션·수량 칸을 시트 안으로 옮기고, 쪽의 두 단추는 시트를 여는 단추가 된다. 넓은 폭: 쪽 안에서 고른다 */
  function layout() {
    placeBar();
    if (!sheet) return;
    const total = view.querySelector(".app-total-line"), go = document.getElementById("buy-sheet-go");
    if (narrow.matches) {
      /* 합계는 단추와 함께 시트 바닥에 고정한다. 옵션을 내려 보는 동안에도 합계가 보인다 */
      document.getElementById("buy-sheet-body").appendChild(fields);
      go.parentNode.insertBefore(total, go);
    } else {
      Cherrie.get(sheet)?.close();
      fields.appendChild(total);
      form.insertBefore(fields, bar);
    }
    actBtns.forEach(b => { b.type = narrow.matches ? "button" : "submit"; });
  }
  actBtns.forEach(b => {
    b.addEventListener("click", () => {
      lastAct = b.getAttribute("data-act");
      if (!sheet || !narrow.matches) return;
      document.getElementById("buy-sheet-go").textContent = ACT_LABEL[lastAct];
      Cherrie.get(sheet)?.open();
    });
  });
  const sum = view.querySelector("[data-open-sheet]");
  if (sum) sum.addEventListener("click", () => {
    document.getElementById("buy-sheet-go").textContent = ACT_LABEL[lastAct];
    Cherrie.get(sheet)?.open();
  });
  if (narrow.addEventListener) narrow.addEventListener("change", layout);
  layout();
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!checkEngrave()) return;
    const o = current(), n = qty();
    if (o.stock !== null && inCart(o.sku) + n > o.stock) {
      Cherrie.get("toast-region").show({ tone: "warning", title: `남은 수량은 ${o.stock}개입니다`, text: `장바구니에 이미 ${inCart(o.sku)}개가 있어 더 담지 못했습니다.` });
      return;
    }
    App.addLine({ id: p.id, sku: o.sku, qty: n, wrap: wrap().key, engraving: engrave ? engrave.value.trim() : undefined });
    refresh();
    if (sheet) Cherrie.get(sheet)?.close();
    if (lastAct === "buy") { App.go("checkout.html"); return; }
    Cherrie.get("toast-region").show({ tone: "success", title: "장바구니에 담았습니다",
      text: `${p.name + (p.multi ? ` · ${o.label}` : "")} ${n}개. 장바구니에는 모두 ${App.cartQty()}개가 있습니다.`,
      action: { label: "장바구니 보기", onClick() { App.go("cart.html"); } } });
  });

  refresh();
});
