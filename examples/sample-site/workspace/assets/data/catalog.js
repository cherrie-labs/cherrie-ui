/* 한마당(가상의 팀 업무 관리 도구)의 고정 사전.
   faker 는 이름·날짜·난수만 맡고, 이슈 제목·설명·댓글처럼 문장인 값은 여기에 손으로 적는다.
   실제 회사·팀·사람이 아니다. */
(() => {
  /* 상태 낱말 → 상태 색. 보드의 열 순서이기도 하다.
     검토 중은 「누군가의 확인을 기다린다」라서 warning 이다(docs/foundations/color.md 「상태 색」). */
  const STATUS = {
    "할 일":   { tone: "",        icon: "tray",         hint: "아직 손대지 않았습니다" },
    "진행 중": { tone: "info",    icon: "play",         hint: "담당자가 작업하고 있습니다" },
    "검토 중": { tone: "warning", icon: "eye",          hint: "검토자의 확인을 기다립니다" },
    "완료":    { tone: "success", icon: "check-circle", hint: "끝난 이슈입니다" }
  };
  const STATUS_ORDER = ["할 일", "진행 중", "검토 중", "완료"];

  /* 우선순위는 상태가 아니라 순서라서 색 없이 아이콘과 낱말로 보인다 */
  const PRIORITY = {
    "긴급": { icon: "warning",    rank: 0 },
    "높음": { icon: "arrow-up",   rank: 1 },
    "보통": { icon: "minus",      rank: 2 },
    "낮음": { icon: "arrow-down", rank: 3 }
  };

  const LABELS = ["버그", "기능", "디자인", "접근성", "성능", "문서", "회귀", "iOS", "Android", "웹", "백엔드", "고객 문의", "보안", "데이터"];

  /* 팀과 프로젝트. 이슈 번호 앞글자(prefix)는 팀마다 다르다. */
  const TEAMS = [
    { id: "app", name: "모바일 앱팀", prefix: "APP", seed: 20261204, volume: 140,
      areas: ["로그인", "결제", "장바구니", "주문 내역", "알림 설정", "홈 피드", "검색", "프로필 편집", "온보딩", "고객센터 채팅", "쿠폰함", "리뷰 작성"],
      platforms: ["iOS", "Android"],
      projects: [
        { id: "checkout", name: "결제 개편", weight: 34 },
        { id: "onboarding", name: "온보딩 다시 짜기", weight: 22 },
        { id: "a11y", name: "접근성 점검", weight: 18 },
        { id: "release", name: "3.2 출시", weight: 20 },
        { id: "migration", name: "2027년 상반기 고객센터 상담 기록 이관과 권한 정리", weight: 6 }
      ] },
    { id: "web", name: "웹 플랫폼팀", prefix: "WEB", seed: 20261205, volume: 90,
      areas: ["관리자 대시보드", "회원 목록", "권한 설정", "검색 결과", "도움말 문서", "결제 정산", "CSV 내보내기", "감사 로그", "요금제", "팀 초대"],
      platforms: ["웹"],
      projects: [
        { id: "admin", name: "관리자 화면", weight: 45 },
        { id: "search", name: "검색 속도 개선", weight: 30 },
        { id: "docs", name: "도움말 센터", weight: 25 }
      ] }
  ];

  /* 제목 틀. {a} 자리에 화면 이름이 들어간다. kind 는 설명·하위 작업 틀을 고른다. */
  const TEMPLATES = [
    { t: "{a} 화면에서 뒤로 가기를 누르면 첫 화면으로 돌아감", labels: ["버그"], kind: "bug" },
    { t: "{a} 화면 어두운 테마에서 보조 글자 대비가 4.5:1 아래", labels: ["접근성", "디자인"], kind: "design" },
    { t: "{a} 화면 첫 진입이 3초 넘게 걸림", labels: ["성능"], kind: "bug" },
    { t: "{a} 화면 빈 상태 문구와 첫 동작 단추 정하기", labels: ["디자인"], kind: "design" },
    { t: "{a} 화면에 낭독기 이름이 없는 아이콘 단추가 있음", labels: ["접근성"], kind: "bug" },
    { t: "{a} 화면 오류 문구를 고칠 방법이 보이는 문장으로 바꾸기", labels: ["디자인", "문서"], kind: "design" },
    { t: "{a} 화면 이벤트 기록이 일부 빠짐", labels: ["데이터"], kind: "bug" },
    { t: "{a} 화면 가로 모드에서 아래 단추가 가려짐", labels: ["버그"], kind: "bug" },
    { t: "{a} 화면 요청이 실패하면 다시 시도 단추 보이기", labels: ["기능"], kind: "feature" },
    { t: "{a} 화면 큰 글꼴 설정에서 제목이 잘림", labels: ["접근성", "버그"], kind: "bug" },
    { t: "{a} 화면 응답 필드 이름 바뀐 것에 맞추기", labels: ["백엔드"], kind: "feature" },
    { t: "{a} 화면 사용 안내 글 고치기", labels: ["문서"], kind: "feature" },
    { t: "{a} 화면 지난 업데이트 뒤 다시 생긴 깜빡임", labels: ["회귀", "버그"], kind: "bug" },
    { t: "{a} 화면 같은 알림이 두 번 온다는 문의", labels: ["고객 문의", "버그"], kind: "bug" },
    { t: "{a} 화면 무한 스크롤을 쪽 넘김으로 바꾸기", labels: ["기능"], kind: "feature" },
    { t: "{a} 화면 불러오는 중 자리 모양을 실제 배치에 맞추기", labels: ["디자인"], kind: "design" },
    { t: "{a} 화면을 권한 없는 사람이 주소로 열면 빈 화면", labels: ["보안", "버그"], kind: "bug" },
    { t: "{a} 화면 숫자 천 단위 쉼표 빠짐", labels: ["버그"], kind: "bug" },
    { t: "{a} 화면에 최근 본 항목 다섯 개 보이기", labels: ["기능"], kind: "feature" },
    { t: "{a} 화면 시안 검토 의견 반영", labels: ["디자인"], kind: "design" }
  ];

  /* 일부러 넣는 어려운 값 */
  const EDGE = {
    longTitle: "결제 화면에서 카드사 앱으로 넘어갔다가 돌아오면 결제 완료 안내 대신 장바구니가 다시 열리고, 같은 주문이 두 번 접수되는 문제(일부 안드로이드 기기에서 기본 브라우저를 바꾼 경우에만 재현)",
    manyLabels: ["버그", "회귀", "접근성", "성능", "iOS", "Android", "고객 문의", "보안"],
    longName: "마르가리타 엘레나 산토스 로페스"
  };

  /* 설명 틀(마크다운). {title}·{a} 를 바꿔 넣는다. */
  const DESCRIPTIONS = {
    bug: "### 무엇이 문제인가\n\n{title}.\n\n### 재현 순서\n\n1. {a} 화면을 연다.\n2. 목록을 끝까지 내린다.\n3. 다른 앱으로 갔다가 돌아온다.\n\n### 기대하는 동작\n\n보던 자리와 입력한 값이 그대로 남는다.\n\n> 지난주 고객 문의 3건이 같은 증상이다. 재현 기기는 아래 댓글에 적었다.\n",
    feature: "### 왜 하나\n\n{title}. 지금은 사람이 직접 새로 고침해야 해서 문의가 반복된다.\n\n### 범위\n\n- 넣는 것: {a} 화면의 목록과 상세\n- 빼는 것: 관리자 화면, 알림 문구\n\n### 끝난 기준\n\n- [ ] 실패했을 때 다시 시도할 수 있다\n- [ ] 화면 낭독기가 결과를 읽는다\n",
    design: "### 배경\n\n{title}. 시안과 실제 화면이 어긋난 곳을 모았다.\n\n### 고칠 곳\n\n| 자리 | 지금 | 바꿀 값 |\n| --- | --- | --- |\n| 제목 | 18px | heading-3 |\n| 보조 글자 | 대비 3.1:1 | text-2 |\n\n시안은 디자인 파일의 「{a}」 쪽에 있다.\n"
  };

  const SUBTASKS = {
    bug: ["재현 영상 남기기", "원인 찾기", "고치기", "QA 확인", "출시 노트에 적기"],
    feature: ["범위 정하기", "API 맞추기", "화면 만들기", "QA 확인"],
    design: ["시안 검토", "문구 정하기", "화면에 반영", "접근성 확인"]
  };

  const COMMENTS = [
    "어제 빌드에서도 재현돼요. 영상 붙였습니다.",
    "원인은 화면 복원할 때 상태를 다시 읽지 않는 부분이에요. 오늘 안에 고칠게요.",
    "시안 링크 붙였어요. 확인 부탁드립니다.",
    "이건 3.2에 넣기 어려워서 다음 스프린트로 옮길게요.",
    "QA에서 안드로이드 12 기기는 통과, 13 기기는 아직 재현됩니다.",
    "문구는 「다시 시도」로 맞추면 될 것 같아요.",
    "고객센터에서 같은 문의가 2건 더 들어왔습니다.",
    "API 쪽 수정이 먼저 배포돼야 해요. 백엔드 일정 확인해 주세요.",
    "검토했습니다. 작은 의견 두 개만 반영하면 될 것 같아요.",
    "재현이 안 돼서 기기 정보를 더 받아 볼게요.",
    "디자인 확인 끝났어요. 합쳐도 됩니다.",
    "마감을 하루 미뤄도 될까요? 회의가 겹쳤어요."
  ];

  const EMAIL_DOMAIN = "hanmadang.example";

  /* 다른 시간대에서 일하는 팀원 */
  const REMOTE = [
    { tz: "Europe/Berlin", place: "베를린" },
    { tz: "America/Los_Angeles", place: "로스앤젤레스" }
  ];

  window.SampleCatalog = {
    STATUS, STATUS_ORDER, PRIORITY, LABELS, TEAMS,
    TEMPLATES, EDGE, DESCRIPTIONS, SUBTASKS, COMMENTS,
    EMAIL_DOMAIN, REMOTE
  };
})();
