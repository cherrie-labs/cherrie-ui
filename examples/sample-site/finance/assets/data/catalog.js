/* 살림(가상의 가계부 앱)의 고정 사전.
   faker 는 난수·가구원 이름만 맡고, 분류·가게 이름·고정 지출은 여기에 손으로 둔다.
   가게 이름은 실제 상호가 아니라 지어낸 일반 이름이다. */
(() => {
  /* 분류. kind: expense 지출, income 수입, saving 저축(내 통장으로 옮긴 돈), transfer 이체(수입·지출에서 뺌).
     budget 은 한 달 예산(원). 0 은 「예산 0원」으로 정해 둔 분류다. */
  const CATEGORIES = [
    { name: "식비",     kind: "expense", budget: 650000 },
    { name: "외식",     kind: "expense", budget: 300000 },
    { name: "주거",     kind: "expense", budget: 1150000 },
    { name: "교통",     kind: "expense", budget: 160000 },
    { name: "통신",     kind: "expense", budget: 130000 },
    { name: "구독",     kind: "expense", budget: 40000 },
    { name: "의료",     kind: "expense", budget: 100000 },
    { name: "생활용품", kind: "expense", budget: 150000 },
    { name: "교육",     kind: "expense", budget: 260000 },
    { name: "보험",     kind: "expense", budget: 210000 },
    { name: "여가",     kind: "expense", budget: 200000 },
    { name: "의류",     kind: "expense", budget: 120000 },
    { name: "경조사",   kind: "expense", budget: 0 },
    { name: "기타",     kind: "expense", budget: 80000 },
    { name: "급여",     kind: "income" },
    { name: "부수입",   kind: "income" },
    { name: "이자",     kind: "income" },
    { name: "저축",     kind: "saving" },
    { name: "이체",     kind: "transfer" }
  ];

  const PAYMENTS = ["신용카드", "체크카드", "현금", "계좌이체", "자동이체"];

  /* 늘 쓰는 지출. amount 는 [최소, 최대, 반올림 단위], weight 는 하루에 뽑힐 비중. */
  const VARIABLE = [
    { cat: "식비", name: "동네 마트", amount: [8000, 92000, 10], weight: 18, pay: ["체크카드", "신용카드"] },
    { cat: "식비", name: "새벽 시장", amount: [12000, 48000, 1000], weight: 4, pay: ["현금", "체크카드"] },
    { cat: "식비", name: "정육점", amount: [18000, 56000, 100], weight: 4, pay: ["체크카드"] },
    { cat: "식비", name: "반찬 가게", amount: [9000, 26000, 1000], weight: 5, pay: ["체크카드", "현금"] },
    { cat: "식비", name: "과일 가게", amount: [7000, 32000, 1000], weight: 4, pay: ["현금", "체크카드"] },
    { cat: "식비", name: "온라인 장보기", amount: [24000, 118000, 10], weight: 5, pay: ["신용카드"] },
    { cat: "외식", name: "김밥집", amount: [6500, 21000, 500], weight: 5, pay: ["체크카드"] },
    { cat: "외식", name: "국숫집", amount: [9000, 32000, 500], weight: 4, pay: ["신용카드"] },
    { cat: "외식", name: "동네 빵집", amount: [4800, 19800, 100], weight: 6, pay: ["체크카드", "신용카드"] },
    { cat: "외식", name: "회사 앞 식당", amount: [9000, 12000, 500], weight: 7, pay: ["신용카드"] },
    { cat: "외식", name: "치킨집", amount: [21000, 34000, 1000], weight: 2, pay: ["신용카드"] },
    { cat: "외식", name: "골목 카페", amount: [4500, 15500, 500], weight: 7, pay: ["체크카드"] },
    { cat: "교통", name: "버스", amount: [1500, 1500, 100], weight: 9, pay: ["신용카드"] },
    { cat: "교통", name: "지하철", amount: [1400, 1650, 50], weight: 9, pay: ["신용카드"] },
    { cat: "교통", name: "택시", amount: [5800, 24000, 100], weight: 2, pay: ["신용카드"] },
    { cat: "교통", name: "주유소", amount: [40000, 80000, 1000], weight: 2, pay: ["신용카드"] },
    { cat: "교통", name: "공영 주차장", amount: [1000, 6000, 500], weight: 2, pay: ["체크카드"] },
    { cat: "생활용품", name: "생활용품점", amount: [3000, 38000, 100], weight: 4, pay: ["체크카드"] },
    { cat: "생활용품", name: "세탁소", amount: [6000, 24000, 1000], weight: 2, pay: ["현금"] },
    { cat: "생활용품", name: "철물점", amount: [2000, 18000, 500], weight: 1, pay: ["현금"] },
    { cat: "의료", name: "동네 의원", amount: [4500, 15000, 100], weight: 1, pay: ["체크카드"] },
    { cat: "의료", name: "약국", amount: [3000, 14000, 100], weight: 2, pay: ["체크카드"] },
    { cat: "여가", name: "영화관", amount: [14000, 42000, 1000], weight: 1, pay: ["신용카드"] },
    { cat: "여가", name: "구립 수영장", amount: [5000, 5000, 100], weight: 1, pay: ["체크카드"] },
    { cat: "여가", name: "동네 서점", amount: [12000, 36000, 100], weight: 1, pay: ["신용카드"] },
    { cat: "여가", name: "공연 예매", amount: [30000, 88000, 1000], weight: 0.4, pay: ["신용카드"] },
    { cat: "의류", name: "옷 가게", amount: [19000, 89000, 1000], weight: 0.8, pay: ["신용카드"] },
    { cat: "의류", name: "신발 가게", amount: [39000, 99000, 1000], weight: 0.3, pay: ["신용카드"] },
    { cat: "기타", name: "편의점", amount: [1200, 9800, 100], weight: 4, pay: ["체크카드"] },
    { cat: "기타", name: "문구점", amount: [1500, 12000, 100], weight: 1, pay: ["현금"] }
  ];

  /* 매달 같은 날 나가는 돈(고정 지출)과 들어오는 돈. vary 는 금액 흔들림(원). who 는 가구원 번호. */
  const FIXED = [
    { day: 1,  cat: "급여",   name: "급여",            amount: 2870000, kind: "income", pay: "계좌이체", who: 1 },
    { day: 25, cat: "급여",   name: "급여",            amount: 3412000, kind: "income", pay: "계좌이체", who: 0 },
    { day: 1,  cat: "구독",   name: "음악 구독",        amount: 10900, pay: "자동이체" },
    { day: 2,  cat: "저축",   name: "주택 청약 저축",    amount: 100000, kind: "saving", pay: "자동이체" },
    { day: 5,  cat: "교육",   name: "어린이 영어 학원",  amount: 230000, pay: "신용카드" },
    { day: 7,  cat: "구독",   name: "영상 구독",        amount: 13500, pay: "자동이체" },
    { day: 10, cat: "주거",   name: "관리비",           amount: 186000, vary: 42000, pay: "자동이체" },
    { day: 12, cat: "구독",   name: "클라우드 저장 공간", amount: 3300, pay: "자동이체" },
    { day: 15, cat: "통신",   name: "휴대폰 요금",       amount: 89400, vary: 6000, pay: "자동이체" },
    { day: 18, cat: "주거",   name: "전기 요금",         amount: 48000, vary: 22000, pay: "자동이체" },
    { day: 20, cat: "통신",   name: "인터넷 요금",       amount: 33000, pay: "자동이체" },
    { day: 21, cat: "보험",   name: "실손 보험료",       amount: 204300, pay: "자동이체" },
    { day: 25, cat: "주거",   name: "월세",             amount: 850000, pay: "계좌이체" },
    { day: 26, cat: "저축",   name: "적금 자동이체",     amount: 1200000, kind: "saving", pay: "자동이체" },
    { day: 28, cat: "이자",   name: "예금 이자",         amount: 4120, vary: 900, kind: "income", pay: "계좌이체" }
  ];

  const MEMOS = ["아이 간식 포함", "주말 장보기", "회식 뒤 귀가", "두 달 치 한꺼번에", "할인 쿠폰 썼음", "영수증 받아 둠", "친정 방문"];

  /* 일부러 넣는 긴 값 */
  const EDGE = {
    longName: "아파트 단지 주민 공동 시설 이용료(헬스장·독서실·작은 도서관 포함)",
    longMemo: "관리사무소에 문의했더니 이번 달부터 독서실 이용료가 관리비와 따로 나간다고 합니다. 다음 달 관리비 고지서에서 빠졌는지 확인해야 합니다."
  };

  window.FinanceCatalog = { CATEGORIES, PAYMENTS, VARIABLE, FIXED, MEMOS, EDGE };
})();
