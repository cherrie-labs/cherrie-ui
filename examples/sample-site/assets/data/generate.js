/* 예시 데이터 생성기. faker(고정 시드)로 고객·주소·시각을 뽑고, 주문 하나하나의 흐름
   (결제 → 출고 → 배송 → 취소·반품)을 시각으로 계산해 상태와 처리 기록을 만든다.
   같은 시나리오는 언제 열어도 같은 데이터다.

   시나리오(주소의 ?scenario=)
     기본    2026-12-04(금) 14:00, 출고 마감 전
     late    같은 날 17:30, 출고 마감 뒤(다음 출고는 월요일)
     empty   문 연 지 사흘 된 상점, 주문 0건
     error   주문을 불러오지 못함
     huge    주문이 여덟 배 남짓(약 9천 건)
     closed  상점을 닫아 둔 상태 */
(function () {
  var C = window.SampleCatalog;
  var HOUR = 3600000, DAY = 24 * HOUR, KST = 9 * HOUR;
  var SCENARIOS = {
    "default": { now: "2026-12-04T14:00:00+09:00", volume: 12 },
    late:   { now: "2026-12-04T17:30:00+09:00", volume: 12 },
    empty:  { now: "2026-12-04T14:00:00+09:00", volume: 0 },
    error:  { now: "2026-12-04T14:00:00+09:00", volume: 12, fail: true },
    huge:   { now: "2026-12-04T14:00:00+09:00", volume: 100 },
    closed: { now: "2026-12-04T14:00:00+09:00", volume: 12, closed: true }
  };

  /* KST 기준 날짜 계산. 브라우저 시간대와 상관없이 같은 값을 낸다. */
  function kst(t) { return new Date(t + KST); }
  function dayStart(t) { var d = kst(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - KST; }
  function weekday(t) { return kst(t).getUTCDay(); }
  function hourOf(t) { return kst(t).getUTCHours() + kst(t).getUTCMinutes() / 60; }
  function isBusinessDay(t) { var w = weekday(t); return w !== 0 && w !== 6; }
  function isoDay(t) { var d = kst(t); return d.toISOString().slice(0, 10); }

  /* 결제된 시각 → 출고 시각. 평일 마감(16시) 전이면 그날, 아니면 다음 영업일 15시대. */
  function shipTimeAfter(t, f) {
    var day = dayStart(t);
    if (!(isBusinessDay(t) && hourOf(t) < C.CUTOFF_HOUR - 0.5)) day += DAY;
    while (!isBusinessDay(day + 12 * HOUR)) day += DAY;
    return day + 15 * HOUR + f.number.int({ min: 0, max: 55 }) * 60000;
  }
  function deliveryAfter(ship, region, f) {
    var days = f.helpers.weightedArrayElement([{ weight: 70, value: 1 }, { weight: 25, value: 2 }, { weight: 5, value: 3 }]) + (region.extra ? 2 : 0);
    var t = dayStart(ship) + days * DAY;
    if (weekday(t + 12 * HOUR) === 0) t += DAY; // 일요일은 배송하지 않는다
    return t + f.number.int({ min: 10, max: 19 }) * HOUR + f.number.int({ min: 0, max: 59 }) * 60000;
  }

  function weighted(f, list) {
    return f.helpers.weightedArrayElement(list.map(function (x) { return { weight: x.weight, value: x }; }));
  }

  function makeCustomer(f, i) {
    var region = weighted(f, C.REGIONS);
    var sigungu = f.helpers.arrayElement(region.sigungu);
    var detail = f.helpers.weightedArrayElement([
      { weight: 55, value: f.number.int({ min: 101, max: 125 }) + "동 " + f.number.int({ min: 1, max: 25 }) + "0" + f.number.int({ min: 1, max: 4 }) + "호" },
      { weight: 25, value: f.number.int({ min: 2, max: 9 }) + "층" },
      { weight: 20, value: "" }
    ]);
    var local = f.string.alpha({ length: { min: 4, max: 8 }, casing: "lower" }) + (f.datatype.boolean() ? f.number.int({ min: 1, max: 99 }) : "");
    return {
      id: "C" + String(1001 + i),
      name: f.person.lastName() + f.person.firstName(),
      phone: f.helpers.replaceSymbols("010-####-####"),
      email: local + "@" + f.helpers.arrayElement(C.EMAIL_DOMAINS),
      region: region,
      zip: f.helpers.replaceSymbols("#####"),
      address: [region.sido, sigungu, f.location.street() + " " + f.number.int({ min: 1, max: 180 })].filter(Boolean).join(" "),
      detail: detail,
      vip: f.number.float({ min: 0, max: 1 }) < 0.08,
      orders: 0
    };
  }

  function pickLine(f, ageDays) {
    var pool = C.PRODUCTS.filter(function (p) { return !p.hidden || ageDays > 30; });
    var product = f.helpers.weightedArrayElement(pool.map(function (p) { return { weight: p.pop, value: p }; }));
    var option = f.helpers.arrayElement(product.options);
    var qty = f.helpers.weightedArrayElement([{ weight: 76, value: 1 }, { weight: 19, value: 2 }, { weight: 5, value: 3 }]);
    return { product: product, option: option, qty: qty, engraving: product.made ? f.person.firstName() : null };
  }

  /* 주문의 뼈대: 상품·금액·결제·출고·배송 예정 시각. 상태는 derive() 가 NOW 와 견줘 정한다. */
  function baseOrder(f, ts, customer, NOW) {
    var ageDays = (NOW - ts) / DAY;
    var count = f.helpers.weightedArrayElement([{ weight: 62, value: 1 }, { weight: 24, value: 2 }, { weight: 10, value: 3 }, { weight: 4, value: 4 }]);
    var lines = [];
    /* 같은 옵션을 두 번 고르면 한 줄로 합친다(각인 상품은 각인이 다르면 따로 둔다) */
    for (var i = 0; i < count; i++) {
      var line = pickLine(f, ageDays);
      var same = lines.findIndex(function (l) { return l.option === line.option && l.engraving === line.engraving; });
      if (same < 0) lines.push(line);
      else lines = lines.map(function (l, j) { return j === same ? Object.assign({}, l, { qty: l.qty + line.qty }) : l; });
    }
    var payment = weighted(f, C.PAYMENTS);
    var o = {
      ts: ts, customer: customer, lines: lines, payment: payment.name, deposit: !!payment.deposit,
      flags: {}, gift: null, memo: null, carrier: customer.region.extra === 5000 ? C.CARRIERS[1] : weighted(f, C.CARRIERS)
    };
    if (f.number.float({ min: 0, max: 1 }) < 0.38) o.memo = f.helpers.arrayElement(C.MEMOS);
    if (f.number.float({ min: 0, max: 1 }) < 0.08) o.gift = { name: f.person.lastName() + f.person.firstName(), note: f.helpers.arrayElement(C.GIFT_NOTES) };
    var r = f.number.float({ min: 0, max: 1 });
    o.coupon = r < 0.1 ? { name: "첫 구매 10%", rate: 0.1 } : r < 0.16 ? { name: "겨울 5,000원 쿠폰", amount: 5000, min: 40000 } : null;
    o.paidAt = o.deposit ? ts + f.number.int({ min: 2, max: 40 }) * HOUR : ts + f.number.int({ min: 5, max: 90 }) * 1000;
    o.rand = { delivery: f.number.int({ min: 0, max: 1e6 }), shipJitter: f.number.int({ min: 0, max: 1e6 }), reason: f.number.int({ min: 0, max: 99 }), cancelAfter: f.number.float({ min: 0.2, max: 20 }), returnAfter: f.number.float({ min: 1, max: 5 }) };
    /* 드문 일은 낮은 확률로 먼저 뽑고, 모자라면 ensure() 가 채운다 */
    o.flags.cancel = f.number.float({ min: 0, max: 1 }) < 0.035;
    o.flags.unpaid = o.deposit && f.number.float({ min: 0, max: 1 }) < 0.12;
    o.flags.delay = f.number.float({ min: 0, max: 1 }) < 0.015;
    o.flags.addressFail = f.number.float({ min: 0, max: 1 }) < 0.008;
    o.flags.returned = f.number.float({ min: 0, max: 1 }) < 0.03;
    return o;
  }

  function amounts(o) {
    var subtotal = o.lines.reduce(function (s, l) { return s + l.option.price * l.qty; }, 0);
    var discount = 0;
    if (o.coupon && o.coupon.rate) discount = Math.round(subtotal * o.coupon.rate / 100) * 100;
    if (o.coupon && o.coupon.amount && subtotal >= o.coupon.min) discount = o.coupon.amount;
    var shipping = subtotal - discount >= C.FREE_SHIPPING_FROM ? 0 : C.SHIPPING_FEE;
    var extra = o.customer.region.extra || 0;
    return { subtotal: subtotal, discount: discount, shipping: shipping, extra: extra, total: subtotal - discount + shipping + extra };
  }

  /* 시각을 따라가며 상태·줄 상태·처리 기록을 만든다. 순수 함수: 같은 입력이면 같은 결과. */
  function derive(o, NOW, seedF) {
    var f = seedF(o.rand.shipJitter);
    var a = amounts(o);
    var events = [];
    function ev(at, title, desc, tone) { if (at <= NOW) events.push({ at: at, title: title, desc: desc || "", tone: tone || "" }); }
    var head = o.lines[0].product.name + (o.lines.length > 1 ? " 외 " + (o.lines.length - 1) + "건" : "");
    ev(o.ts, "주문 접수", head + " · " + o.payment);

    var status, deadline = o.ts + C.DEPOSIT_DAYS * DAY;
    var lineState = o.lines.map(function () { return "출고 전"; });
    var refund = 0, tracking = null, shipAt = null, deliverAt = null;

    if (o.deposit && o.flags.unpaid) {
      ev(o.ts, "입금 안내", C.DEPOSIT_DAYS + "일 안에 입금하지 않으면 취소됩니다");
      if (NOW < deadline) status = "입금 대기";
      else if (NOW < deadline + 2 * DAY) { status = "입금 기한 지남"; ev(deadline, "입금 기한 지남", "자동 취소까지 2일", "warning"); }
      else { status = "취소됨"; ev(deadline + 2 * DAY, "자동 취소", "입금 기한 뒤 2일 동안 입금이 없었습니다", "danger"); }
      return finish();
    }
    ev(o.paidAt, "결제 완료", o.payment + (o.deposit ? " 입금 확인" : ""));

    /* 출고 시각: 주문 제작은 제작 기간 뒤, 품절 상품은 입고(12일) 뒤 */
    var ready = o.paidAt;
    var made = o.lines.some(function (l) { return l.product.made; });
    if (made) { ready = o.paidAt + 14 * DAY; ev(o.paidAt + HOUR, "제작 시작", "각인: " + o.lines.filter(function (l) { return l.engraving; }).map(function (l) { return l.engraving; }).join(", ")); }
    var backIdx = o.lines.map(function (l, i) { return l.option.stock === 0 ? i : -1; }).filter(function (i) { return i >= 0; });
    /* 품절 상품은 사흘 전에 동났다고 본다. 그 전 주문은 이미 보냈고, 그 뒤 주문은 입고(주문 뒤 10일)를 기다린다 */
    if (o.ts < NOW - 3 * DAY && !o.flags.partial) backIdx = [];
    var restockAt = o.ts + 10 * DAY;
    var partial = backIdx.length && backIdx.length < o.lines.length && o.flags.partial;
    if (backIdx.length && !partial) ready = Math.max(ready, restockAt);
    shipAt = shipTimeAfter(ready, f);

    if (o.flags.cancel) {
      var cancelAt = o.ts + o.rand.cancelAfter * HOUR;
      if (cancelAt < shipAt && cancelAt <= NOW) {
        var reason = C.CANCEL_REASONS[o.rand.reason % C.CANCEL_REASONS.length];
        ev(cancelAt, "취소 요청", reason, "warning");
        if (NOW - cancelAt < 10 * HOUR && o.flags.cancelPending !== false) status = "취소 요청";
        else { status = "취소됨"; refund = a.total; ev(cancelAt + 2 * HOUR, "취소 승인", "전액 환불 " + won(refund)); }
        return finish();
      }
    }

    if (shipAt > NOW) {
      status = made && NOW < ready ? "제작 중" : backIdx.length && !partial ? "재고 대기" : "출고 준비";
      if (status === "재고 대기") backIdx.forEach(function (i) { lineState[i] = "재고 대기"; });
      if (status === "제작 중") lineState = o.lines.map(function (l) { return l.product.made ? "제작 중" : "출고 전"; });
      return finish();
    }

    tracking = trackingNo(o);
    if (partial) {
      backIdx.forEach(function (i) { lineState[i] = "재고 대기"; });
      o.lines.forEach(function (l, i) { if (backIdx.indexOf(i) < 0) lineState[i] = "출고됨"; });
      ev(shipAt, "부분 출고", o.carrier.name + " " + tracking + " · " + backIdx.length + "건은 입고 뒤 보냅니다");
      status = "부분 출고";
      return finish();
    }
    lineState = o.lines.map(function () { return "출고됨"; });
    ev(shipAt, "출고", o.carrier.name + " " + tracking);
    deliverAt = deliveryAfter(shipAt, o.customer.region, seedF(o.rand.delivery));

    if (o.flags.addressFail) {
      var back = shipAt + 2 * DAY;
      ev(back, "반송", "택배사: 주소 불명", "danger");
      if (NOW < back) status = "배송 중";
      else if (NOW < back + 5 * DAY) status = "주소 확인 필요";
      else { ev(back + DAY, "주소 수정", "고객 확인 뒤 상세 주소를 고쳤습니다"); ev(back + 3 * DAY, "배송 완료", ""); status = "배송 완료"; }
      return finish();
    }
    if (o.flags.delay) deliverAt = o.flags.delayUntil || shipAt + 6 * DAY + 5 * HOUR;
    if (deliverAt > NOW) {
      status = NOW - shipAt > 4 * DAY ? "배송 지연" : "배송 중";
      if (status === "배송 지연") ev(shipAt + 4 * DAY, "배송 지연", "택배사 집하장에 머물러 있습니다", "warning");
      return finish();
    }
    ev(deliverAt, "배송 완료", "");
    status = "배송 완료";

    if (o.flags.returned) {
      var reqAt = deliverAt + o.rand.returnAfter * DAY;
      if (reqAt <= NOW) {
        var rr = C.RETURN_REASONS[o.rand.reason % C.RETURN_REASONS.length];
        ev(reqAt, "반품 요청", rr.text, "warning");
        if (NOW - reqAt < 4 * DAY) status = "반품 요청";
        else {
          /* 상점 잘못이면 상품 하나 값만 부분 환불, 고객 사유면 왕복 배송비를 빼고 전액 */
          var first = o.lines[0];
          refund = rr.fault === "shop" ? first.option.price : a.total - 2 * C.SHIPPING_FEE;
          ev(reqAt + 2 * DAY, "회수 완료", "");
          ev(reqAt + 3 * DAY, "환불", won(refund) + (rr.fault === "shop" ? " (" + first.product.name + " 1개)" : " (왕복 배송비 " + won(2 * C.SHIPPING_FEE) + " 차감)"));
          status = "환불 완료";
        }
      }
    }
    return finish();

    function finish() {
      events.sort(function (x, y) { return y.at - x.at; });
      var meta = C.STATUS[status];
      return {
        key: o.key, ts: o.ts, status: status, tone: meta.tone, group: meta.group, hint: meta.hint,
        customer: o.customer, recipient: o.gift ? o.gift.name : o.customer.name, gift: o.gift, memo: o.memo,
        lines: o.lines.map(function (l, i) {
          return { name: l.product.name, productId: l.product.id, option: l.option.label, sku: l.option.sku, qty: l.qty,
                   price: l.option.price, total: l.option.price * l.qty, engraving: l.engraving, state: lineState[i] };
        }),
        summary: head, itemCount: o.lines.reduce(function (s, l) { return s + l.qty; }, 0),
        amounts: a, refund: refund, payment: o.payment, deposit: o.deposit, depositDeadline: o.deposit ? deadline : null,
        coupon: o.coupon, carrier: o.carrier.name, tracking: tracking, shipAt: shipAt, deliverAt: deliverAt, events: events
      };
    }
  }

  function trackingNo(o) {
    var s = String(o.rand.delivery) + String(o.rand.shipJitter) + "6048213579";
    return s.slice(0, o.carrier.digits);
  }

  function won(n) { return n.toLocaleString("ko-KR") + "원"; }

  /* 드문 상태가 늘 몇 건은 보이도록, 조건이 맞는 주문에 사건을 더한다 */
  function ensure(bases, NOW, mins) {
    function take(n, pred, apply) {
      var have = 0;
      for (var i = 0; i < bases.length && have < n; i++) if (pred(bases[i])) { apply(bases[i]); have++; }
    }
    function age(o) { return (NOW - o.ts) / DAY; }
    function clean(o) { var f = o.flags; return !f.cancel && !f.unpaid && !f.delay && !f.addressFail && !f.returned && !f.partial; }
    function plain(o) { return clean(o) && !o.deposit && !o.lines.some(function (l) { return l.product.made || l.option.stock === 0; }); }
    var out = C.PRODUCTS[1].options[2]; // 분청 접시 30cm(품절)
    take(mins.depositPending, function (o) { return o.deposit && clean(o) && age(o) < 2; }, function (o) { o.flags.unpaid = true; });
    take(mins.depositOverdue, function (o) { return o.deposit && clean(o) && age(o) > 3.2 && age(o) < 4.8; }, function (o) { o.flags.unpaid = true; });
    take(mins.cancelReq, function (o) { return plain(o) && age(o) < 0.8 && age(o) > 0.05; }, function (o) { o.flags.cancel = true; o.rand.cancelAfter = Math.min(o.rand.cancelAfter, (NOW - o.ts) / HOUR * 0.5); });
    take(mins.addressFail, function (o) { return plain(o) && age(o) > 3.5 && age(o) < 7; }, function (o) { o.flags.addressFail = true; });
    take(mins.delay, function (o) { return plain(o) && age(o) > 7 && age(o) < 11; }, function (o) { o.flags.delay = true; o.flags.delayUntil = NOW + DAY; });
    take(mins.returnReq, function (o) { return plain(o) && age(o) > 4 && age(o) < 7; }, function (o) { o.flags.returned = true; o.rand.returnAfter = 1; });
    take(mins.refund, function (o) { return plain(o) && age(o) > 14 && age(o) < 40; }, function (o) { o.flags.returned = true; });
    take(mins.backorder, function (o) { return plain(o) && o.lines.length === 1 && age(o) < 2; }, function (o) { o.lines[0] = { product: C.PRODUCTS[1], option: out, qty: 1, engraving: null }; });
    take(mins.partial, function (o) { return plain(o) && o.lines.length >= 2 && age(o) > 1.5 && age(o) < 5; }, function (o) { o.lines[1] = { product: C.PRODUCTS[1], option: out, qty: 1, engraving: null }; o.flags.partial = true; });
    take(mins.made, function (o) { return plain(o) && o.lines.length === 1 && age(o) > 1 && age(o) < 10; }, function (o) { o.lines[0] = { product: C.PRODUCTS[8], option: C.PRODUCTS[8].options[0], qty: 1, engraving: "하늘" }; });
  }

  function build(name) {
    var sc = SCENARIOS[name] || SCENARIOS["default"];
    var NOW = new Date(sc.now).getTime();
    var f = window.SampleFaker.faker;
    f.seed(20261204);
    f.setDefaultRefDate(NOW);
    /* 줄마다 따로 쓰는 난수는 주문의 값에서 시드를 다시 잡는다(순서가 바뀌어도 같은 값) */
    function seedF(n) { f.seed(n); return f; }

    var bases = [];
    if (sc.volume) {
      var customers = [];
      for (var c = 0; c < Math.round(sc.volume * 30); c++) customers.push(makeCustomer(f, c));
      var start = dayStart(NOW) - 89 * DAY;
      var HOURS = [1, 0.5, 0.3, 0.2, 0.2, 0.3, 0.6, 1.2, 1.8, 2.2, 2.6, 2.8, 3.4, 3.0, 2.6, 2.4, 2.4, 2.6, 2.8, 3.0, 3.6, 4.4, 4.6, 2.6];
      var WEEK = [1.25, 1.0, 0.9, 0.95, 1.0, 0.9, 1.15];
      for (var d = 0; d < 90; d++) {
        var t0 = start + d * DAY, day = isoDay(t0 + 12 * HOUR);
        var promo = day >= "2026-11-20" && day <= "2026-11-23" ? 2.4 : 1;
        var n = Math.round(sc.volume * WEEK[weekday(t0 + 12 * HOUR)] * (0.8 + 0.4 * d / 89) * promo * f.number.float({ min: 0.7, max: 1.3 }));
        for (var k = 0; k < n; k++) {
          var h = f.helpers.weightedArrayElement(HOURS.map(function (w, i) { return { weight: w, value: i }; }));
          var ts = t0 + h * HOUR + f.number.int({ min: 0, max: 3599 }) * 1000;
          if (ts > NOW) continue;
          var cust = f.helpers.weightedArrayElement([{ weight: 70, value: null }, { weight: 30, value: "repeat" }]) && customers.length > 20
            ? customers[f.number.int({ min: 0, max: 19 })] : f.helpers.arrayElement(customers);
          cust.orders++;
          bases.push(baseOrder(f, ts, cust, NOW));
        }
      }
      bases.sort(function (a, b) { return b.ts - a.ts; });
      bases.forEach(function (o, i) { o.key = "SD-" + (24000 + bases.length - i); });
      var scale = Math.max(1, Math.round(sc.volume / 12));
      ensure(bases, NOW, { depositPending: 3 * scale, depositOverdue: 2 * scale, cancelReq: 1 * scale, addressFail: 2 * scale, delay: 2 * scale, returnReq: 2 * scale, refund: 3 * scale, backorder: 2 * scale, partial: 2 * scale, made: 2 * scale });
      /* 긴 값 확인용 고객 둘 */
      var edgeA = Object.assign({}, bases[2].customer, { name: C.EDGE.longName, detail: C.EDGE.longDetail });
      var edgeB = Object.assign({}, bases[6].customer, { name: C.EDGE.companyName });
      bases[2].customer = edgeA; bases[2].memo = C.MEMOS[7];
      bases[6].customer = edgeB;
    }
    var orders = bases.map(function (o) { return derive(o, NOW, seedF); });

    return {
      NOW: NOW, scenario: SCENARIOS[name] ? name : "default",
      store: { name: "소담 공방", closed: !!sc.closed, cutoffHour: C.CUTOFF_HOUR, carrier: "CJ대한통운", openedAt: sc.volume ? null : NOW - 3 * DAY },
      orders: orders,
      products: products(orders, NOW),
      daily: daily(orders, NOW)
    };
  }

  function products(orders, NOW) {
    var sold = {};
    orders.forEach(function (o) {
      if (o.status === "취소됨" || NOW - o.ts > 30 * DAY) return;
      o.lines.forEach(function (l) { sold[l.sku] = (sold[l.sku] || 0) + l.qty; });
    });
    return C.PRODUCTS.map(function (p) {
      var stocks = p.options.map(function (op) { return op.stock; });
      var known = stocks.filter(function (s) { return s !== null; });
      var total = known.reduce(function (s, x) { return s + x; }, 0);
      var state = p.hidden ? "판매 중지" : p.made ? "주문 제작" : known.every(function (s) { return s === 0; }) ? "품절"
        : known.some(function (s) { return s === 0; }) ? "일부 품절" : known.some(function (s) { return s <= 3; }) ? "재고 부족" : "판매 중";
      var prices = p.options.map(function (op) { return op.price; });
      return {
        id: p.id, name: p.name, options: p.options.map(function (op) { return { sku: op.sku, label: op.label, price: op.price, stock: op.stock, sold30: sold[op.sku] || 0 }; }),
        stock: p.made ? null : total, minPrice: Math.min.apply(null, prices), maxPrice: Math.max.apply(null, prices),
        sold30: p.options.reduce(function (s, op) { return s + (sold[op.sku] || 0); }, 0), state: state
      };
    });
  }

  function daily(orders, NOW) {
    var out = [], idx = {};
    for (var d = 29; d >= 0; d--) {
      var t = dayStart(NOW) - d * DAY, key = isoDay(t + 12 * HOUR);
      idx[key] = out.length;
      out.push({ day: key, orders: 0, sales: 0 });
    }
    orders.forEach(function (o) {
      var i = idx[isoDay(o.ts)];
      if (i === undefined || o.status === "취소됨") return;
      out[i].orders++;
      out[i].sales += o.amounts.total - o.refund;
    });
    return out;
  }

  /* 화면은 이 함수 하나로 데이터를 받는다. 서버 응답처럼 조금 늦게 오고, error 시나리오는 실패한다. */
  function load(name) {
    var sc = SCENARIOS[name] || SCENARIOS["default"];
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        if (sc.fail) reject(new Error("주문 서버가 응답하지 않습니다(503)."));
        else resolve(build(name));
      }, 350);
    });
  }

  window.SampleData = { load: load, build: build, SCENARIOS: Object.keys(SCENARIOS), helpers: { dayStart: dayStart, isBusinessDay: isBusinessDay, weekday: weekday, DAY: DAY, HOUR: HOUR } };
})();
