/* 소담 공방 상점(고객용)의 데이터.
   상품·옵션·가격·재고·배송비는 관리 화면(../commerce/assets/data/catalog.js)의 SampleCatalog 를 그대로 읽는다.
   그 파일은 고치지 않고, 상점에만 필요한 값(분류, 설명, 할인, 쿠폰, 선물 포장, 예시 장바구니)을 여기에 둔다.
   faker(고정 씨앗값)는 주문자 이름·연락처·도로명·주문 번호에만 쓴다. 상점·고객은 모두 예시다.

   시나리오(주소의 ?scenario=)
     기본   2026-12-04(금) 14:00, 출고 마감(16시) 전
     late   같은 날 17:30, 출고 마감 뒤(다음 출고는 월요일)
     empty  판매 중인 상품이 없는 상점, 장바구니도 비어 있다
     error  상품을 불러오지 못한다. 「다시 시도」를 누르면 불러온다 */
(() => {
  const C = window.SampleCatalog;
  const HOUR = 3600000, DAY = 24 * HOUR, KST = 9 * HOUR;
  const SCENARIOS = {
    "default": { now: "2026-12-04T14:00:00+09:00" },
    late: { now: "2026-12-04T17:30:00+09:00" },
    empty: { now: "2026-12-04T14:00:00+09:00", empty: true },
    error: { now: "2026-12-04T14:00:00+09:00", fail: true }
  };

  const CATEGORIES = [
    { key: "dish", label: "식기" },
    { key: "cup", label: "잔과 다기" },
    { key: "deco", label: "화병과 소품" }
  ];

  /* 상품마다 상점 화면에만 쓰는 값. 사진 키는 SampleImages.products 의 키(P01~P14)와 같다. */
  const EXTRA = {
    P01: { cat: "cup", desc: "손잡이를 넉넉하게 잡은 300ml 머그입니다. 백색은 맑게, 미색은 따뜻한 우윳빛으로 구웠습니다.", size: "지름 8.5cm, 높이 9cm, 300ml", weight: "340g", clay: "백자토", micro: true, dish: true },
    P02: { cat: "dish", desc: "백토를 덤벙 칠해 붓자국이 남는 분청 접시입니다. 18cm는 앞접시, 24cm는 한 그릇 음식, 30cm는 여럿이 나누는 큰 접시입니다.", size: "지름 18·24·30cm, 높이 2.5cm", weight: "18cm 380g · 24cm 720g · 30cm 1.2kg", clay: "분청토", micro: true, dish: true },
    P03: { cat: "cup", desc: "120ml 찻잔 두 개와 잔 받침 두 개입니다. 손에 쥐면 엄지가 닿는 자리를 살짝 눌러 두었습니다.", size: "찻잔 지름 7cm, 높이 6cm, 120ml", weight: "한 벌 560g", clay: "백자토", micro: true, dish: true },
    P04: { cat: "deco", desc: "두 덩이를 이어 붙여 빚은 달항아리 화병입니다. 손으로 이은 자리라 모양이 하나씩 다릅니다. 중 크기는 한 해에 몇 점만 굽습니다.", size: "소 지름 14cm·높이 16cm, 중 지름 24cm·높이 26cm", weight: "소 1.1kg · 중 3.4kg", clay: "백자토", micro: false, dish: false },
    P05: { cat: "deco", desc: "젓가락과 숟가락을 함께 올리는 수저받침 네 개입니다. 네 개의 유약 색이 조금씩 다릅니다.", size: "가로 7cm, 세로 2.5cm", weight: "네 개 160g", clay: "분청토", micro: false, dish: true },
    P06: { cat: "dish", desc: "백토에 담갔다 꺼내 손자국이 남는 덤벙 기법의 밥공기입니다. 한 공기 반이 담깁니다.", size: "지름 11.5cm, 높이 6.5cm, 350ml", weight: "260g", clay: "분청토", micro: true, dish: true },
    P07: { cat: "dish", desc: "밥공기와 짝을 맞춘 국그릇입니다. 국물이 식지 않게 벽을 두껍게 올렸습니다.", size: "지름 14cm, 높이 7cm, 550ml", weight: "420g", clay: "분청토", micro: true, dish: true },
    P08: { cat: "cup", desc: "숙우 하나와 찻잔 다섯 개로 된 다기 세트입니다. 오동나무 상자에 담아 보냅니다.", size: "숙우 280ml, 찻잔 지름 6.5cm·80ml", weight: "한 벌 1.3kg(상자 포함)", clay: "백자토", micro: false, dish: true },
    P09: { cat: "cup", desc: "원하는 글자를 손으로 새겨 굽는 머그입니다. 주문을 받은 뒤 빚기 시작해 14일 뒤에 출고합니다.", size: "지름 8.5cm, 높이 9cm, 300ml", weight: "340g", clay: "백자토", micro: true, dish: true, engrave: 12 },
    P10: { cat: "cup", desc: "한 손에 쏙 들어오는 술잔 두 개입니다. 안쪽에만 유약을 발라 바깥은 흙의 결이 그대로 남습니다.", size: "지름 6cm, 높이 4.5cm, 60ml", weight: "두 개 180g", clay: "흑토", micro: false, dish: true },
    P11: { cat: "dish", desc: "국수와 비빔면을 넉넉히 담는 큰 그릇입니다. 입이 넓어 덜어 먹기 쉽습니다.", size: "지름 20cm, 높이 8cm, 1L", weight: "720g", clay: "분청토", micro: true, dish: true },
    P12: { cat: "dish", desc: "생선 한 마리나 전을 올리기 좋은 긴 접시입니다.", size: "중 가로 26cm·세로 16cm, 대 가로 34cm·세로 20cm", weight: "중 560g · 대 980g", clay: "백자토", micro: true, dish: true },
    P13: { cat: "deco", desc: "작은 조약돌 모양의 향꽂이입니다. 재를 받는 접시는 따로 없습니다.", size: "지름 5cm, 높이 2cm", weight: "60g", clay: "흑토", micro: false, dish: false },
    P14: { cat: "dish", desc: "뚜껑이 있는 소금단지입니다.", size: "지름 9cm", weight: "300g", clay: "분청토", micro: false, dish: true }
  };

  /* 상점에서 팔지 않는 상품: 상품과 맞는 사진이 없다(../../shared/images.js 주석). 관리 화면에는 그대로 있다.
     목록에서 빠지고, 상품 주소로 들어오면 「지금은 판매하지 않는 상품입니다」를 보인다(다른 상품 사진을 보이지 않게).
     남는 상품은 12개다 — 2·3·4열 격자 모두 마지막 줄이 찬다(13개일 때는 마지막 줄에 카드 하나만 남았다).
     분류는 식기 5 · 잔과 다기 5 · 화병과 소품 2(달항아리 화병·수저받침)다. 한 분류에 상품 하나만 남지 않게 수저받침을 소품에 둔다 */
  const NO_PHOTO = ["P13"];

  /* 상점이 붙인 겨울 할인. 옵션 값(price)에서 뺀다. */
  const SALE = { P03: 0.1, P10: 0.15 };

  /* 옵션과 따로 고르는 포장. 선물 포장의 이름은 일부러 길다. */
  const WRAPS = [
    { key: "basic", label: "기본 포장", price: 0, desc: "완충재로 싸서 상자에 담습니다." },
    { key: "gift", label: "선물 포장(한지 보자기와 손글씨 카드, 가격표는 빼고 보냅니다)", short: "선물 포장", price: 3000, desc: "개당 3,000원이 붙습니다." }
  ];

  /* 쿠폰. 상품 금액은 상점 할인을 뺀 뒤의 금액이다. */
  const COUPONS = {
    SODAM5000: { code: "SODAM5000", label: "5,000원 할인", amount: 5000, min: 30000 },
    WINTER10: { code: "WINTER10", label: "10% 할인(최대 15,000원)", rate: 0.1, max: 15000, min: 50000 },
    FIRST3000: { code: "FIRST3000", label: "첫 주문 3,000원 할인", amount: 3000, min: 0, expired: "2026-11-30" }
  };

  /* ?cart= 로 채우는 예시 장바구니 */
  const DEMO_CARTS = {
    demo: [
      { id: "P04", sku: "VAS-M", qty: 1, wrap: "basic" },
      { id: "P02", sku: "PLT-24", qty: 2, wrap: "gift" },
      { id: "P03", sku: "TEA-2", qty: 1, wrap: "basic" },
      { id: "P07", sku: "SOP-R", qty: 1, wrap: "basic" },
      { id: "P09", sku: "MUG-NAME", qty: 1, wrap: "gift", engraving: "할머니 여든 생신 축하" }
    ],
    small: [
      { id: "P05", sku: "RST-4", qty: 1, wrap: "basic" },
      { id: "P10", sku: "CUP-2", qty: 1, wrap: "basic" }
    ]
  };

  /* 결제 수단. 실제 회사 이름 대신 종류로 부른다. */
  const PAYMENTS = [
    { key: "card", label: "신용·체크카드", desc: "카드사 결제 창에서 결제합니다. 할부는 5만 원부터 됩니다." },
    { key: "easy", label: "간편결제", desc: "휴대폰에 등록한 결제 수단으로 결제합니다." },
    { key: "deposit", label: "무통장입금", desc: `주문 뒤 ${C.DEPOSIT_DAYS}일 안에 입금하면 출고합니다.`, deposit: true }
  ];
  const BANK = { name: "예시은행", account: "123-456-789012", holder: "소담 공방" };

  function kst(t) { return new Date(t + KST); }
  function dayStart(t) { const d = kst(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) - KST; }
  function weekday(t) { return kst(t).getUTCDay(); }
  function isBusinessDay(t) { const w = weekday(t); return w !== 0 && w !== 6; }

  function productState(p) {
    const known = p.options.map(o => o.stock).filter(s => s !== null);
    if (p.made) return "주문 제작";
    if (known.every(s => s === 0)) return "품절";
    if (known.some(s => s === 0)) return "일부 품절";
    return "판매 중";
  }

  function buildProducts() {
    return C.PRODUCTS.map((p, i) => {
      const x = EXTRA[p.id] || {};
      const sale = SALE[p.id] || 0;
      const options = p.options.map(o => ({
        sku: o.sku,
        label: o.label,
        price: o.price,
        sale: Math.round(o.price * (1 - sale) / 100) * 100,
        stock: o.stock
      }));
      const open = options.filter(o => o.stock !== 0);
      const prices = (open.length ? open : options).map(o => o.sale);
      return {
        id: p.id, order: i, name: p.name, made: p.made || 0, pop: p.pop, hidden: !!p.hidden,
        cat: x.cat, desc: x.desc, size: x.size, weight: x.weight, clay: x.clay, micro: x.micro, dish: x.dish, engrave: x.engrave || 0,
        saleRate: sale, options, state: productState(p),
        minPrice: Math.min.apply(null, prices), maxPrice: Math.max.apply(null, prices),
        multi: options.length > 1
      };
    });
  }

  /* 다음 출고 시각: 평일 마감 전이면 오늘, 아니면 다음 영업일 */
  function nextShipDay(NOW) {
    const today = dayStart(NOW);
    if (isBusinessDay(NOW + 0) && NOW < today + C.CUTOFF_HOUR * HOUR) return today;
    let d = today + DAY;
    while (!isBusinessDay(d + 12 * HOUR)) d += DAY;
    return d;
  }
  function addBusinessDays(t, n) {
    let d = dayStart(t);
    while (n > 0) { d += DAY; if (isBusinessDay(d + 12 * HOUR)) n--; }
    return d;
  }

  /* faker 로 만든 예시 주문자. fill=jeju|ulleung|seoul 로 고른다. */
  function buildCustomers() {
    const f = window.SampleFaker.faker;
    f.seed(20261204);
    function region(sido) { return C.REGIONS.filter(r => r.sido === sido)[0]; }
    function one(sido, sigungu, detail) {
      return {
        name: f.person.lastName() + f.person.firstName(),
        phone: f.helpers.replaceSymbols("010-####-####"),
        zip: f.helpers.replaceSymbols("6####"),
        region: sido,
        address: [sido, sigungu, `${f.location.street()} ${f.number.int({ min: 1, max: 180 })}`].filter(Boolean).join(" "),
        detail,
        extra: region(sido).extra || 0
      };
    }
    const jeju = one("제주특별자치도", "서귀포시", C.EDGE.longDetail);
    const seoul = one("서울특별시", "마포구", "3층");
    const ulleung = one("경상북도", "울릉군", "");
    ulleung.zip = f.helpers.replaceSymbols("402##");
    seoul.zip = f.helpers.replaceSymbols("04###");
    const orderNo = `SD-${f.number.int({ min: 25300, max: 25399 })}`;
    return { jeju, seoul, ulleung, orderNo };
  }

  function build(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    const NOW = new Date(sc.now).getTime();
    const products = buildProducts().map(p => NO_PHOTO.includes(p.id) ? { ...p, hidden: true } : p);
    return {
      NOW, scenario: SCENARIOS[name] ? name : "default", empty: !!sc.empty,
      products: sc.empty ? [] : products.filter(p => !p.hidden),
      allProducts: products,
      categories: CATEGORIES, wraps: WRAPS, coupons: COUPONS, payments: PAYMENTS, bank: BANK,
      regions: C.REGIONS,
      shipping: { fee: C.SHIPPING_FEE, freeFrom: C.FREE_SHIPPING_FROM, cutoffHour: C.CUTOFF_HOUR, depositDays: C.DEPOSIT_DAYS,
        nextShip: nextShipDay(NOW), carrier: C.CARRIERS[0].name },
      customers: buildCustomers()
    };
  }

  /* 서버 응답처럼 조금 늦게 온다. error 시나리오는 첫 시도만 실패하고 「다시 시도」에서 불러온다. */
  let tries = 0;
  function load(name) {
    const sc = SCENARIOS[name] || SCENARIOS["default"];
    tries++;
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (sc.fail && tries === 1) reject(new Error("상품 서버가 응답하지 않습니다\u2060(오류\u00a0503)."));
        else resolve(build(name));
      }, 300);
    });
  }

  window.SampleStore = {
    load, build, DEMO_CARTS,
    helpers: { kst, dayStart, weekday, isBusinessDay, addBusinessDays, DAY, HOUR }
  };
})();
