/* 상품 목록: 분류(상단 메뉴 링크), 가격 상한(Popover 안 Slider), 살 수 있는 것만(Checkbox), 정렬(Select), 상품 카드 격자.
   거르기 상태는 주소 질의(cat, price, avail, sort)에 남겨 그대로 다시 열 수 있다. */
App.boot((data, view) => {
  const esc = App.esc, won = App.won, F = Cherrie.format;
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

  /* 설명: 넓은 화면은 남은 시간과 예시 데이터 안내까지, 640px 미만은 두 줄 안의 짧은 문장만 보인다(app.css) */
  const head = `<div class="cherrie-heading-group" data-audit-skip="같은 관계의 다른 단계: 767px 이하에서는 상단 막대 밑에 분류 줄(45px)이 한 줄 더 붙어, 막대 아래가 분류 줄 아래다"><h1 class="cherrie-heading cherrie-heading--1">손으로 빚은 그릇과 잔</h1><p class="cherrie-heading__desc"><span class="app-desc-wide">${esc(App.shipNote(data))} 상품 금액이 ${won(data.shipping.freeFrom)} 이상이면 배송비가 없습니다. 상점과 상품은 Cherrie 샘플을 위한 예시 데이터입니다.</span><span class="app-desc-narrow">${esc(App.shipNote(data).replace(/ [^.]*남았습니다\.$/, ""))} ${won(data.shipping.freeFrom)} 이상이면 배송비가 없습니다.</span></p></div>`;

  if (!data.products.length) {
    view.innerHTML = `<div class="cherrie-stack cherrie-stack--section">${head}${App.emptyState({ icon: "archive", title: "지금 파는 상품이 없습니다", text: "새로 구운 그릇을 고르는 중입니다. 장바구니에 담아 둔 상품은 상품을 다시 올리면 주문할 수 있습니다.",
  action: '<a class="cherrie-btn cherrie-btn--secondary" href="cart.html">장바구니 보기</a>' })}</div>`;
    return;
  }

  function inCat(p) { return state.cat === "all" || p.cat === state.cat; }
  /* 분류는 상단 메뉴·분류 줄 링크가 바꾼다(쪽을 다시 연다). 조건 지우기로 분류를 풀면 두 줄의 지금 자리 표시도 「전체 상품」으로 옮긴다 */
  function markCat() {
    document.querySelectorAll(".cherrie-top-nav__link, .app-cat-row__link").forEach(a => {
      const c = new URLSearchParams((a.getAttribute("href") || "").split("?")[1] || "").get("cat") || "all";
      if (c === state.cat) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  /* 도구 줄(FilterBar) 한 줄: 왼쪽 「상품 N개」, 오른쪽 「가격」 팝오버 단추·「품절 빼기」·정렬. 모두 control-sm(32px)이다.
     분류는 상단 메뉴(좁은 폭은 분류 줄)가 맡으므로 칩 줄을 두지 않는다. 가격 슬라이더는 팝오버 안에 둔다.
     가격·재고 묶음은 data-narrow="sheet" 라 바가 640px 보다 좁으면 「필터 N」 시트로 접힌다. 정렬은 접지 않는다.
     N 은 처음 값과 다른 거르기 수라서, 가격·재고는 거르지 않는 값(맨 끝·체크 안 함)을 처음 값으로 그리고 지금 상태는 아래에서 넣는다 */
  const CARET = '<i class="cherrie-icon" data-icon="caret-down" aria-hidden="true"></i>';
  const priceGroup = `<div class="cherrie-popover-anchor"><button type="button" class="cherrie-btn cherrie-btn--secondary app-price-btn" data-cherrie="popover" aria-controls="price-pop"><span id="price-label">가격</span>${CARET}</button><div class="cherrie-popover" id="price-pop" aria-labelledby="price-pop-t"><h2 class="cherrie-popover__title" id="price-pop-t">가격 상한</h2><div class="cherrie-popover__body"><div class="cherrie-slider app-price-slider" data-cherrie="slider" data-unit="원" data-format="comma"><div class="cherrie-slider__head"><label class="cherrie-slider__label" for="price">이 값 이하</label><output class="cherrie-slider__value" for="price" aria-live="polite">${F.number(PMAX)}원</output></div><input class="cherrie-slider__input" id="price" type="range" min="${PMIN}" max="${PMAX}" step="${PSTEP}" value="${PMAX}"><div class="cherrie-slider__scale"><span>${F.number(PMIN)}원</span><span>${F.number(PMAX)}원</span></div></div></div></div></div>`;
  const stockCheck = `<label class="cherrie-check app-chip-check"><input type="checkbox" id="avail"><span class="cherrie-check__box"><svg class="cherrie-check__tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><svg class="cherrie-check__dash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg></span><span>품절 빼기</span></label>`;
  const sortGroup = `<div class="cherrie-filter-bar__group app-shop-filters__sort"><div class="cherrie-select-wrap" data-cherrie="select"><select class="cherrie-select cherrie-select--sm" id="sort" aria-label="정렬">${SORTS.map(s => `<option value="${s.key}"${state.sort === s.key ? " selected" : ""}>${s.label}</option>`).join("")}</select>${CARET}</div></div>`;
  view.innerHTML = `<div class="cherrie-stack cherrie-stack--block">${head}<div class="cherrie-filter-bar app-shop-filters" data-cherrie="filter-bar" role="group" aria-label="상품 거르기"><p class="app-count" id="count" aria-live="polite"></p><div class="cherrie-filter-bar__group app-shop-filters__stock" role="group" aria-label="가격과 재고" data-narrow="sheet">${priceGroup}${stockCheck}</div>${sortGroup}</div><div id="results"></div></div>`;
  Cherrie.get(document.getElementById("price").closest(".cherrie-slider")).set(state.price);
  document.getElementById("avail").checked = state.avail;

  const results = document.getElementById("results"), count = document.getElementById("count");

  /* 상품 카드(Card --product): 테두리 없이 사진이 폭 전체를 쓰는 정사각, 아래에 이름·설명·가격이 한 줄씩 온다.
     사진 위 배지는 왼쪽 위 하나다(App.photoBadge). 배지 줄을 사진 아래에 두면 배지가 있는 카드만 제목이 내려가 같은 줄 카드끼리 제목 기준선이 어긋난다.
     설명은 첫 문장만 두고, 넘치면 부품이 한 줄 말줄임표로 줄인다. 640px 미만에서는 설명을 숨긴다(app.css).
     모든 옵션이 품절인 상품은 가격을 흐린 글자로 내린다 */
  function card(p) {
    const badge = App.photoBadge(p);
    const o = p.options.filter(x => x.sale === p.minPrice)[0] || p.options[0];
    const price = `${o.sale < o.price ? `<del class="app-price__was">${won(o.price)}</del>` : ""}<span class="app-price__now">${won(o.sale)}</span>${p.minPrice !== p.maxPrice ? '<span class="app-price__from">부터</span>' : ""}`;
    const lead = p.desc.split(/(?<=[.!?])\s+/)[0];
    return `<a class="cherrie-card cherrie-card--product cherrie-card--interactive${p.state === "품절" ? " app-product--soldout" : ""}" href="product.html?id=${p.id}">${App.photo(p, { decorative: true, cls: "app-product__photo", overlay: badge ? `<div class="app-product__badges">${badge}</div>` : "" })}<h2 class="cherrie-card__title">${esc(p.name)}</h2><p class="cherrie-card__body">${esc(lead)}</p><span class="cherrie-card__price app-price">${price}</span></a>`;
  }

  function render() {
    document.getElementById("price-label").textContent = state.price >= PMAX ? "가격" : `${F.number(state.price)}원 이하`;
    const priceLabel = state.price >= PMAX ? "모든 가격" : `${won(state.price)} 이하`;
    const list = data.products.filter(inCat)
      .filter(p => state.price >= PMAX || p.minPrice <= state.price)
      .filter(p => !state.avail || p.state !== "품절")
      .sort((SORTS.filter(s => s.key === state.sort)[0] || SORTS[0]).fn);
    count.textContent = `상품 ${F.number(list.length)}개`;
    results.innerHTML = list.length
      ? `<div class="app-products">${list.map(card).join("")}</div>`
      : App.emptyState({ icon: "funnel", title: "조건에 맞는 상품이 없습니다", text: `분류나 가격 상한을 넓혀 보세요. 지금 고른 조건: ${state.cat === "all" ? "전체" : data.categories.filter(c => c.key === state.cat)[0].label} · ${priceLabel}${state.avail ? " · 품절 빼기" : ""}.`,
          action: '<button type="button" class="cherrie-btn cherrie-btn--secondary" id="reset">조건 지우기</button>' });
    App.keepScenario(results);
    const reset = document.getElementById("reset");
    if (reset) reset.addEventListener("click", () => {
      state = { cat: "all", price: PMAX, avail: false, sort: state.sort };
      markCat();
      Cherrie.get(document.getElementById("price").closest(".cherrie-slider")).set(PMAX);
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

  document.getElementById("price").addEventListener("input", e => { state.price = clampPrice(e.target.value); sync(); });
  document.getElementById("avail").addEventListener("change", e => { state.avail = e.target.checked; sync(); });
  document.getElementById("sort").addEventListener("change", e => { state.sort = e.target.value; sync(); });
  render();
}, { errorHeader: '<div class="cherrie-heading-group" data-audit-skip="같은 관계의 다른 단계: 767px 이하에서는 상단 막대 밑에 분류 줄(45px)이 한 줄 더 붙어, 막대 아래가 분류 줄 아래다"><h1 class="cherrie-heading cherrie-heading--1">손으로 빚은 그릇과 잔</h1><p class="cherrie-heading__desc">상점과 상품은 Cherrie 샘플을 위한 예시 데이터입니다.</p></div>' });
