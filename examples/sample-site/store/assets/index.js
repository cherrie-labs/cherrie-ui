/* 상품 목록: 분류 거르기(Tag), 가격 상한(Slider), 살 수 있는 것만(Checkbox), 정렬(Select), 상품 카드 격자.
   거르기 상태는 주소 질의(cat, price, avail, sort)에 남겨 그대로 다시 열 수 있다. */
App.boot((data, view) => {
  const esc = App.esc, won = App.won, F = Armatura.format;
  const P = App.params;
  /* 가격 거르기: 슬라이더 하나(가장 싼 옵션이 이 값 이하인 상품). 맨 끝이면 거르지 않는다. */
  const PSTEP = 10000;
  const PMAX = Math.ceil(Math.max.apply(null, data.products.map(p => p.minPrice)) / PSTEP) * PSTEP;
  const PMIN = PSTEP;
  function clampPrice(v) { v = parseInt(v, 10); return isNaN(v) ? PMAX : Math.min(PMAX, Math.max(PMIN, v)); }
  let state = {
    cat: P.get("cat") || "all",
    price: clampPrice(P.get("price")),
    avail: P.get("avail") === "1",
    sort: P.get("sort") || "pop"
  };
  const SORTS = [
    { key: "pop", label: "많이 팔린 순", fn(a, b) { return b.pop - a.pop || a.order - b.order; } },
    { key: "low", label: "낮은 가격 순", fn(a, b) { return a.minPrice - b.minPrice; } },
    { key: "high", label: "높은 가격 순", fn(a, b) { return b.maxPrice - a.maxPrice; } },
    { key: "name", label: "이름 순", fn(a, b) { return a.name.localeCompare(b.name, "ko"); } }
  ];

  const head = `<div class="ui-heading-group"><h1 class="ui-heading ui-heading--1">손으로 빚은 그릇과 잔</h1><p class="ui-heading__desc">${esc(App.shipNote(data))} 상품 금액이 ${won(data.shipping.freeFrom)} 이상이면 배송비가 없습니다. 상점과 상품은 Armatura 샘플을 위한 예시 데이터입니다.</p></div>`;

  if (!data.products.length) {
    view.innerHTML = `<div class="ui-stack ui-stack--32">${head}${App.emptyState({ icon: "archive", title: "지금 파는 상품이 없습니다", text: "새로 구운 그릇을 고르는 중입니다. 장바구니에 담아 둔 상품은 상품을 다시 올리면 주문할 수 있습니다.",
  action: '<a class="ui-btn ui-btn--secondary" href="cart.html">장바구니 보기</a>' })}</div>`;
    return;
  }

  function inCat(p) { return state.cat === "all" || p.cat === state.cat; }
  function countIn(key) { return data.products.filter(p => key === "all" || p.cat === key).length; }

  /* 거르기 줄(FilterBar): 분류 칩과 가격·재고는 data-narrow="sheet" 묶음이라 바가 600px 보다 좁으면 「필터 N」 시트로 접힌다.
     정렬 묶음은 접지 않아 390px 첫 줄에 「필터 N」과 정렬만 남는다.
     N 은 처음 값과 다른 거르기 수라서, 가격·재고는 거르지 않는 값(맨 끝·체크 안 함)을 처음 값으로 그리고 지금 상태는 아래에서 넣는다 */
  view.innerHTML = `<div class="ui-stack ui-stack--24">${head}<div class="ui-filter-bar app-shop-filters" data-ui="filter-bar" role="group" aria-label="상품 거르기"><div class="ui-tag-group ui-filter-bar__group" role="group" aria-label="분류" data-narrow="sheet">${[{ key: "all", label: "전체" }].concat(data.categories).map(c => `<button type="button" class="ui-tag ui-tag--filter" data-cat="${c.key}"${c.key === "all" ? " data-default" : ""} aria-pressed="${state.cat === c.key}">${esc(c.label)} ${countIn(c.key)}</button>`).join("")}</div><div class="ui-filter-bar__group app-shop-filters__stock" role="group" aria-label="가격과 재고" data-narrow="sheet"><div class="ui-slider app-price-slider" data-ui="slider" data-unit="원" data-format="comma"><div class="ui-slider__head"><label class="ui-slider__label" for="price">가격 상한</label><output class="ui-slider__value" for="price" aria-live="polite">${F.number(PMAX)}원</output></div><input class="ui-slider__input" id="price" type="range" min="${PMIN}" max="${PMAX}" step="${PSTEP}" value="${PMAX}"><div class="ui-slider__scale"><span>${F.number(PMIN)}원</span><span>${F.number(PMAX)}원</span></div></div><label class="ui-check"><input type="checkbox" id="avail"><span class="ui-check__box"><svg class="ui-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="ui-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>품절 상품 빼기</span></label></div><div class="ui-filter-bar__group app-shop-filters__sort"><label class="ui-filter-bar__label" for="sort">정렬</label><div class="ui-select-wrap"><select class="ui-select ui-select--sm" id="sort">${SORTS.map(s => `<option value="${s.key}"${state.sort === s.key ? " selected" : ""}>${s.label}</option>`).join("")}</select><i class="ui-icon" data-icon="caret-down" aria-hidden="true"></i></div></div></div><p class="ui-text ui-text--sm ui-text--muted" id="count" aria-live="polite"></p><div id="results"></div></div>`;
  Armatura.slider.set(document.getElementById("price").closest(".ui-slider"), state.price);
  document.getElementById("avail").checked = state.avail;

  const results = document.getElementById("results"), count = document.getElementById("count");

  /* 상품 카드(Card --product): 테두리 없이 사진이 폭 전체를 쓰는 정사각, 아래에 이름·설명·가격이 한 줄씩 온다.
     배지는 사진 위 왼쪽 위에 얹는다. 배지 줄을 사진 아래에 두면 배지가 있는 카드만 제목이 내려가 같은 줄 카드끼리 제목 기준선이 어긋난다.
     설명은 첫 문장만 두고, 넘치면 부품이 한 줄 말줄임표로 줄인다. */
  function card(p) {
    const badges = App.stateBadge(p.state) + (p.saleRate ? `<span class="ui-badge ui-badge--accent">겨울 할인 ${F.percent(p.saleRate)}</span>` : "");
    const o = p.options.filter(x => x.sale === p.minPrice)[0] || p.options[0];
    const price = `${o.sale < o.price ? `<del class="app-price__was">${won(o.price)}</del>` : ""}<span class="app-price__now">${won(o.sale)}</span>${p.minPrice !== p.maxPrice ? '<span class="app-price__from">부터</span>' : ""}`;
    const lead = p.desc.split(/(?<=[.!?])\s+/)[0];
    return `<a class="ui-card ui-card--product ui-card--interactive" href="product.html?id=${p.id}">${App.photo(p, { decorative: true, cls: "app-product__photo", overlay: badges ? `<div class="app-product__badges">${badges}</div>` : "" })}<h2 class="ui-card__title">${esc(p.name)}</h2><p class="ui-card__body">${esc(lead)}</p><span class="ui-card__price app-price">${price}</span></a>`;
  }

  function render() {
    const priceLabel = state.price >= PMAX ? "모든 가격" : `${won(state.price)} 이하`;
    const list = data.products.filter(inCat)
      .filter(p => state.price >= PMAX || p.minPrice <= state.price)
      .filter(p => !state.avail || p.state !== "품절")
      .sort((SORTS.filter(s => s.key === state.sort)[0] || SORTS[0]).fn);
    count.textContent = `상품 ${F.number(list.length)}개`;
    results.innerHTML = list.length
      ? `<div class="app-products">${list.map(card).join("")}</div>`
      : App.emptyState({ icon: "funnel", title: "조건에 맞는 상품이 없습니다", text: `분류나 가격 상한을 넓혀 보세요. 지금 고른 조건: ${state.cat === "all" ? "전체" : data.categories.filter(c => c.key === state.cat)[0].label} · ${priceLabel}${state.avail ? " · 품절 상품 빼기" : ""}.`,
          action: '<button type="button" class="ui-btn ui-btn--secondary" id="reset">조건 지우기</button>' });
    App.keepScenario(results);
    const reset = document.getElementById("reset");
    if (reset) reset.addEventListener("click", () => {
      state = { cat: "all", price: PMAX, avail: false, sort: state.sort };
      document.querySelectorAll("[data-cat]").forEach(b => { b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === "all")); });
      Armatura.slider.set(document.getElementById("price").closest(".ui-slider"), PMAX);
      document.getElementById("avail").checked = false;
      sync();
    });
  }

  function sync() {
    const q = new URLSearchParams(location.search);
    [["cat", state.cat !== "all" && state.cat], ["price", state.price < PMAX && state.price], ["avail", state.avail && "1"], ["sort", state.sort !== "pop" && state.sort]].forEach(kv => {
      if (kv[1]) q.set(kv[0], kv[1]); else q.delete(kv[0]);
    });
    const s = q.toString();
    try { history.replaceState(null, "", location.pathname + (s ? `?${s}` : "")); } catch (e) { /* file:// 에서 막히면 주소만 그대로 둔다 */ }
    render();
  }

  /* 칩 목록은 처음에 잡아 둔다. 좁은 폭에서는 칩 묶음이 「필터」 시트(body 아래)로 옮겨 가 view 안에서 찾을 수 없다 */
  const catChips = Array.from(view.querySelectorAll("[data-cat]"));
  catChips.forEach(b => {
    b.addEventListener("click", () => {
      state.cat = b.getAttribute("data-cat");
      catChips.forEach(o => { o.setAttribute("aria-pressed", String(o === b)); });
      sync();
    });
  });
  document.getElementById("price").addEventListener("input", e => { state.price = clampPrice(e.target.value); sync(); });
  document.getElementById("avail").addEventListener("change", e => { state.avail = e.target.checked; sync(); });
  document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; sync(); });
  render();
});
