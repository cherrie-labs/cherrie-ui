/* 소담 공방(가상의 도자기 공방)의 고정 사전.
   faker 는 난수·이름·도로명을 맡고, 한국 상점에 맞는 낱말은 여기에 둔다. 실제 상점·고객이 아니다. */
(() => {
  /* 상태 낱말 → 상태 색과 묶음. 같은 뜻이면 같은 색이다(docs/foundations/color.md 「상태 색」).
     action: 사람이 손대야 끝나는 주문, progress: 흘러가는 중, done: 끝난 주문 */
  /* 상태 색은 뜻으로 고른다(README 「배지」 대응표): 외부를 기다림은 중립, 진행은 info, 운영자 조치가 필요하면 warning,
     막혀서 손대지 않으면 못 나아가면 danger, 끝남은 success. 취소·환불처럼 끝났지만 성공이 아닌 것도 중립이다.
     hint 는 목록 한 줄 설명, next 는 주문 상세 알림의 [제목(다음 할 일), 본문(까닭)]이다. 같은 상태의 문구를 이 한곳에 둔다.
     group 「action」(처리 필요)이 사이드바 「주문」 개수·오늘 현황 「확인이 필요한 주문」·주문 목록 「처리 필요」 묶음의 한 원천이다. */
  const STATUS = {
    "입금 대기":      { tone: "",        group: "action",   hint: "고객 입금을 기다립니다" },
    "입금 기한 지남": { tone: "danger",  group: "action",   hint: "고객에게 연락하거나 주문을 취소합니다. 입금 기한이 지났습니다",
                        next: ["고객에게 연락하거나 주문을 취소하세요", "입금 기한이 지났습니다. 입금을 확인했다면 「입금 확인」을 누릅니다"] },
    "재고 대기":      { tone: "",        group: "action",   hint: "품절 상품이 들어오면 출고합니다" },
    "취소 요청":      { tone: "warning", group: "action",   hint: "고객이 취소를 요청했습니다. 승인하면 환불합니다",
                        next: ["취소를 승인하면 바로 환불합니다", "고객이 출고 전에 취소를 요청했습니다"] },
    "반품 요청":      { tone: "warning", group: "action",   hint: "고객이 반품을 요청했습니다. 회수 뒤 환불합니다",
                        next: ["반품을 승인하면 회수를 시작합니다", "고객이 반품을 요청했습니다. 회수가 끝나면 환불합니다"] },
    "주소 확인 필요": { tone: "danger",  group: "action",   hint: "택배사가 주소 불명으로 돌려보냈습니다",
                        next: ["주소를 고쳐 다시 보내세요", "택배사가 주소 불명으로 돌려보냈습니다"] },
    "배송 지연":      { tone: "warning", group: "action",   hint: "택배사에 문의합니다. 출고 뒤 4일이 지나도 배송 완료가 안 됐습니다",
                        next: ["택배사에 배송 상황을 물어보세요", "출고 뒤 4일이 지나도 배송 완료가 안 됐습니다"] },
    "출고 준비":      { tone: "info",    group: "progress", hint: "포장해서 송장을 등록합니다" },
    "제작 중":        { tone: "info",    group: "progress", hint: "주문 제작 상품을 만들고 있습니다" },
    "부분 출고":      { tone: "info",    group: "progress", hint: "일부 상품만 먼저 보냈습니다" },
    "배송 중":        { tone: "info",    group: "progress", hint: "택배사가 배송하고 있습니다" },
    "배송 완료":      { tone: "success", group: "done",     hint: "고객이 받았습니다" },
    "취소됨":         { tone: "",        group: "done",     hint: "주문이 취소됐습니다" },
    "환불 완료":      { tone: "",        group: "done",     hint: "반품을 받고 환불했습니다" }
  };

  const GROUPS = [
    { key: "all",      label: "전체" },
    { key: "action",   label: "처리 필요" },
    { key: "progress", label: "진행 중" },
    { key: "done",     label: "끝난 주문" }
  ];

  /* 상품. stock 0 은 품절, made 는 주문 제작(제작 기간 일), hidden 은 판매 중지.
     pop 은 팔리는 비율(가중치)이다. */
  const PRODUCTS = [
    { id: "P01", name: "백자 머그", options: [{ sku: "MUG-W", label: "백색", price: 28000, stock: 34 }, { sku: "MUG-I", label: "미색", price: 28000, stock: 2 }], pop: 18 },
    { id: "P02", name: "분청 접시", options: [{ sku: "PLT-18", label: "18cm", price: 32000, stock: 21 }, { sku: "PLT-24", label: "24cm", price: 42000, stock: 15 }, { sku: "PLT-30", label: "30cm", price: 58000, stock: 0 }], pop: 14 },
    { id: "P03", name: "찻잔 2인 세트", options: [{ sku: "TEA-2", label: "기본", price: 56000, stock: 9 }], pop: 9 },
    { id: "P04", name: "달항아리 화병", options: [{ sku: "VAS-S", label: "소", price: 89000, stock: 4 }, { sku: "VAS-M", label: "중", price: 148000, stock: 1 }], pop: 5 },
    { id: "P05", name: "수저받침 4개", options: [{ sku: "RST-4", label: "기본", price: 16000, stock: 52 }], pop: 12 },
    { id: "P06", name: "덤벙 밥공기", options: [{ sku: "BWL-R", label: "기본", price: 22000, stock: 27 }], pop: 11 },
    { id: "P07", name: "국그릇", options: [{ sku: "SOP-R", label: "기본", price: 24000, stock: 0 }], pop: 7 },
    { id: "P08", name: "다기 세트(숙우·찻잔 5)", options: [{ sku: "TSET-5", label: "기본", price: 186000, stock: 3 }], pop: 3 },
    { id: "P09", name: "이름 각인 머그", options: [{ sku: "MUG-NAME", label: "각인 글자 넣기", price: 38000, stock: null }], made: 14, pop: 3 },
    { id: "P10", name: "술잔 2개", options: [{ sku: "CUP-2", label: "기본", price: 26000, stock: 18 }], pop: 6 },
    { id: "P11", name: "면기", options: [{ sku: "NDL-L", label: "대", price: 34000, stock: 11 }], pop: 5 },
    { id: "P12", name: "오벌 플레이트", options: [{ sku: "OVL-M", label: "중", price: 46000, stock: 6 }, { sku: "OVL-L", label: "대", price: 64000, stock: 0 }], pop: 6 },
    { id: "P13", name: "향꽂이", options: [{ sku: "INC-1", label: "기본", price: 12000, stock: 40 }], pop: 4 },
    { id: "P14", name: "소금단지", options: [{ sku: "SLT-1", label: "기본", price: 19000, stock: 0 }], pop: 2, hidden: true }
  ];

  /* 시군구는 인구 비율을 어림한 가중치다. extra 는 추가 배송비(제주·도서산간). */
  const REGIONS = [
    { sido: "서울특별시", sigungu: ["강남구", "송파구", "마포구", "성동구", "관악구", "강서구", "노원구", "용산구"], weight: 19 },
    { sido: "경기도", sigungu: ["성남시 분당구", "수원시 영통구", "고양시 일산동구", "용인시 수지구", "화성시", "남양주시", "파주시"], weight: 26 },
    { sido: "인천광역시", sigungu: ["연수구", "부평구", "서구"], weight: 6 },
    { sido: "부산광역시", sigungu: ["해운대구", "수영구", "부산진구"], weight: 6 },
    { sido: "대구광역시", sigungu: ["수성구", "달서구"], weight: 4 },
    { sido: "대전광역시", sigungu: ["유성구", "서구"], weight: 3 },
    { sido: "광주광역시", sigungu: ["서구", "남구"], weight: 3 },
    { sido: "울산광역시", sigungu: ["남구"], weight: 2 },
    { sido: "세종특별자치시", sigungu: [""], weight: 1 },
    { sido: "강원특별자치도", sigungu: ["춘천시", "강릉시"], weight: 3 },
    { sido: "충청북도", sigungu: ["청주시 흥덕구"], weight: 3 },
    { sido: "전북특별자치도", sigungu: ["전주시 완산구"], weight: 3 },
    { sido: "경상남도", sigungu: ["창원시 성산구", "김해시"], weight: 6 },
    { sido: "제주특별자치도", sigungu: ["제주시", "서귀포시"], weight: 2, extra: 3000 },
    { sido: "경상북도", sigungu: ["울릉군"], weight: 0.3, extra: 5000 }
  ];

  const CARRIERS = [
    { name: "CJ대한통운", digits: 12, weight: 70 },
    { name: "우체국택배", digits: 13, weight: 20 },
    { name: "한진택배", digits: 12, weight: 10 }
  ];

  const PAYMENTS = [
    { name: "신용카드", weight: 50 },
    { name: "카카오페이", weight: 14 },
    { name: "네이버페이", weight: 14 },
    { name: "토스페이", weight: 7 },
    { name: "무통장입금", weight: 15, deposit: true }
  ];

  const MEMOS = [
    "부재 시 문 앞에 놓아 주세요.",
    "배송 전에 연락 부탁드립니다.",
    "경비실에 맡겨 주세요.",
    "깨지지 않게 꼼꼼히 포장 부탁드려요.",
    "공동현관 비밀번호는 #1234입니다.",
    "택배함에 넣어 주세요.",
    "선물용이라 가격표는 빼 주세요.",
    "아이가 자고 있어요. 벨 누르지 말고 노크만 해 주세요.",
    "회사로 받습니다. 평일 9시부터 18시 사이에 와 주세요."
  ];

  const GIFT_NOTES = [
    "생일 축하해. 아침마다 이 머그로 커피 마셔.",
    "새집 마련 축하드려요!",
    "늘 고마운 마음 담아 보냅니다.",
    "결혼 축하해. 두 사람 식탁에 잘 어울릴 것 같아서 골랐어."
  ];

  const CANCEL_REASONS = ["단순 변심", "다른 상품으로 다시 주문", "배송이 너무 늦음", "결제 수단 변경"];
  const RETURN_REASONS = [
    { text: "받아 보니 이가 나가 있었습니다", fault: "shop" },
    { text: "사진과 색이 달라요", fault: "shop" },
    { text: "단순 변심", fault: "customer" },
    { text: "크기가 생각보다 작습니다", fault: "customer" }
  ];

  const EMAIL_DOMAINS = ["naver.com", "gmail.com", "kakao.com", "daum.net", "hanmail.net"];

  /* 일부러 넣는 긴 값. 말줄임·줄바꿈 처리를 확인한다. */
  const EDGE = {
    longName: "알렉산드라 크리스티나 페트로바",
    companyName: "(주)온담디자인스튜디오 구매팀",
    longDetail: "한빛마을 휴먼시아 아파트 1203동 1502호 (관리사무소 옆 출입구, 엘리베이터 없음)"
  };

  window.SampleCatalog = {
    STATUS, GROUPS, PRODUCTS, REGIONS, CARRIERS,
    PAYMENTS, MEMOS, GIFT_NOTES, CANCEL_REASONS,
    RETURN_REASONS, EMAIL_DOMAINS, EDGE,
    SHIPPING_FEE: 3000, FREE_SHIPPING_FROM: 50000, CUTOFF_HOUR: 16, DEPOSIT_DAYS: 3
  };
})();
