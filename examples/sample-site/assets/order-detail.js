/* 주문 상세 서랍과 상태별 동작. orders.html 이 쓴다.
   데이터는 바꾸지 않고 새 주문 객체를 만들어 onChange 로 넘긴다. */
(function () {
  var A = function () { return window.App; };
  var LINE_TONE = { "출고됨": "success", "출고 전": "", "재고 대기": "warning", "제작 중": "info" };

  /* 상태마다 가능한 동작. primary 는 서랍 아래 주 단추다. */
  var ACTIONS = {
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

  function lineBadge(state) {
    var tone = LINE_TONE[state];
    return '<span class="ui-badge' + (tone ? " ui-badge--" + tone : "") + '"><span class="ui-badge__dot"></span>' + A().esc(state) + "</span>";
  }

  function itemsTable(o) {
    var esc = A().esc, won = A().won;
    return '<div class="ui-table-wrap"><table class="ui-table ui-table--compact"><caption class="ui-sr-only">주문 상품</caption>' +
      '<thead><tr><th scope="col">상품</th><th scope="col" class="ui-table__num">수량</th><th scope="col" class="ui-table__num">금액</th><th scope="col">상태</th></tr></thead><tbody>' +
      o.lines.map(function (l) {
        var sub = [l.option !== "기본" ? l.option : "", l.engraving ? "각인 「" + l.engraving + "」" : ""].filter(Boolean).join(" · ");
        return "<tr><td><span class=\"ui-table__primary\">" + esc(l.name) + "</span>" + (sub ? '<span class="ui-table__sub">' + esc(sub) + "</span>" : "") + "</td>" +
          '<td class="ui-table__num">' + l.qty + '</td><td class="ui-table__num">' + won(l.total) + "</td><td>" + lineBadge(l.state) + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function money(o) {
    var a = o.amounts, won = A().won, mi = A().metaItem;
    return mi("상품 합계", won(a.subtotal)) +
      (a.discount ? mi("할인", "−" + won(a.discount) + " (" + A().esc(o.coupon.name) + ")") : "") +
      mi("배송비", a.shipping ? won(a.shipping) : "무료(5만 원 이상)") +
      (a.extra ? mi("추가 배송비", won(a.extra) + " (" + A().esc(o.customer.region.sido) + ")") : "") +
      mi("결제 금액", "<strong>" + won(a.total) + "</strong>") +
      (o.refund ? mi("환불 금액", won(o.refund)) : "") +
      mi("결제 수단", A().esc(o.payment)) +
      (o.depositDeadline && (o.status === "입금 대기" || o.status === "입금 기한 지남") ? mi("입금 기한", Armatura.format.date(o.depositDeadline)) : "");
  }

  function recipient(o) {
    var c = o.customer, esc = A().esc, mi = A().metaItem;
    var rows = mi("받는 분", esc(o.recipient)) +
      mi("연락처", A().maskPhone(c.phone)) +
      mi("주소", "(" + c.zip + ") " + A().address(c)) +
      mi("요청 사항", o.memo ? esc(o.memo) : A().emptyValue());
    if (o.gift) rows += mi("선물 메시지", esc(o.gift.note)) + mi("주문한 분", esc(c.name));
    rows += mi("고객", (c.vip ? '<span class="ui-tag">단골</span> ' : "") + "이 상점에서 " + c.orders + "번 주문");
    return rows;
  }

  function shipping(o, now) {
    if (!o.tracking) return "";
    var mi = A().metaItem;
    return mi("택배사", A().esc(o.carrier)) +
      mi("송장 번호", '<span class="ui-metadata__value"><span>' + o.tracking + '</span><button type="button" class="ui-btn ui-btn--ghost ui-btn--icon ui-btn--sm ui-metadata__copy" data-copy="' + o.tracking + '" aria-label="송장 번호 복사"><i class="ui-icon" data-icon="copy"></i></button></span>') +
      mi("출고", Armatura.format.date(o.shipAt)) +
      (o.deliverAt && o.deliverAt <= now ? mi("배송 완료", Armatura.format.date(o.deliverAt)) : "");
  }

  function section(id, title, body) {
    return '<section class="ui-section ui-section--divided" aria-labelledby="' + id + '"><div class="ui-section__header"><div class="ui-section__heading"><div class="ui-section__titleline"><h3 class="ui-section__title" id="' + id + '">' + title + "</h3></div></div></div>" + body + "</section>";
  }

  function render(o, now) {
    var alert = o.group === "action" || o.status === "배송 지연"
      ? '<div class="ui-alert ui-alert--' + (o.tone === "danger" ? "danger" : "warning") + '" role="status"><i class="ui-icon" data-icon="' + (o.tone === "danger" ? "warning-circle" : "warning") + '"></i><div class="ui-alert__body"><div class="ui-alert__title">' + A().esc(o.status) + '</div><div class="ui-alert__text">' + A().esc(o.hint) + "</div></div></div>"
      : '<p class="ui-text ui-text--muted">' + A().esc(o.hint) + "</p>";
    return '<div class="app-detail"><div class="app-detail__status">' + A().badge(o.status) + "<span>" + Armatura.format.date(o.ts, "full") + " 주문</span></div>" + alert +
      section("d-items", "주문 상품 " + o.itemCount + "개", itemsTable(o)) +
      section("d-pay", "결제", '<dl class="ui-metadata ui-metadata--horizontal">' + money(o) + "</dl>") +
      section("d-to", "배송지", '<dl class="ui-metadata ui-metadata--horizontal">' + recipient(o) + "</dl>") +
      (o.tracking ? section("d-ship", "배송", '<dl class="ui-metadata ui-metadata--horizontal">' + shipping(o, now) + "</dl>") : "") +
      section("d-log", "처리 기록", A().timeline(o.events)) + "</div>";
  }

  function footer(o) {
    var acts = ACTIONS[o.status] || [];
    return '<button type="button" class="ui-btn ui-btn--secondary" data-ui-close>닫기</button>' +
      acts.map(function (a) { return '<button type="button" class="ui-btn ui-btn--' + a.kind + '" data-act="' + a.id + '">' + a.label + "</button>"; }).join("");
  }

  /* 동작 결과: 새 상태와 기록 한 줄을 더한 새 주문 */
  function next(o, now, status, title, desc, extra) {
    var meta = window.SampleCatalog.STATUS[status];
    return Object.assign({}, o, extra || {}, {
      status: status, tone: meta.tone, group: meta.group, hint: meta.hint,
      events: [{ at: now, title: title, desc: desc || "", tone: "" }].concat(o.events)
    });
  }

  window.OrderDetail = { render: render, footer: footer, next: next, ACTIONS: ACTIONS };
})();
