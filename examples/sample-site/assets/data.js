/* 예시 데이터. 실제 상점·고객이 아니다.
   화면이 날마다 달라지지 않게 기준 시각을 고정한다. */
(function () {
  var NOW = new Date("2026-12-05T14:00:00+09:00").getTime();
  var HOUR = 3600000;

  var PRODUCTS = [
    { sku: "MUG-01", name: "백자 머그", price: 28000 },
    { sku: "PLT-02", name: "분청 접시 24cm", price: 42000 },
    { sku: "TEA-03", name: "찻잔 2인 세트", price: 56000 },
    { sku: "VAS-04", name: "달항아리 화병 소", price: 89000 },
    { sku: "RST-05", name: "수저받침 4개", price: 16000 },
    { sku: "BWL-06", name: "덤벙 밥공기", price: 22000 }
  ];
  var NAMES = ["김하늘", "이서준", "박지우", "최민재", "정다은", "한유진", "오세훈", "윤서아", "장도현", "임하린", "서지호", "문가은"];
  var REGIONS = ["서울 성동구", "경기 성남시", "부산 수영구", "대전 유성구", "인천 연수구", "광주 남구", "서울 마포구", "제주 제주시"];

  /* 상태 낱말 → 상태 색. 같은 뜻이면 같은 색이다(README 「상태 색」). */
  var STATUS = {
    "결제 대기": "warning",
    "출고 준비": "info",
    "배송 중": "info",
    "배송 완료": "success",
    "취소": ""
  };

  function statusFor(i, ageH) {
    if (i % 17 === 5) return "취소";
    if (ageH < 6 && i % 4 === 1) return "결제 대기";
    if (ageH < 30) return "출고 준비";
    if (ageH < 80) return "배송 중";
    return "배송 완료";
  }

  var orders = [];
  for (var i = 0; i < 48; i++) {
    var ageH = i * 2.4 + (i % 3) * 0.7 + 0.3;
    var p = PRODUCTS[(i * 5 + 1) % PRODUCTS.length];
    var qty = 1 + (i * 7) % 3;
    var status = statusFor(i, ageH);
    orders.push({
      key: "SD-" + (31248 - i),
      name: NAMES[(i * 5) % NAMES.length],
      region: REGIONS[(i * 3) % REGIONS.length],
      product: p.name,
      sku: p.sku,
      qty: qty,
      amount: p.price * qty + (p.price * qty >= 50000 ? 0 : 3500),
      status: status,
      tone: STATUS[status],
      ts: NOW - ageH * HOUR
    });
  }

  /* 최근 14일 하루 주문 수 */
  var daily = [];
  var counts = [11, 14, 9, 12, 16, 21, 18, 13, 15, 12, 17, 24, 22, 19];
  for (var d = 13; d >= 0; d--) {
    var t = new Date(NOW - d * 24 * HOUR);
    var iso = t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
    daily.push({ day: iso, orders: counts[13 - d] });
  }

  window.SampleData = { NOW: NOW, orders: orders, daily: daily, products: PRODUCTS, STATUS: STATUS };
})();
