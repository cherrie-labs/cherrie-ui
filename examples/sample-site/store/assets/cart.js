/* 장바구니: 수량 바꾸기, 빼기와 되돌리기, 품절된 줄 경고, 무료 배송까지 남은 금액, 빈 장바구니. */
App.boot((data, view) => {
  const esc = App.esc, won = App.won, F = Cherrie.format;

  view.innerHTML = `<div class="cherrie-stack cherrie-stack--block"><div class="cherrie-heading-group"><div class="cherrie-heading-row"><h1 class="cherrie-heading cherrie-heading--1">장바구니</h1><span class="cherrie-badge" id="head-count"></span></div><p class="cherrie-heading__desc">${esc(App.shipNote(data))}</p></div><div id="cart-body"></div></div>`;
  const body = document.getElementById("cart-body");

  function lines() { return App.readCart(); }

  function render() {
    const list = lines();
    const t = App.totals(data, list);
    const head = document.getElementById("head-count");
    head.textContent = list.length ? `상품 ${F.number(App.cartQty(list))}개` : "비어 있음";
    if (!list.length) {
      body.innerHTML = App.emptyState({ icon: "tray", title: "장바구니가 비어 있습니다", text: `마음에 드는 그릇을 담으면 여기에 모입니다. 상품 금액이 ${won(data.shipping.freeFrom)} 이상이면 배송비가 없습니다.`,
        action: `<a class="cherrie-btn cherrie-btn--primary" href="index.html">상품 둘러보기</a>${App.scenario === "empty" ? "" : '<a class="cherrie-btn cherrie-btn--secondary" href="cart.html?cart=demo">예시 장바구니 채우기</a>'}` });
      App.keepScenario(body);
      return;
    }
    const sold = t.infos.filter(i => i.soldOut);
    body.innerHTML = `<div class="cherrie-grid cherrie-grid--12 cherrie-grid--gap-section cherrie-grid--top"><section class="cherrie-grid__span-8 cherrie-stack cherrie-stack--group" aria-labelledby="lines-t"><h2 class="cherrie-sr-only" id="lines-t">담은 상품</h2>${sold.length ? `<div class="cherrie-alert cherrie-alert--warning" role="status"><i class="cherrie-icon" data-icon="warning"></i><div class="cherrie-alert__body"><div class="cherrie-alert__title">품절된 상품 ${sold.length}개는 주문에 넣지 않습니다</div><div class="cherrie-alert__text">${esc(Cherrie.format.particle(sold.map(i => i.product.name + (i.product.multi ? ` · ${i.option.label}` : "")).join(", "), "은/는"))} 담은 뒤에 다 팔렸습니다. 빼거나 그대로 두어도 주문 금액에는 들어가지 않습니다.</div><div class="cherrie-alert__actions"><button type="button" class="cherrie-btn cherrie-btn--secondary" id="drop-sold">품절 상품 빼기</button></div></div></div>` : ""}<ul class="app-lines">${t.infos.map(lineHtml).join("")}</ul><div><a class="cherrie-btn cherrie-btn--text" href="index.html"><i class="cherrie-icon" data-icon="arrow-left"></i>쇼핑 계속하기</a></div></section><aside class="cherrie-grid__span-4 app-summary" aria-labelledby="sum-t" id="summary"></aside></div>`;
    summary();
    App.keepScenario(body);

    body.querySelectorAll("[data-remove]").forEach(b => { b.addEventListener("click", () => { remove(b.getAttribute("data-remove")); }); });
    body.querySelectorAll("[data-qty]").forEach(box => {
      box.addEventListener("cherrie-number-input:change", () => { setQty(box.getAttribute("data-qty"), Cherrie.get(box).getValue()); });
    });
    const drop = document.getElementById("drop-sold");
    if (drop) drop.addEventListener("click", () => {
      const keep = lines().filter(l => { const i = App.lineInfo(data, l); return i && !i.soldOut; });
      const gone = lines().length - keep.length;
      const before = lines();
      App.writeCart(keep);
      render();
      Cherrie.get("toast-region").show({ tone: "success", title: `품절 상품 ${gone}개를 뺐습니다`, action: { label: "되돌리기", onClick() { App.writeCart(before); render(); } } });
    });
  }

  function lineHtml(i) {
    const l = i.line, p = i.product;
    const meta = [p.multi ? i.option.label : "", i.wrap.short || i.wrap.label].filter(Boolean).join(" · ");
    const badge = i.soldOut ? App.stateBadge("품절") : p.made ? `<span class="cherrie-badge cherrie-badge--info"><span class="cherrie-badge__dot"></span>주문 제작 · ${p.made}일</span>` : "";
    return `<li class="app-line"${i.soldOut ? " data-soldout" : ""} data-line="${l.key}"><a class="app-line__thumb" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">${App.photo(p, { decorative: true, small: true })}</a><div class="app-line__body"><h3 class="cherrie-text cherrie-text--medium app-line__name"><a class="cherrie-link" href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="cherrie-text cherrie-text--sm cherrie-text--muted app-line__meta">${esc(meta)}</p>${l.engraving ? `<p class="cherrie-text cherrie-text--sm app-line__meta">새길 글자: ${esc(l.engraving)}</p>` : ""}${badge ? `<div>${badge}</div>` : ""}</div><div class="app-line__price" data-price>${priceCell(i)}</div><div class="app-line__controls">${i.soldOut ? `<span class="cherrie-text cherrie-text--sm cherrie-text--muted">수량 ${l.qty}개 · 주문할 수 없습니다</span>`
      : `<div class="cherrie-number-input cherrie-number-input--sm" data-cherrie="number-input" data-min="1" data-max="${i.maxQty}" data-unit="개" data-qty="${l.key}"><input class="cherrie-number-input__input" type="text" value="${l.qty}" aria-label="${esc(p.name)} 수량"></div>`}<button type="button" class="cherrie-btn cherrie-btn--text" data-remove="${l.key}" aria-label="${esc(p.name)} 빼기"><i class="cherrie-icon" data-icon="trash"></i>빼기</button></div></li>`;
  }
  function priceCell(i) {
    return `<span class="app-price">${i.totalOrig > i.total ? `<del class="app-price__was">${won(i.totalOrig)}</del>` : ""}<span class="app-price__now">${won(i.total)}</span></span>${i.line.qty > 1 ? `<span class="cherrie-text cherrie-text--caption cherrie-text--subtle">개당 ${won(i.unit)}</span>` : ""}`;
  }

  function summary() {
    const t = App.totals(data, lines());
    const pct = Math.min(1, t.items / data.shipping.freeFrom);
    const progress = t.live.length ? `<div class="cherrie-progress-field"><div class="cherrie-progress-field__head"><span class="cherrie-progress-field__label" id="free-l">${t.free ? "무료 배송 조건을 채웠습니다" : `무료 배송까지 ${won(t.freeLeft)} 남았습니다`}</span><span class="cherrie-progress-field__value">${t.free ? `${won(data.shipping.freeFrom)} 이상 · 무료 배송` : `${won(t.items)} / ${won(data.shipping.freeFrom)}`}</span></div><div class="cherrie-progress${t.free ? " cherrie-progress--success" : ""}" role="progressbar" aria-labelledby="free-l" aria-valuemin="0" aria-valuemax="${data.shipping.freeFrom}" aria-valuenow="${Math.min(t.items, data.shipping.freeFrom)}" aria-valuetext="${won(t.items)}" style="--_v:${pct.toFixed(3)}"><div class="cherrie-progress__bar"></div></div></div>` : "";
    document.getElementById("summary").innerHTML =
      `<h2 class="cherrie-heading cherrie-heading--3" id="sum-t">주문 금액</h2>${progress}<dl class="app-sum cherrie-text">${row("상품 금액", won(t.orig))}${t.sale ? row("겨울 할인", `−${won(t.sale)}`, "minus") : ""}${row("배송비", t.shipping ? won(t.shipping) : t.live.length ? "무료" : won(0))}${row("결제할 금액", won(t.total), "total")}</dl><p class="cherrie-text cherrie-text--sm cherrie-text--muted">제주와 도서산간은 배송지를 적으면 추가 배송비가 붙습니다. 쿠폰은 다음 단계에서 씁니다.</p>${t.live.length ? `<a class="cherrie-btn cherrie-btn--primary cherrie-btn--lg cherrie-btn--block" href="checkout.html">${won(t.total)} 주문하기</a>`
  : '<button type="button" class="cherrie-btn cherrie-btn--primary cherrie-btn--lg cherrie-btn--block" disabled>주문할 상품이 없습니다</button>'}`;
    App.keepScenario(document.getElementById("summary"));
  }
  function row(k, v, mod) { return `<div class="app-sum__row${mod ? ` app-sum__row--${mod}` : ""}"><dt>${k}</dt><dd>${v}</dd></div>`; }

  function setQty(key, n) {
    if (!n || n < 1) return;
    const list = lines().map(l => l.key === key ? Object.assign({}, l, { qty: n }) : l);
    App.writeCart(list);
    const li = body.querySelector(`[data-line="${key}"]`);
    const info = App.lineInfo(data, list.filter(l => l.key === key)[0]);
    if (li && info) li.querySelector("[data-price]").innerHTML = priceCell(info);
    document.getElementById("head-count").textContent = `상품 ${F.number(App.cartQty(list))}개`;
    summary();
  }

  function remove(key) {
    const before = lines();
    const idx = before.findIndex(l => l.key === key);
    const gone = before[idx];
    const info = App.lineInfo(data, gone);
    App.writeCart(before.filter(l => l.key !== key));
    render();
    const next = body.querySelector("[data-remove]") || body.querySelector(".cherrie-empty .cherrie-btn");
    if (next) next.focus();
    Cherrie.get("toast-region").show({ tone: "success", title: `${Cherrie.format.particle(info ? info.product.name : "상품", "을/를")} 뺐습니다`,
      action: { label: "되돌리기", onClick() {
        const now = lines();
        if (now.some(l => l.key === gone.key)) return;
        now.splice(Math.min(idx, now.length), 0, gone);
        App.writeCart(now);
        render();
      } } });
  }

  render();
});
