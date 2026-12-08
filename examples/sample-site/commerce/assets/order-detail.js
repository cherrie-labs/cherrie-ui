/* 주문 상세 서랍과 상태별 동작. orders.html 이 쓴다.
   데이터는 바꾸지 않고 새 주문 객체를 만들어 onChange 로 넘긴다. */
(() => {
  const A = () => window.App;
  const LINE_TONE = { "출고됨": "success", "출고 전": "", "재고 대기": "warning", "제작 중": "info", "반품됨": "" };

  /* 상태마다 가능한 동작. primary 는 서랍 아래 주 단추다. */
  const ACTIONS = {
    "출고 준비":      [{ id: "invoice", label: "송장 등록", kind: "primary" }],
    "부분 출고":      [{ id: "notify-delay", label: "남은 상품 지연 알림", kind: "secondary" }],
    "입금 대기":      [{ id: "confirm-deposit", label: "입금 확인", kind: "primary" }],
    "입금 기한 지남": [{ id: "confirm-deposit", label: "입금 확인", kind: "secondary" }, { id: "cancel", label: "주문 취소", kind: "danger" }],
    "취소 요청":      [{ id: "approve-cancel", label: "취소 승인", kind: "danger" }],
    "반품 요청":      [{ id: "approve-return", label: "반품 승인", kind: "primary" }],
    "주소 확인 필요": [{ id: "resend", label: "주소 고치고 다시 보내기", kind: "primary" }],
    "재고 대기":      [{ id: "notify-delay", label: "고객에게 지연 알림", kind: "secondary" }],
    "배송 지연":      [{ id: "carrier", label: "택배사에 문의", kind: "secondary" }]
  };

  /* 알림 제목은 머리 배지(상태 이름)를 되풀이하지 않고 다음 할 일을 말한다. 본문은 그렇게 된 까닭이다 */
  const NEXT = {
    "입금 기한 지남": ["고객에게 연락하거나 주문을 취소하세요", "입금 기한이 지났습니다. 입금을 확인했다면 「입금 확인」을 누릅니다"],
    "취소 요청":      ["취소를 승인하면 바로 환불합니다", "고객이 출고 전에 취소를 요청했습니다"],
    "반품 요청":      ["반품을 승인하면 회수를 시작합니다", "고객이 반품을 요청했습니다. 회수가 끝나면 환불합니다"],
    "주소 확인 필요": ["주소를 고쳐 다시 보내세요", "택배사가 주소 불명으로 돌려보냈습니다"],
    "배송 지연":      ["택배사에 배송 상황을 물어보세요", "출고 뒤 4일이 지나도 배송 완료가 안 됐습니다"]
  };

  function lineBadge(state) {
    const tone = LINE_TONE[state];
    return `<span class="ui-badge${tone ? ` ui-badge--${tone}` : ""}"><span class="ui-badge__dot"></span>${A().esc(state)}</span>`;
  }

  /* 주문 상품: 넓은 화면은 표, 좁은 화면(767px 아래)은 행마다 [이름 / 수량·금액·상태] 목록. CSS 가 둘 중 하나만 보인다. */
  function itemsList(o) {
    const esc = A().esc, won = A().won;
    return `<ul class="ui-list ui-list--divided app-lines" aria-label="주문 상품">${o.lines.map(l => {
        const sub = [l.option !== "기본" ? l.option : "", l.engraving ? `각인 「${l.engraving}」` : ""].filter(Boolean).join(" · ");
        return `<li><div class="ui-list__row"><span class="ui-list__leading">${A().thumb({ id: l.productId, name: l.name }, { eager: true })}</span><span class="ui-list__body"><span class="ui-list__title">${esc(l.name)}</span>${sub ? `<span class="ui-list__description">${esc(sub)}</span>` : ""}<span class="ui-list__description app-line__meta"><span>${l.qty}개</span><span>${won(l.total)}</span>${lineBadge(l.state)}</span></span></div></li>`;
      }).join("")}</ul>`;
  }

  function itemsTable(o) {
    const esc = A().esc, won = A().won;
    return `${itemsList(o)}<div class="ui-table-wrap app-lines-table"><table class="ui-table"><caption class="ui-sr-only">주문 상품</caption><thead><tr><th scope="col">상품</th><th scope="col" class="ui-table__num">수량</th><th scope="col" class="ui-table__num">금액</th><th scope="col">상태</th></tr></thead><tbody>${o.lines.map(l => {
        const sub = [l.option !== "기본" ? l.option : "", l.engraving ? `각인 「${l.engraving}」` : ""].filter(Boolean).join(" · ");
        const name = `<span class="ui-table__primary">${esc(l.name)}</span>${sub ? `<span class="ui-table__sub">${esc(sub)}</span>` : ""}`;
        return `<tr><td><div class="app-product">${A().thumb({ id: l.productId, name: l.name }, { eager: true })}<span class="app-product__text">${name}</span></div></td><td class="ui-table__num">${l.qty}</td><td class="ui-table__num">${won(l.total)}</td><td>${lineBadge(l.state)}</td></tr>`;
      }).join("")}</tbody></table></div>`;
  }

  function money(o) {
    const a = o.amounts, won = A().won, mi = A().metaItem;
    return mi("상품 합계", won(a.subtotal)) +
      (a.discount ? mi("할인", `−${won(a.discount)} (${A().esc(o.coupon.name)})`) : "") +
      mi("배송비", a.shipping ? won(a.shipping) : "무료(5만 원 이상)") +
      (a.extra ? mi("추가 배송비", `${won(a.extra)} (${A().esc(o.customer.region.sido)})`) : "") +
      mi("결제 금액", `<strong>${won(a.total)}</strong>`) +
      (o.refund ? mi("환불 금액", won(o.refund) + (o.refundNote ? ` (${A().esc(o.refundNote)})` : "")) : "") +
      mi("결제 수단", A().esc(o.payment)) +
      (o.depositDeadline && (o.status === "입금 대기" || o.status === "입금 기한 지남") ? mi("입금 기한", Armatura.format.date(o.depositDeadline)) : "");
  }

  function recipient(o) {
    const c = o.customer, esc = A().esc, mi = A().metaItem;
    let rows = mi("받는 분", esc(o.recipient)) +
      mi("연락처", A().maskPhone(c.phone)) +
      mi("주소", `(${c.zip}) ${A().address(c)}`) +
      mi("요청 사항", o.memo ? esc(o.memo) : A().emptyValue());
    if (o.gift) rows += mi("선물 메시지", esc(o.gift.note)) + mi("주문한 분", esc(c.name));
    rows += mi("고객", `${c.vip ? '<span class="ui-tag">단골</span> ' : ""}이 상점에서 ${c.orders}번 주문`);
    return rows;
  }

  function shipping(o, now) {
    if (!o.tracking) return "";
    const mi = A().metaItem;
    return mi("택배사", A().esc(o.carrier)) +
      mi("송장 번호", `<span class="ui-metadata__value"><span>${o.tracking}</span><span class="ui-tooltip-anchor" data-ui="tooltip"><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-metadata__copy" data-copy="${o.tracking}" aria-label="송장 번호 복사" aria-describedby="tip-copy-tracking"><i class="ui-icon" data-icon="copy"></i></button><span class="ui-tooltip" id="tip-copy-tracking" role="tooltip">송장 번호 복사</span></span></span>`) +
      mi("출고", Armatura.format.date(o.shipAt)) +
      (o.deliverAt && o.deliverAt <= now ? mi("배송 완료", Armatura.format.date(o.deliverAt)) : "");
  }

  function section(id, title, body, actions) {
    return `<section class="ui-section ui-section--divided" aria-labelledby="${id}"><div class="ui-section__header"><div class="ui-section__heading"><div class="ui-section__titleline"><h3 class="ui-section__title" id="${id}">${title}</h3></div></div>${actions ? `<div class="ui-section__actions">${actions}</div>` : ""}</div>${body}</section>`;
  }

  /* 같은 종류의 출력 동작 둘을 붙인다(ButtonGroup). 예시 화면이라 실제로 인쇄하지 않는다. */
  function printGroup() {
    return '<div class="ui-button-group" role="group" aria-label="출력">' +
      '<button type="button" class="ui-btn ui-btn--secondary" data-print="명세서">명세서 출력</button>' +
      '<button type="button" class="ui-btn ui-btn--secondary" data-print="라벨">라벨 출력</button></div>';
  }

  function render(o, now) {
    const alert = o.tone === "warning" || o.tone === "danger"
      ? `<div class="ui-alert ui-alert--${o.tone === "danger" ? "danger" : "warning"}" role="status"><i class="ui-icon" data-icon="${o.tone === "danger" ? "warning-circle" : "warning"}"></i><div class="ui-alert__body"><div class="ui-alert__title">${A().esc((NEXT[o.status] || [o.hint])[0])}</div>${NEXT[o.status] ? `<div class="ui-alert__text">${A().esc(NEXT[o.status][1])}</div>` : ""}</div></div>`
      : `<p class="ui-text ui-text--muted">${A().esc(o.hint)}</p>`;
    return `<div class="app-detail"><div class="app-detail__status">${A().badge(o.status)}<span>${Armatura.format.date(o.ts, "full")} 주문</span></div>${alert}${section("d-items", `주문 상품 ${o.itemCount}개`, itemsTable(o))}${section("d-pay", "결제", `<dl class="ui-metadata ui-metadata--horizontal">${money(o)}</dl>`)}${section("d-to", "배송지", `<dl class="ui-metadata ui-metadata--horizontal">${recipient(o)}</dl>`, printGroup())}${o.tracking ? section("d-ship", "배송", `<dl class="ui-metadata ui-metadata--horizontal">${shipping(o, now)}</dl>`) : ""}${section("d-log", "처리 기록", A().timeline(o.events))}</div>`;
  }

  function footer(o) {
    const acts = ACTIONS[o.status] || [];
    return `<button type="button" class="ui-btn ui-btn--secondary" data-ui-close>닫기</button>${acts.map(a => `<button type="button" class="ui-btn ui-btn--${a.kind}" data-act="${a.id}">${a.label}</button>`).join("")}`;
  }

  /* 동작 결과: 새 상태와 기록 한 줄을 더한 새 주문 */
  function next(o, now, status, title, desc, extra) {
    const meta = window.SampleCatalog.STATUS[status];
    return Object.assign({}, o, extra || {}, {
      status, tone: meta.tone, group: meta.group, hint: meta.hint,
      events: [{ at: now, title, desc: desc || "", tone: "" }].concat(o.events)
    });
  }

  window.OrderDetail = { render, footer, next, ACTIONS };
})();
