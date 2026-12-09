/* 손으로 정한 값: 상품, 부가 서비스, 강점, 이용 사례, 소식 글, 요금제, 자주 묻는 질문.
   회사·상품·요금·번호는 모두 지어낸 예시다. 실제 기업 이름·로고와 고객 후기는 넣지 않는다.
   사진 번호(photo)는 ../shared/images.js 의 business 묶음 차례다. */
(() => {
  /* 첫 화면의 핵심 상품 세 장 */
  const PRODUCTS = [
    { id: "deploy", name: "배포", badge: "인기", href: "service.html",
      desc: "저장소에 푸시하면 빌드하고 미리보기 주소를 띄웁니다. 운영 반영과 되돌리기는 누르기 한 번입니다." },
    { id: "monitor", name: "모니터링", href: "pricing.html",
      desc: "응답 시간·오류율·CPU를 서비스마다 모아 보고, 정한 값을 넘으면 팀 채널로 알립니다." },
    { id: "logs", name: "로그", href: "pricing.html",
      desc: "모든 서비스의 로그를 한 곳에서 검색합니다. 배포 번호로 걸러 어느 배포부터 문제였는지 찾습니다." }
  ];

  /* 부가 서비스 여덟. 분류는 배지가 아니라 회색 태그다(분류를 상태 색으로 칠하지 않는다) */
  const SERVICES = [
    { name: "데이터베이스", kind: "데이터", icon: "stack", desc: "관리형 PostgreSQL을 서비스 옆에 띄우고 매일 백업합니다. 지난 7일 중 아무 시각으로 되돌립니다." },
    { name: "스토리지", kind: "데이터", icon: "archive", desc: "사진·첨부 파일을 올리고 만료 시각이 있는 주소로 내려줍니다." },
    { name: "CDN", kind: "네트워크", icon: "globe-hemisphere-east", desc: "정적 파일을 가까운 거점에서 내려줍니다. 배포하면 캐시를 알아서 비웁니다." },
    { name: "도메인", kind: "네트워크", icon: "link-simple", desc: "가진 도메인을 연결하면 인증서를 발급하고 만료 전에 다시 받습니다." },
    { name: "크론", kind: "실행", icon: "timer", desc: "정한 시각마다 함수를 돌리고, 실패하면 세 번까지 다시 돌립니다." },
    { name: "비밀값", kind: "실행", icon: "lock-simple", desc: "API 키와 접속 정보를 환경마다 따로 저장하고, 바꾼 사람과 시각을 남깁니다." },
    { name: "알림", kind: "운영", icon: "bell", desc: "배포 실패·오류 급증·결제 실패를 메일과 팀 메신저로 보냅니다." },
    { name: "팀 권한", kind: "운영", icon: "users", desc: "프로젝트마다 보기·배포·관리 권한을 나누고, 운영 반영은 승인을 받게 합니다." }
  ];

  /* 어두운 띠의 강점 넷: 가용성·보안·속도·지원 */
  const STRENGTHS = [
    { icon: "check-circle", title: "가용성 99.95%", desc: "서울·도쿄 두 리전에 나눠 띄웁니다. 한 곳이 멈추면 1분 안에 다른 곳으로 넘깁니다." },
    { icon: "shield-check", title: "기본이 암호화", desc: "모든 주소에 인증서를 붙이고, 비밀값과 백업은 저장할 때 따로 암호화합니다." },
    { icon: "rocket-launch", title: "평균 빌드 48초", desc: "바뀐 파일만 다시 빌드하고 의존성은 캐시에 둡니다. 미리보기 주소가 푸시 1분 안에 나옵니다." },
    { icon: "chat-circle", title: "엔지니어가 직접 답변", desc: "팀 요금제부터 평일 4시간 안에 운영 엔지니어가 답합니다. 장애 중에는 밤에도 답합니다." }
  ];

  /* 이용 사례: 실제 기업 로고·후기 대신 업종별 팀이 쓰는 법 */
  const CASES = [
    { industry: "패션 커머스 팀", photo: 0, uses: ["배포", "CDN"],
      text: "할인 행사 전날 미리보기 주소로 상품 쪽을 함께 보고, 행사 시각에 운영으로 반영합니다. 사진은 CDN이 내려줍니다." },
    { industry: "외식 주문 앱 팀", photo: 1, uses: ["모니터링", "알림"],
      text: "점심 주문이 몰리는 11시~13시 응답 시간을 따로 보고, 오류율이 2%를 넘으면 당번에게 바로 알립니다." },
    { industry: "세무 자동화 팀", photo: 2, uses: ["크론", "데이터베이스"],
      text: "매일 밤 거래처 자료를 모으는 작업을 크론으로 돌리고, 결과는 관리형 데이터베이스에 쌓습니다." },
    { industry: "물류 관제 팀", photo: 3, uses: ["로그", "팀 권한"],
      text: "차량 단말 로그를 배포 번호로 걸러 문제가 생긴 배포를 찾고, 운영 반영은 팀장 승인을 거칩니다." }
  ];

  /* 소식: 공지(날짜는 기준 시각 2026-12-04 에서 센다)와 블로그·릴리스 노트 글 둘 */
  const NOTICES = [
    { date: "2026-12-03", title: "도쿄 리전을 열었습니다. 프로젝트 설정에서 고를 수 있습니다" },
    { date: "2026-12-01", title: "12월 6일(일) 02:00~04:00 서울 리전 빌드 서버를 점검합니다" },
    { date: "2026-11-26", title: "로그 검색에 배포 번호 거르기를 더했습니다" },
    { date: "2026-11-24", title: "Node.js 18 빌드 이미지는 2027년 3월 31일까지 씁니다" },
    { date: "2026-11-18", title: "CLI 2.4.0을 배포했습니다" }
  ];
  const LONG_NOTICE = { date: "2026-12-03", title: "서울 리전 데이터베이스 저장 장치 교체 작업과 백업 보관 기간 변경(7일에서 14일, 팀 요금제 이상)에 따라 바뀌는 복원 절차를 안내드립니다" };
  const POSTS = [
    { kind: "릴리스 노트", photo: 4, date: "2026-11-28", title: "CLI 2.4: 로그를 배포 번호로 걸러 보기", desc: "logs 명령에 --deploy 를 붙이면 그 배포부터 나온 로그만 봅니다." },
    { kind: "블로그", photo: 5, date: "2026-11-12", title: "미리보기 주소로 검토 시간을 줄인 방법", desc: "풀 리퀘스트마다 주소가 생기면 검토하는 사람이 내려받아 띄우지 않아도 됩니다." }
  ];

  /* 요금제 셋. 월 기본료(원, 부가세 별도)와 포함 사용량, 넘으면 붙는 단가 */
  const PLANS = [
    { id: "hobby", name: "취미", price: 0, buildMin: 300, bandwidth: 50, seats: 1, logDays: 1, concurrent: 1, support: "커뮤니티", overBuild: null, overBand: null },
    { id: "pro", name: "프로", price: 25000, buildMin: 3000, bandwidth: 500, seats: 3, logDays: 7, concurrent: 2, support: "메일(평일 1일 안)", overBuild: 10, overBand: 200 },
    { id: "team", name: "팀", price: 99000, buildMin: 12000, bandwidth: 2000, seats: 10, logDays: 30, concurrent: 6, support: "엔지니어(평일 4시간 안)", overBuild: 8, overBand: 150 }
  ];
  const LONG_PLAN_NAME = "팀(운영 반영 승인·감사 기록·전용 빌드 서버 포함, 연 단위 계약 시 두 달 무료)";

  const FAQ = [
    { q: "빌드 시간은 어떻게 세나요?", a: "빌드를 시작한 때부터 끝난 때까지를 분 단위로 올려 셉니다. 캐시만 써서 끝난 빌드도 1분으로 셉니다." },
    { q: "포함 사용량을 넘으면 서비스가 멈추나요?", a: "프로·팀 요금제는 멈추지 않고 넘은 만큼 다음 달에 청구합니다. 취미 요금제는 다음 달 1일까지 빌드만 멈추고 사이트는 그대로 뜹니다." },
    { q: "부가세는 어떻게 붙나요?", a: "표와 계산기의 금액에는 부가세가 빠져 있습니다. 결제할 때 10%를 더하고, 결제한 금액으로 세금계산서를 발행해 드립니다." },
    { q: "요금제를 달 중간에 바꾸면요?", a: "올리면 그날부터 남은 날만큼 나눠 셉니다. 내리면 다음 달 1일부터 바뀝니다." },
    { q: "미리보기 배포도 빌드 시간에 들어가나요?", a: "들어갑니다. 미리보기는 풀 리퀘스트를 닫으면 7일 뒤 지워지고, 그때부터 대역폭도 세지 않습니다." },
    { q: "연 단위로 계약할 수 있나요?", a: "팀 요금제는 연 단위로 계약하면 두 달치를 빼 드립니다. 영업 문의로 신청해 주세요." }
  ];

  window.SampleContent = {
    products: PRODUCTS, services: SERVICES, strengths: STRENGTHS, cases: CASES, posts: POSTS, faq: FAQ,
    notices(scenario) { return scenario === "long" ? [LONG_NOTICE].concat(NOTICES.slice(1)) : NOTICES; },
    plans(scenario) { return PLANS.map(p => p.id === "team" && scenario === "long" ? Object.assign({}, p, { short: p.name, name: LONG_PLAN_NAME }) : p); },
    /* 기준 시각에서 7일 안 글은 「새 글」이다 */
    NOW: Date.parse("2026-12-04T14:00:00+09:00"),
    NEW_DAYS: 7
  };
})();
